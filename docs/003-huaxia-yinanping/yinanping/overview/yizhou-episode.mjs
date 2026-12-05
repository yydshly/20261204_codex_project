// Standalone edit of the archive's five scenes. Place anchors and the
// quoted appointment come from the existing tour and story records.
export const yizhouId = "emotion-fl-yuan-guangting";

const oldRoad = ["changan","longyou","hexi","dunhuang","yizhou"];
const forts = ["yizhou","beiting","anxi"];
const label = (places, options={}) => ({type:"light",places,...options});
const route = (paths, tone, options={}) => ({type:"route",paths,tone,approximate:true,...options});
const evidence = (place, symbol, label, cue, fallback=900) => ({type:"evidence",place,symbol,label,cue,fallback});
const speak = (text, kind="narration") => ({kind,text});

export function editYizhou(episode, story) {
  const [,traffic,blocked,waiting,siege,dispatch] = episode;
  const scene = traffic.scene;
  const edit = (shot, {title, when, area, spoken, ...visual}) => ({
    ...shot, ...visual, scene, spoken, heading:title, orientation:{when,area},
    narration:spoken.filter(line=>line.kind!=="quote").map(line=>line.text).join(""),
  });
  return [
    edit(episode[0],{
      title:"一座城还能等到谁？", when:"天宝末年至安史之乱以后", area:"长安 · 河西 · 伊州",
      map:traffic.map, lensPlaces:oldRoad,
      actions:[label(["changan","yizhou"],{stagger:420})],
      spoken:[speak("河西的路断了，伊州守军还能等到谁？","question")],
    }),
    edit(traffic,{
      title:"一条送粮和传信的路", when:"天宝末年", area:"从长安经敦煌到伊州",
      caption:"青绿虚线 · 通往伊州的旧路走向示意", lensPlaces:oldRoad,
      actions:[
        label(["changan","dunhuang","yizhou"],{stagger:260}),
        evidence("yizhou","fort","袁光庭到任","到伊州任刺史",650),
        route([oldRoad],"supply",{cue:"沿河西走廊",fallback:1500,traveler:"cargo"}),
        evidence("hexi","letter","粮食与文书来往","文书、粮食和人",3100),
      ],
      spoken:[
        speak("天宝末年，袁光庭到伊州任刺史。"),
        speak("沿河西走廊西行，过敦煌一带，就是通往伊州的方向。","context"),
        speak("伊州在今天的哈密一带。","context"),
        speak("文书、粮食和人，都沿着河西这条路来往。"),
      ],
    }),
    edit(blocked,{
      title:"边兵东调，河西易手", when:"755年安史之乱以后", area:"伊州 · 河西 · 陇右 · 长安",
      map:traffic.map, edition:undefined, next_map:blocked.map, nextEdition:blocked.edition,
      cutCue:"吐蕃陆续", cutOffset:2640, cutAfter:2900, lensPlaces:oldRoad,
      controlChange:{from:"Tang Dynasty",to:"Tibetan Empire"},
      caption:"青绿虚线 · 原有通道",
      afterCaption:"斜纹 · 754年唐地至800年转入吐蕃的范围",
      actions:[
        label(["changan","longyou","hexi","dunhuang"]),
        label(["yizhou"],{outline:"Tang Dynasty"}),
        route([oldRoad],"supply",{steady:true,until:"一段一段断了",untilAt:5550}),
        route([["hexi","longyou","changan"]],"march",{cue:"边兵东调",cueOffset:1320,fallback:1620,
          traveler:"garrison",travelMs:2370,arrow:true,until:"一段一段断了",untilAt:5550}),
        {type:"note",text:"靛蓝箭头 · 部分边兵东调，方向示意",cue:"边兵东调",cueOffset:1320,fallback:1620},
        {type:"break",paths:[["longyou","hexi","dunhuang","yizhou"]],tone:"cut",fragment:true,
          remaining:[["changan","longyou"]],cue:"一段一段断了",fallback:5550},
        evidence("hexi","pass","河西交通中断","一段一段断了",5550),
        {type:"note",text:"斜纹 · 唐地易手　灰色断线 · 旧路受阻",cue:"一段一段断了",fallback:5550},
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
      lensPlaces:["anxi","beiting","changan","yizhou"], caption:"使者借道回纥（靛蓝），受阻旧路（灰） · 均为示意",
      actions:[
        label(["anxi","beiting","changan"]),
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
