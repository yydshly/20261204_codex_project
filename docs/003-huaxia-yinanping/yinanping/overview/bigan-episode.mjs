import {earlyPolities,highlightCore} from "./early-polities.mjs";

export const biganId = "emotion-exp-bigan-boyi";

// Yin and Fenghao use 015's site anchors. The Muye pin identifies a debated
// area around Xinxiang. The Weihui pin is the present memorial, not the execution site.
const scene = {places:{
  yin:{name:"殷都 · 今安阳",coords:[114.31,36.12]},
  fenghao:{name:"丰镐 · 今西安西南",coords:[108.73,34.23]},
  muye:{name:"牧野（约位）",coords:[113.96,35.33]},
  weihui:{name:"卫辉比干庙",coords:[114.082,35.467]},
  luoyi:{name:"洛邑 · 今洛阳",coords:[112.45,34.66]},
}};

const shijiYin = ["《史记·殷本纪》","https://zh.wikisource.org/zh-hans/史記/卷003"];
const shijiSong = ["《史记·宋微子世家》","https://zh.wikisource.org/zh-hans/史記/卷038"];
const shijiZhou = ["《史记·周本纪》","https://zh.wikisource.org/zh-hans/史記/卷004"];
const sites = [
  ["联合国教科文组织 · 晚商都城殷墟","https://whc.unesco.org/en/list/1114"],
  ["故宫博物院院刊 · 沣河两岸的丰京、镐京","https://www.dpm.org.cn/Uploads/File/2023/07/19/u64b7512583939.pdf#page=11"],
];
const lateCourt = ["王红亮 · 殷墟延续与朝歌地望诸说","https://www11.ihp.sinica.edu.tw/storage/w2_file/4592IkvHspS.pdf#page=38"];
const battlefield = ["苏德荣 ·《谈牧野大战的战场地望》","https://hnsk.cbpt.cnki.net/portal/journal/portal/client/paper/e451a8d70da8e89d2bd5d3a9c5d074d4"];
const inscription = ["复旦大学出土文献研究中心 · 霍德柱《吊比干墓文》考释","https://fdgwz.org.cn/Web/Show/873"];
const yinGuide = {label:"殷都",title:"殷墟 · 今河南安阳",
  description:"洹河两岸有晚商王都遗址。商末朝廷故事在图上以晚商故地定位。",source:sites[0]};
const fenghaoGuide = {label:"丰镐",title:"丰京和镐京 · 今西安西南",
  description:"两处遗址在沣河两岸。地图上这里在殷都以西，后来成为西周王室的主要都邑。",source:sites[1]};
const muyeGuide = {label:"牧野",title:"牧野 · 新乡一带",
  description:"《史记》记周军在牧野击败商军。战场地望有异说，图上以今河南新乡一带定位。",source:battlefield};
const steleGuide = {label:"比干庙",title:"卫辉比干庙 · 北宋重刻碑",
  description:"北魏孝文帝的原碑已毁，现存石碑是北宋吴处厚依拓本重刻的。",source:inscription};
const luoyiGuide = {label:"洛邑",title:"洛邑 · 今河南洛阳",
  description:"周王室后来从西边东迁，洛邑成为东周王室所在。",source:shijiZhou};
const capitals = [yinGuide,fenghaoGuide];
const campaign = [...capitals,muyeGuide];
const memorial = [yinGuide,steleGuide];
const relocation = [fenghaoGuide,luoyiGuide];

const speak = (text,kind="narration") => ({text,kind});
const beat = (beat,title,detail) => ({beat,title,detail});
const at = (cue,fallback,cueOffset=0) => ({cue,fallback,cueOffset});
const light = (places,timing={}) => ({type:"light",places,...timing});
const focus = (place,beat,symbol,title,detail,timing={},tone="ink") =>
  ({type:"focus",place,beat,symbol,title,detail,tone,...timing});
const guide = (guidance,timing) => ({type:"guidance",guidance,...timing});

function shot({phase,heading,when,area,eraLabel,spoken,lead,places=capitals,...visual}) {
  return {
    phase,heading,orientation:{when,area,eraLabel},spoken,scene,showStoryMarkers:false,roomForEraRail:true,
    mapGuide:{opening:lead,places},
    narration:spoken.filter(line=>line.kind!=="quote").map(line=>line.text).join(""),
    time:Math.max(6500,spoken.reduce((duration,line)=>duration+line.text.length*220+360,800)),
    ...visual,
    ...(visual.map === "today" ? {} : earlyPolities(visual.map,{nextMap:visual.next_map})),
  };
}

export function biganEpisode(quote) {
  return [
    shot({
      phase:"opening",heading:"先找殷都和丰镐",when:"商末周初 · 前1046年前后",area:"安阳 · 关中",
      eraLabel:"商周之际",
      map:"late-shang",lensPlaces:["yin","fenghao"],lensSpan:4.8,physical_map:true,
      caption:"晚商与先周 · 色块示意核心区域",
      lead:"先找东边的殷都，再找西边的丰镐。",
      stageBeats:[
        beat("bigan-fenghao","西 · 丰镐","沣河两岸 · 今西安西南"),
        beat("bigan-yin","东 · 殷都","洹河两岸 · 今河南安阳"),
      ],
      audioPreview:"assets/tour/audio/bigan-narration-1321da1bc75d.mp3",
      spoken:[
        speak("先往东看。今天河南安阳，洹河两岸的殷墟，是晚商的王都。","context"),
        speak("再往西看。今天陕西西安西南，沣河两岸是丰京和镐京，合称丰镐。","context"),
        speak("商王室和周人兴起的关中，相隔数百公里。接下来，先看商王朝中的比干。"),
      ],
      actions:[
        highlightCore(["late-shang-core"]),
        light(["yin"]),
        focus("yin","bigan-yin","fort","殷都 · 晚商王都","今河南安阳，洹河两岸",{},"geography"),
        light(["fenghao"],at("再往西看",3900)),
        highlightCore(["early-zhou-core"],"再往西看",3900),
        focus("fenghao","bigan-fenghao","fort","丰镐 · 周人都邑","今陕西西安西南，沣河两岸",at("再往西看",3900),"geography"),
        guide("西边是周人兴起的地方，东边是晚商的王都。",at("相隔数百公里",8500,350)),
        {type:"note",text:"西 · 丰镐　东 · 殷都",...at("相隔数百公里",8500,350)},
      ],
      sources:[...sites],
    }),
    shot({
      phase:"action",heading:"比干是谁，商朝遇到了什么",when:"商末",area:"殷商故地",
      map:"late-shang",lensPlaces:["yin","fenghao"],lensSpan:4.8,physical_map:true,
      caption:"朝中人物示意 · 地图标出晚商故地",
      lead:"把目光留在殷都，比干是商王帝辛的亲族。",
      stageBeats:[
        beat("bigan-identity","比干","商王室成员"),
        beat("bigan-king","帝辛","商朝最后一位君主"),
        beat("bigan-weizi","微子","劝谏后离开"),
      ],
      spoken:[
        speak("比干是商王室的一员，也是商王帝辛的亲族。","context"),
        speak("《史记》说，西边的周日渐强盛，一些诸侯转而归周。"),
        speak("在朝中，微子多次劝谏，商王没有听，微子后来离开了。"),
      ],
      people:[{name:"帝辛",role:"商王",summary:"商朝最后一位君主，后世也称商纣王。"},
        {name:"微子",role:"商王室成员",summary:"《史记》记他多次进谏，得不到采纳，后来离开。"}],
      actions:[
        focus("yin","bigan-identity","official","比干 · 商王室成员","商王帝辛的亲族"),
        light(["yin"]),
        {type:"actor",symbol:"official",place:"yin",...at("比干是",0,700)},
        focus("yin","bigan-king","fort","帝辛 · 商王","后世也称商纣王",at("商王帝辛",2250,2200)),
        light(["fenghao"],at("西边的周日渐强盛",4000,1400)),
        highlightCore(["early-zhou-core"],"西边的周日渐强盛",4000),
        guide("西边的周渐渐强起来，一些诸侯转而归周。",at("西边的周日渐强盛",4000,1400)),
        focus("yin","bigan-weizi","person","微子离开了朝廷","多次进谏，商王没有采纳",at("微子后来离开",7900),"blocked"),
      ],
      sources:[shijiYin,shijiSong,lateCourt],
    }),
    shot({
      phase:"action",heading:"比干仍进谏，最终被处死",when:"商末 · 武王克商前",area:"殷商故地",
      map:"late-shang",lensPlaces:["yin"],lensSpan:2.6,physical_map:true,
      caption:"一位宗室的选择 · 传世文献记载",
      lead:"微子离开了朝廷，比干留下来继续劝谏。",
      stageBeats:[
        beat("bigan-remonstrance","比干进谏","劝阻商王"),
        beat("bigan-executed","比干身死","《史记》记下结局"),
        beat("bigan-analects","《论语》","并记微子、箕子和比干"),
      ],
      spoken:[
        speak("比干继续直言进谏。《史记·宋微子世家》写他担心，君主有过，臣下若不劝阻，百姓就要承受后果。"),
        speak("帝辛没有听从劝告。按《史记》的记载，比干被商王处死。","resolution"),
        speak("《论语》把微子、箕子和比干一起记了下来。"),
        speak(quote.text,"quote"),
      ],
      quote,
      noteText:"《史记》写下了比干进谏的理由。殷末王都地望另有说法，图上以殷墟标示晚商都城遗址。",
      actions:[
        focus("yin","bigan-remonstrance","official","比干继续进谏","《史记》记他担心百姓受害"),
        {type:"evidence",place:"yin",symbol:"person",label:"比干进谏",...at("直言进谏",1300),until:"被商王处死",untilAt:7500},
        {type:"shade",opacity:.33,...at("被商王处死",7500,450)},
        focus("yin","bigan-executed","official","比干被处死","结局见《史记》",at("被商王处死",7500,450),"blocked"),
        guide("殷都用来定位商末朝廷。比干的结局见《史记》。",at("被商王处死",7500,450)),
        {type:"float",beat:"bigan-analects",voice:true,cueKind:"quote",fallback:12400},
      ],
      sources:[shijiSong,shijiYin,["《论语·微子》","https://zh.wikisource.org/zh-hans/論語/微子第十八"]],
    }),
    shot({
      phase:"aftermath",heading:"牧野之后，王室的重心转向丰镐",when:"约前1046年 · 商周易代",area:"丰镐 · 牧野（约位）",
      map:"late-shang",next_map:"zhou-west",cutCue:"图上换到西周",cutAfter:8250,
      caption:"晚商与先周核心 · 箭头示东进方向",
      afterCaption:"约前950年例 · 西周王室和封国核心",
      lead:"从西边的丰镐沿虚线向东，看到牧野一带。",places:campaign,
      stageBeats:[
        beat("bigan-eastward","周师东进","大致方向"),
        beat("bigan-muye","牧野","商军战败 · 区域约位"),
        beat("bigan-zhou-capital","丰镐","西周王室都邑"),
      ],
      lensPlaces:["fenghao","muye"],lensSpan:4.75,
      spoken:[
        speak("后来，周武王率军东进。商军在牧野战败，商朝灭亡。","resolution"),
        speak("牧野的确切地点有不同说法，图上标在今河南新乡一带。","context"),
        speak("图上换到西周。把目光收回西边的丰镐，这一带是西周王室的主要都邑。"),
      ],
      actions:[
        light(["fenghao","muye"]),
        {type:"route",beat:"bigan-eastward",paths:[["fenghao","muye"]],approximate:true,arrow:true,tone:"march",
          traveler:"garrison",travelMs:2200,...at("率军东进",1050,500),until:"图上换到西周",untilAt:8250},
        focus("muye","bigan-muye","pass","牧野 · 商军战败","今新乡一带，确切地望有异说",at("在牧野战败",3000,500)),
        guide("牧野在图上是约位，可点「牧野」查看依据。",at("牧野的确切地点",6100)),
        focus("fenghao","bigan-zhou-capital","fort","西周 · 丰镐","王室的主要都邑",at("西边的丰镐",9700,450),"geography"),
        guide("换到西周图，王室的中心转到西边的丰镐。",at("图上换到西周",8250)),
      ],
      sources:[shijiYin,shijiZhou,sites[1],battlefield],
    }),
    shot({
      phase:"aftermath",heading:"谁把比干的名字刻进石头",when:"北魏494年 · 北宋1090年",area:"今河南卫辉",
      map:"today",physical_map:true,lensPlaces:["yin","weihui"],lensSpan:2.15,
      caption:"卫辉比干庙 · 图标为石碑示意",
      lead:"图上从晚商都城遗址转到今天的卫辉比干庙。",places:memorial,
      stageBeats:[
        beat("bigan-wei-inscription","494年","北魏作吊文、立碑"),
        beat("bigan-song-recut","1090年","北宋据拓本重刻"),
        beat("bigan-present-memorial","今天","卫辉比干庙"),
      ],
      spoken:[
        speak("到了公元四百九十四年，北魏孝文帝经过比干墓。《魏书》记他写了吊文，立碑刻下来。","memory"),
        speak("原碑后来毁了。公元一千零九十年，北宋的吴处厚依据留下的拓本，重新刻了这块碑。","memory"),
        speak("重刻的碑今天还在河南卫辉的比干庙。史书里的人，有了可以去找的地方。","memory"),
      ],
      actions:[
        light(["yin"],{state:"dim"}),
        light(["weihui"]),
        focus("weihui","bigan-wei-inscription","stele","北魏孝文帝立碑","494年 · 亲作吊文",at("写了吊文",4100)),
        focus("weihui","bigan-song-recut","stele","北宋吴处厚重刻","1090年 · 据留存拓本",at("北宋的吴处厚",8000,700),"message"),
        focus("weihui","bigan-present-memorial","stele","今 · 卫辉比干庙","庙中保存北宋重刻的碑",at("还在河南卫辉",13000,550),"geography"),
        guide("今天在卫辉能看到的是北宋重刻的碑。",at("还在河南卫辉",13000,550)),
      ],
      sources:[["《魏书·高祖纪下》","https://zh.wikisource.org/zh-hans/魏書/卷7下"],
        inscription,
        ["卫辉市委统战部 · 比干庙古碑","https://xx.rootinhenan.gov.cn/sitesources/xx/page_pc/gqwh/article447d197f6f8646bfaf834c9d4df1d08d.html"]],
    }),
  ].map((frame,originalOrder)=>({...frame,originalOrder}));
}

export function biganHandoff() {
  return shot({
    phase:"aftermath",heading:"从丰镐到洛邑，进入列国的故事",when:"西周至东周 · 前770年前后",area:"丰镐 · 洛邑",
    eraLabel:"西周、东周",
    map:"zhou-west",next_map:"zhou",cutCue:"东迁到洛邑",cutOffset:850,cutAfter:8500,
    lensPlaces:["fenghao","luoyi"],lensSpan:4.75,
    caption:"西周核心分布 · 丰镐与洛邑",
    afterCaption:"春秋核心分布 · 东迁线路示意",
    lead:"回到时间主线，沿着王室东迁的方向看洛邑。",places:relocation,
    stageBeats:[
      beat("bigan-return-to-zhou","西周 · 丰镐","回到历史地图"),
      beat("bigan-luoyi","东周 · 洛邑","周王室东迁"),
      beat("bigan-next-story","下一篇 · 伍子胥","进入列国之间"),
    ],
    spoken:[
      speak("比干生前没能劝动商王。他的名字，先被写进书，后来又被刻上碑。","resolution"),
      speak("回到历史地图。周王室以丰镐为中心，后来又东迁到洛邑。","context"),
      speak("列国争强的时候，也有一个臣子劝不动自己的国君。下一篇，从吴国的伍子胥讲起。"),
    ],
    actions:[
      {type:"light",beat:"bigan-return-to-zhou",places:["fenghao","luoyi"]},
      {type:"route",paths:[["fenghao","luoyi"]],approximate:true,arrow:true,tone:"dispatch",traveler:"party",travelMs:1750,
        ...at("东迁到洛邑",8500,250)},
      focus("luoyi","bigan-luoyi","fort","王室东迁 · 洛邑","前770年以后进入东周",at("东迁到洛邑",8500,1100),"geography"),
      guide("丰镐在西，洛邑在东。接下来进入列国的故事。",at("东迁到洛邑",8500,1100)),
      {type:"note",beat:"bigan-next-story",text:"下一篇 · 吴国的伍子胥",...at("下一篇，从吴国",13300)},
    ],
    sources:[shijiZhou],
  });
}
