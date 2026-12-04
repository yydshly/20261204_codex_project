"use strict";

window.setupReading = ({ collections, guidedParts = [], encode, sourceLink, visit }) => {
  const index = document.getElementById("reading-index");
  const guideList = document.getElementById("reading-guide-list");
  if (!index || !guideList) return null;

  const gaps = collections.flatMap((part) => part.gaps);
  const comparisons = collections.flatMap((part) => part.comparisons);
  const guides = guidedParts.flatMap((part) => part.cards);
  const comparisonIds = new Set(comparisons.map((item) => item.id));
  const gapIds = new Set(gaps.map((item) => item.id));
  const guideIds = new Set(guides.map((item) => item.id));
  const taxSeries = [];
  let taxGuide = guides.find((item) => item.id === "guided-qin-register-grain");
  while (taxGuide && !taxSeries.includes(taxGuide)) {
    taxSeries.push(taxGuide);
    taxGuide = guides.find((item) => item.follows === taxGuide.id);
  }

  const contentId = (id) => "reading-content-" + id;
  const href = (id) => "#reading/" + id;
  const viewEls = new Map([
    ["index", document.getElementById("reading-guides")],
    ["comparisons", document.getElementById("reading-comparisons")],
    ["gaps", document.getElementById("reading-gaps")]
  ]);
  const viewLinks = index.querySelectorAll("[data-reading-view]");

  function relatedLinks(links) {
    return '<ul class="reading-links">' + links.map((link) =>
      '<li><a href="' + encode(link.href) + '">' + encode(link.label) + "</a></li>"
    ).join("") + "</ul>";
  }

  function sourceDetails(text, keys, label = "看材料与出处") {
    return '<details class="reading-stage-sources"><summary>' + encode(label) + '</summary><p>' +
      encode(text) + "</p><ul>" + keys.map(sourceLink).join("") + "</ul></details>";
  }

  function renderGap(item) {
    const relatedGuides = guides.filter((guide) => guide.gapId === item.id);
    const progress = relatedGuides.length ? '<span class="reading-gap-progress">已有导读</span>' : "";
    const links = relatedGuides.map((guide) => ({ label: guide.title, href: href(guide.id) }));
    return '<details class="reading-gap-card" id="' + contentId(item.id) + '"><summary>' +
      '<span>' + encode(item.title) + "</span>" + progress + '</summary><div class="reading-gap-body">' +
      '<dl><div><dt>已有材料</dt><dd>' + encode(item.covered) +
      '</dd></div><div><dt>还缺什么</dt><dd>' + encode(item.missing) +
      '</dd></div><div><dt>可以对读的史料</dt><dd>' + encode(item.materials) + '</dd></div></dl>' +
      relatedLinks([...links, ...item.links]) + "</div></details>";
  }

  function renderComparison(item) {
    return '<details class="reading-comparison" id="' + contentId(item.id) + '"><summary>' +
      encode(item.title) + '</summary><div class="reading-comparison-body"><p class="reading-question">' +
      encode(item.question) + '</p><ol class="reading-stages" role="list">' +
      item.stages.map((stage) => '<li><p class="reading-period">' + encode(stage.period) +
        '</p><h4>' + encode(stage.title) + '</h4>' + sourceDetails(stage.text, stage.sources) +
        '<a class="reading-stage-link" href="' + encode(stage.href) + '">读原案例</a></li>'
      ).join("") + '</ol><details class="reading-conclusion"><summary>看比较结论</summary>' +
      '<p>' + encode(item.takeaway) + '</p><p class="reading-limits">' + encode(item.limits) +
      '</p></details><a class="reading-stage-link" href="' + href(item.id) +
      '">定位这组对照</a></div></details>';
  }

  function renderShare(share) {
    if (!share) return "";
    const percent = share.percent;
    return '<div class="reading-share"><div class="reading-share-labels"><span><strong>' +
      encode(share.label) + " " + percent + '%</strong></span><span>' + encode(share.rest) + " " +
      (100 - percent).toFixed(1) + '%</span></div><div class="reading-share-track" aria-hidden="true">' +
      '<span style="width:' + Number(percent) + '%"></span></div></div>';
  }

  function renderGuide(item) {
    const hasFlow = item.layout === "flow";
    const notice = item.notice ? '<p class="reading-flow-notice">' + encode(item.notice) + '</p>' : "";
    const overview = hasFlow ? '<p class="reading-flow-overview" aria-hidden="true">' +
      item.steps.map((step) => '<span>' + encode(step.label) + '</span>').join("") + '</p>' : "";
    const contrast = item.contrast
      ? '<section class="reading-contrast"><h4>' + encode(item.contrast.title) + '</h4><p>' +
        encode(item.contrast.brief) + '</p>' + sourceDetails(item.contrast.detail, item.contrast.sources) + '</section>'
      : "";
    const comparisonGroups = item.comparisons ?? (item.comparison ? [item.comparison] : []);
    const pairedReadings = comparisonGroups.map((group) =>
      '<section class="reading-region-comparison"><h4>' + encode(group.title) +
      '</h4><div class="reading-region-grid">' + group.items.map((entry) =>
        '<section><h5>' + encode(entry.label) + '</h5><p>' + encode(entry.brief) + '</p>' +
        sourceDetails(entry.detail, entry.sources, entry.evidenceLabel) + '</section>'
      ).join("") + '</div></section>'
    ).join("");
    const previous = guides.find((guide) => guide.id === item.follows);
    const next = guides.find((guide) => guide.follows === item.id);
    const sequence = [
      ...(previous ? [{ label: "上一段 · " + previous.topic, href: href(previous.id) }] : []),
      ...(next ? [{ label: "下一段 · " + next.topic, href: href(next.id) }] : [])
    ];
    const continuity = sequence.length ? '<nav class="reading-continuity" aria-label="接着读">' +
      relatedLinks(sequence) + "</nav>" : "";
    const seriesPosition = taxSeries.indexOf(item);
    const period = seriesPosition < 0 ? item.period :
      item.period + " · 系列第 " + (seriesPosition + 1) + " 篇，共 " + taxSeries.length + " 篇";
    return '<article class="reading-guide" id="' + contentId(item.id) + '" hidden>' +
      '<header class="reading-guide-header"><p class="reading-period">' + encode(period) +
      '</p><h3 tabindex="-1">' + encode(item.title) +
      '</h3><p class="reading-guide-summary">' + encode(item.summary) + '</p></header>' + overview + notice +
      '<ol class="reading-stages reading-guide-steps' + (hasFlow ? ' reading-flow' : '') + '" role="list">' +
      item.steps.map((step, position) => {
        const number = hasFlow ? '<span class="reading-flow-number" aria-hidden="true">' + (position + 1) + '</span>' : "";
        const role = step.role ? '<p class="reading-flow-role">' + encode(step.role) + "</p>" : "";
        return '<li><p class="reading-period">' + number + encode(step.label) +
          '</p><h4>' + encode(step.title) + "</h4><p>" + encode(step.brief) +
          "</p>" + role + renderShare(step.share) + sourceDetails(step.detail, step.sources, step.evidenceLabel) + "</li>";
      }).join("") + '</ol>' + contrast + pairedReadings +
      '<details class="reading-conclusion reading-guide-background"><summary>证据边界与延伸阅读</summary>' +
      '<p>' + encode(item.limits) + "</p>" + relatedLinks([
        ...item.links, { label: "查看这一角度还缺什么", href: href(item.gapId) }
      ]) + "</details>" + continuity + "</article>";
  }

  function renderPickerGroup(title, items) {
    if (!items.length) return "";
    return '<h3 class="reading-picker-title">' + encode(title) + '</h3><div class="reading-guide-picker">' +
      items.map((item) =>
        '<a class="reading-pick" data-guide="' + item.id + '" href="' + href(item.id) +
        '"><span>' + encode(item.topic) + '</span><strong>' + encode(item.lead) + '</strong></a>'
      ).join("") + '</div>';
  }

  const pickers = document.getElementById("reading-guide-picker");
  pickers.innerHTML = renderPickerGroup("户籍、田地与税粮", taxSeries) +
    renderPickerGroup("更多历史问题", guides.filter((item) => !taxSeries.includes(item)));
  guideList.innerHTML = guides.map(renderGuide).join("");
  document.getElementById("reading-guide-empty").hidden = Boolean(guides.length);
  index.querySelector("#reading-gap-list").innerHTML = gaps.map(renderGap).join("");
  index.querySelector("#reading-comparison-list").innerHTML = comparisons.map(renderComparison).join("");
  index.hidden = !guides.length && !gaps.length && !comparisons.length;
  let currentGuide = guides[0]?.id;

  function showGuide(id) {
    currentGuide = id;
    guides.forEach((item) => {
      const selected = item.id === id;
      document.getElementById(contentId(item.id)).hidden = !selected;
      const link = pickers.querySelector('[data-guide="' + item.id + '"]');
      if (selected) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }

  function showView(view) {
    for (const [key, section] of viewEls) section.hidden = key !== view;
    viewLinks.forEach((link) => {
      if (link.dataset.readingView === view) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }

  showView("index");
  showGuide(currentGuide);

  return {
    hasRoute(id) {
      return viewEls.has(id) || comparisonIds.has(id) || gapIds.has(id) || guideIds.has(id);
    },
    linkForEra(eraId) {
      return guides.filter((guide) => guide.era === eraId || guide.eras?.includes(eraId)).map((guide) =>
        '<a class="timeline-culture-link reading-era-link" href="' + href(guide.id) +
        '">导读 · ' + encode(guide.topic) + "</a>"
      ).join("");
    },
    open(id) {
      index.open = true;
      if (viewEls.has(id)) {
        showView(id);
        if (id === "index") {
          showGuide(currentGuide);
          visit(index, index.querySelector("summary"));
        } else {
          const section = viewEls.get(id);
          visit(section, section.querySelector("h3"));
        }
        return;
      }
      const target = document.getElementById(contentId(id));
      if (guideIds.has(id)) {
        showView("index");
        showGuide(id);
        visit(target, target.querySelector("h3"));
        return;
      }
      showView(comparisonIds.has(id) ? "comparisons" : "gaps");
      target.open = true;
      visit(target, target.querySelector("summary"));
    }
  };
};
