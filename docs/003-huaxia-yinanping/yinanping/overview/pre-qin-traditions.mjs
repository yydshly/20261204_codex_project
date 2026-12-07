export const traditionsKey = "pre-qin-traditions";

const stories = [
  {
    id:"emotion-v4-niulang-zhinu",beat:"cowherd",title:"牛郎织女",kind:"神话",
    label:"周地 · 《诗经》的年代与地域参照",hint:"先有牵牛和织女星，后来才有七夕相会。",
    lines:["先看牛郎织女。《诗经·大东》写到牵牛和织女两颗星。",
      "后来，民间故事讲起两人在七夕相会。图上的周地用来给早期文献定位。"],
    source:["中国非物质文化遗产网 · 银汉秋期至，把卷话七夕","https://www.ihchina.cn/Article/Index/detail?id=7342"],
  },
  {
    id:"emotion-v4-zhao-orphan",beat:"orphan",title:"赵氏孤儿",kind:"史传与戏曲",
    label:"晋国 · 史书故事的地区参照",hint:"同是救孤，史书与元杂剧写法有别。",
    lines:["再看晋国。《史记》说，程婴和公孙杵臼设法保住了赵武。",
      "后来的元杂剧把救孤和报仇搬上舞台。图上标的是晋国的大致方位。"],
    source:["《史记·赵世家》","https://zh.wikisource.org/zh-hans/史記/卷043#趙朔"],
    parallel:["纪君祥《冤报冤赵氏孤儿》","https://zh.wikisource.org/wiki/冤報冤趙氏孤兒"],
  },
  {
    id:"civilian-spring-qi-liang-wife",beat:"qiliang",title:"杞梁妻",kind:"史事与传说",
    label:"齐都临淄郊 · 早期记载的方位",hint:"从请求在家中受吊，到后人讲孟姜女送寒衣。",
    lines:["到了齐国，《左传》记载，杞梁战死后，妻子请齐侯到家中吊唁。",
      "后来，哭城和送寒衣逐渐进入孟姜女传说。图上标的是早期故事所涉的齐都一带。"],
    source:["《春秋左氏传·襄公二十三年》","https://zh.wikisource.org/zh-hans/春秋左氏傳/襄公#襄公二十三年"],
    parallel:["淄博市文化和旅游局 · 孟姜女传说","https://wh.zibo.gov.cn/art/2016/2/29/art_273_569008.html"],
  },
  {
    id:"emotion-v4-jingwei",beat:"jingwei",title:"精卫填海",kind:"神话",
    label:"发鸠山 · 《山海经》提及的地名",hint:"发鸠山把这则神话和一个地名连在一起。",
    lines:["《山海经》写到发鸠山时，讲了精卫填海。",
      "女娃在东海溺亡，化成精卫，衔来树枝和石子填海。发鸠山是古书里提到的地名。"],
    source:["《山海经·北山经》","https://www.gushiwen.cn/shiwenv_7bf347a2bfb5.aspx"],
  },
  {
    id:"emotion-v4-kuafu",beat:"kuafu",title:"夸父逐日",kind:"神话",
    label:"今湖南沅陵 · 夸父山地方传说",hint:"沅陵的夸父山留下了这则神话的地方讲法。",
    lines:["最后看夸父逐日。《山海经》里，夸父追赶太阳，没能走到大泽。",
      "今天湖南沅陵有个地名叫夸父山。图上标的是当地讲述这则传说的线索。"],
    source:["湖南省交通运输厅 · 沅陵的夸父山与地方传说","https://jtt.hunan.gov.cn/jtt/xxgk/gzdt/szdt1/202510/t20251030_33837089.html"],
    parallel:["《山海经·海外北经》","https://zh.wikisource.org/wiki/山海經/海外北經"],
  },
];
const intro = "回望先秦，我们再沿着古书和地名，听几则后来还在流传的故事。";
const outro = "这些地名留住了故事流传的痕迹。接下来，回到历史的时间线。";
const bounds = [103.3,25.2,124.3,41.5];
const narrator = text => ({kind:"narration",text});

export function preQinTraditions(library) {
  const places = Object.fromEntries(stories.map(({id,beat})=>[beat,library.byStory.get(id).story.event_place]));
  return {
    heading:"古书与传说留下的地方",
    narration:intro,
    spoken:[intro,...stories.flatMap(({lines})=>lines),outro].map(narrator),
    speechPacing:"continuous",time:75000,inlinePlayback:true,
    orientation:{when:"先秦文献和后世流传",area:"先秦 · 神话与传说"},
    physical_map:true,showStoryMarkers:false,roomForEraRail:true,
    map:"late-shang",regionalCamera:{id:traditionsKey,bounds,start:[113,33.45,1]},
    scene:{places},actions:[],
    mapGuide:{opening:stories[0].hint,places:stories.map(({title,label,hint,source})=>({
      label:title+"的出处",title:label,description:hint,source,
    }))},
    mapStages:stories.map(({id,beat,title,kind,label,hint,lines},index)=>({
      id,beat,title,detail:kind,links:[title+"的出处"],guidance:hint,
      cue:lines[0],fallback:index*12000,caption:"神话、传说与作品的关联地",
      focus:{place:beat,beat,title:kind+" · "+title,detail:label,symbol:kind==="神话"?"star":"book",tone:"tradition"},
    })),
    traditionTopics:stories.map(({id,title,kind,lines})=>({id,title,kind,text:lines.join("")})),
    sources:stories.flatMap(({source,parallel})=>parallel?[source,parallel]:[source]),
  };
}
