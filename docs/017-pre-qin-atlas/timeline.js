window.makePreQinTimeIndex = events => {
  const overlaps = ([start,end],[from,to]) => start <= to && end >= from;
  const distance = (year,[start,end]) => Math.abs(year-Math.max(start,Math.min(end,year))) + (end-start)*.18;
  return (event,phase = 0) => {
    const own = event.comparePhases?.[phase]?.range ?? event.range;
    if (!own) return {window:null, matches:[], uncertain:[], phase, vicinity:false};
    const vicinity = own[0] === own[1];
    const margin = event.year < -20000 ? Math.max(500,Math.round(-event.year*.035)) : event.year < -1800 ? 200 : 15;
    const window = vicinity ? [own[0]-margin,own[1]+margin] : own;
    const year = event.comparePhases ? (own[0]+own[1])/2 : event.year;
    const candidates = events.flatMap(item => {
      if (item === event || !item.range) return [];
      const phases = (item.comparePhases ?? [{range:item.range}]).filter(({range}) => overlaps(range,window));
      if (!phases.length) return [];
      const nearest = Math.min(...phases.map(({range}) => distance(year,range)));
      return [{item,phases,score:nearest+Math.abs(year-item.year)*.1}];
    });
    candidates.sort((a,b) => a.score-b.score || a.item.year-b.item.year);
    const matches = [], uncertain = [], phasesById = new Map();
    for (const {item,phases} of candidates) {
      (event.uncertainDate || item.uncertainDate ? uncertain : matches).push(item);
      if (item.comparePhases) phasesById.set(item.id,phases);
    }
    return {window,matches,uncertain,phasesById,phase,vicinity};
  };
};
