export const wuZixuId = "emotion-hero-wu-zixu";

const wuAccount = ["《史记·吴太伯世家》", "https://zh.wikisource.org/zh-hans/史記/卷031"];
const zhouAccount = ["《史记·周本纪》", "https://zh.wikisource.org/zh-hans/史記/卷004"];
const wuLife = ["《史记·伍子胥列传》", "https://zh.wikisource.org/zh-hans/史記/卷066"];
const yueAccount = ["《史记·越王句践世家》", "https://zh.wikisource.org/zh-hans/史記/卷041"];
const zuo = year => ["《左传·哀公" + year + "》", "https://zh.wikisource.org/zh-hans/春秋左氏傳/哀公#哀公" + year];
const suzhou = ["苏州市地方志 · 苏州地名与胥门", "https://dfzb.suzhou.gov.cn/dfzb/szdq/202108/85d2d83575e04fd59a751e25d133dfa6.shtml"];
const duanwu = ["苏州市文广旅局 · 苏州端午习俗", "https://wglj.suzhou.gov.cn/szwhgdhlyj/wlyw/202606/0c4170a90f5a4e81b7f8eac80ccceda4.shtml"];
const kuaiji = ["《读史方舆纪要》卷八十九 · 绍兴府会稽山", "https://zh.wikisource.org/zh-hans/讀史方輿紀要/卷八十九"];
const linzi = ["淄博市文化和旅游局 · 临淄齐国故城", "https://wh.zibo.gov.cn/gongkai/channel_c_5f9fa491ab327f36e4c13060_n_1605682617.5863/doc_61809ee55c0edc1bd8c002b7.html"];

// Present-day reference points. The paths connect regions mentioned in the
// accounts. They do not reconstruct ancient roads, gates or troop positions.
const scene = {places:{
  luoyi:{name:"洛邑",coords:[112.45,34.66]},
  jin:{name:"新田",coords:[111.33,35.61]},
  chu:{name:"江汉一带",coords:[112.22,30.61]},
  taihu:{name:"太湖",coords:[120.17,31.24]},
  wu:{name:"吴都",coords:[120.607,31.294]},
  yue:{name:"会稽山一带",coords:[120.61,29.99]},
  qi:{name:"齐都临淄",coords:[118.32,36.86]},
  huangchi:{name:"黄池 · 封丘一带",coords:[114.42,34.98]},
  xumen:{name:"今苏州胥门",coords:[120.607,31.294]},
}};

const bounds = [111.6,27.1,126.4,39.9];
const context = [115.95,31.28,.67];
const south = [120.15,31.18,1.65];
const north = [119.35,33.46,1.13];
const bothFronts = [119.48,32.45,1.045];
const huangchiAndWu = [118.45,33.15,1.03];
const references = [
  {place:"luoyi",name:"周 · 洛邑",tone:"court"},
  {place:"jin",name:"晋 · 新田",tone:"context"},
  {place:"chu",name:"楚 · 江汉",tone:"context"},
  {place:"qi",name:"齐 · 临淄",tone:"context"},
  {place:"wu",name:"吴 · 吴都",tone:"wu"},
  {place:"yue",name:"越 · 会稽",tone:"yue"},
];
const contextMap = {references,region:[109.8,27.5,123.6,38.7]};
const places = [
  {label:"吴都",title:"吴都 · 今苏州一带",description:"吴都在太湖东边。夫差在这里作出议和与赐死的决定，伍子胥出使后也回到吴国。",source:wuLife},
  {label:"会稽",title:"会稽山 · 今绍兴一带",description:"吴胜后，勾践带余兵退守会稽，托伯嚭向吴求和。图上标的是山地范围。",source:kuaiji},
  {label:"临淄",title:"齐都临淄 · 今淄博一带",description:"临淄用来指示齐国的方向。伍子胥把儿子托给齐国鲍氏，鲍氏当时的确切居处未详。",source:wuLife},
  {label:"黄池",title:"黄池 · 今封丘一带",description:"前482年，夫差北赴黄池会盟，越军趁吴王在外攻吴。图上是区域约位。",source:wuAccount},
];

const cue = (text, fallback, cueOffset=0) => ({cue:text,fallback,cueOffset});
const speak = (text, kind="narration") => ({text,kind});
const beat = (beat,title,detail) => ({beat,title,detail});
const light = (place,timing={},options={}) => ({type:"light",places:[place],...timing,...options});
const focus = (place,beat,symbol,title,detail,timing={},tone="geography") =>
  ({type:"focus",place,beat,symbol,title,detail,tone,...timing});
const route = (from,to,tone,traveler,travelMs,timing,options={}) =>
  ({type:"route",paths:[[from,to]],tone,traveler,travelMs,approximate:true,arrow:true,...timing,...options});
const sign = (place,symbol,label,timing,options={}) =>
  ({type:"evidence",place,symbol,label,pin:"below",...timing,...options});
const guide = (guidance, timing, view) => ({type:"guidance",guidance,view,...timing});
const orient = (places, beat, timing={}) => ({type:"orientation",places,beat,...timing});

function shot({phase,heading,when,area,spoken,view=south,lead,eraLabel="春秋末", ...visual}) {
  return {
    phase,heading,orientation:{when,area,eraLabel},spoken,scene,showStoryMarkers:false,
    map:"zhou",physical_map:true,roomForEraRail:true,speechPacing:"continuous",contextMap,
    regionalCamera:{id:wuZixuId,bounds,start:view},mapGuide:{opening:lead,places},
    narration:spoken.map(line=>line.text).join(""),
    time:spoken.reduce((duration,line)=>duration+[...line.text].length*235+400,850),
    ...visual,
  };
}

export function wuZixuEpisode() {
  return [
    shot({
      phase:"opening",heading:"从春秋列国的格局，看吴越的位置",when:"东周 · 春秋晚期",area:"中原 · 江汉 · 长江下游",
      eraLabel:"东周·春秋",
      inlinePlayback:true,
      view:context,lead:"周王室在洛邑，诸侯各有自己的政治中心。",
      lensPlaces:["wu","yue"],lensSpan:2.9,
      caption:"约前500年 · 色块示意列国核心",
      stageBeats:[beat("wu-era","周王室","洛邑"),beat("wu-states","列国并立","晋、齐与楚"),beat("wu-capital","东南吴越","太湖到会稽")],
      spoken:[
        speak("先看春秋晚期。周王室还在洛邑，但号令各国的力量已经弱了，诸侯各据一方。","context"),
        speak("从黄河流域看，晋在汾水一带，齐在东边的临淄。往南到长江中游，就是楚活动的江汉平原。","context"),
        speak("再往东，到长江下游。吴、越在这里相邻。吴王向北争强，身后还有越国。这就是伍子胥要劝他的局面。","context"),
        speak("先看太湖东边。吴国的都城，在今天的苏州一带。","context"),
        speak("再往南看，今天浙江绍兴有会稽山。越国战败后，勾践就退到了这一带。","context"),
        speak("伍子胥本是楚国人，避祸逃到吴国，后来受吴王阖闾重用。","context"),
      ],
      actions:[
        orient(["luoyi"],"wu-era",cue("先看春秋晚期",0)),
        orient(["jin","qi"],"wu-states",cue("从黄河流域看",7400,1100)),
        orient(["chu"],null,cue("从黄河流域看",11800,5000)),
        guide("黄河流域有晋、齐，长江中游有楚。",cue("从黄河流域看",7400)),
        orient(["wu","yue"],"wu-capital",cue("到长江下游",16600,1600)),
        guide("吴向北面对齐，南边紧邻越。",cue("到长江下游",15000)),
        guide("顺着太湖往东找吴都，再沿地图往南找会稽。",cue("先看太湖",23800),south),
        {type:"note",text:"吴越故事 · 太湖与会稽",...cue("先看太湖",23800)},
        light("taihu",cue("先看太湖",23800,950),{symbol:"water"}),
        light("wu",cue("先看太湖",23800,1150)),
        focus("wu","wu-capital","fort","吴都 · 太湖东边","今江苏苏州一带",cue("先看太湖",23800,1250)),
        light("yue",cue("再往南看",28200)),
        guide("会稽是勾践战败后退守的地方。",cue("再往南看",28200)),
        focus("yue","wu-capital","pass","会稽山一带","越军败后退守 · 今绍兴",cue("再往南看",28200)),
        focus("wu","wu-identity","official","伍子胥到了吴国","受吴王阖闾重用",cue("伍子胥本是楚国人",34500),"ink"),
        guide("从楚到吴，伍子胥受到阖闾重用。",cue("伍子胥本是楚国人",34500)),
      ],
      sources:[zhouAccount,wuLife,wuAccount,suzhou,kuaiji],
    }),
    shot({
      phase:"action",heading:"吴胜之后，夫差答应议和",when:"前496—前494年",area:"吴都 · 会稽",
      lensPlaces:["wu","yue"],lensSpan:2.9,
      caption:"交战与求和方向示意 · 会稽标退守区域",
      lead:"阖闾死后，儿子夫差继位。",
      stageBeats:[beat("wu-succession","夫差继位","阖闾伤重而死"),beat("yue-defeat","越退会稽","前494年"),beat("wu-truce","吴越议和","伍子胥劝阻")],
      spoken:[
        speak("阖闾与越国交战，受伤后去世，儿子夫差继位。"),
        speak("前四百九十四年，夫差击败越军。"),
        speak("勾践带着剩下的兵退到会稽，托吴臣伯嚭求和。"),
        speak("伍子胥劝夫差别就此罢兵，夫差还是答应了议和。","resolution"),
      ],
      actions:[
        light("taihu",cue("阖闾与越国",0),{symbol:"water"}),
        light("wu",cue("阖闾与越国",0)),light("yue",cue("阖闾与越国",0),{state:"dim"}),
        focus("wu","wu-succession","fort","吴王夫差继位","阖闾在与越交战后伤重而死",cue("阖闾与越国",0),"ink"),
        route("wu","yue","march","garrison",2150,cue("夫差击败越军",4800,1300),
          {beat:"yue-defeat",until:"伍子胥劝夫差",untilAt:13500,compact:true}),
        focus("yue","yue-defeat","pass","勾践退到会稽","越军战败后据此退守",cue("勾践带着",8800),"blocked"),
        guide("越军退到会稽，求和的消息送往吴国。",cue("勾践带着",8800)),
        route("yue","wu","dispatch","letter",1500,cue("勾践带着",8800,2900),{compact:true}),
        sign("wu","letter","经伯嚭求和",cue("勾践带着",8800,3000),{pin:"above"}),
        focus("wu","wu-truce","letter","夫差应允议和","越国经吴臣伯嚭求和",cue("伍子胥劝夫差",13500,1900),"message"),
        guide("伍子胥劝阻，夫差仍答应了议和。",cue("伍子胥劝夫差",13500,1900)),
      ],
      sources:[zuo("元年"),wuAccount],
    }),
    shot({
      phase:"action",heading:"夫差想北上，伍子胥看向南边",when:"春秋晚期 · 吴再图伐齐",area:"临淄 · 吴都 · 会稽",
      lensPlaces:["qi","wu","yue"],lensSpan:7.5,
      view:north,lead:"夫差把目光投向北边的齐国。",
      caption:"蓝虚线示北进方向 · 南边的会稽仍在图中",
      stageBeats:[beat("wu-plan-qi","北上攻齐","夫差争强"),beat("wu-worry-yue","南边的越","伍子胥眼中的隐患")],
      spoken:[
        speak("议和以后，夫差还想北上攻齐。","context"),
        speak("看吴都往北，齐都临淄在今天的山东淄博一带。","context"),
        speak("伍子胥担心的却是南边。史书说，勾践探望病人，慰问丧家，正在重新聚拢人心。"),
        speak("吴国向北用兵时，越国就在身边。两个人眼里最紧迫的事，始终不一样。"),
      ],
      actions:[
        light("wu",cue("议和以后",0)),
        route("wu","qi","planned","direction",2600,cue("议和以后",0,900),{beat:"wu-plan-qi"}),
        light("qi",cue("看吴都往北",4400)),
        focus("qi","wu-plan-qi","fort","向北 · 齐都临淄","今山东淄博临淄一带",cue("看吴都往北",4400),"ink"),
        light("yue",cue("伍子胥担心",8300)),
        focus("yue","wu-worry-yue","resident","向南 · 身边的越国","勾践问疾吊丧，重新聚拢人心",cue("伍子胥担心",8300),"blocked"),
        guide("夫差向北争强，伍子胥担心身边的越国。",cue("伍子胥担心",8300),bothFronts),
      ],
      sources:[wuLife,wuAccount,zuo("十一年"),linzi],
    }),
    shot({
      phase:"action",heading:"儿子留在齐国，他自己回吴",when:"前484年 · 鲁哀公十一年",area:"吴都 · 齐都临淄方向",
      lensPlaces:["wu","qi"],lensSpan:7.1,
      view:north,lead:"从吴都向北，伍子胥奉命出使齐国。",
      caption:"蓝线向北出使 · 绿线返回吴国 · 走向示意",
      stageBeats:[beat("wu-embassy","出使齐国","从吴向北"),beat("wu-child","托子鲍氏","在齐落脚"),beat("wu-return","伍子胥返吴","本人回去复命")],
      spoken:[
        speak("前四百八十四年，夫差派伍子胥出使齐国。"),
        speak("到了齐国，伍子胥把自己的儿子托给鲍氏。"),
        speak("孩子留在齐国。伍子胥回到吴国复命。","resolution"),
      ],
      actions:[
        light("wu",cue("前四百八十四年",0)),
        route("wu","qi","dispatch","official",2200,cue("派伍子胥出使",0,1450),{beat:"wu-embassy",until:"孩子留在齐国",untilAt:9600,arc:true,lift:22}),
        light("qi",cue("到了齐国",4600)),
        focus("qi","wu-child","house","把儿子托给齐国鲍氏","临淄是齐都，鲍氏居处未详",cue("到了齐国",4600),"message"),
        sign("qi","house","儿子留齐",cue("孩子留在齐国",9600),{pin:"above"}),
        guide("人分两路：儿子留齐，伍子胥独自返吴。",cue("孩子留在齐国",9600),bothFronts),
        route("qi","wu","supply","official",1850,cue("孩子留在齐国",9600,1380),{beat:"wu-return",arc:true,lift:-24}),
        focus("wu","wu-return","official","伍子胥回吴复命","儿子仍留在齐国",cue("孩子留在齐国",9600,2350),"ink"),
      ],
      sources:[zuo("十一年"),wuLife],
    }),
    shot({
      phase:"action",heading:"国事之争，变成对臣子的怀疑",when:"前484年 · 伍子胥之死",area:"吴都 · 今苏州一带",
      lensPlaces:["wu"],lensSpan:1.75,
      lead:"《史记》记伯嚭借托子一事向夫差进言。",
      caption:"图上以吴都约位 · 东门遗言见《史记》",
      stageBeats:[beat("wu-doubt","伯嚭进言","托子成了疑心"),beat("wu-last-order","夫差赐死","伍子胥未能再劝")],
      spoken:[
        speak("《史记》说，伯嚭拿托子的事向夫差进言。夫差开始怀疑，伍子胥还愿不愿为吴国效力。"),
        speak("夫差派人赐剑，让伍子胥自尽。","resolution"),
        speak("《史记》记他临死还想看越兵进吴国的东门。《左传》另记了他预料吴国将衰的说法。"),
      ],
      actions:[
        light("wu",cue("伯嚭拿托子",0)),
        focus("wu","wu-doubt","letter","托子被当成了背离吴国","《史记》记伯嚭借此进言",cue("伯嚭拿托子",0),"message"),
        {type:"shade",opacity:.27,...cue("夫差派人赐剑",7800)},
        focus("wu","wu-last-order","official","夫差赐死伍子胥","前484年 · 吴都一带",cue("夫差派人赐剑",7800),"blocked"),
        guide("赐死前，伍子胥仍惦记南边的越国。",cue("夫差派人赐剑",7800)),
      ],
      sources:[wuLife,zuo("十一年")],
    }),
    shot({
      phase:"aftermath",heading:"夫差仍北上，越军从南边来",when:"前482—前473年",area:"黄池 · 吴都 · 越地",
      lensPlaces:["huangchi","wu","yue"],lensSpan:7.4,
      view:huangchiAndWu,lead:"吴王北赴黄池，勾践从南边攻吴。",
      caption:"蓝线 · 夫差赴会盟　朱线 · 越军进吴",
      stageBeats:[beat("wu-alliance","前482年","夫差赴黄池会盟"),beat("yue-attacks","越军进吴","趁吴王在外"),beat("wu-falls","前473年","越灭吴")],
      spoken:[
        speak("伍子胥死后两年，夫差北上到黄池会盟。","context"),
        speak("勾践趁吴王在外，从南边发兵攻吴。"),
        speak("那一次吴国还撑了下来，此后两国继续交战。"),
        speak("到了前四百七十三年，越国灭了吴。","resolution"),
      ],
      actions:[
        light("wu",cue("伍子胥死后两年",0)),
        light("huangchi",cue("伍子胥死后两年",0,1800)),
        route("wu","huangchi","dispatch","rider",2250,cue("伍子胥死后两年",0,900),{beat:"wu-alliance"}),
        focus("huangchi","wu-alliance","fort","夫差北赴黄池","今河南封丘一带 · 约位",cue("伍子胥死后两年",0,2700)),
        light("yue",cue("勾践趁吴王在外",5400)),
        route("yue","wu","yue","garrison",2000,cue("勾践趁吴王在外",5400,980),{beat:"yue-attacks"}),
        focus("wu","yue-attacks","fort","越军趁吴王在外进兵","吴国当年尚未灭亡",cue("勾践趁吴王在外",5400,2350),"blocked"),
        guide("那次进兵之后，吴越继续交战。",cue("那一次吴国",10300),south),
        {type:"shade",opacity:.22,...cue("到了前四百七十三年",15700,1250)},
        focus("wu","wu-falls","fort","前473年 · 越灭吴","吴越又交战多年",cue("到了前四百七十三年",15700,1250),"blocked"),
        guide("前473年，越灭吴。",cue("到了前四百七十三年",15700,1250)),
      ],
      sources:[wuAccount,yueAccount,zuo("十三年"),
        ["《春秋释例·土地名》 · 黄池在封丘县","https://wk.100ke.info/zh-hans/春秋釋例_(四庫全書本)/卷07"]],
    }),
    shot({
      phase:"aftermath",heading:"吴人后来怎样记住他",when:"后世 · 今日苏州",area:"苏州胥门一带",
      lensPlaces:["xumen"],lensSpan:1.75,lead:"仍在苏州这一带，找后人留下的纪念。",
      relatedStories:[{id:"emotion-v3-yurang-houying",label:"接着看 · 豫让、侯嬴与朱亥"}],
      caption:"胥门是今天的寻迹点 · 史书没有留下当时江边祠址的坐标",
      stageBeats:[beat("wu-river-shrine","吴人为他立祠","见《史记》"),beat("wu-duanwu","苏州端午","今日仍有纪念")],
      spoken:[
        speak("《史记》记吴人在江边为伍子胥立祠。今天到苏州，还能在胥门一带找到他的名字。","memory"),
        speak("苏州的端午习俗里，也有人纪念伍子胥。从吴越这段往后走，我们去看晋阳。那里原来只有一个晋国，后来分出了韩、赵、魏。","memory"),
      ],
      actions:[
        light("xumen",cue("吴人在江边",0)),
        focus("xumen","wu-river-shrine","stele","吴人在江边为他立祠","《史记》记立祠，今日以胥门寻迹",cue("吴人在江边",0),"memory"),
        focus("xumen","wu-duanwu","boat","苏州端午仍纪念伍子胥","今苏州地方习俗",cue("苏州的端午",7600),"memory"),
        guide("从胥门到端午习俗，苏州仍记得伍子胥。",cue("苏州的端午",7600)),
      ],
      sources:[wuLife,suzhou,duanwu],
    }),
  ].map((frame,originalOrder)=>({...frame,originalOrder}));
}
