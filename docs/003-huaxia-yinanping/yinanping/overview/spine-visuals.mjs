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
  "emotion-middle-fan-estate": {1:["event","grain","义庄按户给米","给米"]},
  "emotion-hero-zong-ze": {3:["kaifeng","person","山寨民兵汇集开封","民兵"],4:["yangzhou","letter","奏疏送往扬州","上书","letter"]},
  "return-yue-fei-withdrawal": {3:["yancheng","grain","送过军粮的百姓拦路","送过粮"],4:["hanshui","person","奏请在汉水流域安置居民","安置","column"]},
  "guard-medieval-yashan": {3:["yashan","boat","宋廷沿海南下","迁到崖山","boat"],4:["yashan","jug","战船相连，取水路断","取水"]},
  "emotion-ed-huang-daopo": {1:["event","loom","黄道婆传授棉纺织","棉纺织"]},
  "emotion-treachery-duomen": {1:["beijing","fort","于谦力主守北京","力主守"],2:["south","fort","英宗归来，住在南宫","南宫"]},
  "emotion-fl-pan-jixun": {1:["event","water","潘季驯与朱衡治河","治理新河"]},
  "civilian-ming-suzhou-five": {2:["suzhou","person","市民聚集为周顺昌求情","求情"],4:["beijing","bowl","生员送粥和汤药","汤药","party"]},
  "emotion-ming-xu-jingwen": {1:["event","person","徐霞客送静闻遗骨至鸡足山","送往"]},
  "emotion-exp-jiangyin": {2:["jiangyin","fort","县中派人请回阎应元","请回","rider"],3:["jiangyin","grain","按户登记，分发米盐","发米盐"]},
  "emotion-v4-dai-mingshi": {1:["tongcheng","book","戴名世在桐城写明末往事","写下来"],3:["beijing","book","《南山集》案牵连刊刻者","刻书"]},
  "emotion-hero-guan-chen": {1:["event","fort","关天培守虎门炮台","虎门炮台"]},
  "emotion-hero-lin-juemin": {2:["hongkong","letter","在香港写下两封家书","写了一封信"],3:["hongkong","letter","《与妻书》","孩子们"],4:["guangzhou","person","林觉民赴广州起义","参加广州","party"],6:["fuzhou","letter","家信辗转回到福州","辗转","letter"]},
  "emotion-v4-song-jiaoren": {1:["event","rail","宋教仁在上海北站遇刺","遭枪击"]},
  "emotion-horizon-palace-relics": {1:["start","chest","文物装箱，从北平启运","启运","cargo"]},
  "emotion-v3-xinan-lianda": {2:["kunming","person","师生组成旅行团，步行入滇","步行入滇","party"],3:["guiyang","book","沿途见闻写进日记","日记","party"]},
  "emotion-folk-lisbon-maru": {3:["miaozihu","boat","渔民划船出岛救人","划船","boat"],4:["miaozihu","bowl","岛民腾出住处，送来热水","住处"]},
  "civilian-modern-dachen": {1:["end","house","从大陈抵台安置","抵台","boat"]},
  "emotion-modern-deng-jiaxian": {2:["beijing","person","北京与西北之间往返","往来"],3:["shanghai","letter","回信送到上海","回信","letter"]},
  "emotion-v4-veterans-return": {1:["event","house","王灿金回到常州","回到常州"]},
  "emotion-folk-zhang-guimei": {2:["school","house","华坪女高开学","开学"],5:["school","book","学生毕业后返校教书","回到华坪","party"]},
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
  "emotion-folk-lisbon-maru": {3:[["miaozihu","house"],["qingbang","house"]]},
};
const outcomes = {
  "emotion-fl-yuan-guangting": ["changan","letter","奏报抵达长安","奏报终于到了长安"],
  "guard-medieval-yang-ye": ["guard-medieval-chanzhou","fort","宋辽罢兵","两军撤了"],
  "emotion-ed-bazi-army": ["hanshui","house","奏请在汉水一带安置迁民","安置到汉水"],
  "emotion-fl-yu-jie": ["yashan","boat","1279年，南宋在崖山覆灭","在崖山覆灭"],
  "emotion-exp-lin-zexu": ["emotion-hero-guan-chen","person","孙长庆折回炮台寻人","又折回去寻找"],
};
const cue = (text, fallback) => text ? {cue:text, fallback} : {fallback};

export function directVisual({shot, story, scene, group, kind, order}) {
  if (!scene || shot.spoken) return shot;
  if (!story && group && (kind === "guide" || kind === "handoff")) {
    const labels = shot.actions.filter(action => action.type === "light").flatMap(action => action.places);
    const cues = kind === "guide" ? labels.map((place, index) => ({
      type:"light", places:[place], ...cue(scene.places[place].name, index * 390),
    })) : [...shot.actions];
    const route = group.id === "emotion-fl-yuan-guangting" && labels.includes("changan") && labels.includes("yizhou");
    if (route && kind === "guide") {
      const places = ["changan","longyou","hexi","dunhuang","yizhou"];
      if (places.every(id => scene.places[id])) {
        cues.unshift({type:"route",paths:[places],tone:"cut",approximate:true,steady:true});
        cues.find(action=>action.places?.includes("yizhou")).outline="Tang Dynasty";
        cues.push({type:"focus",place:"yizhou",beat:"opening-question",symbol:"fort",title:"伊州 · 河西路断",
          detail:"守军还能等到援兵吗？",tone:"blocked",...cue("伊州守军",550),cueOffset:1340},
        {type:"focus",place:"changan",beat:"capital-context",symbol:"fort",title:"唐都长安",
          detail:"官命、文书要从这里通往西域",...cue("先看唐都长安",3450)});
      }
    }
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
    // The renderer applies these travelers to the first path of each action.
    const allPaths = story.story_id === "emotion-folk-lisbon-maru" && order === 3;
    return {...action, traveler:vehicle, allPaths,
      ...cue(vehicle === "letter" ? trigger : shot.narration?.split(/[，。]/u)[0], 160)};
  });
  for (const [place, symbol] of cast[story.story_id]?.[order] || []) {
    if (scene.places[place]) motions.push({type:"actor", place, symbol, ...cue(trigger, 630)});
  }
  if (id && scene.places[id]) motions.push({type:"evidence", place:id, symbol, label, ...cue(trigger, 1150)});
  return {...shot, actions:motions};
}

export function cueStart(action, cues) {
  const spoken = action.cueKind ? cues?.find(item => item.kind === action.cueKind) :
    action.cue && cues?.find(item => item.text.includes(action.cue));
  return spoken ? Math.min(spoken.end ?? Infinity, spoken.start + (action.cueOffset || 0)) : (action.fallback || 0);
}
