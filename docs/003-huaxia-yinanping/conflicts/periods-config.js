(() => {
  const periods = [
    {id: 'origins', label: '商周至战国', start: -Infinity},
    {id: 'qin-han', label: '秦汉', start: -221},
    {id: 'division', label: '汉末至南北朝', start: 184},
    {id: 'sui-tang', label: '隋唐五代', start: 581},
    {id: 'song-era', label: '宋辽夏金元', start: 960},
    {id: 'ming-qing-era', label: '元末至清前中期', start: 1351},
    {id: 'late-qing', label: '晚清', start: 1839},
    {id: 'early-republic', label: '辛亥至北伐', start: 1911},
    {id: 'resistance-and-civil', label: '抗战前夕至国共内战', start: 1929},
    {id: 'modern-borders', label: '1949年以后', start: 1949}
  ];
  const byId = new Map(periods.map(period => [period.id, period]));
  const periodForYear = year => periods.findLast(period => year >= period.start);
  const storyStartYear = date => {
    const match = date.match(/(前\s*)?(\d+)/);
    if (!match) return NaN;
    return Number(match[2]) * (match[1] ? -1 : 1);
  };
  Object.assign(window.ConflictAtlas, {periods, periodById: byId, periodForYear, storyStartYear});
})();
