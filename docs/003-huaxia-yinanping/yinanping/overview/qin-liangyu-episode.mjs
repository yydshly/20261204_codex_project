import {arrow,callout,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";
import {panTerritories} from "./pan-territories.mjs";
import {atlas} from "./late-ming-frames.mjs";
import {lateMingTerritories} from "./late-ming-territories.mjs";

export const qinLiangyuId="emotion-horizon-qin-liangyu";
export const qinLiangyuTitle="秦良玉 · 浑河战后，她还得带兵";

const qin=["《明史》卷二七〇 · 秦良玉传","https://www.shidianguji.com/book/LS0024/chapter/LS0024_1492"];
const ming=["《明史》卷二七〇 · 秦良玉传（维基文库）","https://zh.wikisource.org/wiki/明史/卷270#秦良玉"];
const hun=["《明史》卷二七一 · 童仲揆等援辽","https://www.shidianguji.com/zh/book/CADAL01027941/chapter/1l1wm4fervew8"];
const honors=["《明熹宗实录》卷九 · 浑河阵亡将领从祀","https://www.shidianguji.com/zh/book/LS0026/chapter/1k6tp38osstft"];
const relief=["《明熹宗实录》卷二十二 · 石砫军解围奏报","https://www.shidianguji.com/book/LS0026/chapter/1k6tp4018untx"];
const logistics=["《度支奏议》新饷司卷之十六 · 秦良玉、秦翼明部援京粮饷","https://www.shidianguji.com/book/CADAL02082992/chapter/1lanulsidnxuv"];
const liao=["《明史》卷二五九 · 袁应泰与辽沈战局","https://zh.wikisource.org/zh-hans/明史/卷259"];
const land=["重庆市民政局 · 石柱与地方沿革","https://mzj.cq.gov.cn/sy_218/bmdt/mzyw/202405/t20240515_13206662.html"];
const sichuan=["《丰都县志》卷四 · 天启年间重庆、石砫等地","https://www.shidianguji.com/book/NLG312001078151/chapter/1ljwybw0jyhhc"];
const west=["《明史》卷三〇九 · 张献忠入蜀、据成都","https://www.shidianguji.com/zh/book/LS0024/chapter/LS0024_2228"];
const campaign=["《明史纪事本末》卷七七 · 张献忠西入夔州","https://www.shidianguji.com/book/NA02016/chapter/1m53eacs7a243"];
const museum=["重庆中国三峡博物馆藏 · 明秦良玉蓝缎盘金绣花蟒袍","https://www.3gmuseum.cn/web/article/1432473497650921472/web/content_1432473497650921472.html"];
const tomb=["重庆市文物保护规划 · 秦良玉陵园","https://whlyw.cq.gov.cn/zwgk_221/fdzdgknr/ghxx/202111/W020250430367526682821.pdf#page=88"];
const epitaph=["张溥《五人墓碑记》","https://zh.wikisource.org/wiki/五人墓碑記"];

const pos=(name,coords,source,detail,labelSide="right",precision="city")=>({...place(name,coords,source,detail,labelSide),precision});
const places={
  shizhu:pos("石砫 · 今重庆石柱一带",[108.114,30.006],land,"明代石砫宣抚司辖地按今石柱县城一带示意。","right","region"),
  zhongzhou:pos("忠州 · 今重庆忠县",[108.037,30.298],qin,"秦良玉的故乡；以今忠县县城一带定位。","left"),
  youyang:pos("酉阳 · 今重庆酉阳一带",[108.766,28.845],ming,"兵部尚书张鹤鸣把浑河军功归于石砫、酉阳土司所领军士。","right","region"),
  beijing:pos("京师 · 今北京",[116.398,39.916],qin,"冬衣在京师制办，奏报亦在朝中审议；未记具体地点。","left"),
  shanhaiguan:pos("榆关 · 山海关一带",[119.756,40.013],qin,"秦良玉亲率人马到榆关，本图取山海关一带。"),
  shenyang:pos("沈阳 · 1621年失守",[123.454,41.795],liao,"沈阳旧城一带。援军到了浑河而沈阳已经失守。"),
  hunhe:pos("浑河 · 今沈阳南面",[123.430,41.734],hun,"浑河两岸营地按示意说明，桥址未详。","left","region"),
  chongqing:pos("重庆府 · 今重庆渝中",[106.575,29.558],sichuan,"用府城范围标天启年间的重庆战事。","left"),
  chengdu:pos("成都 · 今成都旧城",[104.066,30.658],ming,"天启年间奢崇明围成都，1644年张献忠又在此建大西。","left"),
  jiangling:pos("荆州 · 长江中游",[112.19,30.35],campaign,"张献忠之前在楚地活动，此处只标长江中游的方位。","right","region"),
  kuizhou:pos("夔州 · 今重庆奉节一带",[109.536,31.028],qin,"标长江三峡西口旧奉节城一带。","right","region"),
  dafang:pos("大方一带 · 今贵州大方",[105.612,27.144],qin,"秦民屏退兵前的史载节点；图上不在此指认阵亡位置。","left","region"),
  yongping:pos("永平府 · 今河北卢龙一带",[118.892,39.896],qin,"崇祯初年的永平府，以旧府治一带作四城战事的位置参照。","left"),
  grave:pos("石柱回龙山 · 秦良玉陵园一带",[108.135,29.976],tomb,"按石柱县三河镇鸭庄村一带约位。","right","region"),
  museum:pos("重庆中国三峡博物馆",[106.545,29.563],museum,"今重庆渝中区人民路236号，标馆址。","left","site"),
  suzhou:pos("苏州 · 下一篇周顺昌案",[120.620,31.303],epitaph,"天启年间周顺昌案发生在苏州，按旧城约位。","right"),
  ming1588:pos("明",[109.2,33.4],atlas,"1588—1594年例供早年定位。","left","region"),
  ming1626:pos("明",[113.3,36.0],atlas,"1626年例供天启前后方位参照。","left","region"),
  jin1626:pos("后金",[125.5,43.6],atlas,"1626年例供辽沈失守后识别政权。","right","region"),
  joseon1622:pos("朝鲜",[127.4,38.6],atlas,"1622年例供鸭绿江东岸地望参照。","right","region"),
};

const early={
  contextMap:{replaceTerritories:true,territories:panTerritories,principal:"ming1588",
    references:[{place:"ming1588",name:"明",idleLabel:"明",color:"#b5694d"}]},
  initialTerritories:["ming1588"],
};
const north={
  contextMap:{replaceTerritories:true,territories:lateMingTerritories,principal:"ming1626",
    references:[{place:"ming1626",name:"明",idleLabel:"明",color:"#b5694d"},
      {place:"jin1626",name:"后金",idleLabel:"后金",color:"#866984"},
      {place:"joseon1622",name:"朝鲜",idleLabel:"朝鲜",color:"#6b8b83"}]},
  initialTerritories:["ming1626","jin1626","joseon1622"],
};
const art={src:"assets/tour/portraits/ming-qin-liangyu.svg",cellSize:96,columns:4,
  roles:["general","bangping","minping","official"],caption:"按人物身份绘制的示意头像"};
const base={map:"qing-before",mapLayout:"qin-liangyu",prioritizeCityLabels:true,characterArt:art};
const lens=(key,bounds,start,compactStart,locatorOverview,fullMapContext=north)=>({
  physical_map:true,regionalCamera:{id:qinLiangyuId+"-"+key,bounds,start,compactStart},
  contextMap:{replaceTerritories:true,references:[],locatorOverview},fullMapContext,
});
const home=lens("shizhu",[104.85,27.8,111.4,32.1],[108.42,30.18,1.03],[108.45,30.45,.94],"长江沿岸忠州与东南的石砫",early);
const march=lens("to-liao",[100.1,26.5,130.0,45.7],[116.1,36.81,.96],[116.6,36.97,.88],"从石砫向北到关内，再向东北看辽东");
const river=lens("hun-river",[122.88,41.28,124.17,42.20],[123.53,41.79,1.02],[123.53,41.86,.91],"沈阳南面的浑河 · 桥址不详");
const past=lens("court",[112.7,36.5,125.7,43.7],[118.6,40.7,1.02],[118.6,40.91,.93],"京师、永平及山海关");
const westRiver=lens("yangtze",[102.8,28.6,112.0,32.6],[106.92,30.65,1.02],[106.92,30.85,.94],"顺长江西望重庆，再看成都");
const guizhou=lens("dafa",[103.8,26.26,109.85,31.24],[106.95,28.75,.99],[107.12,28.92,.89],"石砫向西南到贵州大方");
const defense=lens("sichuan-defense",[101.5,27.0,114.7,33.3],[107.85,30.57,1.01],[108.35,30.77,.91],"成都与夔州之间 · 石砫守境",null);
const museumLens=lens("memory",[104.35,28.74,109.9,31.61],[107.28,30.32,1.03],[107.34,30.46,.9],"重庆渝中与石柱县 · 现代地点",null);
const handoff=lens("suzhou",[103.4,26.0,124.3,36.2],[114.2,31.38,.95],[114.3,31.90,.88],"视线从四川转向苏州",null);
const pin=(cue,site,label,owner="ql-ming")=>({type:"city-control",cue,place:site,label,owner});
const stage=(cue,state,site="shizhu")=>({type:"qin-liangyu-visual",cue,state,place:site,locate:false});
const who=(cue,site,name,role,detail,until)=>character(cue,site,name,role,detail,until);
const way=(cue,nodes,direction,tone="planned",traveler="party",until)=>({
  ...arrow(cue,nodes,direction,tone,traveler,until),compact:true,priorityLabel:true,directionOverall:true,
  travelMs:traveler==="letter"?2800:4600,
});

export function qinLiangyuEpisode(quote){
  return episode(places,[
    {
      ...base,map:"ming-beijing",...home,
      phase:"opening",when:"万历年间 · 石砫与忠州",area:"忠州 / 石砫",
      heading:"浑河边的援兵，有人从石砫赶来",
      opening:"接上渡海军民篇末，先回西南认忠州和石砫，再看谁领这支兵。",
      caption:"石砫是今天石柱一带 · 全图用1588—1594年例参照",sites:["zhongzhou","shizhu"],
      spoken:[
        say("上一回说到沈阳南面的浑河。援兵从很远的地方赶来。这一次先把地图转向西南，看看他们从哪里来。长江边的忠州，是秦良玉的故乡。从忠州向东南，是石砫，也就是今天重庆石柱一带。","context"),
        say("秦良玉嫁给了当地宣抚使马千乘。这个官职管理石砫，也能领当地的兵。她早年和马千乘参加了播州战事。丈夫后来死在狱中，她接管石砫，继续带原来的部众。《明史》把她所领的兵记为白杆兵。","action"),
      ],
      actions:[
        pin("长江边的忠州","zhongzhou","忠州 · 秦良玉故乡"),
        {...callout("从忠州向东南","镜头向东南 · 石砫即今石柱一带"),view:[108.28,30.26,1.10]},
        pin("是石砫","shizhu","石砫 · 今石柱"),
        who("当地宣抚使马千乘","shizhu","马千乘","official","原任石砫宣抚使","她接管石砫"),
        stage("这个官职管理石砫","office"),
        who("她接管石砫","shizhu","秦良玉","general","接掌石砫，统领部众","把她所领的兵"),
        stage("继续带原来的部众","assumes"),
        stage("记为白杆兵","whitePoles"),
      ],
      sources:[qin,land],
    },
    {
      ...base,...lens("levy",[105.94,27.24,111.1,32.05],[108.37,30.12,1.02],[108.39,30.38,.94],"从石砫向南到酉阳"),
      phase:"action",when:"1620—1621年 · 石砫等地援辽",area:"石砫 / 酉阳",
      heading:"朝廷征兵，秦家的兄弟先走",
      opening:"先放大石砫，辨认秦邦屏、秦民屏和酉阳所出的部众。",
      caption:"石砫、酉阳按今区域标位",sites:["shizhu","youyang"],
      spoken:[
        say("萨尔浒败后，辽东告急。朝廷征调西南的兵去援辽。秦良玉先派兄长秦邦屏和弟弟秦民屏带部队北上。石砫南面的酉阳也有土兵应征。土兵是由当地土官领来应役的人。","context"),
      ],
      actions:[
        pin(null,"shizhu","石砫 · 征集援兵"),
        who("兄长秦邦屏","shizhu","秦邦屏","bangping","秦良玉之兄 · 先领兵","和弟弟秦民屏"),
        who("和弟弟秦民屏","shizhu","秦民屏","minping","秦良玉之弟 · 先领兵","石砫南面的酉阳"),
        stage("秦良玉先派兄长","brothers"),
        pin("石砫南面的酉阳","youyang","酉阳 · 土兵应征"),
      ],
      sources:[qin,hun,liao],
    },
    {
      ...base,...march,...north,physical_map:false,
      phase:"action",when:"1620—1621年 · 援辽方向",area:"石砫 / 山海关 / 沈阳",
      heading:"先北上，再出山海关去辽东",
      opening:"拉远地图，从川东一直看到关外的沈阳。",
      caption:"虚线仅示北上方向 · 疆域以1622、1626年例参照",sites:["shizhu","shanhaiguan","shenyang"],
      spoken:[
        say("从地图上看，先向北到关内，再折向东北。山海关在海边，沈阳在它的东北面。援辽部队走的每一段路，史传没有记全。下一个镜头放近沈阳，看看他们到浑河时，形势已经变成什么样。","action"),
      ],
      actions:[
        pin(null,"shizhu","石砫 · 援兵出发"),
        way("再折向东北",["shizhu","shanhaiguan","shenyang"],"石砫北上 → 山海关外 · 方向示意","planned","column"),
        pin("山海关在海边","shanhaiguan","山海关 · 出关门户"),
        pin("沈阳在它的东北面","shenyang","沈阳 · 援军所向","ql-jin"),
      ],
      sources:[qin,hun,liao],
    },
    {
      ...base,...river,
      phase:"action",when:"1621年 · 浑河两岸",area:"沈阳南面 / 浑河",
      heading:"援军到了浑河，沈阳已经失守",
      opening:"岸北、岸南用剖面交代。秦邦屏与秦民屏的结局分开。",
      caption:"浑河取今沈阳南面一带 · 桥和营地为史书记载关系示意",sites:["shenyang","hunhe"],
      spoken:[
        say("援军到浑河时，传来沈阳已经失守的消息。《明史》记，秦邦屏和周敦吉先过河，在桥北扎营。童仲揆、陈策、戚金等所带部队在桥南，有浙江兵。图上只标两岸的相对位置。","context"),
        say("两岸的明军先后战败。秦邦屏、周敦吉等人在河边战死，秦民屏突围出来。秦良玉这一次是先遣兄弟来，史传随后才写她亲自领兵赶往榆关。","action"),
      ],
      actions:[
        pin(null,"hunhe","浑河 · 援军所到一带","ql-water"),
        pin("沈阳已经失守","shenyang","沈阳 · 已失守","ql-jin"),
        who("秦邦屏和周敦吉","hunhe","秦邦屏","bangping","部队先渡 · 桥北","两岸的明军先后战败"),
        stage("在桥北扎营","northBank","hunhe"),
        stage("所带部队在桥南","southBank","hunhe"),
        stage("秦邦屏、周敦吉等人","casualties","hunhe"),
        who("秦民屏突围出来","hunhe","秦民屏","minping","从浑河突围","秦良玉这一次"),
        stage("秦民屏突围出来","out","hunhe"),
      ],
      sources:[qin,hun],
    },
    {
      ...base,...past,...north,physical_map:false,
      phase:"action",when:"1621年 · 京师与榆关",area:"京师 / 山海关",
      heading:"她让人制冬衣，自己领兵到榆关",
      opening:"把制冬衣和亲自赴援分成两件事。京师是制衣地，榆关是亲自领兵到达的地点。",
      caption:"冬衣数与去向据张鹤鸣奏报 · 制衣图例不对应逐件发放地点",sites:["beijing","shanhaiguan"],
      spoken:[
        say("兵部尚书张鹤鸣后来上奏说，秦邦屏死后，秦良玉派人到京师，制了一千五百件冬衣，分给浑河战后留下的士卒。奏报没逐一记是谁缝、谁领，却让我们知道，有人还得在北地继续过冬。","context"),
        say("秦良玉随后亲带三千兵到榆关，也就是山海关一带。《明史》还说，她对部下约束很严，沿途没有骚扰百姓。画面分别标出京师和榆关，一边做衣，一边还有人赶路。","action"),
      ],
      actions:[
        pin(null,"beijing","京师 · 制冬衣"),
        who("兵部尚书张鹤鸣","beijing","张鹤鸣","official","兵部尚书 · 奏报浑河战事","派人到京师"),
        stage("派人到京师","sew","beijing"),
        stage("一千五百件冬衣","coats","beijing"),
        stage("分给浑河战后留下的士卒","handout","beijing"),
        stage("亲带三千兵到榆关","close"),
        pin("亲带三千兵到榆关","shanhaiguan","榆关 · 秦良玉到达"),
        who("也就是山海关一带","shanhaiguan","秦良玉","general","亲率部队到榆关","画面分别标出"),
        stage("沿途没有骚扰百姓","discipline","shanhaiguan"),
      ],
      sources:[qin,ming],
    },
    {
      ...base,...past,
      phase:"action",when:"1621年 · 为阵亡者与士卒陈情",area:"京师 / 朝廷奏报",
      heading:"奏疏里，谁来替浑河的将士说话",
      opening:"先读秦良玉自己的话，再看兵部把石砫与酉阳土兵受伤流血的事报给朝廷。",
      caption:"原声据《明史》录秦良玉奏疏 · 追赠与升职分开",sites:["beijing"],quote,
      spoken:[
        say("冬衣是给还活着的人。对死去的人，秦良玉报告兄长秦邦屏阵亡的经过，请朝廷抚恤。她还提起早年播州以来的军功，说自己常遭谗毁。史传留下这句奏疏。","context"),
        say(quote.text,"quote"),
        say("贝锦，是用织锦比喻编造的诬言。张鹤鸣也上奏，把石砫和酉阳土兵的战功说给朝廷听。朝廷后来追赠秦邦屏，升秦民屏的官。史书能说出将领的名字，许多普通士卒的姓名却没有列下。","action"),
      ],
      actions:[
        pin(null,"beijing","京师 · 秦良玉奏疏"),
        stage("报告兄长秦邦屏阵亡","petition","beijing"),
        {...stage(quote.text,"quote","beijing"),cueKind:"quote",text:quote.text},
        stage("把石砫和酉阳土兵","merit","beijing"),
        stage("朝廷后来追赠秦邦屏","honors","beijing"),
      ],
      sources:[qin,ming,honors],
    },
    {
      ...base,...westRiver,
      phase:"action",when:"1621年以后 · 返回川东",area:"石砫 / 重庆府 / 成都",
      heading:"回到长江上游，四川又起战事",
      opening:"沿长江向西找重庆，再转向成都。两个阶段都发生在天启年间。",
      caption:"西进线连事件节点 · 不指认军队沿途走过的每条河道",sites:["shizhu","chongqing","chengdu"],
      spoken:[
        say("秦良玉和弟弟秦民屏后来返川。永宁土司奢崇明所部反叛，他的部将樊龙据了重庆。秦良玉调兵沿长江往西。史书还记她分兵守忠州，提醒夔州防守峡口。重庆在石砫的上游。","context"),
        say("后来奢崇明围成都。四川巡抚朱燮元令秦良玉前去救援。她的部队往西走到成都一带，围城撤去。史传叙述此后一段战事时，又记石砫军参与收复重庆。","action"),
      ],
      actions:[
        pin(null,"shizhu","石砫 · 返乡"),
        pin("樊龙据了重庆","chongqing","重庆 · 樊龙占据","ql-jin"),
        way("沿长江往西",["shizhu","zhongzhou","chongqing"],"沿长江向西 → 重庆 · 方向示意","planned","column","后来奢崇明"),
        pin("分兵守忠州","zhongzhou","忠州 · 分兵守备"),
        pin("提醒夔州","kuizhou","夔州 · 峡口方向","ql-water"),
        pin("奢崇明围成都","chengdu","成都 · 被围","ql-jin"),
        stage("围城撤去","relief","chengdu"),
        pin("参与收复重庆","chongqing","重庆 · 明军收复"),
      ],
      sources:[qin,sichuan,relief],
    },
    {
      ...base,...guizhou,
      phase:"action",when:"天启年间 · 秦民屏战死贵州",area:"石砫 / 贵州大方",
      heading:"从浑河逃出来的弟弟，后来没能回家",
      opening:"从石砫看向西南。大方是史载节点，秦民屏阵亡地点按未详处理。",
      caption:"只连有据的出发区域与大方战事 · 不把大方标成阵亡点",sites:["shizhu","dafang"],
      spoken:[
        say("从四川向西南看贵州。秦民屏后来随明军到了大方一带。后来退兵途中，迎上敌军，他战死了。史传把大方作战和后来的退兵分开记，没在这里写明他丧命的确切位置。","context"),
        say("他的两个儿子秦佐明、秦祚明都脱了身，却都受重伤。秦良玉又向朝廷请恤。上一次是兄长死在浑河，这一次是弟弟死在退兵途中。两个人的名字都留下来了，同去的人却并未逐一记在传里。","action"),
      ],
      actions:[
        pin(null,"shizhu","石砫 · 秦氏家族"),
        pin("到了大方一带","dafang","大方 · 据载的前一站"),
        way("随明军到了大方一带",["shizhu","dafang"],"向西南 → 贵州大方 · 史载节点","planned","direction","他战死了"),
        stage("迎上敌军，他战死了","minping","dafang"),
        stage("秦佐明、秦祚明","wounded","dafang"),
        stage("秦良玉又向朝廷请恤","petition","shizhu"),
      ],
      sources:[qin,ming],
    },
    {
      ...base,...march,...north,physical_map:false,
      phase:"action",when:"1630年 · 京畿再告急",area:"石砫 / 京师、永平府",
      heading:"又一回北上，拿出家财给军队用",
      opening:"这一次是崇祯初年，和1621年浑河援兵分开。",
      caption:"北上虚线只示两地大方向 · 东北疆域仍用邻近年例",sites:["shizhu","beijing","yongping"],
      spoken:[
        say("一六三零年，京师东面的永平等城失守，朝廷召各地军队相救。秦良玉和侄儿秦翼明奉诏北上，拿出家财补充军饷。现在这条虚线回到京师，是另一趟北上。","context"),
        say("崇祯帝在京师召见秦良玉，赐给她彩帛、牲畜、酒，并题诗表功。后来四城恢复，朝廷让秦良玉回去，秦翼明还留在京畿。京师有兵留下，另一部分跟着她回川。","action"),
      ],
      actions:[
        pin(null,"shizhu","石砫 · 再奉调"),
        pin("东面的永平等城失守","yongping","永平府 · 四城战事","ql-jin"),
        way("奉诏北上",["shizhu","beijing"],"石砫北上 → 京畿 · 1630年方向","planned","column","崇祯帝在京师"),
        stage("拿出家财补充军饷","funds"),
        pin("崇祯帝在京师召见","beijing","京师 · 崇祯召见"),
        stage("赐给她彩帛","awards","beijing"),
        stage("秦翼明还留在京畿","stayed","beijing"),
      ],
      sources:[qin,logistics,atlas],
    },
    {
      ...base,map:"qing-entry",...defense,
      phase:"resolution",when:"1644年 · 四川多地失守，石砫守境",area:"夔州 / 成都 / 石砫",
      heading:"成都易手，她把兵留在石砫四面",
      opening:"先看张献忠由东面进入四川，再标成都的大西政权与秦良玉的守地。",
      caption:"1644年四川局势只标史载节点 · 不绘未经证实的具体控制边界",sites:["kuizhou","chengdu","shizhu"],
      spoken:[
        say("到了明朝末年，张献忠的军队从长江中游向西进入四川。秦良玉向四川的巡抚、巡按请求增兵，守住入蜀的险要处。史书记，这两处最后都没能发出援兵。一六四四年，张献忠攻向夔州。秦良玉驰援，兵少，打败了。","context"),
        say("张献忠后来攻下成都，在那里建立大西。秦良玉早先已经失去两个兄弟。这时她回到石砫，拒绝归附，把兵分到辖地四面守着。《明史》记石砫没被攻下。哪一家人怎样避难，这部传没有逐户写。秦良玉后来在一六四八年去世。","resolution"),
      ],
      actions:[
        pin(null,"shizhu","石砫 · 秦良玉所领"),
        way("从长江中游向西进入四川",["jiangling","kuizhou"],"长江中游向西 → 夔州 · 张献忠军入蜀方向","blocked","direction","秦良玉向四川的"),
        stage("向四川的巡抚、巡按请求增兵","request"),
        pin("张献忠攻向夔州","kuizhou","夔州 · 川东战事","ql-jin"),
        way("秦良玉驰援",["shizhu","kuizhou"],"向东北 → 夔州 · 赴援方向","planned","column","张献忠后来"),
        stage("兵少，打败了","defeat","kuizhou"),
        way("张献忠后来攻下成都",["kuizhou","chongqing","chengdu"],"向西入川 → 成都 · 张献忠军走向","blocked","direction","她回到石砫"),
        pin("张献忠后来攻下成都","chengdu","成都 · 大西政权","ql-jin"),
        who("她回到石砫","shizhu","秦良玉","general","回守石砫","《明史》记石砫"),
        pin("把兵分到辖地四面","shizhu","石砫 · 分兵守境"),
        stage("把兵分到辖地四面","hold"),
        stage("在一六四八年去世","death"),
      ],
      sources:[qin,west,campaign,land],
    },
    {
      ...base,map:"today",...museumLens,
      phase:"aftermath",when:"今日 · 回龙山与重庆博物馆",area:"石柱 / 重庆渝中",
      heading:"一边留下墓，一边留下她穿过的衣物",
      opening:"从石柱回龙山转向重庆中国三峡博物馆。墓园按区域寻迹，馆点标现址。",
      caption:"袍服图仅示衣形 · 石柱陵园按保护区域标位",sites:["grave","museum"],
      spoken:[
        say("今天回到重庆，石柱回龙山一带还有秦良玉陵园。再向西看重庆中国三峡博物馆，馆方著录了归于秦良玉的蓝缎盘金绣花蟒袍。馆藏的袍服和浑河战后制给士卒的冬衣，来自两段不同的记载。","memory"),
        say("一件衣物留下了女将的名字。一份兵部奏报，让我们还知道，战后有人替仍在北地的士卒准备冬衣。再往下读，回到天启年间的苏州，还有人替一个被官府带走的人凑旅费。","memory"),
      ],
      actions:[
        pin("石柱回龙山一带","grave","石柱回龙山 · 陵园","ql-memory"),
        stage("还有秦良玉陵园","grave","grave"),
        {...callout("再向西看","向西 · 重庆中国三峡博物馆"),view:[106.87,29.90,1.06]},
        pin("重庆中国三峡博物馆","museum","重庆中国三峡博物馆","ql-memory"),
        stage("蓝缎盘金绣花蟒袍","robe","museum"),
        stage("一份兵部奏报","clothRemembered","museum"),
      ],
      sources:[museum,tomb,qin],
    },
    {
      ...base,map:"today",...handoff,
      phase:"aftermath",when:"回到天启年间 · 下一篇",area:"重庆 / 苏州旧城",
      heading:"从四川向东，回到天启年间的苏州",
      opening:"苏州是下一篇周顺昌案发生地，镜头由重庆向东接过去。",
      caption:"篇间转向只示视线方向",sites:["museum","suzhou"],
      spoken:[
        say("现在把地图沿长江方向往东，拨回天启年间。苏州有人得知周顺昌被捕，替他凑了路费。下一篇，我们就从这笔送给出门人的钱讲起。","memory"),
      ],
      actions:[
        pin(null,"museum","重庆 · 上一幕"),
        {...callout("沿长江方向往东","视线向东 → 苏州 · 回到天启年间"),view:[117.98,31.92,1.07]},
        pin("苏州有人得知","suzhou","苏州 · 周顺昌案"),
      ],
      relatedStories:[link("emotion-treachery-late-ming","苏州有人凑路费")],
      sources:[epitaph,ming],
    },
  ],{shortLabels:true,eraLabel:"明 · 万历至崇祯"});
}
