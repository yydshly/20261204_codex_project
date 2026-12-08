import {earlyPolities,highlightCore} from "./early-polities.mjs";
import {zhaoWangId,zhaoWangTitle} from "./zhou-zhaowang-episode.mjs";

export const boyiId = "emotion-v4-boyi-shuqi";
export const boyiTitle = "伯夷与叔齐";

const shiji = ["《史记·伯夷列传》","https://zh.wikisource.org/zh-hans/史記/卷061"];
const analects = ["《论语·微子》","https://zh.wikisource.org/zh-hans/論語/微子第十八"];
const guzhu = ["中国社会科学网 · 孤竹国的遗产","https://www.cssn.cn/kgxc/kgxc_kgsb/202210/t20221031_5557335.shtml"];
const lulong = ["秦皇岛市文物管理处 · 卢龙商代遗址发掘结果","https://www.chinanews.com/cul/2013/09-27/5332449.shtml"];
const shouyang = ["《御定渊鉴类函》卷二十八 · 首阳山","https://zh.wikisource.org/zh-hans/御定渊鑑類函_(四庫全書本)/卷028"];
const muye = ["苏德荣 ·《谈牧野大战的战场地望》","https://hnsk.cbpt.cnki.net/portal/journal/portal/client/paper/e451a8d70da8e89d2bd5d3a9c5d074d4"];

const scene = {places:{
  guzhu:{name:"孤竹国 · 冀辽交界一带",coords:[119.1,40.4],precision:"region"},
  zhou:{name:"周地 · 今关中",coords:[108.73,34.23]},
  yin:{name:"殷都 · 今安阳",coords:[114.31,36.12]},
  muye:{name:"牧野 · 今新乡一带",coords:[113.96,35.33],precision:"region"},
  yongji:{name:"首阳山一说 · 今山西永济",coords:[110.447,34.866],precision:"region"},
  yanshi:{name:"首阳山另说 · 今河南偃师",coords:[112.72,34.75],precision:"region"},
}};

const guides = {
  guzhu:{label:"孤竹国",title:"孤竹国 · 冀辽交界一带",description:"孤竹是古国名，孤竹君指这个国家的国君，也是伯夷和叔齐的父亲。河北卢龙是孤竹文化的中心之一，辽西出土过带孤竹铭文的青铜器。都城确址待考。",source:guzhu},
  zhou:{label:"周地",title:"周人所在的关中",description:"采用丰镐一带作关中方位参照。《史记》记二人投奔西伯，未留下他们逐日经过的地点。",source:shiji},
  yin:{label:"殷都",title:"殷墟 · 晚商王都遗址",description:"今河南安阳，洹河两岸。与关中对照，可看出周军东进的大方向。",source:["联合国教科文组织 · 殷墟","https://whc.unesco.org/en/list/1114"]},
  muye:{label:"牧野",title:"牧野 · 今新乡一带",description:"图点用来指认牧野之战的大致区域；兄弟拦马劝阻地点未详。",source:muye},
  yongji:{label:"永济一说",title:"山西永济一带 · 河东蒲坂说",description:"马融等人把首阳山指向古蒲坂一带。这是后世地望的一说。",source:shouyang},
  yanshi:{label:"偃师一说",title:"河南偃师一带 · 洛阳东南说",description:"高诱等人把首阳山指向洛阳东南，后出地志也记录了偃师一说。",source:shouyang},
};

const speak = (text,kind="narration") => ({text,kind});
const light = (places,cue,fallback=0) => ({type:"light",places,cue,fallback});
const stage = (beat,title,detail) => ({beat,title,detail});
const focus = (place,beat,symbol,title,detail,cue,fallback=0,tone="ink") =>
  ({type:"focus",place,beat,symbol,title,detail,cue,fallback,tone});

function shot({phase,heading,when,area,sites,opening,spoken,sources,...visual}) {
  return {
    phase,heading,orientation:{when,area,eraLabel:"商周之际"},
    scene,spoken,sources,showStoryMarkers:false,roomForEraRail:true,shortSubtitles:true,
    lensPlaces:sites,mapGuide:{opening,places:sites.map(id=>guides[id])},
    narration:spoken.filter(({kind})=>kind!=="quote").map(({text})=>text).join(""),
    time:spoken.reduce((ms,{text})=>ms+text.length*220+380,800),
    ...visual,
    ...earlyPolities(visual.map,{nextMap:visual.next_map,showGuzhu:true}),
  };
}

export function boyiEpisode(quote) {
  return [
    shot({
      phase:"opening",heading:"孤竹是什么地方？兄弟俩是谁？",when:"晚商 · 商周易代前",area:"周地 · 殷都 · 孤竹国",
      map:"late-shang",sites:["yin","zhou","guzhu"],lensSpan:10.5,mobileLensAnchor:.38,inlinePlayback:true,
      caption:"晚商与先周核心 · 孤竹只标约域",
      opening:"关中在西，殷都在中，孤竹国在东北。",
      spoken:[
        speak("刚才看过比干和殷都。殷都在今天的河南安阳，是晚商的王都。往西到关中，是周人所在的地方。","context"),
        speak("再从殷都往东北看，今天河北东北部到辽宁西部一带，有个古国叫孤竹。它有自己的国君，也和商王室有往来。","context"),
        speak("《史记》说，伯夷是哥哥，叔齐是弟弟。他们的父亲就是这个国家的国君，书里称他为孤竹君。"),
        speak("父亲原想让弟弟叔齐接位。可父亲一去世，叔齐就把这个位子让给了哥哥。"),
      ],
      stageBeats:[
        stage("boyi-yin","商与周","殷都和关中"),
        stage("boyi-guzhu","东北 · 孤竹国","兄弟俩的故乡"),
        stage("boyi-brothers","父子是谁","国君与两个儿子"),
        stage("boyi-succession","父亲想立谁","弟弟叔齐"),
      ],
      actions:[
        highlightCore(["late-shang-core"]),
        light(["yin"]),
        focus("yin","boyi-yin","fort","殷都 · 晚商王都","今河南安阳"),
        light(["zhou"],"往西到关中",4800),
        highlightCore(["early-zhou-core"],"往西到关中",4800),
        focus("zhou","boyi-yin","fort","周地 · 在殷都西边","今关中", "往西到关中",4800,"geography"),
        light(["guzhu"],"有个古国叫孤竹",12500),
        highlightCore(["guzhu-region"],"有个古国叫孤竹",12500),
        focus("guzhu","boyi-guzhu","survey","孤竹国 · 在殷都东北","与商王室有往来","有个古国叫孤竹",12500,"geography"),
        focus("guzhu","boyi-brothers","person","伯夷是哥哥，叔齐是弟弟","父亲是孤竹国的国君","伯夷是哥哥",19300),
        focus("guzhu","boyi-succession","person","父亲原想让叔齐继位","父亲去世后，叔齐让给哥哥","原想让弟弟叔齐接位",27000),
      ],sources:[shiji,guzhu,lulong],
    }),
    shot({
      phase:"action",heading:"叔齐让位，伯夷为何先走？",when:"商末 · 周文王去世前后",area:"孤竹国 → 周地",
      map:"late-shang",sites:["guzhu","zhou"],lensSpan:10.5,mobileLensAnchor:.33,
      caption:"虚线表示投周方向 · 途中经行不详",
      opening:"兄弟先后离开孤竹国，往西南投奔周人。",
      spoken:[
        speak("叔齐让位给哥哥，伯夷却觉得，父亲原来指定的是叔齐，自己接位就是违背父亲的意思，于是先离开了。"),
        speak("叔齐也不肯接位，随后离开。孤竹人便另立了国君。"),
        speak("兄弟俩听说周文王善待老人，就往西南投奔周人。虚线只表示方向，他们具体经过哪里，书里没记。"),
        speak("等他们到了，周文王已经去世。接掌周人的是他的儿子周武王，正准备向东攻打商朝。"),
      ],
      noteText:"《史记》交代了伯夷为什么不肯继位。孤竹君为什么属意叔齐，叔齐为什么把君位相让，文中没有说明。",
      stageBeats:[
        stage("boyi-leave","伯夷先走","遵从父命"),
        stage("boyi-other-ruler","叔齐也走","孤竹另立国君"),
        stage("boyi-head-west","往西南","投奔周文王"),
        stage("boyi-arrive","抵达周地","文王已去世"),
      ],
      actions:[
        light(["guzhu","zhou"]),
        highlightCore(["guzhu-region","early-zhou-core"],"往西南投奔",16700),
        focus("guzhu","boyi-leave","person","伯夷先离开孤竹国","父亲原先指定叔齐","于是先离开了",8600),
        focus("guzhu","boyi-other-ruler","person","叔齐也离开孤竹国","国人另立国君","叔齐也不肯接位",11000),
        {type:"focus-clear",cue:"往西南投奔",fallback:16700},
        {type:"route",beat:"boyi-head-west",paths:[["guzhu","zhou"]],approximate:true,arrow:true,tone:"return",
          direction:"西南 · 投周",traveler:"party",travelMs:3200,cue:"往西南投奔",fallback:16700},
        focus("zhou","boyi-arrive","fort","周文王已去世","他的儿子武王正准备攻商","等他们到了",23600,"geography"),
      ],sources:[shiji,guzhu],
    }),
    shot({
      phase:"action",heading:"他们拦住武王，周军继续往东",when:"约前1046年 · 武王克商",area:"周地 → 牧野",
      map:"late-shang",sites:["zhou","muye","yin"],lensSpan:6,
      caption:"进军方向示意 · 劝阻地点不详",
      opening:"周军东进。图用周地和牧野交代方向，劝阻的地点未详。",
      spoken:[
        speak("兄弟俩原先是来投奔文王的，如今武王却要兴兵攻商。《史记》说，两人拦住了武王的马。"),
        speak("他们问，父亲周文王还没安葬，为什么就要出兵？在他们看来，武王本是商王的臣下，怎么能动兵去打自己的君主？"),
        speak("武王身边的人想动武，姜太公出面，把兄弟二人带离了队伍。周军仍向东走，在牧野打败商军。"),
        speak("商亡之后，周成了新的王朝。兄弟俩还到哪里去？","resolution"),
      ],
      next_map:"zhou-west",cutCue:"周成了新的王朝",cutOffset:650,cutAfter:21500,
      afterCaption:"西周王室与封国 · 色块标示核心区域",
      stageBeats:[stage("boyi-remonstrate","拦马进谏","劝阻武王出兵"),stage("boyi-zhou-march","周军东进","向牧野方向"),stage("boyi-change","商周易代","周取代商")],
      actions:[
        light(["zhou","yin"]),
        focus("zhou","boyi-remonstrate","person","兄弟二人拦马劝阻","图点指认周地，拦马地点不详","拦住了武王的马",6500),
        {type:"focus-clear",cue:"周军仍向东走",fallback:13100},
        {type:"route",beat:"boyi-zhou-march",paths:[["zhou","muye"]],approximate:true,arrow:true,tone:"march",
          direction:"东 · 周军进发",traveler:"garrison",travelMs:2100,cue:"周军仍向东走",fallback:13100},
        light(["muye"],"在牧野打败商军",16000),
        focus("muye","boyi-change","pass","牧野 · 商军战败","今新乡一带，战场地望有异说","在牧野打败商军",16000),
      ],sources:[shiji,muye],
    }),
    shot({
      phase:"aftermath",heading:"拒食周粟，退入首阳山",when:"周克商以后",area:"永济一说 · 偃师一说",
      map:"zhou-west",sites:["yongji","yanshi"],lensSpan:4.9,mobileLensAnchor:.36,
      caption:"两点是后世的不同指认 · 退隐路线未详",
      opening:"东西两处，都是后世的指认。",
      spoken:[
        speak("《史记》说，伯夷、叔齐不愿吃周朝的粮食，于是退到首阳山，靠采薇充饥，最终饿死在那里。","resolution"),
        speak("首阳山究竟在哪里？后人有不同说法。图上西边是山西永济一带，东边是河南偃师一带，这两处都只是后来的指认。","context"),
      ],
      stageBeats:[stage("boyi-refusal","拒食周粟","《史记》所记结局"),stage("boyi-shouyang-west","西 · 永济","传统指认之一"),stage("boyi-shouyang-east","东 · 偃师","另一处传统指认")],
      actions:[
        {type:"note",beat:"boyi-refusal",text:"首阳山 · 《史记》记二人退隐、饿死",cue:"退到首阳山",fallback:4200},
        light(["yongji"],"图上西边",14000),
        focus("yongji","boyi-shouyang-west","pass","西 · 永济一带","首阳山的一种传统指认","图上西边",14000,"geography"),
        light(["yanshi"],"东边是",17700),
        focus("yanshi","boyi-shouyang-east","pass","东 · 偃师一带","另一种传统指认","东边是",17700,"geography"),
      ],sources:[shiji,shouyang],
    }),
    shot({
      phase:"aftermath",heading:"孔子留下评语，司马迁留下疑问",when:"后世的记载",area:"首阳山地望有异说",
      map:"zhou-west",sites:["yongji","yanshi"],lensSpan:5.5,
      caption:"两处仍为地望示意 · 文献所记年代晚于故事",
      opening:"同一段旧事，孔子的评语和司马迁的追问都留了下来。",
      spoken:[
        speak("《论语》记孔子称赞两兄弟，说他们守住了志向，没有屈辱自身。","memory"),
        speak(quote.text,"quote"),
        speak("司马迁把两人写进《史记》的第一篇列传。他问，肯守住自己所信的人，为什么还会挨饿而死？","memory"),
        speak("比干留在商的朝廷里，伯夷和叔齐离开了新朝。两种选择，都留在了商周易代的故事里。","resolution"),
      ],
      quote,
      relatedStories:[{id:zhaoWangId,label:"接着看 · "+zhaoWangTitle}],
      stageBeats:[stage("boyi-analects","《论语》","孔子谈两人的志向"),stage("boyi-historian","《史记》","司马迁追问两人的结局")],
      actions:[
        {type:"light",places:["yongji","yanshi"],state:"dim"},
        {type:"float",beat:"boyi-analects",voice:true,cueKind:"quote",fallback:7200},
        {type:"guidance",beat:"boyi-historian",guidance:"司马迁把《伯夷列传》放在《史记》列传的第一篇。",cue:"司马迁把两人",fallback:11600},
      ],sources:[analects,shiji,shouyang],
    }),
  ].map((frame,originalOrder)=>({...frame,originalOrder}));
}
