const wardrobeSwitch = document.querySelector("#wardrobe-switch");
const wardrobeContent = document.querySelector("#wardrobe-content");
const wardrobeDialogContent = document.querySelector("#wardrobe-dialog-content");
const wardrobeRoles = { ordinary: "普通人与劳动者", student: "学校生活", affluent: "富裕阶层与上层", official: "官员与制度身份", court: "宫廷人物", royal: "君主与皇室", unknown: "身份未详" };
const orderedWardrobes = eras.flatMap((era) => (wardrobesByChapter[era.id] ?? []).map((id) => wardrobeById.get(id)));
let selectedWardrobe = 0;
let activeWardrobeFigure;

function wardrobeDetails(person) {
  return `<dl class="wardrobe-details">
    <div><dt>衣料</dt><dd>${escapeHtml(person.material)}</dd></div>
    <div><dt>穿法</dt><dd>${escapeHtml(person.wearing)}</dd></div>
    <div><dt>鞋帽</dt><dd>${escapeHtml(person.headFeet)}</dd></div>
  </dl>`;
}

function wardrobeEvidence(person) {
  return `<details class="wardrobe-evidence">
    <summary>史料依据与推测范围</summary>
    <p>${escapeHtml(person.evidence)}</p>
    <ul>${person.sources.map((source) => `<li>${sourceAnchor(source)}</li>`).join("")}</ul>
    ${person.entry ? `<a class="entry-link text-link" href="#entry/${person.entry}">查看关联时间线条目 ↗</a>` : ""}
  </details>`;
}

function wardrobePanel(group, headingId, inline = false) {
  const heading = inline ? "h5" : "h3";
  const figureHeading = inline ? "h6" : "h4";
  return `
    <article class="wardrobe-panel" aria-labelledby="${headingId}" data-wardrobe-group="${group.id}" style="--wardrobe-columns:${group.figures.length}">
      <header class="wardrobe-intro">
        <div><p class="pair-scope">${escapeHtml(group.basis)}</p><${heading} id="${headingId}" tabindex="-1">${escapeHtml(group.label)}</${heading}>
          <p class="wardrobe-date">${escapeHtml(group.period)} · ${escapeHtml(group.place)}</p></div>
        <p>${escapeHtml(group.note)}</p>
      </header>
      <figure class="wardrobe-plate">
        <img src="${wardrobeImagePath(group)}" width="1536" height="1024" alt="${escapeHtml(group.label + "的全身复原，从左至右：" + group.figures.map(({title}) => title).join("、"))}" loading="lazy">
        <div class="wardrobe-hotspots">
          ${group.figures.map((person, position) => `<button type="button" data-figure="${position}" aria-label="放大：${escapeHtml(person.title)}"><span class="wardrobe-zoom" aria-hidden="true">＋</span></button>`).join("")}
        </div>
        <figcaption><span class="reproduction-label">AI 全身复原</span><span>从左到右对应下方身份。点按人物可以单独放大全身及鞋帽。</span></figcaption>
      </figure>
      <ol class="wardrobe-roles">
        ${group.figures.map((person, position) => `<li>
          <span class="status-tag ${person.role}">${escapeHtml(person.roleLabel ?? wardrobeRoles[person.role])}</span>
          <${figureHeading}><button type="button" data-figure="${position}">${escapeHtml(person.title)} <span aria-hidden="true">↗</span></button>
            <span class="wardrobe-figure-date">${escapeHtml(person.datePlace)}</span>
            <span class="wardrobe-figure-occasion">${escapeHtml(person.occasion)}</span></${figureHeading}>
          ${wardrobeDetails(person)}
          ${wardrobeEvidence(person)}
        </li>`).join("")}
      </ol>
    </article>`;
}

function renderWardrobe() {
  for (const button of wardrobeSwitch.querySelectorAll("button")) {
    button.setAttribute("aria-pressed", String(Number(button.dataset.wardrobe) === selectedWardrobe));
  }
  wardrobeContent.innerHTML = wardrobePanel(orderedWardrobes[selectedWardrobe], "wardrobe-title");
}

function showWardrobeFigure(group, position) {
  const refocusTitle = wardrobeDialogContent.contains(document.activeElement);
  activeWardrobeFigure = { group, position };
  const person = group.figures[position];
  const { datePlace, occasion } = person;
  wardrobeDialogContent.innerHTML = `
    <article class="wardrobe-zoom-detail">
      <div class="wardrobe-single-image" style="${wardrobeCropStyle(group, position)}">
        <img src="${wardrobeImagePath(group)}" alt="${escapeHtml(person.title + "的全身复原")}">
      </div>
      <div class="wardrobe-zoom-copy">
        <p class="entry-date">${escapeHtml(datePlace)}</p>
        <h2 id="wardrobe-dialog-title" tabindex="-1">${escapeHtml(person.title)}</h2>
        <p class="reproduction-label">AI 全身复原</p>
        <p class="wardrobe-figure-occasion">${escapeHtml(occasion)}</p>
        ${wardrobeDetails(person)}
        ${wardrobeEvidence(person)}
      </div>
    </article>`;
  if (!wardrobeDialog.open) wardrobeDialog.showModal();
  updateDialogSteps(wardrobeDialog, position > 0, position + 1 < group.figures.length, `${position + 1} / ${group.figures.length}`);
  if (refocusTitle) wardrobeDialogContent.querySelector("#wardrobe-dialog-title").focus({ preventScroll: true });
  wardrobeDialog.scrollTop = 0;
}

bindDialogSteps(wardrobeDialog, (direction) => {
  const { group, position } = activeWardrobeFigure;
  const next = position + direction;
  if (group.figures[next]) showWardrobeFigure(group, next);
});

wardrobeSwitch.innerHTML = orderedWardrobes.map((group, index) => `
  <button type="button" data-wardrobe="${index}" aria-pressed="false">${escapeHtml(group.label)}</button>`
).join("");

wardrobeSwitch.addEventListener("click", (event) => {
  const button = event.target.closest("[data-wardrobe]");
  if (!button) return;
  selectedWardrobe = Number(button.dataset.wardrobe);
  renderWardrobe();
});

document.addEventListener("click", (event) => {
  const link = event.target.closest("[data-wardrobe-target]");
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const index = orderedWardrobes.findIndex((group) => group.id === link.dataset.wardrobeTarget);
  if (index === -1) return;
  selectedWardrobe = index;
  renderWardrobe();

  if (!dialog.contains(link)) return;
  event.preventDefault();
  // Leave the entry route before closing so its close handler keeps this navigation.
  history.replaceState(null, "", "#comparisons");
  entryTrigger = null;
  entryReturnFocus = null;
  dialog.close();
  if (wardrobeDialog.open) wardrobeDialog.close();
  document.querySelector("#comparisons").scrollIntoView();
  document.querySelector("#wardrobe-title").focus({ preventScroll: true });
});

timeline.addEventListener("click", (event) => {
  const trigger = event.target.closest("[data-wardrobe-inline]");
  if (!trigger) return;
  const gallery = trigger.closest(".chapter-gallery");
  const detail = gallery.querySelector(".chapter-wardrobe-inline");
  const expanded = trigger.getAttribute("aria-expanded") === "false";
  for (const button of gallery.querySelectorAll("[data-wardrobe-inline]")) {
    button.setAttribute("aria-expanded", String(button === trigger && expanded));
  }
  detail.hidden = !expanded;
  if (expanded) {
    detail.innerHTML = wardrobePanel(wardrobeById.get(trigger.dataset.wardrobeInline), `${detail.id}-title`, true);
  } else {
    detail.replaceChildren();
  }
});

document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-figure]");
  const panel = button?.closest("[data-wardrobe-group]");
  if (panel) showWardrobeFigure(wardrobeById.get(panel.dataset.wardrobeGroup), Number(button.dataset.figure));
});

document.querySelector("#close-wardrobe").addEventListener("click", () => wardrobeDialog.close());
wardrobeDialog.addEventListener("click", (event) => {
  if (event.target !== wardrobeDialog) return;
  const bounds = wardrobeDialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) wardrobeDialog.close();
});
renderWardrobe();
