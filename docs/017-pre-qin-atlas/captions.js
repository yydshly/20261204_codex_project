window.makePreQinCaptions = (stop, track, alignedStarts) => {
  const withImageCues = stop.audioParts && track?.visualStarts?.length === stop.audioParts.length - 2;
  const parts = withImageCues ? stop.audioParts : stop.steps;
  const starts = withImageCues ? [0,...track.visualStarts,track.starts[2]] : track?.starts ?? [0,10000,20000];
  const duration = track?.ms ?? 30000;
  const captions = parts.flatMap((part,index) => {
    const from = starts[index], to = starts[index+1] ?? duration;
    const cue = index === 0 ? 0 : index === parts.length-1 ? 2 : 1;
    const clauses = part.match(/[^，。；！？]+[，。；！？]*|[，。；！？]+/gu) ?? [part];
    const lines = [];
    for (const clause of clauses) {
      for (const chunk of clause.match(/.{1,34}/gu) ?? []) {
        const last = lines.at(-1);
        if (last && (last+chunk).length <= 34) lines[lines.length-1] += chunk;
        else if (chunk.trim()) lines.push(chunk);
      }
    }
    const length = lines.reduce((sum,line) => sum+line.trim().length,0);
    let cursor = 0;
    return lines.map(line => {
      const start = from+Math.round((to-from)*cursor/length);
      cursor += line.trim().length;
      return {text:line.trim(),start,cue,from,to};
    });
  });
  if (alignedStarts?.length === captions.length && alignedStarts.every((start,index) =>
    Number.isInteger(start) && start >= captions[index].from && start < captions[index].to &&
    (index === 0 || start > alignedStarts[index-1])
  )) {
    captions.forEach((caption,index) => { caption.start = alignedStarts[index]; });
  }
  return captions;
};
