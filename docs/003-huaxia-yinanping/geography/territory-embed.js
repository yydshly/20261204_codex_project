(() => {
  const svgNS = "http://www.w3.org/2000/svg";
  const directory = new URL(".", document.currentScript.src);
  const containers = new WeakMap();
  const cues = new Map(window.TERRITORY_GUIDE_SECTIONS.flatMap(section => section.cues.map(cue => [cue.id, cue])));
  const chapters = new Map([
    ...window.TERRITORY_CHAPTERS,
    window.TERRITORY_PHASE5_SONG?.chapter, window.TERRITORY_PHASE5_NORTHWEST?.chapter,
  ].filter(Boolean).map(chapter => [chapter.id, chapter]));
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let boundsPromise, palettePromise;

  function atlasBounds() {
    if (boundsPromise) return boundsPromise;
    // 015 publishes its full bounds before its document-dependent setup.
    // Load that same script without a document, leaving its page controller isolated.
    const url = URL.createObjectURL(new Blob([
      "self.window=self;importScripts(", JSON.stringify(new URL("territory.js", directory).href),
      ");postMessage(self.TERRITORY_FULL_BOUNDS);",
    ], { type: "text/javascript" }));
    boundsPromise = new Promise((resolve, reject) => {
      const worker = new Worker(url);
      function close() { worker.terminate(); URL.revokeObjectURL(url); }
      worker.onmessage = event => { close(); resolve(event.data); };
      worker.onerror = event => { close(); reject(new Error(event.message || "无法读取 015 全图范围")); };
    });
    return boundsPromise;
  }

  function atlasPalette() {
    if (!palettePromise) {
      // Read the color literals used by the standalone 015 controller.
      palettePromise = fetch(new URL("territory.js", directory)).then(async response => {
        if (!response.ok) throw new Error("无法读取 015 配色");
        const source = await response.text();
        const literals = source.match(/const palette\s*=\s*\{([\s\S]*?)\};/u)?.[1] || "";
        const entries = [...literals.matchAll(/(?:"([^"]+)"|([a-zA-Z]\w*))\s*:\s*"(#[a-fA-F0-9]{6})"/gu)]
          .map(([, name, short, color]) => [name || short, color]);
        if (!entries.length) throw new Error("015 缺少地图配色");
        return Object.fromEntries(entries);
      });
    }
    return palettePromise;
  }

  function displayMap(cue, chapter, edition, segment) {
    const useEmbedYear = edition === undefined && segment === undefined && cue.embedYear !== undefined;
    const year = useEmbedYear ? cue.embedYear : cue.year;
    const change = segment !== undefined ? cue.segments?.[segment]?.transition || cue.transition
      : edition === "baseline" ? cue.baseline
      : edition === "result" ? cue.transition : cue.segments?.[0]?.transition || cue.transition;
    const transition = !useEmbedYear && (window.TERRITORY_GUIDE_SITE_MAPS?.[cue.siteMap] ||
      window.TERRITORY_GUIDE_TRANSITION_MAPS?.[change]);
    const selected = transition?.map || chapter.maps.find(map =>
      !useEmbedYear && cue.labelPrefix ? map.label.startsWith(cue.labelPrefix) : String(map.year) === String(year));
    if (!selected) throw new Error("015 缺少分镜底图：" + cue.id);
    const panorama = transition ? selected : { ...selected, ...selected.panorama };
    const map = panorama.mainMap ? { ...panorama, ...panorama.mainMap, image: null } : panorama;
    return { map, decoration: transition?.decoration };
  }

  function create(host) {
    const svg = document.createElementNS(svgNS, "svg");
    const legend = document.createElement("div");
    legend.hidden = true;
    svg.classList.add("territory-embed-live");
    host.append(svg, legend);
    const state = { svg, legend };
    containers.set(host, state);
    return state;
  }

  function fade(state) {
    state.fade?.remove();
    const frame = state.svg.cloneNode(true);
    frame.classList.remove("territory-embed-live");
    frame.classList.add("territory-embed-fade");
    frame.setAttribute("aria-hidden", "true");
    frame.querySelectorAll("[tabindex]").forEach(item => item.removeAttribute("tabindex"));
    state.svg.after(frame);
    state.fade = frame;
    const animation = frame.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 800, easing: "ease-in-out" });
    animation.finished.then(() => frame.remove(), () => frame.remove());
  }

  window.drawTerritoryEmbed = async (cueId, host, options = {}) => {
    const cue = cues.get(cueId);
    const chapter = chapters.get(cue?.chapter);
    if (!chapter) throw new Error("015 未找到分镜：" + cueId);
    const [full, palette] = await Promise.all([atlasBounds(), atlasPalette()]);
    if (options.signal?.aborted) return null;
    const bounds = options.bounds || full;
    const focus = options.focus;
    const halfWidth = (bounds[2] - bounds[0]) / (2 * (options.zoom || 2));
    const halfHeight = (bounds[3] - bounds[1]) / (2 * (options.zoom || 2));
    const view = focus ? [
      focus[0] - halfWidth, focus[1] - halfHeight,
      focus[0] + halfWidth, focus[1] + halfHeight,
    ] : bounds;
    const state = containers.get(host) || create(host);
    const changed = state.id && (state.id !== cueId || state.edition !== options.edition || state.segment !== options.segment);
    const animate = !motion.matches && !options.instant;
    if (changed && animate && options.fade !== false) fade(state);
    else if (!animate || changed) state.fade?.remove();
    const { map, decoration } = displayMap(cue, chapter, options.edition, options.segment);
    const physical = window.GEO_BASE.rivers.map(river => ({ coordinates: river.path, kind: "river", label: "" }));
    window.drawTerritoryMap({
      ...chapter, bounds: view, assetBase: directory.href, detailCoast: Boolean(focus),
      maps: [map],
    }, 0, state.svg, state.legend, {
      animate: animate && !changed && Boolean(focus || state.focus),
      decoration: { ...decoration, lines: [...physical, ...(decoration?.lines || [])] },
      scene: { palette, fullMap: !focus && !options.bounds, showNeighbors: false, coreIds: map.coreIds },
    });
    state.id = cueId;
    state.edition = options.edition;
    state.segment = options.segment;
    state.focus = focus;
    return { svg: state.svg, bounds: full, palette };
  };
})();
