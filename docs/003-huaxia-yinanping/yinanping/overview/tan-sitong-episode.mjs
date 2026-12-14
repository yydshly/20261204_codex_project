import {arrow,character,episode,link,original,place,say} from "./pre-qin-episode-tools.mjs";

export const tanSitongId="emotion-horizon-tan-sitong";
export const tanSitongTitle="谭嗣同：从长沙讲堂到北京菜市口";

const harbor=["威海市政协 · 《威海市志》所载刘公岛失守","https://zx.weihai.gov.cn/art/2024/9/12/art_162756_4886045.html"];
const treaty=["《马关条约》原文","https://zh.wikisource.org/zh-hans/马关条约"];
const home=["湖南省政府 · 谭嗣同故居与谭嗣同祠","https://www.hunan.gov.cn/hnszf/jxxx/hslv/c101474/202108/t20210827_20403688.html"];
const liang=["梁启超《谭嗣同传》","https://zh.wikisource.org/zh-hans/譚嗣同傳_(梁啟超)"];
const ren=["谭嗣同《仁学界说》","https://zh.wikisource.org/zh-hans/仁學界說"];
const editions=["北京大学《儒藏》· 《仁学》的写作与传本","https://ruzang.pku.edu.cn/rzen/info/1017/1083.htm"];
const society=["湖南省社会科学院 · 南学会讲会与《湘报》","https://www.hnass.cn/uploads/soft/20220330/1-2203301JH02Z.pdf#page=78"];
const lecture=["《图书馆论坛》· 南学会讲演、答问与《湘报》","https://yangtze.silkroadinfo.org.cn/2020/2/20200228204342096%E7%BB%B4%E6%96%B0%E6%97%B6%E6%9C%9F%E5%9C%B0%E6%96%B9%E5%AD%A6%E4%BC%9A%E3%80%81%E5%AD%A6%E6%A0%A1%E4%B8%8E%E6%8A%A5%E5%88%8A%E9%98%85%E8%AF%BB%E7%9A%84.pdf#page=3"];
const edict=["光绪《明定国是诏》· 1898年6月","https://zh.wikisource.org/zh-hans/明定國是詔"];
const duties=["茅海建 · 戊戌变法期间司员士民上书研究","https://www.aisixiang.com/data/137714.html"];
const hall=["北京地方史资料 · 浏阳会馆与谭嗣同","https://zt.bjcc.gov.cn/resources/topics/PC/zxyd/item32.pdf#page=317"];
const jail=["孔祥吉 · 所见唐烜《留庵日钞》传抄文字","https://collection.sina.com.cn/gjsb/20110117/144212433.shtml"];
const execution=["新华社 · 戊戌六君子与戊戌变法","https://cpc.people.com.cn/n1/2018/1109/c421684-30391598.html"];
const oldCity=["北京市政府 · 北京中轴线保护管理规划，历史河湖水系及老城轮廓","https://www.beijing.gov.cn/zhengce/zhengcefagui/202301/W020230130329977849629.pdf#page=141"];
const palace=["故宫博物院 · 瀛台所在及光绪被幽禁","https://www.dpm.org.cn/collection/paint/233811.html"];

const places={
  liugong:place("刘公岛 · 接威海卫",[122.185,37.507],harbor,"沿用威海卫篇的点。灰线只引导视线转到湖南。","right"),
  liuyang:place("浏阳 · 谭嗣同家乡",[113.642,28.163],home,"今浏阳市城区，以谭嗣同故居一带定位。","right"),
  changsha:place("长沙 · 湖南省城",[112.978,28.201],society,"标长沙旧城，讲会地点另作提示。","left"),
  salon:place("长沙孝廉堂 · 南学会讲会",[112.983,28.196],society,"以长沙旧城东部为区域参照，不指现存讲堂。","right"),
  nanjing:place("南京 · 清代江宁",[118.79,32.04],liang,"据梁启超记载标在南京候补期间的著述地点，不定位具体住所。","above"),
  beijing:place("北京 · 清代京师",[116.39,39.91],hall,"与上一篇北京坐标相同，用于南北定位。","right"),
  council:place("紫禁城 · 军机处",[116.391,39.916],duties,"取紫禁城内军机处一带。","right"),
  guild:place("浏阳会馆 · 谭嗣同在京住处",[116.368,39.885],hall,"今西城北半截胡同一带，故居与会馆同指此地。","left"),
  legation:place("日本使馆 · 旧使馆区域",[116.408,39.900],liang,"以旧使馆区为约位，传记未给见面的确切房间。","right"),
  caishikou:place("菜市口 · 六君子遇害",[116.368,39.888],execution,"标菜市口旧街区一带，方位为示意，不给出具体刑场边界。","left"),
  shanghai:place("上海 · 《亚东时报》",[121.49,31.23],editions,"旧上海城厢一带，标刊载城市，不指报馆准确门牌。","left"),
  yokohama:place("横滨 · 《清议报》",[139.643,35.448],editions,"标日本横滨市区，不指具体印刷地址。","right"),
  yingtai:place("瀛台 · 中南海南端",[116.380,39.903],palace,"位于中南海的南海内，在紫禁城西南侧。","left"),
};

const art={src:"assets/tour/portraits/qing-tan-sitong.svg",cellSize:96,columns:4,
  roles:["reformer","educator","speaker","editor","emperor","empress"],caption:"谭嗣同为旧照裁切，其余按身份绘制示意"};
const base={map:"taiwan",segment:0,mapLayout:"tan-sitong",prioritizeCityLabels:true,characterArt:art};
const local={...base,physical_map:true,contextMap:{replaceTerritories:true,references:[]}};
const lens=(id,bounds,start,compactStart=start)=>({regionalCamera:{id:"tan-sitong-"+id,bounds,start,compactStart}});
const east=lens("east",[107.45,24.95,126.3,43.15],[116.27,34.23,1],[116.06,34.23,.91]);
const hunan=lens("hunan",[112.36,27.72,114.22,28.71],[113.25,28.22,1],[113.32,28.25,.88]);
const jiangnan=lens("jiangnan",[111,26,122.45,34.85],[117,30.5,1],[117.1,30.75,.91]);
const capital={
  ...lens("capital",[116.330,39.858,116.449,39.950],[116.387,39.905,1],[116.387,39.908,.93]),
  localRelief:{file:"assets/tour/sources/tan-sitong-beijing.svg",bounds:[116.330,39.855,116.450,39.955]},
  mapAttribution:["《北京中轴线保护管理规划》· 老城示意",oldCity[1]],
};
const prints=lens("prints",[116,25,144.25,41],[130,33.45,1],[130.85,33.6,.86]);
const pin=(cue,place,label,owner="reference")=>({type:"city-control",cue,place,label,owner});
const card=(cue,state,place,material)=>({type:"tan-sitong-visual",cue,state,place,locate:false,panelHeight:158,
  ...(material&&{material}),
});
const walk=(cue,path,direction,until,traveler="direction",tone="planned")=>({
  ...arrow(cue,path,direction,tone,traveler,until),compact:true,priorityLabel:true,directionOverall:true,
});
const handoff=(cue,path,direction,until)=>({...walk(cue,path,direction,until,"direction","tan-shift"),approximate:true});

export function tanSitongEpisode(quote){
  return episode(places,[
    {
      ...base,...east,phase:"opening",when:"1895年 · 甲午战败后",area:"刘公岛 / 湖南浏阳",
      heading:"从刘公岛回望湖南，战败之后有人开始办新学",
      caption:"1900年例参照甲午战后格局 · 灰线表示导览转场",
      opening:"刘公岛在山东半岛东端，浏阳在湖南省城长沙的东面。",
      sites:["liugong","liuyang","changsha"],
      spoken:[
        say("上一站是刘公岛。北洋舰队覆没后，清廷在《马关条约》里答应割地和赔款。现在把视线往西南拉，从黄海转到湖南浏阳。","context"),
        say("谭嗣同的家乡就在浏阳。按梁启超的记述，甲午战败以后，他更急着提倡新学，先在家乡把同道召集起来。他想改变的事，既有怎么学新知识，也有谁能开口谈世事。"),
      ],
      actions:[
        pin(null,"liugong","刘公岛 · 接威海卫"),
        handoff("往西南拉",["liugong","liuyang"],"导览向西南 · 刘公岛 → 湖南浏阳","家乡就在"),
        pin("家乡就在","liuyang","浏阳 · 谭嗣同家乡"),
        pin("从黄海转到湖南","changsha","长沙 · 湖南省城"),
        character("家乡就在","liuyang","谭嗣同","reformer","浏阳人 · 提倡新学"),
        card("甲午战败以后","learn","liuyang"),
      ],sources:[harbor,treaty,home,liang],
    },
    {
      ...base,...jiangnan,phase:"action",when:"1896—1897年 · 写作《仁学》",area:"浏阳 / 南京",
      heading:"《仁学》说的“通”，是让什么不再隔绝",
      caption:"江宁即南京 · 据梁启超追记标著述城市",
      opening:"从湖南转到长江下游的南京。谭嗣同曾在那里候补做官，也在那里写《仁学》。",
      sites:["liuyang","nanjing"],
      spoken:[
        say("谭嗣同后来在南京候补知府。梁启超说，他在这里读儒书和佛经，也拿西学来参照。一八九六到一八九七年间，他写下《仁学》。"),
        say("他在开头把通放在第一位。人与人之间，自己与外界之间，原本隔着许多成规。他连男女之间、上下之间的成规也拿出来问。战败让他急着找出路，这本书追问的是，人能不能少受一些旧规矩的限制。"),
      ],
      actions:[
        pin(null,"liuyang","浏阳 · 湖南"),
        pin("在南京候补知府","nanjing","南京 · 清代江宁"),
        character("在南京候补知府","nanjing","谭嗣同","reformer","南京候补期间读书和著述","他在开头"),
        card("他写下《仁学》","renBook","nanjing","tan-sitong-photo"),
        card("把通放在第一位","renIdea","nanjing"),
      ],sources:[liang,ren,editions],
    },
    {
      ...local,...hunan,phase:"action",when:"1897—1898年 · 湖南新学",area:"浏阳 / 长沙 / 孝廉堂",
      heading:"从学堂到讲会，再把讲稿印到报纸上",
      caption:"长沙旧城作区域参照 · 人物标识随旁白出现",
      opening:"浏阳在东，省城长沙在西。回到湖南以后，他的讲稿有了读者。",
      sites:["liuyang","changsha","salon"],
      spoken:[
        say("回到湖南，看浏阳以西的长沙。当地已经在办时务学堂，也就是教新知识的学校，梁启超在那里任教。巡抚陈宝箴支持办新学。谭嗣同和唐才常等人又筹办了南学会。"),
        say("一八九八年二月，南学会在长沙孝廉堂举行讲会。皮锡瑞等人讲，来听的人也能问。讲题有经书，有西学，还有眼下的时局。讲稿印进《湘报》，没到现场的人也有机会读到。"),
      ],
      actions:[
        pin(null,"liuyang","浏阳 · 长沙以东"),
        handoff("浏阳以西的长沙",["liuyang","changsha"],"向西看 · 浏阳 → 长沙","当地已经"),
        pin("浏阳以西的长沙","changsha","长沙 · 湖南省城"),
        character("梁启超在那里任教","changsha","梁启超","educator","时务学堂教习","巡抚陈宝箴"),
        character("巡抚陈宝箴","changsha","陈宝箴","editor","湖南巡抚 · 支持兴办新学","唐才常等人"),
        character("唐才常等人","changsha","唐才常","editor","参与筹办南学会","孝廉堂"),
        pin("孝廉堂","salon","孝廉堂 · 长沙旧城约位"),
        character("皮锡瑞等人讲","salon","皮锡瑞","speaker","南学会讲学者","讲稿印进"),
        card("当地已经在办时务学堂","school","changsha"),
        card("在长沙孝廉堂","society","salon"),
        card("讲稿印进","paper","salon"),
      ],sources:[home,liang,editions,society,lecture],
    },
    {
      ...base,...east,phase:"action",when:"1898年 · 由湖南入京",area:"长沙 / 北京",
      heading:"光绪下诏变法，谭嗣同奉召进京",
      caption:"进京线标湖南至北京的大方向 · 沿途站点未详",
      opening:"湖南在南，京师在北。先看光绪在京启动新政，再跟谭嗣同向北。",
      sites:["changsha","beijing"],
      spoken:[
        say("一八九八年六月，光绪帝在北京下诏变法，要办学堂，也要讲求能用于实务的西学。那一年是戊戌年，所以这次新政也叫戊戌变法。"),
        say("谭嗣同经徐致靖举荐，奉召进京。从长沙所在的湖南往北，到京师。他住在浏阳会馆，是在京同乡可以落脚的地方。地图只标南北方向，他进京每一站的细节，这里没有记下来。"),
      ],
      actions:[
        pin(null,"changsha","长沙 · 从湖南启程"),
        pin("光绪帝在北京","beijing","北京 · 清代京师"),
        character("光绪帝在北京","beijing","光绪","emperor","下诏推行新政","谭嗣同经徐致靖举荐"),
        card("下诏变法","edict","beijing"),
        card("从长沙所在","close","beijing"),
        walk("从长沙所在",["changsha","beijing"],"向北进京 · 湖南 → 北京","他住在浏阳会馆","party"),
        pin("他住在浏阳会馆","guild","浏阳会馆 · 在京住处"),
        character("是在京同乡","guild","谭嗣同","reformer","奉召入京 · 住浏阳会馆"),
      ],sources:[edict,liang,hall],
    },
    {
      ...local,...capital,phase:"action",when:"1898年9月 · 进入军机处",area:"紫禁城军机处 / 浏阳会馆",
      heading:"来到皇帝身边，他们从奏折和意见着手",
      caption:"会馆在城南，军机处在紫禁城内 · 城内点位为示意",
      opening:"把地图放到北京城内，分看谭嗣同的住处和他办差的地方。",
      sites:["council","guild"],
      spoken:[
        say("九月，谭嗣同、杨锐、刘光第和林旭四个人奉命在军机章京上行走，也就是在军机处办事。他们接触奏折，整理各处送来的意见，有的还要拟出怎样答复。"),
        say("谭嗣同在湖南时，让意见从讲堂走到报纸上。如今到了京师，能接触朝廷正在办的事。但怎么推行，仍要皇帝作决定，还要衙门肯接着办。"),
      ],
      actions:[
        pin(null,"guild","浏阳会馆 · 在京住处"),
        pin("在军机处办事","council","军机处 · 紫禁城内"),
        character("谭嗣同、杨锐","council","谭嗣同","reformer","与杨锐、刘光第、林旭奉命办新政","他们接触奏折"),
        card("四个人","appointments","council"),
        card("他们接触奏折","memorials","council"),
      ],sources:[liang,duties,edict,execution,oldCity],
    },
    {
      ...local,...capital,phase:"action",when:"1898年9月21日 · 戊戌政变",area:"紫禁城 / 旧使馆区 / 浏阳会馆",
      heading:"变法中断，梁启超离开，谭嗣同留下",
      caption:"使馆只标旧区 · 交稿、辞别据梁启超事后追记",
      opening:"地图上分开标谭嗣同住的会馆和梁启超避往的使馆。",
      sites:["council","guild","legation"],
      spoken:[
        say("九月二十一日，慈禧太后重新训政，光绪失去实权，新政中断。梁启超避到日本使馆。梁记得谭嗣同来见他，把书稿、诗文和一箧家书留下，并劝他东行。"),
        say("梁启超后来解释，谭嗣同把两个人的去留分作两件事：有人出去，才能接着做；自己留下，要承担这次失败的后果。这是梁启超对那次分别的追记。"),
        say(quote.text,"quote"),
        say("梁启超后来去了日本。谭嗣同仍在北京，随后在浏阳会馆被捕。"),
      ],
      actions:[
        pin(null,"council","紫禁城 · 京师政局"),
        character("慈禧太后重新训政","council","慈禧","empress","重新训政 · 光绪失去实权","梁启超避到"),
        card("新政中断","coup","council"),
        pin("避到日本使馆","legation","日本使馆 · 旧区约位"),
        character("梁启超避到","legation","梁启超","educator","据本人事后写的传记","梁启超后来解释"),
        character("谭嗣同来见他","legation","谭嗣同","reformer","梁启超追记的临别相见","梁启超后来解释"),
        card("把书稿","handover","legation"),
        card(quote.text,"close","legation"),
        original(quote,"梁启超后来去了日本"),
        pin("在浏阳会馆被捕","guild","浏阳会馆 · 被捕一带"),
        card("去了日本","choice","guild"),
      ],sources:[liang,palace,hall,oldCity],
    },
    {
      ...local,...capital,phase:"resolution",when:"1898年9月28日 · 菜市口",area:"北京 / 浏阳会馆 / 菜市口",
      heading:"菜市口发生的事有记载，狱中题壁的字句有异文",
      caption:"不画被捕后的押送路线 · 题壁诗为两种文字记录",
      opening:"城南两处地名可以定位。狱中诗留在不同文本里，分开对照。",
      sites:["guild","caishikou"],
      spoken:[
        say("谭嗣同被捕后，有一首诗传了下来。梁启超的传记写他题在狱壁上。刑部官员唐烜的日记也抄了这首诗，说是同僚传来的。"),
        say("两本有些字不同。一处写思张俭，另一处写怜张俭。日记这段是转闻，几种传本也不是墙上的手迹。诗是否写在墙上、原字是什么，今天还有争议。"),
        say("一八九八年九月二十八日，谭嗣同和杨锐、刘光第、林旭、杨深秀、康广仁，在北京菜市口一同被杀。后人称他们为戊戌六君子。","resolution"),
      ],
      actions:[
        pin(null,"guild","浏阳会馆 · 谭嗣同被捕"),
        card("有一首诗传了下来","attribution","guild"),
        card("两本有些字不同","variants","guild"),
        pin("在北京菜市口","caishikou","菜市口 · 六君子遇害"),
        card("后人称他们为","six","caishikou"),
      ],sources:[liang,jail,execution,hall,oldCity],
    },
    {
      ...base,...prints,phase:"aftermath",when:"1899年以后 · 书稿刊行",area:"日本横滨 / 上海",
      heading:"梁启超和唐才常各留一份，《仁学》在两地刊出",
      caption:"两座城市分别点亮 · 不画未经核实的稿件运输路线",
      opening:"把北京放远，沿东海看上海和横滨。两地印的是不同传本。",
      sites:["shanghai","yokohama"],
      spoken:[
        say("谭嗣同生前给梁启超、唐才常各留过一份《仁学》。到一八九九年，梁启超在日本横滨的《清议报》刊出它。唐才常也在上海的《亚东时报》刊出他拿到的本子。"),
        say("两种本子用字有出入。读者能从刊出来的书里，读到谭嗣同怎样讲人与人之间的通。"),
      ],
      actions:[
        pin("日本横滨","yokohama","横滨 · 《清议报》"),
        character("梁启超在日本横滨","yokohama","梁启超","educator","《清议报》刊载","唐才常也在上海"),
        card("《清议报》刊出","yokohamaPrint","yokohama"),
        pin("在上海的","shanghai","上海 · 《亚东时报》"),
        character("唐才常也在上海","shanghai","唐才常","editor","《亚东时报》刊载","两种本子"),
        card("刊出他拿到的本子","versions","shanghai"),
      ],sources:[editions,home],
    },
    {
      ...local,...capital,phase:"aftermath",when:"回到1898年 · 光绪被幽禁",area:"北京 / 紫禁城 / 中南海瀛台",
      heading:"人们继续读《仁学》，北京宫墙内的新政怎样收场",
      caption:"回看政变后的北京 · 瀛台在紫禁城西南侧",
      opening:"从两地刊书回到政变后的北京，找紫禁城旁的瀛台。",
      sites:["council","yingtai"],
      spoken:[
        say("书稿的去向讲完了。把时间拨回一八九八年，看北京城里的另一处。紫禁城西南，中南海中有个地方叫瀛台。","memory"),
        say("戊戌政变之后，光绪被幽禁在那里。宫外参与变法的人已经离散。那道由他颁下的诏书，有哪件事后来还办了下去？下一篇，从瀛台讲到京师大学堂。","transition"),
      ],
      actions:[
        pin(null,"council","紫禁城 · 维新曾由此发令"),
        handoff("紫禁城西南",["council","yingtai"],"向西南看 · 紫禁城 → 瀛台","叫瀛台"),
        pin("叫瀛台","yingtai","瀛台 · 光绪幽禁处"),
        character("光绪被幽禁","yingtai","光绪","emperor","失去实权 · 被幽禁于瀛台","宫外参与"),
        card("光绪被幽禁","yingtai","yingtai"),
      ],sources:[edict,palace,oldCity],
      relatedStories:[link("emotion-sent-guangxu","光绪与瀛台")],
    },
  ],{eraLabel:"晚清 · 戊戌变法",shortLabels:true});
}
