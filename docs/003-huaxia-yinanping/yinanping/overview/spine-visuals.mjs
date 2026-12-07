// Short visual labels are drawn from the existing story, keyed by its original
// shot number. Each mark is a schematic symbol, anchored to an existing place.
const evidence = {
  "emotion-exp-bigan-boyi": {1:["event","person","比干进谏","进谏"]},
  "emotion-hero-wu-zixu": {1:["yue","pass","会稽求和","求和"],2:["wu","person","伍子胥进言","伍子胥"],3:["qi","person","伍子胥出使齐国","出使齐国","rider"]},
  "emotion-v4-li-mu": {1:["yanmen","fort","边民退入堡寨","堡里"],5:["handan","fort","邯郸失陷","失陷"]},
  "civilian-qin-family-letter": {1:["huaiyang","person","黑夫、惊在前线","前线"],2:["anlu","letter","写信问母亲安好","写信","letter"]},
  "return-li-ling-su-wu": {1:["court","staff","苏武持节出使","持节","rider"],5:["changan","person","苏武归汉，随归者九人","回到长安","party"]},
  "emotion-exp-geng-gong": {3:["liuzhong","person","范羌请援疏勒","范羌"],4:["shule","fort","守军打开城门","城门","party"],5:["yumen","person","二十六人出城 · 十三人到关","二十六","party"]},
  "emotion-v4-ji-kang": {2:["shanyang","person","嵇康与向秀打铁","打铁"],4:["luoyang","music","嵇康在刑前弹琴","取琴"],5:["shanyang","book","向秀写《思旧赋》","思旧赋"]},
  "guard-early-zu-ti": {1:["huaisi","person","祖逖带乡亲南逃","逃到淮泗","party"],2:["huaisi","boat","祖逖带部曲渡江","渡江","boat"]},
  "civilian-jin-changan-fathers": {1:["event","person","三秦父老挽留","挽留"]},
  "emotion-exp-xuanzang": {1:["event","book","玄奘归国译经","译经","party"]},
  "city-suiyang": {2:["suiyang","pass","河南通江淮的路口","通往江淮"],3:["linhuai","fort","南霁云到临淮求援","求援","rider"]},
  "emotion-fl-yuan-guangting": {2:["yizhou","fort","伊州仍由唐军坚守","路一段一段断了"],3:["beiting","letter","使者屡出，音讯断绝","派出使者"],5:["changan","letter","西域使者辗转入朝","辗转","rider"]},
  "emotion-sent-li-yu": {2:["jinling","book","兵临城下，仍放榜取士","放榜"],3:["bian","person","李煜携家人北上","北上","party"]},
  "guard-medieval-chanzhou": {1:["event","letter","宋辽交战后议和","和议"]},
  "emotion-hero-zong-ze": {3:["kaifeng","person","山寨民兵汇集开封","民兵"],4:["yangzhou","letter","奏疏送往扬州","上书","letter"]},
  "return-yue-fei-withdrawal": {3:["yancheng","grain","送过军粮的百姓拦路","送过粮"],4:["hanshui","person","奏请在汉水流域安置居民","安置","column"]},
  "guard-medieval-yashan": {3:["yashan","boat","宋廷沿海南下","迁到崖山","boat"],4:["yashan","jug","战船相连，取水路断","取水"]},
  "emotion-ed-huang-daopo": {1:["event","loom","黄道婆传授棉纺织","棉纺织"]},
  "emotion-treachery-duomen": {1:["beijing","fort","于谦力主守北京","力主守"],2:["south","fort","英宗归来，住在南宫","南宫"]},
};

const moving = {
  "guard-modern-sihang": {4:"party"},
  "emotion-hero-zhao-yiman": {4:"rail"},
};
const cast = {
  "return-yue-fei-withdrawal": {
    3:[["yancheng","soldier"], ["vill1","resident"], ["vill3","resident"]],
    4:[["yancheng","resident"], ["hanshui","house"]],
  },
  "guard-medieval-yashan": {4:[["jian1","boat"],["jian2","boat"],["jian3","boat"],["jian4","boat"]]},
};
const outcomes = {
  "emotion-fl-yuan-guangting": ["changan","letter","奏报抵达长安","奏报终于到了长安"],
  "guard-medieval-yang-ye": ["guard-medieval-chanzhou","fort","宋辽罢兵","两军撤了"],
  "emotion-ed-bazi-army": ["hanshui","house","奏请在汉水一带安置迁民","安置到汉水"],
  "emotion-fl-yu-jie": ["yashan","boat","1279年，南宋在崖山覆灭","在崖山覆灭"],
};
const cue = (text, fallback) => text ? {cue:text, fallback} : {fallback};

export function directVisual({shot, story, scene, group, kind, order}) {
  if (!scene || shot.spoken) return shot;
  if (!story && group && (kind === "guide" || kind === "handoff")) {
    const labels = shot.actions.filter(action => action.type === "light").flatMap(action => action.places);
    const cues = kind === "guide" ? labels.map((place, index) => ({
      type:"light", places:[place], ...cue(scene.places[place].name, index * 390),
    })) : [...shot.actions];
    const ending = kind === "handoff" && outcomes[group.id];
    if (ending) {
      const [place,symbol,label,trigger] = ending;
      if (scene.places[place]) cues.push({type:"evidence", place, symbol, label, ...cue(trigger, 950)});
    }
    return {...shot, actions:cues};
  }
  if (!story) return shot;
  const [id, symbol, label, trigger, traveler] = evidence[story.story_id]?.[order] || [];
  const motions = shot.actions.map(action => {
    if (action.type === "float" && action.voice) return {...action, cueKind:"quote", fallback:650};
    if (action.type === "break") return {...action, ...cue(trigger, 550)};
    if (action.type !== "route" || !action.paths?.length || action.water) return action;
    const vehicle = traveler || moving[story.story_id]?.[order] || action.traveler || (order === 1 && scene.places.start && scene.places.end ? "direction" : "");
    if (!vehicle) return action;
    return {...action, traveler:vehicle,
      ...cue(vehicle === "letter" ? trigger : shot.narration?.split(/[，。]/u)[0], 160)};
  });
  for (const [place, symbol] of cast[story.story_id]?.[order] || []) {
    if (scene.places[place]) motions.push({type:"actor", place, symbol, ...cue(trigger, 630)});
  }
  if (id && scene.places[id]) motions.push({type:"evidence", place:id, symbol, label, ...cue(trigger, 1150)});
  return {...shot, actions:motions};
}

export function cueStart(action, cues, withinLine=false) {
  const spoken = action.cueKind ? cues?.find(item => item.kind === action.cueKind) :
    action.cue && cues?.find(item => item.text.includes(action.cue));
  if (!spoken) return action.fallback || 0;
  // Some scripts place several actions within the same recorded line.
  const offset = withinLine && action.cue && Number.isFinite(spoken.end)
    ? (spoken.end - spoken.start) * spoken.text.indexOf(action.cue) / spoken.text.length : 0;
  return Math.min(spoken.end ?? Infinity, spoken.start + offset + (action.cueOffset || 0));
}
