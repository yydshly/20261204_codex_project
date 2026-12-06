// Period names follow the story, including scenes that jump ahead to its legacy.
const periods = [
  [-Infinity, "先秦"], [-1046, "西周"], [-770, "春秋"], [-475, "战国"],
  [-221, "秦"], [-206, "楚汉之际"], [-202, "西汉"], [9, "新朝"],
  [25, "东汉"], [184, "东汉末年"], [220, "三国"], [265, "西晋"],
  [317, "东晋十六国"], [420, "南北朝"], [589, "隋"], [618, "唐"],
  [907, "五代十国"], [960, "北宋"], [1127, "南宋"], [1271, "南宋、元"],
  [1280, "元"], [1368, "明"], [1644, "明清之际"], [1663, "清"],
  [1912, "民国时期"], [1949, "当代"],
];

function periodFor(year, chapter) {
  if (year === 1949 && chapter.id === "republic") return "民国时期";
  if (year >= 960 && year <= 975 && chapter.id === "sui-tang-five") return "南唐、北宋";
  return periods.findLast(([from]) => from <= year)?.[1] || chapter.title;
}

export function tourPeriod({chapter, story, orientation}) {
  if (orientation?.eraLabel) return orientation.eraLabel;
  if (!story) return chapter.title;
  const frameTime = orientation?.when?.replace(/^篇目年份\s*/u, "") || "";
  if (story.evidence === "legend") return "传说流传";
  if (story.evidence === "literature") return periodFor(story.year, chapter) + " · 文学";
  if (story.story_id === "emotion-v4-angel-island") return "清末至民国";

  // Prefer the actual years provided for this frame, including retellings
  // of a later commemoration. Otherwise keep the story's existing anchor.
  const years = [...frameTime.matchAll(/(前?)(\d{2,4})(?=\s*(?:年|[—–-]\s*前?\d{2,4}年))/gu)]
    .map(([, prefix, digits]) => (prefix ? -1 : 1) * Number(digits));
  if (/商末周初|商周易代/u.test(frameTime) || (story.year === -1046 && !frameTime)) return "商周之际";
  if (/^商末/u.test(frameTime)) return "商末";
  if (/西周至东周/u.test(frameTime)) return "西周、东周";
  if (/北魏\s*\d+年.*北宋/u.test(frameTime)) return "北魏、北宋";
  return [...new Set((years.length ? years : [story.year]).map(year => periodFor(year, chapter)))].join("、");
}
