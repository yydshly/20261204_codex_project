(() => {
  const chapters = Array.from(document.querySelectorAll('.chapter'));
  const works = Array.from(document.querySelectorAll('.work'));
  const menu = document.querySelector('#jump-period');
  const links = Array.from(document.querySelectorAll('#chapter-links a'));
  const query = document.querySelector('#query');
  const region = document.querySelector('#region');
  const form = document.querySelector('#form');
  const topic = document.querySelector('#topic');
  const filterBox = document.querySelector('#filter-box');
  const coverage = document.querySelector('#coverage');
  const resultBar = document.querySelector('#result-bar');
  const empty = document.querySelector('#empty');
  const illustrated = document.querySelector('#illustrated-only');
  const classicRegion = document.querySelector('#classic-region');
  const classicResult = document.querySelector('#classic-result');
  const classicGuide = document.querySelector('#classics');
  const deferredGuides = [
    {section: classicGuide, prefix: /^(?:classics-|classic-work-)/},
    {section: document.querySelector('#transmission'), prefix: /^transmission-/},
    {section: document.querySelector('#civilizations'), prefix: /^civilization-/}
  ];
  let classicGroups = [];
  const viewer = document.querySelector('#image-viewer');
  const viewerTitle = document.querySelector('#image-viewer-title');
  const viewerCaption = viewer.querySelector('.image-viewer-caption');
  const viewerImage = document.createElement('img');
  viewerImage.decoding = 'async';
  const normalize = text => text.toLocaleLowerCase().replace(/\s+/g, ' ').trim();
  const index = works.map(work => ({
    work,
    text: null,
    areas: work.dataset.areas.split('|'),
    forms: work.dataset.forms.split('|'),
    topic: work.dataset.topic,
    hasImage: Boolean(work.querySelector('.work-art'))
  }));
  let current = '';
  let scheduled = false;
  let illustratedOnly = false;

  function markChapter() {
    scheduled = false;
    const threshold = window.matchMedia('(max-width:820px)').matches ? 74 : 42;
    let selected = '';
    for (const chapter of chapters) {
      if (chapter.hidden) continue;
      if (chapter.getBoundingClientRect().top > threshold) break;
      selected = chapter.id;
    }
    if (current === selected) return;
    current = selected;
    menu.value = current;
    for (const link of links) {
      const active = link.hash === '#' + current;
      if (active) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
      const rail = link.closest('.side');
      if (active && rail.clientHeight) {
        const top = link.offsetTop;
        if (top < rail.scrollTop) rail.scrollTop = top;
        else if (top + link.offsetHeight > rail.scrollTop + rail.clientHeight) {
          rail.scrollTop = top + link.offsetHeight - rail.clientHeight;
        }
      }
    }
  }
  function scheduleMark() {
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(markChapter);
    }
  }
  function filter() {
    const words = normalize(query.value).split(' ').filter(Boolean);
    const filtering = illustratedOnly || words.length > 0 || Boolean(region.value || form.value || topic.value);
    illustrated.setAttribute('aria-pressed', String(illustratedOnly));
    let count = 0;
    for (const item of index) {
      if (words.length && item.text === null) {
        const parts = item.work.querySelectorAll('.where,h4,.idea,.effect,dd,figcaption');
        item.text = normalize([item.work.dataset.date, ...Array.from(parts, node => node.textContent)].join(' '));
      }
      const match = (!illustratedOnly || item.hasImage) &&
        (!topic.value || item.topic === topic.value) &&
        (!region.value || item.areas.includes(region.value)) &&
        (!form.value || item.forms.includes(form.value)) &&
        words.every(word => item.text.includes(word));
      item.work.hidden = !match;
      if (match) count++;
    }
    for (const chapter of chapters) {
      chapter.hidden = !chapter.querySelector('.work:not([hidden])');
      chapter.querySelector('.bridge').hidden = filtering;
    }
    resultBar.hidden = !filtering;
    empty.hidden = count > 0;
    document.querySelector('#result').textContent = '找到 ' + count + ' 个节点，共 ' + works.length + ' 个';
    scheduleMark();
  }
  function resetFilters() {
    query.value = region.value = form.value = topic.value = '';
    illustratedOnly = false;
    filter();
  }
  function filterClassics() {
    const area = classicRegion.value;
    let count = 0;
    for (const {group, countLabel, entries} of classicGroups) {
      let matches = 0;
      for (const {entry, areas} of entries) {
        const show = !area || (area === 'overseas' ? areas.some(value => value !== '中国') : areas.includes(area));
        entry.hidden = !show;
        if (show) matches++;
      }
      group.hidden = matches === 0;
      countLabel.textContent = matches + ' 项';
      count += matches;
    }
    classicResult.textContent = area ? '显示 ' + count + ' 项' : '';
    scheduleMark();
  }
  function mountGuide(section) {
    const template = section.querySelector(':scope > template');
    if (!template) return;
    template.replaceWith(template.content);
    if (section === classicGuide) {
      classicGroups = Array.from(section.querySelectorAll('.classic-group'), group => ({
        group,
        countLabel: group.querySelector('.classic-group-count'),
        entries: Array.from(group.querySelectorAll('.classic-work'), entry => ({entry, areas: entry.dataset.areas.split('|')}))
      }));
      filterClassics();
    }
  }

  function getTarget(id) {
    if (!id) return null;
    let target = document.getElementById(id);
    if (!target) {
      const guide = deferredGuides.find(({prefix}) => prefix.test(id));
      if (guide) {
        mountGuide(guide.section);
        target = document.getElementById(id);
      }
    }
    return target;
  }

  function prepare(target) {
    if (!target) return;
    if (target.matches('.classic-work[hidden], .classic-group[hidden]')) {
      classicRegion.value = '';
      filterClassics();
    }
    if (target.matches('#classics, .classic-group, .classic-work, #life, .life-lens, #impact, .impact-lens, #transmission, .transmission-path, #civilizations, .civilization-path, #additions, #coverage, #coverage-cross, .add-group')) {
      for (let section = target.closest('details'); section; section = section.parentElement.closest('details')) {
        if (deferredGuides.some(guide => guide.section === section)) mountGuide(section);
        section.open = true;
      }
    }
    if ((target.matches('.chapter') && (!illustratedOnly || target.hidden)) || target.id === 'timeline' ||
       (target.matches('.work') && (target.hidden || target.closest('.chapter').hidden))) {
      if (!resultBar.hidden) resetFilters();
    }
    if (target.matches('.work')) target.querySelector('.work-details').open = true;
  }
  function revealHash() {
    const target = getTarget(location.hash.slice(1));
    if (target) {
      prepare(target);
      target.scrollIntoView({block:'start'});
    }
    scheduleMark();
  }
  document.addEventListener('click', event => {
    const imageButton = event.target.closest('.art-open');
    if (imageButton) {
      const image = imageButton.querySelector('img');
      viewerTitle.textContent = imageButton.closest('.work').querySelector('h4').textContent;
      viewerImage.src = image.currentSrc || image.src;
      viewerImage.alt = image.alt;
      viewerCaption.before(viewerImage);
      const caption = imageButton.nextElementSibling;
      viewerCaption.replaceChildren(...Array.from(caption.childNodes, node => node.cloneNode(true)));
      viewer.showModal();
      return;
    }
    const link = event.target.closest('a[href^="#"]');
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    prepare(getTarget(link.hash.slice(1)));
    if (link.hash === location.hash) revealHash();
  });
  document.addEventListener('toggle', event => {
    if (event.target.open && deferredGuides.some(guide => guide.section === event.target)) mountGuide(event.target);
    scheduleMark();
  }, true);
  query.addEventListener('input', filter);
  region.addEventListener('change', filter);
  form.addEventListener('change', filter);
  topic.addEventListener('change', filter);
  classicRegion.addEventListener('change', filterClassics);
  illustrated.addEventListener('click', () => {
    illustratedOnly = !illustratedOnly;
    filter();
  });
  viewer.addEventListener('close', () => {
    if (!viewer.open) viewerImage.remove();
  });
  coverage.addEventListener('click', event => {
    const button = event.target.closest('button[data-filter]');
    if (!button) return;
    const control = button.dataset.filter === 'region' ? region : form;
    query.value = region.value = form.value = topic.value = '';
    illustratedOnly = false;
    control.value = button.dataset.value;
    filterBox.open = true;
    coverage.open = false;
    filter();
    filterBox.scrollIntoView({block:'start'});
    control.focus({preventScroll:true});
  });
  document.querySelector('#clear').addEventListener('click', resetFilters);
  menu.addEventListener('change', () => {
    if (!menu.value) return;
    const hash = '#' + menu.value;
    if (hash === location.hash) revealHash();
    else location.hash = hash;
  });
  window.addEventListener('scroll', scheduleMark, {passive:true});
  window.addEventListener('resize', scheduleMark);
  window.addEventListener('hashchange', revealHash);
  const initialClassicRegion = new URLSearchParams(location.search).get('classicRegion');
  if (Array.from(classicRegion.options).some(item => item.value === initialClassicRegion)) {
    classicRegion.value = initialClassicRegion;
    filterClassics();
  }
  document.querySelector('#classic-filter').hidden = false;
  if (location.hash) revealHash();
  else markChapter();
  if (new URLSearchParams(location.search).get('view') === 'images' && !location.hash.startsWith('#work-')) {
    illustratedOnly = true;
    filter();
  }
})();
