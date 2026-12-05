// Shared by the map overview and the standalone story. The city marker is a
// regional anchor in present-day Hami, not an identification of the old walls.
export const yizhouId = "emotion-fl-yuan-guangting";

const oldRoad = ["changan","longyou","hexi","dunhuang","yizhou"];
const forts = ["yizhou","beiting","anxi"];
const label = (places, options={}) => ({type:"light",places,...options});
const route = (paths, tone, options={}) => ({type:"route",paths,tone,approximate:true,...options});
const evidence = (place, symbol, label, cue, fallback=900) => ({type:"evidence",place,symbol,label,cue,fallback});
const speak = (text, kind="narration") => ({kind,text});
const yizhouHere = "伊州（今哈密一带）";
const eastward = "边兵东调";
const brokenRoad = "路一段一段断了";

export function editYizhou(episode, story) {
  const [,traffic,blocked,waiting,siege,dispatch] = episode;
  const places = {...traffic.scene.places};
  places.yizhou = {...places.yizhou,name:"伊州（约位）"};
  places.dunhuang = {...places.dunhuang,name:"沙州（今敦煌）"};
  const scene = {...traffic.scene,places};
  const edit = (shot, {title, when, area, spoken, ...visual}) => ({
    ...shot, ...visual, scene, spoken, heading:title, orientation:{when,area},
    narration:spoken.filter(line=>line.kind!=="quote").map(line=>line.text).join(""),
  });
  return [
    edit(episode[0],{
      title:"袁光庭是谁？", when:"天宝末年", area:yizhouHere,
      map:traffic.map, lensPlaces:oldRoad, physical_map:true,
      caption:"唐伊州治伊吾县，约在今哈密一带", sources:[
        ["《旧唐书·袁光庭传》","https://zh.wikisource.org/zh-hant/舊唐書/卷187下#袁光庭"],
        ["伊吾县人民政府 · 历史沿革","https://www.xjyiwu.gov.cn/xjyiwu/c119601/list_tt.shtml"],
      ],
      actions:[
        label(["changan","hexi","dunhuang"]), label(["yizhou"],{outline:"Tang Dynasty"}),
        {type:"actor",place:"hexi",symbol:"soldier",fallback:250},
        evidence("yizhou","fort","由河西戍将出任伊州刺史","到伊州任刺史",1600),
      ],
      noteText:"《旧唐书》称他是河西戍将，也就是驻守河西的唐军将领。",
      spoken:[speak("天宝末年，袁光庭到伊州任刺史。"),speak("伊州在今天的哈密一带。","context")],
    }),
    edit(traffic,{
      title:"他要守的城，在河西通道的西头", when:"安史之乱前", area:"长安 · 河西 · 沙州 · 伊州",
      caption:"青绿虚线 · 唐代通道走向示意", lensPlaces:oldRoad, physical_map:true,
      actions:[
        label(["changan","hexi","dunhuang"]), label(["yizhou"],{outline:"Tang Dynasty"}),
        route([oldRoad],"supply",{cue:"沿河西走廊",fallback:500,traveler:"cargo",travelMs:4250}),
        evidence("hexi","letter","交通线 · 运人、运粮、传文书","文书、粮食和人",5100),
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
        route([["hexi","longyou","changan"]],"march",{cue:eastward,cueOffset:1320,fallback:1220,
          traveler:"garrison",travelMs:2530,arrow:true}),
        {type:"note",text:"蓝箭头 · 西部部分边兵向东平叛（方向示意）",cue:eastward,cueOffset:1320,fallback:1220},
        {type:"break",paths:[["longyou","hexi","dunhuang","yizhou"]],tone:"cut",fragment:true,
          remaining:[["changan","longyou"]],cue:brokenRoad,fallback:5850},
        evidence("hexi","pass","河西交通中断",brokenRoad,5850),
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
      actions:[
        label(forts,{stagger:270,outline:"Tang Dynasty"}),
        route([["yizhou","dunhuang"]],"cut",{steady:true}),
        evidence("yizhou","letter","与长安失联十余年","音问隔绝十余年",1500),
      ],
      spoken:[
        speak("伊州、北庭、安西多次派出使者，音问隔绝十余年。"),
        speak("援军始终没有到。","resolution"),
      ],
    }),
    edit(siege,{
      title:"伊州固守：援军未至，城中粮尽", when:"伊州被围期间", area:"伊州（今哈密一带）",
      lensPlaces:["yizhou"], physical_map:true, caption:"守势示意 · 伊州为区域约位",
      actions:[
        {type:"stronghold",place:"yizhou",siege:{cue:"反复招降",fallback:320},
          hold:{cue:"始终拒绝",cueOffset:1520,fallback:1820},
          exhausted:{cue:"粮尽兵竭",fallback:3750}},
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
        label(["changan","dunhuang"]), label(["anxi","beiting"],{outline:"Tang Dynasty"}),
        route([oldRoad],"cut",{steady:true}),
        route([["anxi","changan"],["beiting","changan"]],"dispatch",{arc:true,lift:123,
          cue:"西域的奏报",fallback:650,traveler:"rider"}),
        evidence("changan","letter","长安收到伊州死讯",story.quote.text,3200),
        {type:"float",voice:true,cueKind:"quote",fallback:4050},
      ],
      spoken:[
        speak("公元781年，西域的奏报终于到了长安，朝廷才得知他的死讯，追赠了官职。","resolution"),
        speak(story.quote.text,"quote"),
      ],
    }),
    edit(episode.at(-1),{
      title:"史书留下了谁的名字", when:"后世的记忆", area:"伊州（今哈密一带）",
      map:blocked.map, edition:blocked.edition, lensPlaces:["yizhou"], physical_map:true,
      caption:"故事发生地 · 《新唐书》后来写入袁光庭的事",
      actions:[label(["yizhou"]),evidence("yizhou","book","《新唐书·忠义传》","编修《新唐书》",750)],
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
  const scene = {...episodeScene,places:{...episodeScene.places,
    luoyang:{name:"洛阳",coords:[112.57,34.72]},
  }};
  const beat = (heading,when,area,spoken,visual) => ({
    ...shot,scene,heading,orientation:{when,area},spoken,
    narration:spoken.map(line=>line.text).join(""),time:15000,...visual,
  });
  return [
    beat("沿旧路回看沙州", "约七十年后 · 848年", "伊州 · 沙州（今敦煌）", [
      speak("唐军退出河西后，沙州在吐蕃治下过了许多年。","resolution"),
      speak("大中初年，张议潮趁吐蕃内乱率众起事，夺下沙州。"),
    ],{
      map:"tang-retreat",edition:"result",lensPlaces:oldRoad,
      caption:"底色参照800年例 · 848年沙州起事以城标呈现",
      noteText:"781年，长安得知伊州的结局。再沿旧路往东看敦煌。约七十年后，沙州的局势变了。",
      sources:[["中国社会科学网 · 敦煌文献中的沙州起事年代","https://www.cssn.cn/dkzgxp/zgxp_zgshkx/2021nd8q/202208/t20220822_5479840.shtml"]],
      actions:[label(["yizhou","dunhuang","changan"]),route([oldRoad],"cut",{steady:true}),
        evidence("dunhuang","fort","848年 · 沙州起事","张议潮",5000)],
    }),
    beat("长安在沙州设归义军", "851年 · 唐宣宗大中五年", "沙州（今敦煌） · 长安", [
      speak("往东的关城仍在别人手里。","resolution"),
      speak("851年，天德军报告沙州使者到了。"),
      speak("他的兄长把十一州的图籍送到长安，唐在沙州设归义军。"),
    ],{
      map:"tang-retreat",edition:"result",lensPlaces:oldRoad,
      caption:"底色参照800年例 · 弧线只表示沙州与长安的往来",
      noteText:"伊州守的是联络中断之后的一座城。几十年后，沙州的人从同一条走廊向东送出了消息。",
      actions:[label(["yizhou","dunhuang","changan"]),
        route([["dunhuang","changan"]],"dispatch",{arc:true,lift:62,traveler:"rider",cue:"天德军报告",fallback:2400}),
        evidence("dunhuang","fort","851年 · 归义军","唐在沙州",6700)],
    }),
    beat("从沙州转向唐廷的新都", "904—907年 · 唐末", "沙州 · 长安 · 洛阳", [
      speak("到九百零四年，朱温迫使唐廷迁到洛阳，三年后取代唐朝。","resolution"),
    ],{
      map:"tang-luoyang",lensPlaces:["dunhuang","changan","luoyang"],
      caption:"905年例 · 标出904年迁洛方向",
      noteText:"从设立归义军到唐亡，又过了半个多世纪。",
      actions:[label(["dunhuang","changan","luoyang"]),
        route([["changan","luoyang"]],"dispatch",{traveler:"direction",arrow:true,cue:"迁到洛阳",cueOffset:1230,fallback:2400}),
        {...evidence("luoyang","fort","907年 · 唐亡，后梁建立","取代唐朝",5600),cueOffset:3400},
      ],
    }),
    beat("唐亡以后，两地的日子接着过", "907—959年 · 五代", "洛阳 · 沙州（今敦煌）", [
      speak("907年，洛阳：后梁经营洛阳并招集返乡者。","resolution"),
      speak("约934年，敦煌：道真等书手抄经留下题记。"),
      speak("959年，沙州：敦煌妇女重立互助约定。"),
    ],{
      map:"five-dynasties",lensPlaces:["dunhuang","changan","luoyang"],
      caption:"923年例 · 地图上的年份签标示各自的事件时间",
      noteText:"洛阳招回离散的人，沙州仍有人补写经卷、相约照应邻里。下一站沿地图向东南，看五代后期的金陵。",
      actions:[label(["dunhuang","luoyang"]),
        evidence("luoyang","resident","907年 · 洛阳招集归人","招集返乡者",400),
        {...evidence("dunhuang","book","约934年 · 敦煌书手留下题记","道真",4000),until:"重立互助约定",untilAt:8000},
        evidence("dunhuang","letter","959年 · 敦煌妇女重立互助约定","重立互助约定",8000),
      ],
    }),
  ];
}
