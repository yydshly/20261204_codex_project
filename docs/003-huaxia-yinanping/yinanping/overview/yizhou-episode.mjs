// Shared by the map overview and the standalone story. The city marker is a
// regional anchor in present-day Hami, not an identification of the old walls.
import {anxiBeitingId} from "./anxi-beiting-episode.mjs";

export const yizhouId = "emotion-fl-yuan-guangting";

const corridor = ["liangzhou","ganzhou","suzhou","guazhou","dunhuang"];
const oldRoad = ["changan","longyou",...corridor,"yizhou"];
const forts = ["yizhou","beiting","anxi"];
const label = (places, options={}) => ({type:"light",places,...options});
const route = (paths, tone, options={}) => ({type:"route",paths,tone,approximate:true,...options});
const at = (cue,cueOffset,fallback) => ({cue,cueOffset,fallback});
const focus = (place,beat,symbol,title,detail,timing={},tone="ink") => ({type:"focus",place,beat,symbol,title,detail,tone,placement:"below",...timing});
const speak = (text, kind="narration") => ({kind,text});
const yizhouHere = "伊州（今哈密一带）";
const eastward = "李嗣业带安西一部兵马东行";
const corridorSources = [
  ["甘肃省地方史志办公室《甘肃简史》· 河西各州相继失守","https://www.gsdfszw.org.cn/gsdqzl/gk/202012/P020201204577213580508.pdf#page=172"],
  ["张掖市史志办《张掖大辞典》· 河西节度使","https://www.zhangye.gov.cn/szb/dzdt/njbz/201508/t20150824_51866.html"],
];
const yuanSources = [
  ["《旧唐书》卷一八七下 · 袁光庭","https://zh.wikisource.org/zh-hant/舊唐書/卷187下#袁光庭"],
  ["《新唐书》卷一九三 · 袁光廷","https://zh.wikisource.org/zh-hans/新唐書/卷193#附_袁光廷"],
];
const liaisonSource = ["《资治通鉴》卷二二七 · 建中二年北庭、安西奏报","https://www.shidianguji.com/mid-page/7283211444672561207"];
const beitingSource = ["《唐会要》卷七三 · 安西与北庭","https://www.shidianguji.com/mid-page/7616108975536734217"];
const shazhouStudy = ["郑炳林、魏迎春《敦煌写本〈大蕃沙州敦煌郡摄节度功德颂〉研究》","https://dhxyjs.lzu.edu.cn/userfiles/files/20201013/6373821875243926724055362.pdf"];
const yizhouGuide = [
  {place:"changan",label:"长安",detail:"唐朝都城 · 今西安"},
  {place:"liangzhou",label:"河西走廊",detail:"凉州、甘州、肃州、瓜州、沙州"},
  {place:"yizhou",label:"伊州",detail:"今哈密一带 · 唐代州治区域约位"},
];
const westernGuide = [
  {place:"yizhou",label:"伊州",detail:"今哈密一带"},
  {place:"beiting",label:"北庭",detail:"天山北侧 · 今吉木萨尔一带"},
  {place:"anxi",label:"安西",detail:"都护府治龟兹 · 今库车一带"},
];

function direction(places, from, toward, portion) {
  return {coords:places[from].coords.map((value,index)=>value+(places[toward].coords[index]-value)*portion)};
}

export function editYizhou(episode, story) {
  const [,traffic,blocked,waiting,siege,dispatch] = episode;
  const places = {
    ...traffic.scene.places,
    fengxiang:{name:"凤翔",coords:[107.40,34.52]},
    liangzhou:{name:"凉州 · 今武威",coords:[102.64,37.93]},
    ganzhou:{name:"甘州 · 今张掖",coords:[100.46,38.93]},
    suzhou:{name:"肃州 · 今酒泉",coords:[98.49,39.74]},
    guazhou:{name:"瓜州（约位）",coords:[95.78,40.52]},
    tibet:{name:"吐蕃 · 青藏高原",coords:[94,33.8]},
    northPass:{name:"回纥境 · 只示北绕",coords:[99.2,47.0]},
  };
  places.yizhou = {...places.yizhou,name:"伊州（约位）"};
  places.dunhuang = {...places.dunhuang,name:"沙州（今敦煌）"};
  const outwardPaths = forts.map(id => {
    const end = id + "-outward";
    places[end] = direction(places,id,"dunhuang",id === "yizhou" ? .39 : .26);
    return [id,end];
  });
  const scene = {...traffic.scene,places};
  const edit = (shot, {title, when, area, spoken, ...visual}) => ({
    ...shot, ...visual, scene, spoken, heading:title, showStoryMarkers:false, orientation:{when,area,eraLabel:"唐 · 河西"},
    roomForEraRail:true, shortSubtitles:true, speechPacing:"continuous", inlinePlayback:true,
    time:spoken.reduce((ms,line)=>ms+[...line.text].length*235+420,1000),
    narration:spoken.filter(line=>line.kind!=="quote").map(line=>line.text).join(""),
  });
  return [
    edit(episode[0],{
      title:"常山和睢阳之外，唐还要守一条向西的路", when:"安史之乱前后 · 从天宝末年讲起", area:"长安 · 河西走廊 · 伊州",
      map:traffic.map, lensPlaces:oldRoad,
      mapGuide:{opening:"先认长安和河西，再往西找到袁光庭到任的伊州。",places:yizhouGuide},
      caption:"754年例 · 州治用区域约位", sources:[
        ...yuanSources,corridorSources[1],
        ["伊吾县人民政府 · 历史沿革","https://www.xjyiwu.gov.cn/xjyiwu/c119601/list_tt.shtml"],
      ],
      actions:[
        label(["changan","liangzhou","dunhuang"]),
        label(["yizhou"],{outline:"Tang Dynasty"}),
        focus("changan","capital","fort","长安 · 向西看河西","唐朝和西域的联系经过走廊"),
        focus("liangzhou","hexi-guard","soldier","袁光庭 · 河西戍将","在河西驻防的唐军将领",at("原是河西驻军的将领",1900,7000)),
        focus("yizhou","appointment","official","袁光庭到任","出任伊州刺史，主管一州",at("出任伊州刺史",1100,11400)),
        {type:"guidance",guidance:"伊州在今哈密一带。史书没有记下他的赴任路线。",view:[94.0,42.55,3.5],...at("今天的新疆哈密",1050,15600)},
        focus("yizhou","modern-hami","fort","今 · 新疆哈密一带","唐伊州州治只标区域位置",at("今天的新疆哈密",1700,15600),"geography"),
      ],
      spoken:[
        speak("上一段在常山和睢阳。沿黄河往西回到长安，唐朝和西域之间，还有一条必须靠军镇维持的路。","context"),
        speak("把时间拨回天宝末年。袁光庭原是河西驻军的将领。"),
        speak("他后来出任伊州刺史，也就是主持一州事务的官员。"),
        speak("伊州在今天的新疆哈密一带。他从哪一处驻地出发，史书没有记下来。"),
      ],
    }),
    edit(traffic,{
      title:"他要守的城，在河西通道的西头", when:"安史之乱前", area:"长安 · 河西 · 沙州 · 伊州",
      caption:"青绿箭头 · 唐代通道走向示意", lensPlaces:oldRoad, physical_map:true,
      mapGuide:{opening:"沿祁连山北侧往西走，敦煌以外才到伊州。",places:yizhouGuide},
      actions:[
        label(["changan","longyou","liangzhou"]),
        route([oldRoad.slice(0,-1)],"supply",{...at("沿河西走廊向西",2200,0),arrow:true,compact:true,direction:"由长安向西",traveler:"supply",travelMs:6000}),
        label(corridor.slice(1),{...at("经过甘州",900,6500),stagger:650}),
        route([["dunhuang","yizhou"]],"supply",{...at("过了沙州才到伊州",800,13500),arrow:true,direction:"由沙州往西北",compact:true}),
        label(["yizhou"],{outline:"Tang Dynasty",...at("过了沙州才到伊州",2100,15000)}),
        focus("yizhou","road-west","fort","伊州 · 走廊西端之外","唐朝通往西域的军镇之一",at("过了沙州才到伊州",2300,15200)),
      ],
      spoken:[
        speak("从长安经陇右到凉州，再沿河西走廊向西。这里是祁连山和北边荒漠之间的一串绿洲。","context"),
        speak("队伍一路经过甘州、肃州、瓜州，抵达沙州，也就是今天的敦煌。"),
        speak("再向西北，过了沙州才到伊州。有人往来、粮食转运、官府送文书，都得靠沿途的据点接应。"),
      ],
      sources:corridorSources,
    }),
    edit(blocked,{
      title:"边兵东调，河西易手", when:"755年安史之乱以后", area:"伊州 · 河西 · 陇右 · 长安",
      map:traffic.map, edition:undefined, next_map:blocked.map, nextEdition:blocked.edition,
      cutCue:"到八百年前后", cutAfter:43000, lensPlaces:["anxi",...oldRoad,"fengxiang"],
      controlChange:{chapter:"late-tang-contraction",years:"0-1"},
      caption:"754年例 · 东调走向示意",
      afterCaption:"800年例 · 斜纹汇总多年变化",
      mapGuide:{opening:"先看边兵向东，再看河西城镇从东往西易手。",places:yizhouGuide},
      sources:[...corridorSources,yuanSources[0],
        ["《旧唐书》卷一〇九 · 李嗣业","https://zh.wikisource.org/zh-hant/舊唐書/卷109#李嗣業"]],
      people:[{name:"李嗣业",role:"安西将领",summary:"奉诏率部东行，至凤翔面见唐肃宗，后来参加收复长安。图上的箭头只表示东调方向。"}],
      actions:[
        label(["changan","longyou","dunhuang"]),
        label(["yizhou"],{outline:"Tang Dynasty"}),
        label(["anxi"],at(eastward,0,5000)),
        route([["anxi","dunhuang","ganzhou","longyou","fengxiang"]],"march",
          {...at(eastward,0,5000),direction:"安西一部东调",traveler:"garrison",travelMs:5650,arrow:true,compact:true,
            until:"吐蕃从高原向北",untilAt:19500}),
        focus("fengxiang","east-relief","soldier","凤翔 · 李嗣业部","在这里见到唐肃宗，后来参与收复长安",at("到了凤翔",3300,9500)),
        route([oldRoad.slice(0,3)],"supply",{steady:true,until:"凉州失守",untilAt:24900}),
        route([oldRoad.slice(2,5)],"supply",{steady:true,until:"甘州和肃州",untilAt:30500}),
        route([oldRoad.slice(4)],"supply",{steady:true,until:"瓜州也落入吐蕃手里",untilAt:37000}),
        focus("tibet","plateau","fort","吐蕃 · 青藏高原","从高原向北进入陇右和河西",at("吐蕃从高原向北",2300,19500),"blocked"),
        {type:"bearing",paths:[["tibet","liangzhou"]],tone:"blocked",approximate:true,arrow:true,
          direction:"由高原向北",...at("吐蕃从高原向北",2300,19500),until:"凉州失守",untilAt:24900},
        focus("liangzhou","lost-liang","fort","764年 · 凉州失守","河西走廊东段，今武威",at("凉州失守",7100,24900),"blocked"),
        label(["liangzhou"],{state:"dim",...at("凉州失守",7100,24900)}),
        {type:"break",paths:[oldRoad.slice(1,3)],tone:"cut",fragment:true,...at("凉州失守",7100,24900)},
        focus("ganzhou","lost-gan","fort","766年 · 甘州失守","今张掖",at("甘州和肃州",950,30500),"blocked"),
        focus("suzhou","lost-su","fort","766年 · 肃州失守","今酒泉",at("甘州和肃州",2180,32250),"blocked"),
        label(["ganzhou","suzhou"],{state:"dim",...at("甘州和肃州",2180,32250)}),
        {type:"break",paths:[oldRoad.slice(2,5)],tone:"cut",fragment:true,...at("甘州和肃州",950,30500)},
        focus("guazhou","lost-gua","fort","776年 · 瓜州易手","走廊西段，今瓜州一带",at("瓜州也落入吐蕃手里",4350,37000),"blocked"),
        label(["guazhou"],{state:"dim",...at("瓜州也落入吐蕃手里",4350,37000)}),
        {type:"break",paths:[oldRoad.slice(4)],tone:"cut",fragment:true,...at("瓜州也落入吐蕃手里",4350,37000)},
        {type:"note",text:"800年例总结多年变化。地图上的年份签显示各城何时易手。",...at("到八百年前后",0,43000)},
      ],
      spoken:[
        speak("安史之乱爆发，长安和洛阳一度失守。朝廷从西北抽兵平叛。"),
        speak("李嗣业带安西一部兵马东行，到了凤翔，见到唐肃宗。他后来参加收复长安。还有唐兵留在西域接着守。"),
        speak("唐军东调以后，吐蕃从高原向北，先取陇右，又进到河西。七百六十四年，凉州失守。"),
        speak("两年后，甘州和肃州先后失守。再过十年，瓜州也落入吐蕃手里。长安原先派人西行，要一站站接应。现在要穿过几处已经换了守军的城。"),
        speak("到八百年前后，河西已是另一番疆域。我们先沿断路回到伊州，看失去接应的时候，城里的人在做什么。"),
      ],
    }),
    edit(waiting,{
      title:"使者出去，音问十余年不通", when:"与长安隔绝期间", area:"伊州 · 北庭 · 安西",
      lensPlaces:[...forts,"dunhuang"], physical_map:true, caption:"朱砂城标 · 唐军仍驻守",
      mapGuide:{opening:"底图只定位地形。伊州、北庭、安西各有驻军。",places:westernGuide},
      sources:[...yuanSources,liaisonSource,beitingSource],
      people:[
        {name:"郭昕",role:"安西守将",summary:"留守安西，多次派人向长安报信。",storyId:anxiBeitingId},
        {name:"李元忠",role:"伊西、北庭节度使",summary:"他留守北庭，也曾多次派使者向朝廷报信。"},
      ],
      actions:[
        label(["yizhou"],{outline:"Tang Dynasty"}),
        label(["anxi"],{outline:"Tang Dynasty",...at("安西的守将郭昕",2000,300)}),
        focus("anxi","guo-intro","official","郭昕 · 安西留守","都护府治龟兹，今库车一带",at("安西的守将郭昕",2000,300)),
        label(["beiting"],{outline:"Tang Dynasty",...at("李元忠镇守",1830,3300)}),
        focus("beiting","li-intro","official","李元忠 · 北庭守将","与安西分守两处边镇",at("李元忠镇守",1830,3300)),
        label(["dunhuang"],{state:"dim"}),
        route([["yizhou","dunhuang"]],"cut",{steady:true}),
        route(outwardPaths.slice(1),"attempt",{...at("多次派出使者",0,8200),traveler:"letter",travelMs:2400,allPaths:true,
          until:"音问隔绝十余年",untilAt:4340}),
        focus("yizhou","no-reply","letter","音问隔绝十余年","短虚线只示使者离开驻地",at("音问隔绝十余年",3920,4220),"blocked"),
        focus("yizhou","no-relief","fort","援军始终未至","伊州仍在固守",at("援军始终没有到",4400,6150),"blocked"),
      ],
      spoken:[
        speak("伊州以西还有两处唐军重镇。安西的守将郭昕驻在龟兹，也就是今天的库车一带。","context"),
        speak("天山北边是北庭，则由李元忠镇守。","context"),
        speak("两镇多次派出使者，奏报都没送到长安，音问隔绝十余年。史书没留下这些使者的姓名，也没说他们后来去了哪里。"),
        speak("再看离走廊较近的伊州。袁光庭在这里守了多年，援军始终没有到。","resolution"),
      ],
    }),
    edit(siege,{
      title:"伊州固守：援军未至，城中粮尽", when:"伊州被围期间", area:"伊州（今哈密一带）",
      lensPlaces:["yizhou"], physical_map:true, caption:"守势示意 · 伊州为区域约位",
      mapGuide:{opening:"看城门与来路。城外反复招降，援兵一直没赶到。",places:[yizhouGuide.at(-1)]},
      sources:yuanSources,
      actions:[
        {type:"stronghold",place:"yizhou",commander:true,siege:at("反复招降",0,1000),
          hold:at("袁光庭拒绝了",1540,4000),exhausted:at("箭用完了",800,12500),ending:at("自己也死在城里",8260,18500)},
        {type:"shade",opacity:.38,...at("箭用完了",800,12500)},
        focus("yizhou","soldiers-held","soldier","守卒没有离散","《新唐书》记部下仍跟着守城",at("部下也没有离散",5000,5500)),
        focus("yizhou","city-food","fort","箭尽，粮尽","外援始终未至",at("箭用完了",800,12500),"blocked"),
        focus("yizhou","city-loss","resident","守将死在伊州","城中军民结局多未详",at("去向没有写下来",5200,20000),"blocked"),
      ],
      spoken:[
        speak("吐蕃反复招降，袁光庭拒绝了。《新唐书》记，他的部下也没有离散，仍跟着他守城。"),
        speak("等到箭用完了，粮也吃尽了，城眼看守不住。史书说袁光庭杀了妻儿，随后自焚，自己也死在城里。"),
        speak("史书还记得守将最后做的事。那些和他一起守城的士卒，以及城中其他人的去向没有写下来。","memory"),
      ],
    }),
    edit(dispatch,{
      title:"使者终于把死讯带到长安", when:"781年（唐建中二年）", area:"西域 · 长安",
      physical_map:true, lensPlaces:["anxi","beiting","northPass","changan","yizhou"],
      caption:"781年的奏报 · 弧线只示经回纥北绕方向",
      mapGuide:{opening:"走廊仍受阻。使者借道北面的回纥，转入唐境。",places:[...westernGuide.slice(1),yizhouGuide[0]]},
      sources:[liaisonSource,beitingSource,...yuanSources],
      actions:[
        label(["changan","dunhuang"]), label(forts.slice(1),{outline:"Tang Dynasty"}),label(["yizhou"],{state:"dim"}),
        route([oldRoad],"cut",{steady:true}),
        focus("anxi","dispatch-out","letter","安西、北庭再遣使","两镇多年未能和长安通报",at("两镇派出的使者",1650,2400),"message"),
        route([["anxi","northPass"],["beiting","northPass"]],"dispatch",{arc:true,lift:24,allPaths:true,
          ...at("绕到北面的回纥",2900,4300),traveler:"letter",travelMs:3000}),
        focus("northPass","borrow-route","letter","借道回纥","回纥后来改称回鹘，标点位置为示意",at("回纥是当时",4400,7300),"message"),
        route([["northPass","changan"]],"dispatch",{arc:true,lift:25,arrow:true,compact:true,
          ...at("从北边转入唐境",7650,11400),direction:"由北绕回长安",traveler:"letter",travelMs:3200}),
        focus("changan","dispatch-arrived","letter","781年 · 长安收到奏报","北庭和安西重新与朝廷通报",at("终于到了长安",600,15500),"message"),
        focus("changan","death-reported","letter","朝廷得知伊州死讯","由郭昕的使者带回",at("伊州守将已经死了",4700,19700),"blocked"),
        focus("changan","posthumous-title","book","追赠工部尚书","官命在死讯之后下达",at("追赠袁光庭",1550,23500)),
        {type:"float",voice:true,cueKind:"quote",fallback:27000},
      ],
      people:[{name:"郭昕",role:"安西守将",summary:"他的使者带回伊州死讯。奏报到朝廷后，他获授安西大都护，最终去向仍待考。"}],
      relatedStories:[{id:anxiBeitingId,label:"看郭昕与安西、北庭的后续"}],
      spoken:[
        speak("七百八十一年，两镇派出的使者绕到北面的回纥。回纥是当时蒙古高原上的一个政权。使者借道，从北边转入唐境。","resolution"),
        speak("人终于到了长安。郭昕的使者带去西域的消息，其中一件是伊州守将已经死了。"),
        speak("同年七月，唐廷追赠袁光庭为工部尚书。"),
        speak(story.quote.text,"quote"),
      ],
    }),
    edit(episode.at(-1),{
      title:"史书留下了谁的名字", when:"后世的记忆", area:"伊州（今哈密一带）",
      map:blocked.map, edition:blocked.edition, lensPlaces:["yizhou"], lensSpan:3.25, physical_map:true,
      caption:"故事地点 · 《新唐书》后来写入袁光庭的事",
      sources:yuanSources,
      actions:[
        focus("yizhou","recorded","book","《新唐书·忠义传》","留下袁光庭的姓名",at("《新唐书》把",360,660)),
        focus("yizhou","unrecorded","resident","城里还有士卒和居民","多数人的姓名已难追寻",at("多数没有姓名",4320,4500),"blocked"),
      ],
      outcome:"后来编修《新唐书》的人，把袁光庭写进《忠义传》。",
      memory:"书上留下了守将的姓名，城里大多数士卒和居民的名字已经难以追寻。",
      spoken:[
        speak("《新唐书》把袁光庭写进《忠义传》。那些跟着他一起守的人，多数没有姓名可查。","memory"),
        speak("这条路后来能绕过去送信，城里的人却没能等到援兵。安西和北庭的军民，这时还在当地。接下来看看他们等到了什么。","memory"),
      ],
    }),
  ];
}

export function hexiHandoff(shot, episodeScene) {
  const places = {...episodeScene.places,
    luoyang:{name:"洛阳",coords:[112.57,34.72]},
    bianzhou:{name:"汴州（今开封）",coords:[114.35,34.80]},
    xizhou:{name:"西州 · 今吐鲁番一带",coords:[89.53,42.85]},
    tiande:{name:"天德军（约位）",coords:[108.20,41]},
    mogao:{name:"莫高窟",coords:[94.81,40.04]},
  };
  const scene = {...episodeScene,places};
  const beat = (heading,when,area,spoken,visual) => ({
    ...shot,scene,heading,orientation:{when,area,eraLabel:"唐 · 河西"},spoken,showStoryMarkers:false,
    quote:undefined,controlChange:undefined,afterCaption:undefined,cutCue:undefined,
    narration:spoken.map(line=>line.text).join(""),time:spoken.reduce((ms,line)=>ms+[...line.text].length*235+420,1000),...visual,
  });
  return [
    beat("消息到了，安西和北庭的将士还留在原地", "781—784年 · 两镇的去留", "安西 · 北庭 · 长安", [
      speak("两镇通报以后，郭昕和李元忠都升任都护，朝廷也给守了多年的将士升了官。人依旧留在安西和北庭。","resolution"),
      speak("三年后，德宗一度想召回两位守将。李泌说，这些将士和当地百姓苦守多年，不能把他们交给吐蕃。召回和交地都没有实行。"),
    ],{
      map:"tang-retreat",edition:"result",physical_map:true,lensPlaces:["anxi","beiting","changan"],
      caption:"看两镇与长安的位置 · 都护是管理边地的军政长官",
      mapGuide:{opening:"奏报送到了，守军和当地百姓还在边镇。",places:westernGuide.slice(1)},
      people:[{name:"李泌",role:"唐廷大臣",summary:"德宗考虑召回两镇主将。李泌为当地久守的军民陈情，召还和交地未实行。"}],
      sources:[liaisonSource,["《资治通鉴》卷二三一 · 朝廷议召","https://www.shidianguji.com/mid-page/7626496417901936690"]],
      relatedStories:[{id:anxiBeitingId,label:"展开安西和北庭的故事"}],
      actions:[label(["anxi","beiting"],{outline:"Tang Dynasty"}),label(["changan"]),
        focus("anxi","anxi-guo","official","郭昕 · 安西","获授安西大都护"),
        focus("beiting","beiting-li","official","李元忠 · 北庭","获授北庭大都护",at("郭昕和李元忠",1700,3400)),
        focus("changan","court-talks","book","784年 · 朝廷议召守将","李泌为两镇军民陈情",at("三年后",500,10100)),
        focus("beiting","guards-stay","soldier","守军仍留在两镇","召还和交地都没有实行",at("召回和交地",9400,20200))],
    }),
    beat("北庭失守，杨袭古退往西州", "790—791年 · 北庭败后", "北庭 · 西州 · 安西", [
      speak("到七百九十年，吐蕃攻北庭，回鹘出兵接应却打输了。北庭开城降了吐蕃。","resolution"),
      speak("北庭的守将杨袭古，带着剩下的部众向南退往西州。次年他随回鹘再打北庭，战败后被回鹘将领诱杀。"),
      speak("向西再看安西。史料没有给郭昕留下明确的结局。现在顺着旧路折回敦煌，当初在河西守着的沙州，也有一段自己的故事。","memory"),
    ],{
      map:"tang-retreat",edition:"result",physical_map:true,lensPlaces:["anxi","beiting","xizhou"],
      caption:"790—791年 · 退路示意",
      mapGuide:{opening:"看北庭往南的退路。那时的西州在今吐鲁番一带。",places:[westernGuide[1],{place:"xizhou",label:"西州",detail:"今吐鲁番一带"},westernGuide[2]]},
      people:[{name:"杨袭古",role:"北庭守将",summary:"790年率剩余部众南退西州。次年再战失利，遭回鹘将领诱杀。"}],
      sources:[beitingSource],
      relatedStories:[{id:anxiBeitingId,label:"读安西、北庭将士的故事"}],
      actions:[label(["anxi","beiting","xizhou"]),
        focus("beiting","beiting-after","fort","790年 · 北庭失守","守将杨袭古率部撤离",at("北庭开城",3400,5600),"blocked"),
        route([["beiting","xizhou"]],"march",{direction:"由北庭南退西州",arrow:true,compact:true,
          traveler:"column",travelMs:3400,...at("守将杨袭古",800,8900)}),
        focus("xizhou","yang-at-xizhou","soldier","杨袭古 · 退到西州","次年再战失败，后来遇害",at("向南退往西州",3500,12600),"blocked"),
        focus("anxi","guo-fate","fort","郭昕此后去向待考","安西何时失守也待考",at("郭昕留下明确",1100,22000),"blocked")],
    }),
    beat("沿旧路回看沙州，从守城讲到张议潮", "八世纪末至848年 · 沙州", "伊州 · 沙州（今敦煌）", [
      speak("回到沙州。吐蕃逼近敦煌时，当地守了多年。敦煌写本还记下了留守的人，其中有守将周鼎和后来接手的阎朝。","resolution"),
      speak("两人主张不同，阎朝杀了周鼎，继续守城。后来城中缺粮，阎朝向吐蕃交了城。"),
      speak("此后沙州在吐蕃治下过了几十年。到了八百四十八年，吐蕃内部争战。沙州人张议潮与当地人起事，接掌了这座城。"),
      speak("参与的人里还有敦煌僧人洪辩。他帮助张议潮。后来莫高窟第十七窟一开始就是纪念他的影堂。","memory"),
    ],{
      map:"tang-retreat",edition:"result",physical_map:true,lensPlaces:["dunhuang","yizhou","guazhou","mogao"],
      handoffId:"shazhou-uprising",
      caption:"沙州失守年份有异说",
      mapGuide:{opening:"沿旧路回看沙州。先看守城，几十年后再看起事。",places:[
        {place:"dunhuang",label:"沙州",detail:"今敦煌一带"},{place:"mogao",label:"莫高窟",detail:"第17窟起初是洪辩影堂"}]},
      relatedStories:[{id:"emotion-horizon-zhang-yichao",label:"展开张议潮的故事"}],
      sources:[shazhouStudy,["敦煌研究院 · 莫高窟第17窟","https://www.dha.ac.cn/info/1425/3608.htm"]],
      people:[{name:"阎朝",role:"沙州守将",summary:"在周鼎之后接手守城，后来交城。沙州陷落的具体年份有异说。"},
        {name:"洪辩",role:"敦煌僧人",summary:"参与协助张议潮。莫高窟第17窟最初是纪念他的影堂。"}],
      actions:[label(["yizhou","guazhou","dunhuang"]),
        focus("dunhuang","shazhou-holding","fort","周鼎、阎朝守沙州","敦煌写本记下长期围城",at("守将周鼎",5800,6700)),
        focus("dunhuang","shazhou-fall","fort","沙州交城","失守的确切年份有异说",at("阎朝向吐蕃交了城",5200,14500),"blocked"),
        focus("dunhuang","shazhou-tibetan","fort","吐蕃治下的沙州","当地经历了几十年吐蕃统治",at("在吐蕃治下",1000,18500),"blocked"),
        focus("dunhuang","zhang-rises","official","848年 · 张议潮在沙州起事","他和当地人接掌沙州",at("当地人起事",7100,24300)),
        focus("mogao","hongbian","book","洪辩 · 莫高窟第17窟","第17窟最初是他的影堂",at("第十七窟",5000,32700),"geography")],
    }),
    beat("河陇老幼来到长安延喜门", "849年 · 唐宣宗大中三年", "河陇 · 长安", [
      speak("八百四十九年，唐朝接收了陇右的几处州城和关隘。有来自河陇的老人和孩子到了长安，在延喜门见到唐宣宗。","resolution"),
      speak("史书记下了这次见面。沙州的使者是另一批人，他们的奏报要到两年之后才见于记载。"),
    ],{
      map:"tang-retreat",edition:"result",physical_map:true,lensPlaces:["longyou","changan"],
      caption:"849年 · 延喜门以长安区域定位",
      noteText:"这一年到长安的是河陇的老幼。两年后，沙州方面才把州郡图籍送入唐廷。沿同一片河西看过去，来见朝廷的人里也有普通家户。",
      sources:[["王应麟《玉海》卷一七〇 · 延喜门朝见","https://www.shidianguji.com/book/SK1978/chapter/1l96ld4so22b6"]],
      relatedStories:[{id:"emotion-fl-hehuang-elders",label:"展开河陇老幼的故事"}],
      actions:[label(["longyou","changan"]),route([["longyou","changan"]],"supply",{direction:"从河陇向东到长安",arrow:true,compact:true,
        traveler:"party",travelMs:4000,...at("老人和孩子",4600,6800)}),
        focus("changan","hehuang-elders","resident","河陇老幼来到延喜门","849年 · 河陇居民入朝",at("延喜门",8400,9300),"geography")],
    }),
    beat("长安在沙州设归义军", "851年 · 唐宣宗大中五年", "沙州（今敦煌） · 长安", [
      speak("张议潮夺回沙州以后，要向东给朝廷送信。八百五十一年，北面的天德军首先上报，沙州的使者到了。","resolution"),
      speak("同年，张议潮的兄长张议潭把十一州的地图和户籍送到长安。唐廷这才在沙州设归义军，由张议潮统领。"),
    ],{
      map:"tang-retreat",edition:"result",physical_map:true,lensPlaces:["dunhuang","tiande","changan"],
      caption:"虚线示报信方向 · 天德军约位",
      mapGuide:{opening:"两次通报分开看。先由天德军上报，随后才有十一州图籍入朝。",places:yizhouGuide.slice(0,1)},
      people:[{name:"张议潭",role:"张议潮的兄长",summary:"851年，他带着十一州的地图和户籍入朝，随后留在长安。"}],
      sources:[["《资治通鉴》卷二四九 · 沙州奏报和设归义军","https://www.shidianguji.com/book/SBCK029/chapter/SBCK029_801"],
        ["中国敦煌石窟保护研究基金会《敦煌传奇——张议潮归义军》","https://www.dhafund.cn/cms/whhy/290.html"]],
      actions:[label(["dunhuang","changan"]),route([oldRoad.slice(0,-1)],"cut",{steady:true}),
        route([["dunhuang","tiande"]],"dispatch",{arc:true,lift:44,traveler:"rider",travelMs:3800,...at("要向东给朝廷送信",2100,3120)}),
        focus("tiande","tiande-report","letter","天德军上报沙州来使","851年 · 北边的驻军先传来消息",at("天德军首先上报",5400,6500),"message"),
        route([["tiande","changan"]],"dispatch",{direction:"奏报送入唐廷",arrow:true,compact:true,traveler:"letter",travelMs:2400,...at("天德军首先上报",6000,7600),
          until:"同年",untilAt:13200}),
        focus("changan","registers-delivered","book","十一州地图和户籍送到长安","张议潭入朝，和先前报信分开记",at("地图和户籍",5700,16100),"message"),
        focus("dunhuang","guiyi-founded","fort","唐廷在沙州设归义军","851年 · 张议潮统领",at("设归义军",9400,21900))],
    }),
    beat("张议潮留在长安，敦煌在壁画里记他", "咸通年间及其后", "长安 · 敦煌莫高窟", [
      speak("八百六十七年，张议潮入朝留在长安。他的侄子张淮深接手归义军。张议潮后来死在长安。","resolution"),
      speak("在敦煌，莫高窟第一百五十六窟的墙上，画着张议潮出行的仪仗。长安留下了他的任命，敦煌留下了这幅画。","memory"),
    ],{
      map:"tang-retreat",physical_map:true,lensPlaces:["mogao","changan"],
      caption:"赴长安箭头只示方向",
      noteText:"张议潮后来入朝，死在长安。敦煌莫高窟第156窟的出行图留下了地方对他的纪念。",
      sources:[["敦煌研究院 · 张议潮与莫高窟第156窟","https://www.dha.ac.cn/info/1425/3631.htm"],
        ["敦煌研究院 · 张淮深与莫高窟第94窟","https://www.dha.ac.cn/info/1425/3623.htm"]],
      relatedStories:[{id:"emotion-horizon-zhang-yichao",label:"阅读张议潮与莫高窟第156窟"}],
      actions:[label(["dunhuang","changan"]),route([oldRoad.slice(0,-1).reverse()],"dispatch",{direction:"由沙州东入长安",arrow:true,compact:true,
        traveler:"party",travelMs:4100,...at("张议潮入朝",800,2000),until:"在敦煌",untilAt:10500}),
        focus("changan","zhang-at-court","official","867年 · 张议潮入朝","此后留在长安",at("留在长安",4100,4500)),
        focus("mogao","zhang-mural","book","敦煌莫高窟第156窟","画中是张议潮统军出行的仪仗",at("第一百五十六窟",2000,12500),"geography")],
    }),
    beat("从沙州转向唐廷的新都", "904—907年 · 唐末", "沙州 · 长安 · 洛阳", [
      speak("从沙州设归义军到唐亡，又过了半个多世纪。河西的归义军继续在敦煌治事。往东看，中原也早已变了。","resolution"),
      speak("黄巢打进长安，后来被各路军队击败。朱温原是黄巢部将，降唐后在汴州掌兵，势力越来越大。"),
      speak("九百零四年，朱温迫使唐昭宗从长安东迁洛阳。三年后，朱温在汴州称帝，国号梁，唐朝到这里结束。"),
    ],{
      map:"tang-luoyang",lensPlaces:["dunhuang","changan","luoyang","bianzhou"],
      caption:"905年例 · 唐廷东迁",
      mapGuide:{opening:"从沙州向东，认清长安、洛阳、汴州各发生了什么。",places:[
        yizhouGuide[0],{place:"luoyang",label:"洛阳",detail:"904年唐廷东迁"},{place:"bianzhou",label:"汴州",detail:"907年朱温称帝"}]},
      sources:[["《新五代史》卷一 · 梁太祖","https://zh.wikisource.org/zh/新五代史/卷01"],
        ["山西大学云冈学 · 五代十国历史纪年","https://ygx.sxu.edu.cn/portals/15wdsg"]],
      noteText:"从设立归义军到唐亡，又过了半个多世纪。",
      actions:[label(["dunhuang","changan","luoyang","bianzhou"]),
        focus("dunhuang","guiyi-stays","fort","沙州 · 归义军延续","距唐亡还有半个多世纪"),
        focus("changan","huang-enters","fort","黄巢打进长安","唐廷与诸镇此后继续交战",at("黄巢打进长安",0,11000),"blocked"),
        focus("bianzhou","zhu-rise","soldier","朱温 · 汴州掌兵","降唐后领宣武军",at("在汴州掌兵",5400,15800)),
        route([["changan","luoyang"]],"dispatch",{traveler:"party",arrow:true,compact:true,direction:"唐廷自长安东迁",travelMs:3800,...at("从长安东迁洛阳",0,19000)}),
        focus("luoyang","court-relocated","fort","904年 · 唐廷迁到洛阳","朱温迫使唐昭宗东迁",at("东迁洛阳",3600,22500)),
        focus("bianzhou","tang-ends","fort","907年 · 朱温在汴州称帝","后梁建立，唐亡",at("朱温在汴州称帝",7800,28500),"blocked"),
      ],
    }),
    beat("唐亡以后，两地的日子接着过", "907—959年 · 五代", "洛阳 · 沙州（今敦煌）", [
      speak("九百零七年，洛阳：归后梁管辖。城外一些村落，早在唐末就已开始恢复耕作。","resolution"),
      speak("914年，沙州：曹议金掌沙州，曹氏后来开窟。"),
      speak("约934年，敦煌：道真等书手抄经留下题记。"),
      speak("959年，沙州：敦煌妇女重立互助约定。"),
      speak("唐亡以后，沙州仍有人抄经、结社。往东到洛阳，我们会把时间拨回唐末，去看离散的农户怎么回来。","memory"),
    ],{
      map:"five-dynasties",lensPlaces:["dunhuang","changan","luoyang"],
      caption:"923年例 · 各事年份见城标",
      noteText:"洛阳在唐末开始招归复耕，唐亡以后由后梁管辖。沙州由曹议金接掌，当地人抄经、结社照应邻里。",
      sources:[["荣新江《从几件文物看于阗与敦煌的关系》","https://oldnews.pku.edu.cn/wyyd/dslt/bd225baefe0641c386efea22b0cb2adb.htm"]],
      relatedStories:[{id:"emotion-fl-cao-yijin",label:"展开曹议金接掌沙州"}],
      actions:[label(["dunhuang","luoyang"]),
        focus("luoyang","luoyang-returning","resident","洛阳 · 后梁管辖","907年 · 招归复耕已从唐末开始",at("归后梁管辖",1200,3290),"geography"),
        focus("dunhuang","cao-guiyi","official","曹议金接掌沙州","914年 · 归义军在沙州延续",at("曹议金掌沙州",2050,6850)),
        focus("dunhuang","dunhuang-scribes","book","敦煌书手留下题记","约934年 · 道真等人修抄经卷",at("道真",2270,11500),"geography"),
        focus("dunhuang","dunhuang-charter","letter","敦煌妇女重立社约","959年 · 给邻里互助订下约定",at("敦煌妇女重立",2550,17600),"geography"),
      ],
    }),
  ];
}
