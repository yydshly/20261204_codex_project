import {place,words,at,label,focus,clear,steer,guide} from "./late-ming-frames.mjs";

const yinxu = ["文化和旅游部 · 殷墟博物馆新馆开馆","https://mct.gov.cn/wlbphone/wlbydd/xxfb/qglb/hn/202402/t20240227_951452.html"];
const qinLetter = ["湖北省博物馆 · 睡虎地秦简墓黑夫家信木牍","https://hbww.org.cn/zhujian/p/5381.html"];
const yunmeng = ["湖北省文化和旅游厅 · 云梦县博物馆藏简与出土背景","https://wlt.hubei.gov.cn/bmdt/mtjj/202411/t20241108_5405677.shtml"];
const mogao = ["敦煌研究院 · 莫高窟第156窟与张议潮统军出行图","https://www.dha.ac.cn/info/1425/3631.htm"];
const diaoyu = ["重庆市文化和旅游发展委员会 · 钓鱼城遗址","https://whlyw.cq.gov.cn/zjwl/yzq/cqwlzy/zqwwzy/202405/t20240507_13182059.html"];
const lin = ["福州市鼓楼区政府 · 林觉民、冰心故居","https://www.gl.gov.cn/xjwz/rw/mdgl/gjms/202408/t20240812_4874520.htm"];
const linLetter = ["福州市纪检监察网 · 林觉民在香港写下《与妻书》","https://jcj.fuzhou.gov.cn/zz/fdbnlqhxzc/bnjy/202110/t20211015_4207537.htm"];
const yingxiu = ["汶川县政府 · 映秀震中纪念馆和漩口中学遗址","https://www.wenchuan.gov.cn/wcxrmzf/jrwc/202608/6030fb3224e34afc9e20bcc761284fda.shtml"];
const palace = ["吉林大学 · 地质宫五楼黄大年纪念馆","https://news.jlu.edu.cn/info/1021/58187.htm"];

function site(id, storyId, category, name, lon, lat, description, source) {
  return {id,storyId,category,...place(name,lon,lat),description,source};
}

export const epilogueSites = [
  site("anyang","emotion-exp-bigan-boyi","博物馆","殷墟博物馆",114.324,36.121,
    "河南安阳洹河边。馆里的甲骨、青铜器等出土文物提供了认识晚商都邑的线索。",yinxu),
  site("yunmeng","civilian-qin-family-letter","寻迹点","云梦睡虎地",113.753,31.020,
    "黑夫和惊的家书出土地约位。云梦县博物馆有本地简牍展，家书为湖北省博物馆馆藏。",yunmeng),
  site("wuhan","civilian-qin-family-letter","博物馆","湖北省博物馆",114.360,30.564,
    "湖北武汉。睡虎地出土的秦代家书由该馆收藏，是否展出以馆方公告为准。",qinLetter),
  site("dunhuang","emotion-horizon-zhang-yichao","遗址","敦煌莫高窟",94.81,40.04,
    "甘肃敦煌。第156窟有张议潮统军出行图，可先查看敦煌研究院的洞窟档案。",mogao),
  site("hechuan","emotion-exp-diaoyucheng","遗址","合川钓鱼城遗址",106.31,30.003,
    "重庆合川。遗址依钓鱼山布置，可以沿山势看城防，现存遗迹留有不同时期的痕迹。",diaoyu),
  site("fuzhou","emotion-hero-lin-juemin","故居","林觉民、冰心故居",119.291,26.089,
    "福建福州三坊七巷，杨桥路与南后街交会处。《与妻书》是在香港写的。",lin),
  site("yingxiu","emotion-modern-yingxiu-rescue","遗址","映秀漩口中学遗址",103.487,31.058,
    "四川汶川映秀的地震遗址。到映秀也可以查看震中纪念馆的参观信息。",yingxiu),
  site("changchun","emotion-exp-huang-danian","纪念馆","黄大年纪念馆",125.30123,43.87995,
    "吉林大学朝阳校区地质宫五楼，保留了黄大年生前办公的空间。",palace),
];

const places = Object.fromEntries(epilogueSites.map(site => [site.id,site]));
const scene = {places:{
  ...places,
  huaiyang:place("秦卒前线 · 淮阳一带",114.89,33.73),
  hongkong:place("香港 · 写信地点未详",114.17,22.28),
}};
const bounds = [63,2,150,63];
const full = [106.5,32.5,1];
const changchun = [125.30,43.88,7];
const stop = (id, cue, fallback, range, title) => {
  const point = places[id];
  const timing = at(cue,fallback);
  return [
    steer(title,[...point.coords,range],timing),
    focus(id,"epilogue-"+id,point.category==="遗址"?"fort":point.category==="寻迹点"?"letter":"stele",
      point.name,title,timing,"geography"),
  ];
};

function frame(heading,when,area,start,lines,actions,ids=[],otherSources=[]) {
  const selected = ids.map(id=>places[id]);
  const spoken = lines.map(text=>words(text));
  return {
    map:"today",segment:0,physical_map:true,mapLayout:"epilogue-places",scene,heading,spoken,
    orientation:{when,area,eraLabel:"尾声"},
    regionalCamera:{id:"epilogue",bounds,start},
    caption:"现代地理底图 · 按故事发生的先后回看",
    mapGuide:{opening:heading,places:selected.map(site=>guide(site.id,site.name,site.description,site.source))},
    sources:[...new Set([...selected.map(site=>site.source),...otherSources])],
    actions,showStoryMarkers:false,shortSubtitles:true,cueWithinLine:true,speechPacing:"continuous",inlinePlayback:true,
    narration:lines.join(""),time:lines.reduce((ms,line)=>ms+line.length*250+460,1250),
  };
}

export function epilogueFrames() {
  const closing = frame("把地图拉回全图","从地质宫回望三千年","吉林长春 → 全图",changchun,[
    "黄大年的故事停在长春地质宫。五楼的办公室留了下来，楼下的教室还有人接着教书。",
    "现在把地图拉回全图。我们顺着讲过的年代再走几站，看看那些事今天留下了什么。",
  ],[
    label(["changchun"]),
    focus("changchun","epilogue-geology-palace","stele","长春 · 吉林大学地质宫","从黄大年篇最后一站出发"),
    clear(at("把地图拉回全图",8700)),
    steer("从长春拉回全图，接下来从最早的安阳讲起。",full,at("把地图拉回全图",8700)),
  ],["changchun"]);
  const early = frame("一座晚商都城，两封秦卒家书","晚商 → 秦灭楚之际","河南安阳 · 湖北云梦、武汉",full,[
    "先看河南安阳。洹河边的殷墟曾是晚商都城。今天走进殷墟博物馆，还能从甲骨和青铜器里看见那时的生活。",
    "再往南看湖北。秦灭楚时，黑夫和惊从前线写信回家。两封家书后来在云梦睡虎地出土，今天由武汉的湖北省博物馆收藏。",
  ],[
    ...stop("anyang","先看河南安阳",0,3.2,"晚商 · 洹河边的都城和出土文物"),
    steer("秦军前线在淮阳一带，家书从这里寄出。",[114.89,33.73,3.4],at("黑夫和惊从前线",13600)),
    focus("huaiyang","epilogue-qin-front","letter","淮阳一带","秦卒黑夫和惊在前线写信",at("黑夫和惊从前线",13600)),
    ...stop("yunmeng","云梦睡虎地出土",17300,3.7,"秦代 · 黑夫和惊的家书出土地"),
    ...stop("wuhan","湖北省博物馆收藏",20300,5.3,"今天的馆藏 · 家书从出土地到了武汉"),
  ],["anyang","yunmeng","wuhan"]);
  const middle = frame("壁画上的河西，山上的城防","晚唐 → 宋元之际","甘肃敦煌 · 重庆合川",[...places.wuhan.coords,5.3],[
    "再往西北到敦煌。晚唐张议潮的队伍，后来被画进莫高窟第156窟。今天还可以在敦煌研究院的洞窟档案里看这幅出行图。",
    "到宋元之际，镜头再移到重庆合川。钓鱼城还留着城防遗迹。顺着山势看，能明白当年为什么要把城修在这里。",
  ],[
    ...stop("dunhuang","西北到敦煌",650,3.4,"晚唐 · 张议潮的出行图留在第156窟"),
    ...stop("hechuan","重庆合川",11800,3.9,"宋元之际 · 从山势读懂钓鱼城"),
  ],["dunhuang","hechuan"]);
  const recent = frame("福州的故居，映秀的遗址","1911年 → 2008年","福建福州 · 四川映秀",[...places.hechuan.coords,3.9],[
    "到一九一一年，林觉民在香港写下《与妻书》。今天到福州三坊七巷，杨桥路上还能走访他的故居。",
    "再回四川，看二零零八年的映秀。我们讲过当地人和救援队怎样找人。今天在镇上，可以去漩口中学遗址，也可以查震中纪念馆的展览。",
  ],[
    steer("先找写信的香港，再看福州故居。",[114.17,22.28,3.4],at("在香港写下",1000)),
    focus("hongkong","epilogue-lin-letter","letter","香港 · 1911年","林觉民在香港写《与妻书》",at("在香港写下",1000)),
    ...stop("fuzhou","今天到福州",6000,3.7,"1911年 · 信写在香港，福州留有故居"),
    ...stop("yingxiu","再回四川",11500,4,"2008年 · 映秀保留下来的地震遗址"),
  ],["fuzhou","yingxiu"],[linLetter]);
  const today = frame("今天还能去哪里","今天 · 遗址、馆藏、故居与纪念馆","当代全图",[...places.yingxiu.coords,4],[
    "从映秀再拉回全图。刚才走过的地方，和长春的黄大年纪念馆，一起留在地图上。",
    "点开一个地名，可以看那里留下了什么，也可以读回那个故事。到现场之前，可以先查馆方的参观和展出信息。",
    "导览到这里。下次走到其中一处，也许会记起一个人，和他当时做过的事。",
  ],[
    steer("把走过的地方和地质宫一起放进全图。",full,at("从映秀再拉回全图",0)),
    {type:"visit-pins",...at("一起留在地图上",6000)},
  ],epilogueSites.map(site=>site.id));
  return [{...closing,inheritCamera:true},early,middle,recent,{
    ...today,visitSites:epilogueSites,caption:"当代寻迹 · 八处精选",
    displayNarration:"点地图或下方的地点，看看今天还能找到什么。参观和展出信息以管理方公告为准。",
  }];
}
