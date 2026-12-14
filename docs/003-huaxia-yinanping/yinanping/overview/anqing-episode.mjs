import {arrow,callout,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";

export const anqingId="guard-yuan-anqing";
export const anqingTitle="余阙守安庆 · 城外屯田，城里等援军";

const bio=["《元史》卷一四三 · 余阙传","https://zh.wikisource.org/wiki/元史/卷143#余闕"];
const songLian=["宋濂《余左丞传》","https://www.shidianguji.com/book/SK2881/chapter/1kg0ik5lqi3hv"];
const ming=["《明史》卷一 · 太祖本纪","https://zh.wikisource.org/wiki/明史/卷1"];
const chen=["《明史》卷一二三 · 徐寿辉与陈友谅","https://zh.wikisource.org/wiki/明史/卷123#陳友諒"];
const gazetteer=["《大明一统志》· 安庆府","https://www.shidianguji.com/book/HY0101/chapter/1k9l09ztrwnxi"];
const historicCity=["中国历史地理信息系统 · 安庆路","https://tgaz.fudan.edu.cn/tgaz/placename/hvd_33500"];
const museum=["安庆博物馆 · 大观亭遗址","https://www.aqbwg.cn/detail?id=226"];

const loc=(name,coords,source,description,labelSide="right",precision="city")=>({
  ...place(name,coords,source,description,labelSide),mapName:name.split(" · ")[0],precision,
});
const places={
  dadu:loc("大都 · 今北京",[116.39,39.91],ming,"元廷所在。"),
  bozhou:loc("亳州 · 今安徽亳州",[115.78,33.85],ming,"1355年，刘福通拥立韩林儿，国号宋，与南宋不是同一政权。","left"),
  hanyang:loc("汉阳 · 今武汉汉阳一带",[114.27,30.55],chen,"徐寿辉所部的据点。陈友谅当时在其旗下带兵。","left"),
  ying:loc("应天 · 今南京",[118.79,32.05],ming,"1356年，朱元璋取集庆，改称应天。","above"),
  pingjiang:loc("平江 · 今苏州",[120.62,31.30],ming,"张士诚据此，图上标其所部驻地。"),
  luzhou:loc("庐州 · 今合肥",[117.28,31.86],bio,"余阙父亲任职于此，此后家居庐州。","above"),
  anqing:loc("安庆 · 长江北岸，今安庆旧城一带",[117.035,30.506],historicCity,"元代安庆路治所在。江上西接江州，东往应天，北通江淮。","right"),
  qianshan:loc("潜山 · 今安徽潜山一带",[116.57,30.65],bio,"史书记安庆属县潜山有八社设屯。图只标潜山区位，各屯位置未详。","above","region"),
  jiangzhou:loc("江州 · 今江西九江",[116.00,29.71],gazetteer,"安庆上游的江边城镇，用于指明小孤山和安庆的相对位置。","below"),
  xiaogushan:loc("小孤山 · 今宿松与彭泽附近江中",[116.543,29.938],gazetteer,"安庆上游江中山岛。1357年，胡伯颜率水军驻守这里。","left","site"),
  shankou:loc("山口镇 · 安庆上游皖河口一带",[116.91,30.44],bio,"史书记陈友谅追至山口镇。图标皖河入江一带，具体古镇址未定。","above","region"),
  upstream:loc("长江上游 · 来军方向参照",[116.13,29.79],bio,"本传只记自上游来，未交代从哪里启程。箭头起笔只指上游方向。","below","region"),
  daguan:loc("大观亭遗址 · 安庆旧城西侧",[117.025,30.510],museum,"旧城西侧的纪念地一带。史书所记城门、墓塘与今日遗址不逐点对应。","left","region"),
};

const oldYuan={place:"dadu",name:"元朝疆域 · 1300年例",idleLabel:"元",color:"#88779f",shape:{year:1300,id:"Yuan Dynasty"}};
const base={
  map:"dadu",mapLayout:"anqing",physical_map:true,prioritizeCityLabels:true,
  characterArt:{src:"assets/tour/portraits/yuan-anqing.svg",cellSize:96,columns:3,
    roles:["yuan-official","river-commander","siege-commander"],caption:"按人物身份绘制的示意"},
};
const lens=(id,bounds,start,locatorOverview,compactStart)=>({
  regionalCamera:{id:anqingId+"-"+id,bounds,start,compactStart},
  contextMap:{replaceTerritories:true,references:[],locatorOverview},
});
const long=[110,26,124,43], river=[113.6,28.4,121,33.6], siege=[115.8,29.43,117.64,31.10];
const local=lens("guard",siege,[116.83,30.47,1.03],"长江江防 · 小孤山至安庆",[116.84,30.53,1.02]);
const pin=(cue,place,label,owner="aq-yuan")=>({type:"city-control",cue,place,owner,label});
const stage=(cue,place,state,locate=true)=>({type:"anqing-visual",cue,place,state,locate});
const steer=(cue,view,guidance)=>({...callout(cue,guidance),view});
const sail=(cue,path,direction,tone,traveler="boat",until)=>({
  ...arrow(cue,path,direction,tone,traveler,until),water:true,riverTrack:"Yangtze",compact:true,priorityLabel:true,travelMs:4400,
});

export function anqingEpisode() {
  return episode(places,[
    {
      ...base,...lens("era",long,[117.25,34.71,.98],"元末 · 大都与长江诸城",[117.09,34.58,.97]),
      contextMap:{replaceTerritories:true,references:[oldYuan],locatorOverview:"元末 · 大都与长江诸城"},
      initialTerritories:["dadu"],
      phase:"opening",when:"从元代家书到1350年代",area:"大都 / 淮河 / 长江中下游",
      heading:"几十年后，长江边的安庆被夹在几支军队之间",
      opening:"先对照较早的元朝疆域，再按史书所记的据点认识元末各方。",
      caption:"1300年例 · 元朝旧图，随后切到1350年代据点",
      sites:["dadu","bozhou","hanyang","ying","pingjiang","anqing"],
      spoken:[
        say("邓文原的家书讲到哪里还有亲人的消息。把时间拨到几十年后，回到长江边的安庆。这里的人，后来也等着外面的消息。","context"),
        say("元朝的朝廷还在北边的大都。1351年，河南和江淮一带相继起事。看淮河以北的亳州，刘福通在那里拥立韩林儿，国号叫宋。","context"),
        say("安庆以西，汉阳一带是徐寿辉的地盘。向东看，朱元璋取了应天，张士诚据着更东边的平江。安庆这时还由元军防守。","action"),
      ],
      actions:[
        pin("长江边的安庆","anqing","安庆 · 长江北岸"),
        pin("北边的大都","dadu","大都 · 元廷"),
        {type:"territory-context",cue:"1351年",places:[],caption:"1350年代 · 以各方据点标示，不画未经证实的政权边界"},
        pin("淮河以北的亳州","bozhou","亳州 · 韩林儿","aq-song"),
        pin("汉阳一带","hanyang","汉阳 · 徐寿辉","aq-tianwan"),
        pin("朱元璋取了应天","ying","应天 · 朱元璋","aq-yingtian"),
        pin("更东边的平江","pingjiang","平江 · 张士诚","aq-pingjiang"),
        pin("安庆这时还由元军防守","anqing","安庆 · 长江北岸，元军守"),
      ],
      sources:[bio,ming,chen,historicCity],
    },
    {
      ...base,...lens("river",river,[117.59,30.95,1.10],"安庆 · 上游江州，下游应天",[117.28,30.98,.93]),
      phase:"action",when:"1352年 · 元军分兵守安庆",area:"江州 / 安庆 / 应天 / 庐州",
      heading:"守住这一段江，江淮和上下游才通得上",
      opening:"沿长江从西向东看江州、安庆、应天。安庆在北岸，庐州在它北面。",
      caption:"江州－安庆－应天 · 方向沿现代河道示意",
      sites:["jiangzhou","anqing","ying","luzhou"],
      spoken:[
        say("沿长江看，安庆在北岸。往西逆流，是江州，今天的九江。往东顺流，是应天，今天的南京。安庆往北，又能通到江淮。江上的船要来往，这一段绕不开。","context"),
        say("受命驻守的人叫余阙。他父亲在庐州做官，一家在那儿安了家。余阙后来考中进士，还参加过修辽、金、宋三朝的史书。1352年，他来守安庆。兵粮都缺，到任十天就有人来攻，守军把来兵挡了回去。","action"),
      ],
      actions:[
        pin(null,"anqing","安庆 · 长江北岸"),
        pin("往西逆流","jiangzhou","上游 · 江州"),
        sail("往西逆流",["anqing","xiaogushan","jiangzhou"],"沿江往西 · 上游","memory",false,"往东顺流"),
        pin("往东顺流","ying","下游 · 应天","aq-yingtian"),
        sail("往东顺流",["anqing","ying"],"沿江往东 · 下游","memory",false,"安庆往北"),
        pin("父亲在庐州","luzhou","庐州 · 余阙家居"),
        character("受命驻守的人叫", "luzhou","余阙","yuan-official","庐州家居 · 进士","1352年"),
        pin("1352年，他来守安庆","anqing","1352年 · 余阙驻守"),
        character("1352年，他来守安庆","anqing","余阙","yuan-official","受命驻守安庆","到任十天"),
        stage("到任十天","anqing","firstAttack"),
      ],
      sources:[bio,songLian,historicCity,gazetteer,ming],
    },
    {
      ...base,...local,
      phase:"action",when:"1352—1353年 · 屯田与赈饥",area:"安庆 / 潜山",
      heading:"兵在寨外护着，百姓才敢在里面下地",
      opening:"从城里看往潜山。官员和将领议屯田，筑寨的人、护田的人和耕种的人各有分工。",
      caption:"潜山按区域标注 · 八社屯田的具体位置未详",
      sites:["anqing","qianshan"],
      spoken:[
        say("守城要先有粮。余阙把地方官和将领叫来商量，在安庆属县潜山安排屯田。史书记了八社。周围筑寨，军士在外面护卫，百姓在里面耕种。","context"),
        say("第二年，安庆一带闹饥荒。余阙拿出自己的俸禄煮粥，又请朝廷拨纸钞赈灾，安置失去生计的人。那时要守住的还有那些没米下锅的人。","action"),
      ],
      actions:[
        pin(null,"anqing","安庆 · 城防与赈济"),
        pin("潜山安排屯田","qianshan","潜山 · 八社屯田"),
        stage("史书记了八社","qianshan","settlements"),
        stage("军士在外面护卫","qianshan","guards"),
        stage("百姓在里面耕种","qianshan","fields"),
        pin("第二年","anqing","1353年 · 饥民赈济"),
        stage("俸禄煮粥","anqing","porridge"),
        stage("拨纸钞赈灾","anqing","relief"),
      ],
      sources:[bio,songLian],
    },
    {
      ...base,...local,
      phase:"action",when:"1355年 · 水灾后加筑城防",area:"安庆城 / 城外屯田",
      heading:"江水淹了庄稼，也被引来护城",
      opening:"看同一条长江带来的两种变化。洪水冲了屯田，后来守军把江水引入城壕。",
      caption:"城防结构示意 · 无据复原古城平面",
      sites:["anqing","qianshan"],
      spoken:[
        say("1355年夏天，江水涨上来，淹了屯田里一半的庄稼。秋天仍有粮食收进仓里。守城的人再挖深城壕，从南面引江水进来，又加高城墙，立木栅、起望楼。","context"),
        say("余阙带兵很严，违令重罚。《元史》也记过一件小事。出战时，有士卒举盾护着他，他不肯独受庇护，说士卒的命也是命。史书没有留下这些持盾人的姓名。","action"),
      ],
      actions:[
        pin(null,"anqing","安庆 · 1355年"),
        stage("一半的庄稼","qianshan","flood",false),
        stage("收进仓里","anqing","granary"),
        stage("引江水进来","anqing","moat"),
        stage("立木栅、起望楼","anqing","wall"),
        stage("有士卒举盾","anqing","shield"),
      ],
      sources:[bio,songLian],
    },
    {
      ...base,...local,
      phase:"action",when:"1357年 · 水军从小孤山退回",area:"长江西来 / 小孤山 / 山口镇 / 安庆",
      heading:"陈友谅从上游压过来，小孤山的水军退回安庆",
      opening:"先看城外江防。守军在小孤山挡了四昼夜，随后在安庆城下再战。",
      caption:"沿现代河道示意方向 · 山口镇按区域标注",
      sites:["jiangzhou","xiaogushan","shankou","anqing"],
      spoken:[
        say("赵普胜早已带兵攻过安庆。1357年秋冬，又一路兵从长江上游来了。陈友谅当时在徐寿辉手下领兵，他们先攻安庆上游的小孤山。","context"),
        say("余阙先前派了胡伯颜率水军守那里。两边打了四天四夜，胡伯颜没守住，带水军退往安庆。陈友谅沿江追到山口镇，后来又打到安庆城下。","action"),
      ],
      actions:[
        pin(null,"anqing","安庆 · 元军守城"),
        pin("长江上游来了","upstream","上游来军 · 起点未详","aq-tianwan"),
        pin("先攻安庆上游的小孤山","xiaogushan","小孤山 · 上游江防"),
        sail("陈友谅当时",["upstream","xiaogushan"],"自上游向东 · 陈友谅来攻","enemy","boat","率水军守那里"),
        character("率水军守那里","xiaogushan","胡伯颜","river-commander","驻小孤山水军","退往安庆"),
        stage("四天四夜","xiaogushan","fourDays"),
        sail("退往安庆",["xiaogushan","anqing"],"顺江东退 · 胡伯颜水军","survivors","boat","追到山口镇"),
        pin("追到山口镇","shankou","山口镇 · 皖河口一带","aq-tianwan"),
        sail("追到山口镇",["xiaogushan","shankou","anqing"],"向东追至城下 · 陈友谅部","enemy"),
        stage("又打到安庆城下","anqing","approach"),
      ],
      sources:[bio,songLian,chen,gazetteer],
    },
    {
      ...base,...local,
      phase:"action",when:"1358年 · 至正十八年正月",area:"安庆 / 东、西、南三门",
      heading:"三面都有人攻，城外没有援兵",
      opening:"城门图按《元史》所载方位展开。古城门的具体位置未落到现代地图上。",
      caption:"三门示意：东门赵普胜 / 西门陈友谅 / 南门祝姓一部",
      sites:["anqing"],
      spoken:[
        say("到1358年，至正十八年正月，赵普胜攻东门，陈友谅攻西门，来自饶州的祝姓一部攻南门。史书只称这一路为祝寇，没有留下领头人的全名。","context"),
        say("外头没有援兵赶到。西门最急，余阙步行冲在士卒前面，士卒哭着劝他退后。他让部将分守三门，一直战到中午。城终于被攻破，城内起了火。","resolution"),
      ],
      actions:[
        pin(null,"anqing","安庆 · 合围前仍由元军守"),
        stage("赵普胜攻东门","anqing","eastGate"),
        stage("陈友谅攻西门","anqing","westGate"),
        stage("祝姓一部攻南门","anqing","southGate"),
        stage("没有援兵赶到","anqing","surrounded"),
        stage("西门最急","anqing","westDefence"),
        character("余阙步行冲在","anqing","余阙","yuan-official","领兵守西门","城终于被攻破"),
        pin("城终于被攻破","anqing","安庆 · 1358年城破","aq-tianwan"),
        stage("城终于被攻破","anqing","fallen"),
      ],
      sources:[bio,songLian],
    },
    {
      ...base,...local,
      phase:"resolution",when:"1358年 · 城破以后",area:"安庆旧城 / 清水塘",
      heading:"城破的那一天，有人留下姓名，有人只留下一个下落",
      opening:"把余阙、守将与城里居民分开看。《元史》留给他们的记录长短不一。",
      caption:"清水塘为旧城西侧一带 · 不复原人物遇难场面",
      sites:["anqing","daguan"],
      spoken:[
        say("余阙受了重伤，城破后在清水塘自尽。他的妻子和儿女也死了。守将李宗可等人的名字留在本传里。另一位守臣韩建当时卧病，被带走以后，《元史》没再交代他的下落。","resolution"),
        say("本传还记下一批居民死在城楼的大火中。这些人多没有留下姓名。那些活下来的人后来去了哪里，传里也很少写到。","resolution"),
      ],
      actions:[
        pin(null,"anqing","安庆 · 城破后","aq-tianwan"),
        pin("清水塘自尽","daguan","清水塘 · 旧城西侧一带","aq-memory"),
        stage("清水塘自尽","daguan","death"),
        stage("妻子和儿女","daguan","family"),
        stage("李宗可等人","anqing","officers"),
        character("李宗可等人","anqing","李宗可","siege-commander","守城万户","韩建当时卧病"),
        stage("韩建当时卧病","anqing","hanJian"),
        character("韩建当时卧病","anqing","韩建","yuan-official","守臣 · 城破被带走","居民死在城楼"),
        stage("居民死在城楼","anqing","townspeople"),
        stage("那些活下来的人","anqing","unknown"),
      ],
      sources:[bio,songLian,museum],
    },
    {
      ...base,...local,
      phase:"aftermath",when:"明代立祠 · 今日大观亭遗址",area:"安庆旧城西侧",
      heading:"守城人葬在西门外，墓旁后来有了一座亭",
      opening:"进城一方为余阙收殓。明朝立祠，地方又在墓旁建亭。",
      caption:"今日寻迹 · 大观亭遗址，安庆城西",
      sites:["anqing","daguan"],
      spoken:[
        say("进城的一方从清水塘找回余阙的遗体，收殓后葬在城西门外。后来明朝在安庆给他立祠。又过了许多年，安庆知府在墓旁建起大观亭，今天那里还有遗址。","memory"),
        say("守城留下的多是军报和史传。下一篇，我们往北到元代兴州，读一张平常人家留在纸上的田契。","memory"),
      ],
      actions:[
        pin("葬在城西门外","daguan","城西 · 余阙墓与祠一带","aq-memory"),
        stage("葬在城西门外","daguan","burial"),
        stage("给他立祠","daguan","shrine"),
        pin("大观亭","daguan","今日寻迹 · 大观亭遗址","aq-memory"),
        stage("今天那里还有遗址","daguan","ruins"),
        stage("一张平常人家","daguan","next",false),
      ],
      relatedStories:[link("civilian-yuan-wang-qingfu","王清甫留下的田契")],
      sources:[bio,museum],
    },
  ],{eraLabel:"元末 · 长江中下游",shortLabels:true});
}
