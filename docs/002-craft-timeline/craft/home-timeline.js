(() => {
  const overview = document.getElementById("timeline");
  const form = document.getElementById("overview-filters");
  const status = document.getElementById("overview-status");
  const empty = document.getElementById("overview-empty");
  const years = [...overview.querySelectorAll(".overview-era")].map(section => {
    const link = overview.querySelector(`.overview-years a[href="#${section.id}"]`);
    return {
      section,
      counter: section.querySelector(".era-count"),
      link,
      linkCounter: link.querySelector(".overview-year-count"),
      records: [...section.querySelectorAll(".overview-record")].map(record => ({
        record,
        terms: normalize(record.dataset.terms).replace(/\s+/g, ""),
        kinds: record.dataset.kinds.split(" "),
      })),
    };
  });
  const total = years.reduce((count, year) => count + year.records.length, 0);

  function normalize(value) {
    return value.normalize("NFKC").toLowerCase().trim();
  }

  function refresh() {
    const kind = form.elements.kind.value;
    const words = normalize(form.elements.term.value).split(/\s+/).filter(Boolean);
    let matched = 0;
    for (const year of years) {
      let count = 0;
      for (const { record, terms, kinds } of year.records) {
        const show = (!kind || kinds.includes(kind)) && words.every(word => terms.includes(word));
        record.hidden = !show;
        if (show) count += 1;
      }
      year.section.hidden = count === 0;
      year.link.hidden = count === 0;
      year.counter.textContent = `${count} 个节点`;
      year.linkCounter.textContent = `${count} 条`;
      matched += count;
    }
    status.textContent = kind || words.length
      ? `找到 ${matched} 个节点，共 ${total} 个。跨期资料与专题目录仍可查看。`
      : `显示全部 ${total} 个年代节点。`;
    empty.hidden = matched !== 0;
  }

  form.addEventListener("input", refresh);
  form.addEventListener("reset", () => requestAnimationFrame(refresh));
  form.addEventListener("submit", event => event.preventDefault());
  window.addEventListener("pageshow", refresh);
  refresh();
  form.hidden = false;
  status.hidden = false;
})();
