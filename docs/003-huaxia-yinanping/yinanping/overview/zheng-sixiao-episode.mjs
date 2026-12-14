import {callout,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";

export const zhengSixiaoId="emotion-v4-zheng-sixiao";
export const zhengSixiaoTitle="郑思肖与《心史》 · 一枝兰，一口井";

const fuzhou=["《福州市志》· 郑思肖","https://data.fjdsfzw.org.cn/upload/Annals/2011/福州市志(第8册)/epub/ops/566.htm"];
const suzhou=["苏州市地方志办公室 · 承天寺、能仁寺","https://dfzb.suzhou.gov.cn/dfzb/fzxh/200902/116b44ceae904eb5a94cfaaf1e60cbae.shtml"];
const templeSite=["苏州市地方志办公室 · 承天寺前巷与旧寺","https://dfzb.suzhou.gov.cn/dfzb/szdq/202104/0f842fe034e14104b91a5e12c4b89538.shtml"];
const stele=["陈宗之《承天寺藏书并碑阴记》","https://zh.wikisource.org/zh-hans/承天寺藏書並碑陰記"];
const afterword=["晚明刊本《书心史后》","https://www.shidianguji.com/zh/book/NA11198/chapter/1kcij4b1dpa2b"];
const museum=["大阪市立美术馆 · 《郑思肖〈墨兰图〉》馆藏研究","https://www.osaka-art-museum.jp/wordpress/wp-content/uploads/2018/04/73a09588db13fd1efcf11d10389a8bbc.pdf#page=1"];
const haw=["Stephen G. Haw · 《心史》晚明托名说","https://doi.org/10.1017/S1356186314000686"];
const zhong=["钟焓 · 《心史·大义略叙》成书时代新考","https://www.academia.edu/45243495/"];

const loc=(name,coords,source,description,labelSide="right",precision="city")=>({
  ...place(name,coords,source,description,labelSide),mapName:name.split(" · ")[0],precision,
});
const places={
  dadu:loc("大都 · 今北京",[116.39,39.91],museum,"从上一故事的大都转看江南，镜头方向不表示郑思肖的行程。","right"),
  suzhou:loc("苏州 · 今苏州古城",[120.622,31.313],suzhou,"郑思肖宋亡后在苏州生活。《墨兰图》的后来题跋也多与苏州一带有关。","left"),
  lianjiang:loc("连江 · 今福建连江一带",[119.54,26.20],fuzhou,"郑思肖籍贯。固定点只标今县域一带，没有画赴苏州的路线。","left","region"),
  temple:loc("承天寺旧址一带 · 苏州古城",[120.616,31.322],templeSite,"取东中市和承天寺前巷附近约位。坐标不指认哪一口井。","right","region"),
  osaka:loc("大阪 · 大阪市立美术馆",[135.5105,34.6500],museum,"《墨兰图》现藏地点。未用线连接安置地点或推定跨海路线。","left","site"),
};

const east=[109.4,23.2,128,43.1], jiangnan=[116.3,27.6,124.5,34.1];
const city=[120.53,31.255,120.705,31.37], shared=[115.2,26.6,139.3,41.3];
const base={map:"dadu",mapLayout:"zheng-sixiao",prioritizeCityLabels:true};
const sceneView=(id,bounds,start,locatorOverview,physical_map=false)=>({
  regionalCamera:{id:zhengSixiaoId+"-"+id,bounds,start},physical_map,
  contextMap:{replaceTerritories:physical_map,references:[],locatorOverview},
});
const pin=(cue,place,label,owner="life")=>({type:"city-control",cue,place,owner,label});
const visual=(cue,place,state)=>({type:"zheng-sixiao-visual",cue,place,state});
const steer=(cue,view,guidance)=>({...callout(cue,guidance),view});

export function zhengSixiaoEpisode(quote) {
  return episode(places,[
    {
      ...base,...sceneView("south",east,[116.9,34,1.06],"大都、苏州与福建连江"),
      phase:"opening",when:"1279年以后 · 入元的江南",area:"大都 / 苏州 / 连江",
      heading:"从文天祥留名的大都，转到郑思肖生活的苏州",
      opening:"大都是元的都城。往南找到江南，再把苏州和郑思肖的籍贯分开看。",
      caption:"1300年疆域年例 · 镜头转向，非人物行程",
      sites:["dadu","suzhou","lianjiang"],
      spoken:[
        say("今天的北京还留着纪念文天祥的碑。把地图往南移，看看南宋灭亡以后，已经归元的江南。","context"),
        say("郑思肖是福建连江人，字忆翁，号所南。宋亡以后，他住在苏州，写诗，也画画。","action"),
      ],
      actions:[
        pin(null,"dadu","大都 · 今北京","yuan"),
        steer("往南移",[119.55,31.15,1.14],"从元大都往南看 · 江南已经入元"),
        pin("福建连江人","lianjiang","籍贯 · 福建连江"),
        visual("福建连江人","lianjiang","origins"),
        pin("住在苏州","suzhou","苏州 · 郑思肖生活处"),
        character("住在苏州","suzhou","郑思肖","南宋遗民、诗人和画家","字忆翁，号所南"),
      ],
      sources:[fuzhou,suzhou,museum],
    },
    {
      ...base,...sceneView("scroll",jiangnan,[120.42,31.36,1.12],"苏州一带 · 墨兰题跋"),
      phase:"action",when:"1306年 · 《墨兰图》",area:"苏州 / 江南",
      heading:"先展开一卷有纪年的墨兰",
      opening:"画上的纪年能独立核对。苏州标生平和早期传存区域，画卷的绘制处没有落到某座院子。",
      caption:"苏州为活动与流传区域 · 画作另有馆藏说明",
      sites:["suzhou"],
      spoken:[
        say("先看一件能见到的东西。郑思肖一三零六年画了一卷墨兰。纸上能看见兰叶和花，却没有画出承托它的泥土。","context"),
        say("后人常从这枝兰读到他对宋的眷念。有人在卷后题字，今天还能展开画卷看。","action"),
      ],
      actions:[
        pin(null,"suzhou","苏州 · 画卷早期流传范围"),
        {...visual("一三零六年","suzhou","orchid"),material:"zheng-orchid"},
        visual("在卷后题字","suzhou","colophon"),
      ],
      sources:[museum,suzhou],
    },
    {
      ...base,map:"qing-before",...sceneView("well",city,[120.614,31.312,1.06],"苏州古城西北 · 承天寺旧址一带",true),
      phase:"action",when:"明崇祯十一年冬 · 晚明记载",area:"苏州古城 / 承天寺旧址一带",
      heading:"到了明末，承天寺有人疏浚枯井",
      opening:"从元代画卷跳到三百多年后的明末。井和开函动作据晚明文字示意。",
      caption:"据晚明记载演示 · 水井确址未指认",
      evidenceLabel:"晚明人写下的出井记载",
      sites:["temple"],quote,
      spoken:[
        say("地图留在苏州，时间跳到明末。陈宗之记，那一年吴中久旱，城里的人到处找水。","context"),
        say("崇祯十一年冬，承天寺的僧人达始疏浚一口枯井。《书心史后》说，他从井里得了一个铁函，打开后见到书稿。","action"),
        say("陈宗之记下内层的题字。","context"),
        say(quote.text,"quote"),
      ],
      actions:[
        pin(null,"temple","承天寺旧址一带 · 约位","ming"),
        visual("时间跳到明末","temple","jump"),
        visual("疏浚一口枯井","temple","well"),
        visual("得了一个铁函","temple","box"),
        visual("打开后见到书稿","temple","opened"),
        visual(quote.text,"temple","inscription"),
      ],
      sources:[stele,afterword,suzhou],
    },
    {
      ...base,map:"qing-before",...sceneView("press",city,[120.613,31.309,1.09],"苏州古城 · 晚明刊刻记载",true),
      phase:"resolution",when:"1640年 · 晚明抄刊与记事",area:"苏州 / 承天寺旧址一带",
      heading:"从一份稿子到许多人能读的书",
      opening:"抄录、呈送和刻印在同一地点以流程示意。不画人物在城内走过的路。",
      caption:"据《承天寺藏书并碑阴记》绘制流程",
      sites:["temple"],
      spoken:[
        say("照陈宗之的记载，陆嘉颖先让人抄录。张劭把书呈给巡抚张国维。张国维拿出自己的俸禄，请人刻印。","action"),
        say("一六四零年，陈宗之写下这段经过。从此，读到《心史》的人，可以是没有到过那口井的人。","resolution"),
      ],
      actions:[
        pin(null,"temple","苏州 · 开井与议刻","ming"),
        visual("让人抄录","temple","copy"),
        visual("把书呈给","temple","present"),
        visual("请人刻印","temple","print"),
        visual("写下这段经过","temple","record"),
      ],
      sources:[stele,afterword],
    },
    {
      ...base,map:"today",...sceneView("legacy",shared,[124.04,33.5,1.03],"今地对照 · 苏州与大阪",true),
      phase:"aftermath",when:"后世争论与今日馆藏",area:"苏州 / 大阪",
      heading:"明人记下了出井，书是谁写的仍要问",
      opening:"苏州标晚明启函地点，大阪标《墨兰图》现藏地点。两件东西各有证据。",
      caption:"今日馆藏与历史地望 · 不示意画卷运输线",
      sites:["temple","osaka"],
      spoken:[
        say("晚明人留下了出井和刻印的记载。至于谁把书放进井里、哪几篇出自郑思肖，还得找别的证据。","context"),
        say("有研究认为整部书是晚明托名。也有研究把其中一篇和别的史料相对照，认为那一篇是元代文字。","resolution"),
        say("那卷画有自己的来历。今天到大阪市立美术馆的馆藏里，还能找到郑思肖的墨兰。接下来，再回宋元之交。往西南到江西信州，看谢枋得一家怎样在战事里走散。","memory"),
      ],
      actions:[
        pin(null,"temple","苏州 · 明人记出井","ming"),
        visual("谁把书放进井里","temple","unknown"),
        visual("整部书是晚明托名","temple","disputed"),
        pin("大阪市立美术馆","osaka","大阪 ·《墨兰图》现藏地","museum"),
        steer("大阪市立美术馆",[131.0,34.32,1.04],"往东 · 看《墨兰图》现藏地点"),
        visual("郑思肖的墨兰","osaka","kept"),
        steer("再回宋元之交",[117.9,29.9,1.02],"回到宋元之交 · 下一篇从信州讲起"),
      ],
      relatedStories:[link("emotion-v4-xie-fangde","谢枋得 · 宋亡以后")],
      sources:[stele,haw,zhong,museum],
    },
  ],{eraLabel:"宋元易代 · 后世见证",shortLabels:true});
}
