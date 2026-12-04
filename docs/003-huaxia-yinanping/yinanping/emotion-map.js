window.HUAXIA_EMOTION_LANDMARKS = [
  { id: "kucha", name: "安西与玉门关", label: "安西", lon: 82.96, lat: 41.72, offset: [12, -14],
    lead: "以龟兹一带定位安西，串读天山东部的汉军救援与伊州守城、安西北庭的传报，以及清末西征路上的营务和植柳。",
    records: ["emotion-fl-fan-qiang", "garrison-ban-chao-return", "garrison-tang-anxi-beiting", "emotion-fl-yuan-guangting",
      "guard-mq-western-campaign", "emotion-fl-zuogong-willow"] },
  { id: "dunhuang", name: "敦煌与河西走廊", label: "敦煌", lon: 94.66, lat: 40.14, offset: [12, -15],
    lead: "以敦煌定位，兼读汉代居延与悬泉的边地简牍、唐代河湟来见的父老、曹氏归义军的洞窟与使者，以及近代敦煌的保护者。",
    records: ["guard-ancient-huo-qu-bing", "emotion-sent-juyan-clerks", "emotion-horizon-zhang-yichao", "emotion-fl-hehuang-elders",
      "emotion-fl-cao-yijin", "civilian-dunhuang-womens-association", "emotion-horizon-chang-shuhong"],
    source: ["敦煌研究院 · 莫高窟第156窟", "https://www.dha.ac.cn/info/1425/3631.htm"] },
  { id: "wuzhangyuan", name: "五丈原与渭滨", label: "五丈原", lon: 107.63, lat: 34.31, offset: [-13, -15],
    lead: "把驻扎五丈原的蜀军放回渭滨。与前后各阶段的守蜀合读，看看军队在不同时候由谁供给、谁接手。",
    records: ["guard-ancient-wuzhangyuan", "expansion-shu-han-successors"] },
  { id: "changan", name: "长安与关中", label: "长安", lon: 108.89, lat: 34.31, offset: [15, 23],
    lead: "进关申诉、在朝著史、战乱后等待回乡和收复长安，都是同一片地方在不同人眼中的经历。各时代城址有所迁移。",
    records: ["emotion-early-tiying-petition", "sima-qian-shiji", "emotion-early-bao-chu-family", "civilian-jin-changan-fathers", "guard-medieval-two-capitals"] },
  { id: "sichuan", name: "巴蜀与夔门", label: "巴蜀", lon: 109.52, lat: 31.03, offset: [-17, 5],
    lead: "以夔门定位巴蜀。连读成都平原的都江堰、宋代防御山城，以及石砫兵和川军出征时本地人经历的聚散。",
    records: ["perspective-dujiangyan", "expansion-shu-han-successors", "emotion-fl-yu-jie", "emotion-horizon-qin-liangyu", "emotion-horizon-sichuan-army"] },
  { id: "kaifeng", name: "开封、睢阳与陇海", label: "开封", lon: 114.35, lat: 34.80, offset: [16, -9],
    lead: "以开封定位豫东，兼读睢阳（今河南商丘）与陇海线的故事。守军求援与灾民等车，各有自己的年代和路线。",
    records: ["city-suiyang", "emotion-middle-zheng-refugees", "emotion-hero-zong-ze", "civilian-republic-henan-famine-railway"] },
  { id: "beijing", name: "雁门、燕云与北京", label: "北京", lon: 116.39, lat: 39.93, offset: [-15, -11],
    lead: "这一组联读宋代雁门撤民、明代守京和京畿援军。雁门、巨鹿战场另在其地；地图以北京作为华北篇目的入口。",
    records: ["guard-medieval-yang-ye", "guard-middle-yu-qian-beijing", "emotion-treachery-duomen", "emotion-hero-lu-xiangsheng"] },
  { id: "ningyuan", name: "辽西宁远与沿海岛屿", label: "宁远", lon: 120.72, lat: 40.63, offset: [12, -16],
    lead: "以兴城古城定位宁远，连读觉华岛与明末东江海岛上的守军和居民。筑城、守粮和迁转发生在不同地点。",
    records: ["civilian-late-liaodong-refugees", "emotion-treachery-late-ming", "guard-mq-ningyuan"] },
  { id: "jingyu", name: "濛江、哈尔滨与东北", label: "濛江", lon: 126.81, lat: 42.37, offset: [13, -13],
    lead: "以今吉林靖宇县定位杨靖宇牺牲地所在县，兼读更北面哈尔滨的防疫档案及赵一曼抗日与家书。",
    records: ["emotion-v3-wu-liande", "emotion-hero-zhao-yiman", "emotion-hero-yang-jingyu"],
    source: ["吉林省地方志 · 濛江与杨靖宇", "https://dfz.jl.gov.cn/zsjl/201111/t20111126_5216509.html"] },
  { id: "weihai", name: "威海卫与黄海", label: "威海", lon: 122.18, lat: 37.50, offset: [12, 0],
    lead: "刘公岛、黄海大东沟沉舰和开山岛各有位置。连读舰员在战时的归宿、战后考古与后来海岛的值班簿。",
    records: ["emotion-hero-deng-shichang", "guard-mq-liugongdao", "civilian-modern-kaishan-island"] },
  { id: "nanjing", name: "南京、镇江与扬州", label: "南京", lon: 118.78, lat: 32.06, offset: [15, -17],
    lead: "沿长江下游读南京易主、扬州与镇江的失城经历、文物渡运及照片留证。各城的事件和纪念地点独立列明。",
    records: ["emotion-hero-fang-xiaoru", "city-yangzhou", "civilian-late-zhenjiang-1842", "emotion-horizon-palace-relics", "civilian-republic-nanjing-evidence-album"] },
  { id: "hangzhou", name: "杭州、苏州与浙海", label: "钱塘", lon: 120.16, lat: 30.25, offset: [16, 4],
    lead: "以钱塘江下游为入口，串起杭州筑塘留下的物证、岳飞在临安的后续与苏州的五人墓。",
    records: ["civilian-five-wuyue-seawall", "return-yue-fei-withdrawal", "emotion-treachery-qin-hui", "guard-yuan-linan", "civilian-ming-suzhou-five", "emotion-late-qing-iron-tears"] },
  { id: "guangzhou", name: "珠江口、崖山与广州", label: "广州", lon: 113.28, lat: 23.10, offset: [-17, -16],
    lead: "崖山、虎门与广州州城各有位置。朝廷退入海上、水师守台和近代起义，把不同的人带到珠江口一带。",
    records: ["guard-medieval-yashan", "emotion-hero-guan-chen", "emotion-hero-lin-juemin"] },
  { id: "tainan", name: "台湾与跨海安家", label: "台南", lon: 120.16, lat: 23.00, offset: [13, 3],
    lead: "以热兰遮堡所在的今台南安平定位。按年代读热兰遮之围、乙未后岛内各地的守土与诗社，以及大陈岛民迁居台湾。",
    records: ["guard-mq-zeelandia", "emotion-ed-taiwan-1895", "civilian-modern-dachen"] },
  { id: "tengchong", name: "昆明、腾冲与滇缅", label: "滇缅", lon: 98.49, lat: 25.02, offset: [-13, -15],
    lead: "点位在腾冲的滇西抗战及远征军纪念区域。沿昆明、滇西至缅甸读西南联大、筑路民工和南侨机工，再随戴安澜的家书读同古守城。",
    records: ["emotion-ed-burma-road", "emotion-v3-xinan-lianda", "emotion-ed-nanqiao-drivers", "expedition-burma"],
    source: ["腾冲市人民政府 · 国殇墓园", "https://www.tengchong.gov.cn/info/1732/15054.htm"] },
];

window.HUAXIA_EMOTION_VISITS = window.HUAXIA_EMOTION_STORIES.flatMap(story =>
  story.visit.map(place => ({ ...place, record: story.record })));

window.setupEmotionMap = ({ byId, emotionByRecord, emotionStoryLink, sourceByKey }) => {
  const section = document.getElementById("emotion-map");
  if (!section || !window.GEO_BASE) return;
  const get = id => document.getElementById("emotion-map-" + id);
  const svg = get("svg"), select = get("place");
  const width = 900, height = 620;
  const places = window.HUAXIA_EMOTION_LANDMARKS.map(place => ({
    ...place,
    entries: place.records.map(id => {
      const entry = emotionByRecord.get(id);
      const record = byId.get(id);
      return entry || (record && { record, date: record.date, year: record.year ?? record.civilian?.year });
    }).filter(entry => Number.isInteger(entry?.year)).sort((left, right) => left.year - right.year),
  })).filter(place => place.entries.length);
  const visitGroups = new Map();
  for (const place of window.HUAXIA_EMOTION_VISITS) {
    const entry = emotionByRecord.get(place.record);
    if (!entry) continue;
    const id = "visit-" + place.coords.join(",") + (place.overseas ? "-overseas" : "");
    const [lon, lat] = place.coords;
    if (!visitGroups.has(id)) {
      visitGroups.set(id, {
        id, name: place.name, lead: place.note, lon, lat, overseas: Boolean(place.overseas),
        source: sourceByKey.get(place.source), entries: [],
      });
    }
    visitGroups.get(id).entries.push({ ...entry, place });
  }
  const groups = [...visitGroups.values()];
  const layers = {
    landmarks: places,
    visits: groups.filter(place => !place.overseas),
    overseas: groups.filter(place => place.overseas),
  };
  let layer = "landmarks";
  let selected;
  let zoom = 1;
  const minimum = 1, maximum = 2.5;
  const project = ([lon, lat]) => layer === "overseas"
    ? [24 + (lon + 180) * (width - 48) / 360, 24 + (90 - lat) * (height - 48) / 180]
    : [24 + (lon - 70) * (width - 48) / 70, 24 + (55 - lat) * (height - 48) / 40];
  const svgNamespace = "http://www.w3.org/2000/svg";
  function add(parent, tag, attributes = {}, text) {
    const node = document.createElementNS(svgNamespace, tag);
    for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
    if (text) node.textContent = text;
    parent.append(node);
    return node;
  }

  function vectorPath(points, closed) {
    return points.map((point, index) => {
      const [x, y] = project(point);
      return (index ? "L" : "M") + x.toFixed(1) + "," + y.toFixed(1);
    }).join("") + (closed ? "Z" : "");
  }

  function drawBackground() {
    const shapes = add(svg, "g", { "aria-hidden": "true", class: "emotion-map-landforms" });
    if (layer === "overseas") {
      const lines = [];
      for (let lon = -180; lon <= 180; lon += 30) lines.push(vectorPath([[lon, -90], [lon, 90]], false));
      for (let lat = -90; lat <= 90; lat += 15) lines.push(vectorPath([[-180, lat], [180, lat]], false));
      add(shapes, "path", { class: "emotion-map-grid", d: lines.join("") });
      return;
    }
    const data = window.GEO_BASE;
    add(shapes, "path", { class: "emotion-map-land", d: data.land.map(points => vectorPath(points, true)).join("") });
    add(shapes, "path", { class: "emotion-map-river", d: data.rivers.filter(river => river.rank <= 3)
      .map(river => vectorPath(river.path, false)).join("") });
    add(shapes, "path", { class: "emotion-map-lake", d: data.lakes.map(points => vectorPath(points, true)).join("") });
  }

  function buildMap() {
    svg.replaceChildren();
    drawBackground();
    const pins = add(svg, "g", { "aria-label": layer === "landmarks" ? "地标" : "今日寻迹点" });
    for (const place of layers[layer]) {
      const [x, y] = project([place.lon, place.lat]);
      const visits = layer !== "landmarks";
      const single = visits && place.entries.length === 1;
      const pin = add(pins, single ? "a" : "g", {
        class: "emotion-map-pin" + (visits ? " emotion-map-visit" : ""),
        transform: "translate(" + x + " " + y + ")",
        tabindex: 0, role: single ? "link" : "button",
        "aria-label": place.name + (single ? " · " + place.entries[0].record.title : ""),
        "data-map-place": place.id,
      });
      add(pin, "circle", { r: visits ? 8 : 17, class: "emotion-map-hit" });
      add(pin, "circle", { r: visits ? 4 : 6, class: "emotion-map-dot" });
      if (!visits) {
        const [dx, dy] = place.offset;
        add(pin, "text", { x: dx, y: dy, "text-anchor": dx < 0 ? "end" : "start" }, place.label);
      }
      add(pin, "title", {}, place.name + (place.entries.length > 1 ? " · " + place.entries.length + " 篇" : ""));
      if (single) {
        const link = document.createElement("template");
        link.innerHTML = emotionStoryLink(place.entries[0].record);
        pin.setAttribute("href", link.content.firstElementChild.getAttribute("href"));
      } else {
        pin.addEventListener("click", () => choose(place, visits));
        pin.addEventListener("keydown", event => {
          if (event.key !== "Enter" && event.key !== " ") return;
          event.preventDefault();
          choose(place, visits);
        });
      }
    }
  }

  function frameMap() {
    const [x, y] = project([selected.lon, selected.lat]);
    const viewWidth = width / zoom, viewHeight = height / zoom;
    const left = Math.max(0, Math.min(width - viewWidth, x - viewWidth / 2));
    const top = Math.max(0, Math.min(height - viewHeight, y - viewHeight / 2));
    svg.setAttribute("viewBox", [left, top, viewWidth, viewHeight].join(" "));
    get("in").disabled = zoom >= maximum;
    get("out").disabled = zoom <= minimum;
    get("reset").disabled = zoom === minimum;
  }

  function choose(place, focusList = false) {
    if (!place) return;
    selected = place;
    select.value = place.id;
    for (const pin of svg.querySelectorAll("[data-map-place]")) {
      if (pin.getAttribute("role") === "button") pin.setAttribute("aria-pressed", pin.dataset.mapPlace === place.id);
      pin.classList.toggle("is-selected", pin.dataset.mapPlace === place.id);
    }
    get("place-title").textContent = place.name;
    get("place-lead").textContent = place.lead;
    get("story-list").replaceChildren(...place.entries.map(entry => {
      const item = document.createElement("li");
      const date = document.createElement("span");
      date.className = "thread-date";
      date.textContent = entry.date;
      item.append(date);
      item.insertAdjacentHTML("beforeend", emotionStoryLink(entry.record));
      if (entry.place) {
        const label = document.createElement("span");
        label.className = "thread-date";
        label.textContent = entry.place.name + " · " + entry.place.note;
        const reference = sourceByKey.get(entry.place.source);
        if (reference) {
          const link = document.createElement("a");
          link.textContent = "出处";
          link.href = reference[1];
          label.append(" ", link);
        }
        item.append(label);
      }
      return item;
    }));
    const source = get("place-source");
    source.replaceChildren();
    source.hidden = !place.source;
    if (place.source) {
      const link = document.createElement("a");
      [link.textContent, link.href] = place.source;
      source.append(link);
    }
    frameMap();
    if (focusList) get("story-list").querySelector("a")?.focus();
  }

  function showLayer(next) {
    layer = next;
    zoom = minimum;
    const entries = layers[layer];
    select.replaceChildren(...entries.map(place =>
      new Option(place.name + (layer !== "landmarks" && place.entries.length > 1 ? " · " + place.entries.length + " 篇" : ""), place.id)));
    get("count").textContent = layer === "landmarks" ? entries.length + " 个地标" :
      entries.reduce((total, place) => total + place.entries.length, 0) + " 个寻迹坐标";
    buildMap();
    choose(entries.find(place => place.id === "dunhuang") || entries[0]);
  }
  get("layer").addEventListener("change", event => showLayer(event.target.value));
  select.addEventListener("change", () => choose(layers[layer].find(place => place.id === select.value)));
  get("in").addEventListener("click", () => { zoom = Math.min(maximum, zoom + .5); frameMap(); });
  get("out").addEventListener("click", () => { zoom = Math.max(minimum, zoom - .5); frameMap(); });
  get("reset").addEventListener("click", () => { zoom = minimum; frameMap(); });
  showLayer("landmarks");
};
