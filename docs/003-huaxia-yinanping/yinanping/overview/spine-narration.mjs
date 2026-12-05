const sentences = (text) => [...(text || "").matchAll(/[^。！？；]+[。！？；]?/gu)].map(([line]) => line.trim());

export function spineLines({unit, shot}) {
  if (shot.spoken) return shot.spoken;
  const byKind = (text, kind = "narration") => sentences(text).map(text => ({kind, text}));
  if (unit.kind === "guide") return [
    {kind:"question",text:unit.group.narrative.question}, ...byKind(shot.narration,"context"),
  ];
  if (unit.kind === "handoff") return [
    ...byKind(shot.narration,"resolution"), ...byKind(shot.memory,"memory"), ...byKind(unit.group.link),
  ];
  const lines = byKind(shot.narration);
  if (shot.quote) lines.push({kind:"quote",text:shot.quote.text});
  return lines;
}
