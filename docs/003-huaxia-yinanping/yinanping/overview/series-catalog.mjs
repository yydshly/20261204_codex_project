import {liyeStory} from "./liye-episode.mjs";
import {dazeStory} from "./dazexiang-episode.mjs";
import {themes} from "./series-themes.mjs";
import {moments} from "./spine-script.mjs";

const compactTitle = text => text.split(/[：，。？！]/u)[0];

export function indexStories(stops, scenes, catalog, episodes = true) {
  const entries=new Map(scenes.map(scene=>[scene.story_id,scene]));
  const indexed=[...stops].sort((a,b)=>a.order-b.order).map(stop=>{
    const data=catalog[stop.story_id];
    if(!data?.episode)throw new Error("故事缺少完整讲述索引："+stop.story_id);
    const story={...stop,...data,shortName:entries.get(stop.story_id)?.title||compactTitle(data.title)};
    return story;
  });
  const supplements = {"civilian-qin-family-letter":liyeStory,"emotion-treachery-zhao-gao":dazeStory};
  const indexedById=new Map(indexed.map(story=>[story.story_id,story]));
  const handoffs = new Map([["chu-han-struggle","emotion-v4-xiang-yu-wujiang"],["emotion-horizon-chao-cuo","emotion-exp-zhou-yafu"]]
    .filter(([before,after])=>indexedById.has(before)&&indexedById.has(after)));
  const followed=new Set(handoffs.values());
  const ordered=episodes ? indexed.flatMap(story=>{
    if(followed.has(story.story_id))return [];
    const supplement=supplements[story.story_id];
    // Tell the next perspective on the same event before moving on chronologically.
    const followup=indexedById.get(handoffs.get(story.story_id));
    if(followup)return [story,followup];
    return supplement ? [story,{...supplement,supplemental:true}] : [story];
  }) : indexed;
  return {entries,indexed,ordered};
}

// The directory and overview need the episode order, without loading the
// scripts, maps and narration for every full story.
export function storyCatalog(chapters, stops, scenes, catalog) {
  const {indexed,ordered} = indexStories(stops, scenes, catalog);
  const groups = [], forStory = new Map();
  for (const chapter of chapters.filter(chapter => chapter.eras)) {
    const anchors = new Map(themes[chapter.id].map(([id,title]) => [id,title]));
    let group;
    for (const story of ordered.filter(story => story.chapter_id === chapter.id)) {
      if (anchors.has(story.story_id)) {
        const id = story.story_id;
        group = {id, title:moments[id].title, chapter, story:moments[id].story};
        groups.push(group);
      }
      forStory.set(story.story_id, group);
    }
  }
  return {chapters, ordered, indexed, groups, forStory};
}
