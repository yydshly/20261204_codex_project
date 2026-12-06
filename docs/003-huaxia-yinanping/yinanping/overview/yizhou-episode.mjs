// Shared by the map overview and the standalone story. The city marker is a
// regional anchor in present-day Hami, not an identification of the old walls.
import {anxiBeitingId,anxiReport} from "./anxi-beiting-episode.mjs";

export const yizhouId = "emotion-fl-yuan-guangting";

const oldRoad = ["changan","longyou","hexi","dunhuang","yizhou"];
const forts = ["yizhou","beiting","anxi"];
const label = (places, options={}) => ({type:"light",places,...options});
const route = (paths, tone, options={}) => ({type:"route",paths,tone,approximate:true,...options});
const at = (cue,cueOffset,fallback) => ({cue,cueOffset,fallback});
const focus = (place,beat,symbol,title,detail,timing={},tone="ink") => ({type:"focus",place,beat,symbol,title,detail,tone,...timing});
const speak = (text, kind="narration") => ({kind,text});
const yizhouHere = "伊州（今哈密一带）";
const eastward = "边兵东调";
const brokenRoad = "路一段一段断了";

function direction(places, from, toward, portion) {
  return {coords:places[from].coords.map((value,index)=>value+(places[toward].coords[index]-value)*portion)};
}

export function editYizhou(episode, story) {
  const [,traffic,blocked,waiting,siege,dispatch] = episode;
  const places = {...traffic.scene.places};
  places.yizhou = {...places.yizhou,name:"伊州（约位）"};
  places.dunhuang = {...places.dunhuang,name:"沙州（今敦煌）"};
  places.eastward = direction(places,"longyou","changan",.64);
  const outwardPaths = forts.map(id => {
    const end = id + "-outward";
    places[end] = direction(places,id,"dunhuang",id === "yizhou" ? .39 : .26);
    return [id,end];
  });
  const scene = {...traffic.scene,places};
  const edit = (shot, {title, when, area, spoken, ...visual}) => ({
    ...shot, ...visual, scene, spoken, heading:title, showStoryMarkers:false, orientation:{when,area},
    narration:spoken.filter(line=>line.kind!=="quote").map(line=>line.text).join(""),
  });
  return [
    edit(episode[0],{
      title:"袁光庭到伊州任刺史", when:"天宝末年", area:yizhouHere,
      map:traffic.map, lensPlaces:["yizhou"], lensSpan:3.25, physical_map:true,
      caption:"古今在同一处对照 · 伊州州治为区域约位", sources:[
        ["《旧唐书·袁光庭传》","https://zh.wikisource.org/zh-hant/舊唐書/卷187下#袁光庭"],
        ["伊吾县人民政府 · 历史沿革","https://www.xjyiwu.gov.cn/xjyiwu/c119601/list_tt.shtml"],
      ],
      actions:[
        focus("yizhou","frontier-town","fort","唐 · 伊州","州治伊吾县"),
        focus("yizhou","appointment","official","袁光庭到任","河西戍将出任伊州刺史",at("到伊州任刺史",1490,1800)),
        focus("yizhou","modern-hami","fort","今 · 新疆哈密一带","同一地图位置 · 区域约位",at("今天的哈密",600,4300),"geography"),
      ],
      noteText:"《旧唐书》称他是河西戍将，也就是驻守河西的唐军将领。",
      spoken:[speak("天宝末年，袁光庭到伊州任刺史。"),speak("伊州在今天的哈密一带。","context")],
    }),
    edit(traffic,{
      title:"他要守的城，在河西通道的西头", when:"安史之乱前", area:"长安 · 河西 · 沙州 · 伊州",
      caption:"青绿虚线 · 唐代通道走向示意", lensPlaces:oldRoad, physical_map:true,
      actions:[
        label(["changan","hexi"]),
        route([["changan","longyou","hexi"]],"supply",{...at("沿河西走廊",0,300),arrow:true}),
        route([["hexi","dunhuang"]],"supply",at("过敦煌",1510,1800)),
        label(["dunhuang"],at("过敦煌",1510,1800)),
        route([["dunhuang","yizhou"]],"supply",at("通往伊州",2770,3050)),
        label(["yizhou"],{outline:"Tang Dynasty",...at("通往伊州",2770,3050)}),
        route([oldRoad],"supply",{...at("文书、粮食和人",0,4800),steady:true,traveler:"supply",travelMs:4070}),
        {type:"note",text:"沿同一条通道：文书、粮食、往来的人",...at("文书、粮食和人",0,4800)},
      ],
      spoken:[
        speak("沿河西走廊西行，过敦煌一带，就是通往伊州的方向。","context"),
        speak("文书、粮食和人，都沿着河西这条路来往。"),
      ],
      noteText:"史书只记到任。图上沿河西绘出的是当时的交通方向，个人赴任路线未详。",
    }),
    edit(blocked,{
      title:"边兵东调，河西易手", when:"755年安史之乱以后", area:"伊州 · 河西 · 陇右 · 长安",
      map:traffic.map, edition:undefined, next_map:blocked.map, nextEdition:blocked.edition,
      cutCue:"吐蕃陆续", cutOffset:2640, cutAfter:3200, lensPlaces:oldRoad,
      controlChange:{chapter:"late-tang-contraction",years:"0-1"},
      caption:"754年例 · 城标定位唐军镇，底色概括政权范围",
      afterCaption:"754—800年例对照 · 斜纹为河西、陇右易手地带",
      actions:[
        label(["changan","longyou","hexi","dunhuang"]),
        label(["yizhou"],{outline:"Tang Dynasty"}),
        route([oldRoad],"supply",{steady:true,until:brokenRoad,untilAt:5850}),
        route([["hexi","longyou","eastward"]],"march",{cue:eastward,cueOffset:1320,fallback:1620,
          traveler:"garrison",travelMs:2530,arrow:true}),
        {type:"note",text:"蓝箭头 · 部分边兵转向内地平叛（方向示意）",cue:eastward,cueOffset:1320,fallback:1620},
        {type:"break",paths:[["longyou","hexi","dunhuang","yizhou"]],tone:"cut",fragment:true,
          remaining:[["changan","longyou"]],cue:brokenRoad,fallback:5850},
        {type:"note",text:"蓝箭头 · 东调　斜纹 · 易手　灰线 · 断路",cue:brokenRoad,fallback:5850},
      ],
      spoken:[
        speak("安史之乱后，边兵东调，吐蕃陆续拿下河西、陇右。"),
        speak("路一段一段断了。"),
      ],
    }),
    edit(waiting,{
      title:"使者出去，音问十余年不通", when:"与长安隔绝期间", area:"伊州 · 北庭 · 安西",
      lensPlaces:[...forts,"dunhuang"], caption:"朱砂城标 · 当时仍驻守的唐军镇；底色为800年例",
      displayNarration:"三座唐军镇反复派人报信，十余年音问不通。伊州始终没等到援兵。",
      people:[
        {name:"郭昕",role:"安西四镇留后",summary:"郭子仪的侄子。他留守安西，多次派人向长安报信。",storyId:anxiBeitingId},
        {name:"李元忠",role:"伊西、北庭节度使",summary:"他留守北庭，也曾多次派使者向朝廷报信。"},
      ],
      actions:[
        label(["yizhou"],{outline:"Tang Dynasty"}),
        label(["anxi"],{outline:"Tang Dynasty",...at("安西的守将郭昕",0,300)}),
        focus("anxi","guo-intro","official","郭昕 · 安西留守","郭子仪的侄子",at("安西的守将郭昕",0,300)),
        label(["beiting"],{outline:"Tang Dynasty",...at("北庭则由李元忠",0,3300)}),
        focus("beiting","li-intro","official","李元忠 · 北庭守将","与安西分守两处边镇",at("北庭则由李元忠",0,3300)),
        label(["dunhuang"],{state:"dim"}),
        route([["yizhou","dunhuang"]],"cut",{steady:true}),
        route(outwardPaths,"attempt",{...at("多次派出使者",2440,2740),traveler:"letter",travelMs:1420,allPaths:true,
          until:"音问隔绝十余年",untilAt:4340}),
        focus("yizhou","no-reply","letter","音问隔绝十余年","短虚线只示使者离开驻地",at("音问隔绝十余年",3920,4220),"blocked"),
        focus("yizhou","no-relief","fort","援军始终未至","伊州仍在固守",at("援军始终没有到",0,6150),"blocked"),
      ],
      spoken:[
        speak("安西的守将郭昕，是郭子仪的侄子。","context"),
        speak("北庭则由李元忠镇守。","context"),
        speak("伊州、北庭、安西多次派出使者，音问隔绝十余年。"),
        speak("援军始终没有到。","resolution"),
      ],
    }),
    edit(siege,{
      title:"伊州固守：援军未至，城中粮尽", when:"伊州被围期间", area:"伊州（今哈密一带）",
      lensPlaces:["yizhou"], physical_map:true, caption:"守势示意 · 伊州为区域约位",
      actions:[
        {type:"stronghold",place:"yizhou",commander:true,siege:at("反复招降",490,790),
          hold:at("始终拒绝",2040,2340),exhausted:at("粮尽兵竭",0,3750),ending:at("死在城中",3000,6750)},
        {type:"shade",opacity:.38,cue:"粮尽兵竭",fallback:3750},
        {type:"note",text:"城内粮尽 · 援兵未至",cue:"粮尽兵竭",fallback:3750},
      ],
      spoken:[
        speak("吐蕃反复招降，袁光庭始终拒绝。"),
        speak("粮尽兵竭，他先杀了家属，自己也死在城中。"),
      ],
    }),
    edit(dispatch,{
      title:"使者终于把死讯带到长安", when:"781年（唐建中二年）", area:"西域 · 长安",
      lensPlaces:["anxi","beiting","changan","yizhou"], caption:"781年的奏报 · 底色参照800年例；虚线为往来示意",
      actions:[
        label(["changan","dunhuang"]), label(forts,{outline:"Tang Dynasty"}),
        route([oldRoad],"cut",{steady:true}),
        focus("anxi","dispatch-out","letter","郭昕遣使","伊州的消息由安西使者带回",at("西域的奏报",1720,2020),"message"),
        route([["anxi","changan"]],"dispatch",{arc:true,lift:110,
          ...at("西域的奏报",1820,2120),traveler:"letter",travelMs:1510}),
        focus("changan","dispatch-arrived","letter","长安收到奏报","建中二年（781年）",at("到了长安",3160,3460),"message"),
        focus("changan","death-reported","letter","朝廷得知伊州死讯","奏报抵达时，袁光庭已死",at("得知他的死讯",4560,4860),"blocked"),
        focus("changan","posthumous-title","book","追赠工部尚书","官命在死讯之后下达",at("追赠了官职",5870,6170)),
        {type:"float",voice:true,cueKind:"quote",fallback:7860},
      ],
      people:[{name:"郭昕",role:"安西守将",summary:"他的使者带回伊州死讯。奏报到朝廷后，他获授安西大都护，最终去向仍待考。"}],
      relatedStories:[{id:anxiBeitingId,label:"看郭昕与安西、北庭的后续"}],
      spoken:[
        speak("公元781年，西域的奏报终于到了长安，朝廷才得知他的死讯，追赠了官职。","resolution"),
        speak(story.quote.text,"quote"),
      ],
    }),
    edit(episode.at(-1),{
      title:"史书留下了谁的名字", when:"后世的记忆", area:"伊州（今哈密一带）",
      map:blocked.map, edition:blocked.edition, lensPlaces:["yizhou"], lensSpan:3.25, physical_map:true,
      caption:"故事发生地 · 《新唐书》后来写入袁光庭的事",
      actions:[
        focus("yizhou","recorded","book","《新唐书·忠义传》","留下袁光庭的姓名",at("编修《新唐书》",360,660)),
        focus("yizhou","unrecorded","resident","城里还有士卒和居民","多数人的姓名已难追寻",at("城里大多数",2010,6360),"blocked"),
      ],
      outcome:"后来编修《新唐书》的人，把袁光庭写进《忠义传》。",
      memory:"书上留下了守将的姓名，城里大多数士卒和居民的名字已经难以追寻。",
      spoken:[
        speak("后来编修《新唐书》的人，把袁光庭写进《忠义传》。","memory"),
        speak("书上留下了守将的姓名，城里大多数士卒和居民的名字已经难以追寻。","memory"),
      ],
    }),
  ];
}

export function hexiHandoff(shot, episodeScene) {
  const places = {...episodeScene.places,
    luoyang:{name:"洛阳",coords:[112.57,34.72]},
    tiande:{name:"天德军（约位）",coords:[108.20,41]},
    mogao:{name:"莫高窟",coords:[94.81,40.04]},
  };
  places.luoyangOutskirts = direction(places,"luoyang","changan",.52);
  const scene = {...episodeScene,places};
  const beat = (heading,when,area,spoken,visual) => ({
    ...shot,scene,heading,orientation:{when,area},spoken,showStoryMarkers:false,
    narration:spoken.map(line=>line.text).join(""),time:15000,...visual,
  });
  return [
    beat("长安收到消息以后，安西、北庭怎么样了？", "781—790年 · 两镇的去留", "安西 · 北庭 · 长安", [
      speak(anxiReport,"resolution"),
    ],{
      map:"tang-retreat",edition:"result",lensPlaces:["anxi","beiting","changan"],
      caption:"底色参照800年例 · 两镇往来用虚线示意",
      minimumPlayback:6800,
      noteText:"奏报送到后，郭昕与李元忠获授都护。朝廷随后还议过两镇的去留，郭昕最终去向仍待考。",
      people:[
        {name:"李泌",role:"唐廷大臣",summary:"784年德宗考虑召回两镇主将。李泌为当地久守的军民陈情，召还和交地未实行。"},
        {name:"杨袭古",role:"北庭节度使",summary:"790年北庭失守后率部退往西州。次年再战，战败后遇害。"},
      ],
      sources:[["《资治通鉴》卷二二七 · 两镇通报","https://zh.wikisource.org/zh-hant/資治通鑑/卷227"],
        ["《资治通鉴》卷二三一 · 朝廷议召","https://zh.wikisource.org/zh-hant/資治通鑑/卷231"],
        ["《唐会要》卷七三 · 北庭失守","https://zh.wikisource.org/zh-hans/唐會要/卷073"]],
      relatedStories:[{id:anxiBeitingId,label:"展开郭昕、李元忠和杨袭古的故事"}],
      actions:[label(["anxi","beiting"],{outline:"Tang Dynasty"}),label(["changan"]),
        focus("anxi","anxi-guo","official","郭昕 · 安西","获授安西大都护"),
        focus("beiting","beiting-li","official","李元忠 · 北庭","获授北庭大都护",{fallback:1750}),
        focus("beiting","beiting-after","fort","790年 · 北庭失守","杨袭古率部退到西州",{fallback:3800},"blocked"),
        focus("anxi","guo-fate","fort","郭昕此后去向待考","安西易手的确切时间也仍待考",{fallback:5200},"blocked")],
    }),
    beat("沿旧路回看沙州", "约七十年后 · 848年", "伊州 · 沙州（今敦煌）", [
      speak("唐军退出河西后，沙州在吐蕃治下过了许多年。","resolution"),
      speak("大中初年，张议潮趁吐蕃内乱率众起事，夺下沙州。"),
    ],{
      map:"tang-retreat",edition:"result",lensPlaces:oldRoad,
      handoffId:"shazhou-uprising",
      caption:"底色参照800年例 · 848年沙州起事以城标呈现",
      noteText:"781年，长安得知伊州的结局。再沿旧路往东看敦煌。约七十年后，沙州的局势变了。",
      relatedStories:[{id:"emotion-horizon-zhang-yichao",label:"展开张议潮的故事"}],
      sources:[["中国社会科学网 · 敦煌文献中的沙州起事年代","https://www.cssn.cn/dkzgxp/zgxp_zgshkx/2021nd8q/202208/t20220822_5479840.shtml"]],
      actions:[label(["yizhou","changan"]),route([oldRoad],"cut",{steady:true}),
        focus("dunhuang","shazhou-tibetan","fort","吐蕃治下的沙州","今甘肃敦煌",at("沙州在吐蕃治下",1460,1760),"blocked"),
        focus("dunhuang","zhang-rises","official","张议潮在沙州起事","848年 · 据敦煌文献",at("张议潮",1200,5720)),
        focus("dunhuang","shazhou-retaken","fort","沙州易手","此处城标只标沙州的变化",at("夺下沙州",4250,8770))],
    }),
    beat("河陇老幼来到长安延喜门", "849年 · 唐宣宗大中三年", "河陇 · 长安", [
      speak("849年，长安延喜门：河陇老幼入朝的场面见于记载。","resolution"),
    ],{
      map:"tang-retreat",edition:"result",lensPlaces:["longyou","changan"],
      caption:"底色参照800年例 · 延喜门以长安区域定位",
      noteText:"这一年到长安的是河陇的老幼。两年后，沙州方面才把州郡图籍送入唐廷。沿同一片河西看过去，来见朝廷的人里也有普通家户。",
      sources:[["《资治通鉴》卷二四八 · 延喜门朝见","https://www.shidianguji.com/zh/book/NA01977/chapter/1m6da9nd7hbmi"]],
      relatedStories:[{id:"emotion-fl-hehuang-elders",label:"展开河陇老幼的故事"}],
      actions:[label(["longyou","changan"]),focus("changan","hehuang-elders","resident","河陇老幼来到延喜门","849年 · 长安",at("河陇老幼",2700,3000),"geography")],
    }),
    beat("长安在沙州设归义军", "851年 · 唐宣宗大中五年", "沙州（今敦煌） · 长安", [
      speak("往东的关城仍在别人手里。","resolution"),
      speak("851年，天德军报告沙州使者到了。"),
      speak("张议潮的兄长张议潭，把十一州的图籍送到长安。"),
      speak("唐在沙州设归义军。"),
    ],{
      map:"tang-retreat",edition:"result",lensPlaces:["dunhuang","tiande","changan"],
      caption:"天德军为区域约位 · 虚线只示报信绕行方向",
      noteText:"几十年后，沙州的人从同一条走廊向东送出了消息。",
      people:[{name:"张议潭",role:"张议潮的兄长",summary:"851年，他带着十一州的地图和户籍入朝，随后留在长安。"}],
      sources:[["敦煌研究院《敦煌传奇——张议潮归义军》","https://www.dhafund.cn/cms/whhy/290.html"]],
      actions:[label(["dunhuang","changan"]),route([oldRoad.slice(0,4)],"cut",{steady:true}),
        route([["dunhuang","tiande"]],"dispatch",{arc:true,lift:44,traveler:"rider",travelMs:1470,...at("851年",0,3120)}),
        focus("tiande","tiande-report","letter","天德军报告来使","851年 · 沙州使者辗转入朝",at("天德军报告",1490,4590),"message"),
        route([["tiande","changan"]],"dispatch",{traveler:"letter",travelMs:1840,...at("天德军报告",1680,4780)}),
        focus("changan","registers-delivered","book","图籍送到长安","张议潭携十一州图籍入朝",at("图籍送到长安",3400,10600),"message"),
        focus("dunhuang","guiyi-founded","fort","唐廷在沙州设归义军","851年 · 沙州（今敦煌）",at("唐在沙州设归义军",0,11900))],
    }),
    beat("张议潮留在长安，敦煌在壁画里记他", "咸通年间及其后", "长安 · 敦煌莫高窟", [
      speak("十多年后张议潮入长安，死在那里。","resolution"),
      speak("敦煌人把他出行的队伍画在了洞窟墙上。"),
    ],{
      map:"tang-retreat",physical_map:true,lensPlaces:["mogao","changan"],
      caption:"地图定位 · 长安与敦煌莫高窟",
      noteText:"张议潮后来入朝，死在长安。敦煌莫高窟第156窟的出行图留下了地方对他的纪念。",
      sources:[["敦煌研究院 · 张议潮与莫高窟第156窟","https://www.dha.ac.cn/info/1158/2750.htm"]],
      relatedStories:[{id:"emotion-horizon-zhang-yichao",label:"阅读张议潮与莫高窟第156窟"}],
      actions:[label(["dunhuang","changan"]),focus("changan","zhang-at-court","official","张议潮后来入长安","人留在长安",at("入长安",1550,1850)),
        focus("mogao","zhang-mural","book","敦煌莫高窟第156窟","出行画留下地方的记忆",at("洞窟墙上",970,4800),"geography")],
    }),
    beat("从沙州转向唐廷的新都", "904—907年 · 唐末", "沙州 · 长安 · 洛阳", [
      speak("到九百零四年，朱温迫使唐廷迁到洛阳，三年后取代唐朝。","resolution"),
    ],{
      map:"tang-luoyang",lensPlaces:["dunhuang","changan","luoyang"],
      caption:"905年例 · 标出904年迁洛方向",
      noteText:"从设立归义军到唐亡，又过了半个多世纪。",
      actions:[label(["dunhuang","changan","luoyang"]),
        route([["changan","luoyang"]],"dispatch",{traveler:"direction",arrow:true,travelMs:850,...at("迁到洛阳",2050,2350)}),
        focus("luoyang","court-relocated","fort","唐廷迁到洛阳","904年 · 朱温迫使唐廷东迁",at("迁到洛阳",2780,3080)),
        focus("luoyang","tang-ends","fort","唐亡，后梁建立","907年 · 迁都三年后",at("取代唐朝",4120,4420),"blocked"),
      ],
    }),
    beat("唐亡以后，两地的日子接着过", "907—959年 · 五代", "洛阳 · 沙州（今敦煌）", [
      speak("907年，洛阳：后梁经营洛阳并招集返乡者。","resolution"),
      speak("914年，沙州：曹议金掌沙州，曹氏后来开窟。"),
      speak("约934年，敦煌：道真等书手抄经留下题记。"),
      speak("959年，沙州：敦煌妇女重立互助约定。"),
    ],{
      map:"five-dynasties",lensPlaces:["dunhuang","changan","luoyang"],
      caption:"923年例 · 地图上的年份签标示各自的事件时间",
      noteText:"洛阳招回离散的人。沙州由曹议金接掌，归义军延续。当地也有人补写经卷、相约照应邻里。再往东南，看五代后期的金陵。",
      sources:[["荣新江《从几件文物看于阗与敦煌的关系》","https://oldnews.pku.edu.cn/wyyd/dslt/bd225baefe0641c386efea22b0cb2adb.htm"]],
      relatedStories:[{id:"emotion-fl-cao-yijin",label:"展开曹议金接掌沙州"}],
      actions:[label(["dunhuang","luoyang"]),
        route([["luoyangOutskirts","luoyang"]],"supply",{traveler:"party",travelMs:1250,...at("招集返乡者",2570,2870),
          until:"约934年",untilAt:5000}),
        focus("luoyang","luoyang-returning","resident","洛阳招集归人","907年 · 行进方向为示意",at("招集返乡者",2990,3290),"geography"),
        focus("dunhuang","cao-guiyi","official","曹议金接掌沙州","914年 · 归义军在沙州延续",at("曹议金掌沙州",2050,6850)),
        focus("dunhuang","dunhuang-scribes","book","敦煌书手留下题记","约934年 · 道真等人修抄经卷",at("道真",2270,11500),"geography"),
        focus("dunhuang","dunhuang-charter","letter","敦煌妇女重立社约","959年 · 给邻里互助订下约定",at("敦煌妇女重立",2550,17600),"geography"),
      ],
    }),
  ];
}
