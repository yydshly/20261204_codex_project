const sentences = (text) => [...(text || "").matchAll(/[^。！？；]+[。！？；]?/gu)].map(([line]) => line.trim());

export function spineLines({unit, shot}) {
  if (shot.spoken) return shot.spoken;
  const byKind = (text, kind = "narration") => sentences(text).map(text => ({kind, text}));
  const people = byKind(shot.peopleNarration?.text,"context");
  if (unit.kind === "guide") return [
    {kind:"question",text:unit.group.narrative.question}, ...byKind(shot.narration,"context"), ...people,
  ];
  if (unit.kind === "handoff") return [
    ...byKind(shot.narration,"resolution"), ...people, ...byKind(shot.memory,"memory"), ...byKind(unit.group.link),
  ];
  const lines = byKind(shot.narration);
  const before=shot.peopleNarration?.before;
  const insert=before?lines.findIndex(line=>line.text.includes(before)):lines.length;
  if(insert<0)throw new Error("找不到人物出场前的旁白："+before);
  lines.splice(insert,0,...people);
  for (const person of shot.people || []) {
    if (person.spokenIntro) lines.push({kind:"context",text:person.spokenIntro});
  }
  if (shot.quote) lines.push({kind:"quote",text:shot.quote.text});
  return lines;
}
