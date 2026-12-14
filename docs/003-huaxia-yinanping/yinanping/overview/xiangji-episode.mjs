import {callout,character,episode,place,say} from "./pre-qin-episode-tools.mjs";

export const xiangjiId="emotion-v4-gui-youguang";
export const xiangjiTitle="归有光与《项脊轩志》";

const essay=["归有光《项脊轩志》·《震川集》","https://www.shidianguji.com/book/SK3088/chapter/1kf3qp273pafe"];
const transcript=["《震川先生集》卷十七 ·《项脊轩志》","https://zh.wikisource.org/wiki/項脊軒志"];
const bio=["《明史》卷二八七 · 归有光传","https://zh.wikisource.org/wiki/明史/卷287#歸有光"];
const family=["归有光《请敕命事略》·《震川先生集》","https://www.shidianguji.com/book/SBCK268/chapter/SBCK268_487"];
const exhibit=["昆山市人民政府 · 归有光纪念馆及模拟项脊轩","https://www.ks.gov.cn/kss/whzc/202106/4f92780d7c244c85918a29136e71fe22.shtml"];
const longchang=["贵州大学中国文化书院 · 龙冈书院的历史过往","https://acc.gzu.edu.cn/2021/0310/c5685a147523/page.htm"];

const loc=(name,coords,source,description,labelSide="right")=>({
  ...place(name,coords,source,description,labelSide),mapName:name.split(" · ")[0],
});
const places={
  xiuwen:loc("龙场 · 今贵州修文",[106.592,26.843],longchang,"上一站的何陋轩在贵州龙场。这里换到另一件故事。","left"),
  suzhou:loc("苏州府 · 江南方位",[120.62,31.30],bio,"明代昆山县属苏州府。点标府城一带。","left"),
  kunshan:loc("昆山 · 项脊轩旧屋确址未详",[120.96,31.38],bio,"据传记标归有光家乡昆山，只作区域方位。原文未给旧屋确址。"),
  museum:loc("归有光纪念馆 · 震川小学一带",[121.003,31.388],exhibit,"昆山市政府记载馆内布置了项脊轩模拟场景，此点标当代纪念馆一带。"),
};
const base={map:"ming-beijing",mapLayout:"xiangji",physical_map:true,prioritizeCityLabels:true,
  evidenceLabel:"主要依据归有光自述 · 旧屋空间为阅读示意",
  characterArt:{src:"assets/tour/portraits/ming-longchang.svg",cellSize:96,columns:3,
    roles:["scholar","court","villager"],caption:"按身份绘制的示意，非人物真容"},
};
const lens=(id,bounds,start,locatorOverview,compactStart)=>({
  regionalCamera:{id:xiangjiId+"-"+id,bounds,start,compactStart},
  contextMap:{replaceTerritories:true,references:[],locatorOverview},
});
const jiangnan=lens("jiangnan",[119.25,30.22,122.83,32.64],[120.79,31.4,1],"昆山在苏州府东面 · 旧屋确址未详",[120.78,31.42,.90]);
const pin=(cue,place,label,owner="xj-kunshan")=>({type:"city-control",cue,place,owner,label});
const stage=(cue,state,extra={})=>({type:"xiangji-visual",cue,state,place:"kunshan",locate:false,...extra});
const intro="旧屋格局据原文示意 · 昆山只作区域定位";
const texts=[essay,transcript];

export function xiangjiEpisode(quote) {
  return episode(places,[
    {
      ...base,...lens("handoff",[104.4,24.3,124.4,34.1],[113.7,29.2,1],"从贵州转到江南昆山",[114.05,29.2,.92]),
      phase:"opening",when:"明嘉靖年间 · 回到江南",area:"贵州龙场 / 苏州府 / 昆山",
      heading:"从贵州的何陋轩，到江南的项脊轩",
      opening:"先在全图找两处，再沿长江下游看到苏州府与昆山。",
      caption:"从龙场切到昆山是叙事转场 · 旧屋确址未详",
      sites:["xiuwen","suzhou","kunshan"],
      spoken:[
        say("上一回，我们在贵州龙场，看乡亲给王阳明搭了一间屋。现在把地图向东移，到长江下游的江南。从明代苏州府城往东，就是昆山县。归有光是昆山人。","context"),
        say("他字熙甫，后来以写文章闻名。年轻时，他在家里一间小屋读书，叫它项脊轩，又写文章记下了它。旧屋的确切位置，原文没有交代。地图上标的是昆山一带。","action"),
      ],
      actions:[
        pin(null,"xiuwen","龙场 · 上一篇","xj-past"),
        {...callout("把地图向东移","从贵州转到江南 · 只表示导览方向"),view:[117.3,30.45,1.05]},
        pin("苏州府城往东","suzhou","苏州府城 · 长江下游","xj-past"),
        pin("就是昆山县","kunshan","昆山 · 明代县域参照"),
        character("归有光是昆山人","kunshan","归有光","scholar","字熙甫 · 明代昆山人","他在家里"),
        stage("叫它项脊轩","study"),
        stage("原文没有交代","location"),
      ],
      sources:[bio,essay,longchang],
    },
    {
      ...base,...jiangnan,
      phase:"action",when:"初写《项脊轩志》时",area:"昆山 / 归家小书斋",
      heading:"屋里漏雨，他开了四扇窗",
      opening:"沿用同一间屋的示意图。看雨点落到书案旁，再看修过的屋顶、四扇窗和庭院的反光。",
      caption:intro,sites:["kunshan"],
      spoken:[
        say("这原是归家的旧南阁，却朝北，小得只够一个人住。下雨时水漏进来，书桌挪开也找不到干地方。一过中午，屋里就暗了。","context"),
        say("归有光先补好漏雨的地方，又在屋前开四扇窗，给院子围上墙。南边的阳光照过来，反进屋里，屋里才亮。他还在庭里种了兰、桂、竹木，借来的书排满书架。","action"),
      ],
      actions:[
        pin(null,"kunshan","昆山 · 旧书斋确址未详"),
        stage("却朝北","darkRoom"),
        stage("下雨时水漏进来","rain"),
        stage("先补好漏雨的地方","patch"),
        stage("开四扇窗","windows"),
        stage("南边的阳光","sunlight"),
        stage("庭里种了兰","garden"),
        stage("借来的书排满书架","shelves"),
      ],
      sources:texts,
    },
    {
      ...base,...jiangnan,
      phase:"action",when:"文章里的旧事 · 母亲与乳母",area:"归家庭院 / 一扇门",
      heading:"隔着门问冷暖的人，是他的母亲",
      opening:"庭院分隔之后，跟着乳母的讲述回到门边。门里门外的两个人，按原文里回应彼此的位置关系示意。",
      caption:intro,sites:["kunshan"],
      spoken:[
        say("过去院子南北相通。几位叔伯分开过日子，各家另起炉灶。院里添了门和隔挡，起先是篱笆，后来变成了墙。","context"),
        say("家里一位照料过两代人的老妇，指着屋里一处，说归有光的母亲周氏曾站在那里。她记得，归有光的姐姐还在自己怀里哭。母亲在门的另一边用手指叩门，问孩子冷不冷、想不想吃东西。老妇隔门应答。讲到这里，归有光和她都哭了。","action"),
      ],
      actions:[
        pin(null,"kunshan","昆山 · 归家一带"),
        stage("院子南北相通","openYard"),
        stage("起先是篱笆","fence"),
        stage("后来变成了墙","wall"),
        stage("一位照料过两代人","nurse"),
        stage("姐姐还在自己怀里哭","sister"),
        stage("用手指叩门","knock"),
        stage("老妇隔门应答","reply"),
        stage("归有光和她都哭了","tears"),
      ],
      sources:[essay,transcript,family],
    },
    {
      ...base,...jiangnan,
      phase:"action",when:"少年读书时 · 祖母来访",area:"项脊轩 / 书案与屋门",
      heading:"祖母关上门，又带着一块象牙笏回来",
      opening:"画面跟着祖母从书案边到门口，再回到这里。她带来的笏是家中长辈上朝用过的手板。",
      caption:intro,sites:["kunshan"],
      spoken:[
        say("归有光还记得，少年时祖母来书斋找他，问他怎么整天默默坐在这里。离开时，她把门合上，自己念叨，家里人读书久未有成，这孩子还让人盼得吗？","context"),
        say("没一会儿，她拿一块象牙笏回来。那是上朝时手里拿的手板，祖母说自家祖上曾用它上朝，还说，将来你也会用到它。写下这段时，归有光说，回看旧物和旧处，事情就像发生在昨天。","action"),
      ],
      actions:[
        pin(null,"kunshan","昆山 · 归家一带"),
        stage("祖母来书斋","grandmother"),
        stage("把门合上","closeDoor"),
        stage("拿一块象牙笏","tablet"),
        stage("将来你也会用到它","handOver"),
        stage("回看旧物和旧处","oldThings"),
      ],
      sources:texts,
    },
    {
      ...base,...jiangnan,
      phase:"action",when:"初稿以后第五年 · 妻子来到书斋",area:"项脊轩 / 同一张书案",
      heading:"她在这里问旧事，也伏在桌旁学写字",
      opening:"正文和补记之间隔着几年。借书、读书的案子，在补记里也留下了妻子的痕迹。",
      caption:intro,sites:["kunshan"],
      spoken:[
        say("初稿写成五年后，妻子魏氏嫁到归家。她常到书斋来，问归有光一些古人的事，有时靠着桌子学写字。","context"),
        say("有一回她回娘家，妹妹们问，听说姐姐家有间阁子，阁子是什么？这句寻常的话，也被归有光写进了后来的补记。","action"),
      ],
      actions:[
        pin(null,"kunshan","昆山 · 妻子来过的书斋"),
        stage("妻子魏氏嫁到归家","wife"),
        stage("问归有光一些古人","talk"),
        stage("靠着桌子学写字","brush"),
        stage("妹妹们问","sistersAsk"),
        stage("写进了后来的补记","postscript"),
      ],
      sources:[essay,transcript,family],
    },
    {
      ...base,...jiangnan,
      phase:"resolution",when:"妻子嫁来六年后 · 又过两年修屋",area:"项脊轩 / 空下来的书案",
      heading:"旧屋后来修好了，常来的人已经不在",
      opening:"把补记里的三个时点分开。人先离开，然后是屋子损坏、病中再修。",
      caption:intro,sites:["kunshan"],
      spoken:[
        say("魏氏嫁来六年后去世。书斋坏了，也没有修。又过两年，归有光卧病在家，才请人再修这间南阁。修过后的样子跟原来略有不同，原文只说到这里。","context"),
        say("后来归有光多在外面，很少再住这间屋。补记写完这次修屋，没有再写屋里的人。他把最后一句留给了院里的树。","resolution"),
      ],
      actions:[
        pin(null,"kunshan","昆山 · 归家一带"),
        stage("六年后去世","absence"),
        stage("又过两年","twoYears"),
        stage("请人再修","secondRepair"),
        stage("很少再住这间屋","empty"),
      ],
      sources:texts,
    },
    {
      ...base,map:"today",...jiangnan,
      phase:"aftermath",eraLabel:"今日寻迹 · 江苏昆山",when:"从今天的纪念馆，回到文章末句",area:"昆山 / 纪念馆 / 书中的庭院",
      heading:"最后，他只写那棵已经长大的枇杷树",
      opening:"标出现代纪念馆所在的大致区域，再把注意力交还给文章里的那棵树。",
      caption:"馆内是模拟场景 · 原屋确址未详 · 树是原文意象示意",
      sites:["kunshan","museum"],quote,
      spoken:[
        say("今天，昆山的归有光纪念馆设有按文章布置的模拟书斋。读到文章最后，归有光的笔已经离开屋里，停在院中的一棵枇杷树上。","context"),
        say("他说，那棵树是在妻子去世的那一年种下的。写到这里时，它已经长高，枝叶撑开，像一把伞。","memory"),
        say(quote.text,"quote"),
      ],
      actions:[
        pin(null,"kunshan","昆山 · 旧屋确址未详","xj-past"),
        pin("昆山的归有光纪念馆","museum","归有光纪念馆 · 现代展陈"),
        stage("模拟书斋","museum",{place:"museum"}),
        stage("院中的一棵枇杷树","sapling"),
        stage("枝叶撑开","canopy"),
        stage(quote.text,"finalWords",{cueKind:"quote",text:quote.text}),
      ],
      sources:[essay,transcript,exhibit],
    },
  ],{eraLabel:"明 · 嘉靖年间",shortLabels:true});
}
