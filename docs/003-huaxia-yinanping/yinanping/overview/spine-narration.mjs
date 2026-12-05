export const introLine = "先看城、边界和道路怎么变，再看人在这些地方怎么守、怎么走、怎么把日子接下去。";

const sentences = (text) => [...(text || "").matchAll(/[^。！？；]+[。！？；]?/gu)].map(([line]) => line.trim());

export function spineLines({unit, shot}) {
  const narration = text => sentences(text).map(text => ({kind: "narration", text}));
  if (unit.kind === "background") return [
    ...narration(unit.opening.line),
    ...Object.entries(unit.chapter.background).map(([kind, text]) => ({kind, text})),
  ];
  if (unit.kind === "guide") {
    const {when,before,stakes} = unit.group.context;
    return [when + "。", before, stakes].flatMap(text => sentences(text).map(text => ({kind:"context",text})));
  }
  if (unit.kind === "closing") return narration(unit.opening.end);
  if (unit.kind === "prologue") return [...narration(introLine), ...narration(unit.chapter.caption)];
  if (unit.kind === "epilogue") return narration(unit.chapter.line);
  const lines = narration(shot.narration);
  if (unit.kind === "handoff") lines.push(...narration(unit.group.link));
  if (shot.quote) lines.push({kind: "quote", text: shot.quote.text});
  return lines;
}
