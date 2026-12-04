function caseSourceEntries(page, entry) {
  const analyses = page === "world" ? caseAnalysis[entry.id] : undefined;
  return [
    ...entry.sources,
    ...(analyses?.sources ?? []),
    ...(analyses?.war?.sources ?? []),
    ...(additionalCaseSources[page][entry.id] ?? [])
  ];
}

function caseSourceLink(title, url) {
  const link = document.createElement("a");
  link.textContent = title;
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  return link;
}

function caseEvidencePanel(page, entry, open = false) {
  const world = page === "world";
  const scope = caseOverviewData[page][entry.id];
  const claims = world
    ? [["做成了什么", scope.result], ["为什么能做到", caseClassroom.world[entry.id][2]], ["局限与代价", entry.limit]]
    : [["战绩如何核实", entry.record], ["战力从哪来", entry.strength], ["局限与代价", entry.limit]];
  if (world && entry.themes.includes("military")) claims.push(["军队强在哪", entry.military]);

  const sources = new Map(caseSourceEntries(page, entry));
  const panel = document.createElement("details");
  panel.className = "case-evidence";
  panel.open = open;
  const summary = document.createElement("summary");
  summary.textContent = `关键结论与证据（${claims.length} 条）`;
  const rows = document.createElement("dl");
  panel.append(summary, rows);

  caseEvidenceNotes[page][entry.id].forEach(([titles, reading], index) => {
    const [label, conclusion] = claims[index];
    const row = document.createElement("div");
    const term = document.createElement("dt");
    const detail = document.createElement("dd");
    const claim = document.createElement("p");
    const links = document.createElement("ul");
    const note = document.createElement("p");
    term.textContent = label;
    claim.textContent = conclusion;
    links.className = "claim-sources";
    note.className = "claim-reading";
    note.textContent = reading;
    for (const title of titles) {
      const url = sources.get(title);
      if (!url) continue;
      const item = document.createElement("li");
      item.append(caseSourceLink(title, url));
      links.append(item);
    }
    detail.append(claim, links, note);
    row.append(term, detail);
    rows.append(row);
  });

  return panel;
}
