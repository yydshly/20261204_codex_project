import {callout,character,episode,place,say} from "./pre-qin-episode-tools.mjs";

export const wangDeedId="civilian-yuan-wang-qingfu";
export const wangDeedTitle="王清甫典出祖田 · 还齐粮，地归原主";

const deed=["党宝海《一组珍贵的元代社会经济史资料》· 第四号文书","https://www.xinfajia.net/1736.html"];
const geography=["《元史》卷五十八 · 上都路、兴州","https://zh.wikisource.org/wiki/元史/卷058#上都路"];
const anqing=["《元史》卷一四三 · 余阙传","https://zh.wikisource.org/wiki/元史/卷143#余闕"];
const caveReport=["《北京日报》· 鸽子洞窖藏及收集经过","https://xinwen.bjd.com.cn/content/s696dcf9be4b0687a288ff4bb.html"];
const protection=["河北省文物局 · 鸽子洞元代窖藏遗址","https://wenwu.hebei.gov.cn/system/2023/10/16/030257956.shtml"];
const baihugou=["承德市政府 · 白虎沟一带公开定位参照","https://szj.chengde.gov.cn/attach/0/f594dca2b9034040b575b542f88a3c5c.pdf#page=4"];

const loc=(name,coords,source,description,labelSide,precision)=>({
  ...place(name,coords,source,description,labelSide),mapName:name.split(" · ")[0],precision,
});
const places={
  anqing:loc("安庆 · 上一篇",[117.035,30.506],anqing,"镜头从长江转往北方，和王清甫没有出行关系。","left","city"),
  dadu:loc("元大都 · 今北京",[116.39,39.91],geography,"用于看清兴州相对大都的方向，以元代位置为参照。","left","city"),
  shangdu:loc("元上都 · 今内蒙古正蓝旗东部",[116.185,42.358],geography,"契书所涉兴州属上都路。地图用上都地望说明隶属关系。","left","city"),
  xingzhou:loc("兴州 · 今河北隆化一带",[117.739,41.317],deed,"图用隆化附近定位契约所涉区域。河西寨旧址、立契地点及四块田的边界都未查实。","right","region"),
  longhua:loc("隆化县城 · 今河北承德",[117.739,41.317],deed,"作为现代定位参照，不代表兴州治所或王家的田。","right","city"),
  cave:loc("鸽子洞 · 隆化西北白虎沟一带",[117.44,41.59],caveReport,"契约的出土地。参照文保公布的白虎沟区域落点，图标不指示具体洞口。","left","region"),
};
const before=[108,25.1,126,46.0];
const county=[116.75,40.79,118.32,42.12];
const art={src:"assets/tour/portraits/yuan-land-deed.svg",cellSize:96,columns:2,
  roles:["deed-owner","deed-farmer"],caption:"按契上身份绘制的人物示意"};
const base={map:"dadu",mapLayout:"land-deed",physical_map:true,prioritizeCityLabels:true,characterArt:art};
const lens=(id,bounds,start,locatorOverview,compactStart)=>({
  regionalCamera:{id:wangDeedId+"-"+id,bounds,start,compactStart},
  contextMap:{replaceTerritories:true,references:[],locatorOverview},
});
const village=lens("village",county,[117.55,41.40,.98],"元代兴州区域 · 今隆化",[117.57,41.45,.98]);
const pin=(cue,place,label,owner="deed-region")=>({type:"city-control",cue,place,owner,label});
const mark=(cue,name,role,detail,until)=>character(cue,"xingzhou",name,role,detail,until);
const stage=(cue,state,place="xingzhou",locate=false)=>({type:"land-deed-visual",cue,place,state,locate});
const steer=(cue,view,guidance)=>({...callout(cue,guidance),view});

export function wangDeedEpisode() {
  return episode(places,[
    {
      ...base,...lens("entry",before,[117.12,34.9,1],"安庆到兴州 · 只移动镜头",[117.10,35.54,.91]),
      phase:"opening",when:"元末 · 至正二十二年",area:"安庆 / 大都 / 兴州",
      heading:"离开长江边的安庆，到大都东北看一张田契",
      opening:"从余阙守的安庆向北移动镜头。借元大都和上都，认出兴州在今天什么地方。",
      caption:"安庆到兴州 · 镜头转场，不表示历史路线",
      sites:["anqing","dadu","xingzhou","shangdu"],
      spoken:[
        say("上一回停在长江边的安庆。城破之后，史书留下了守将的名字。现在地图向北走，越过大都，去看看一份写着庄户姓名的元代田契。","context"),
        say("元大都在今天北京。往东北看是兴州，在今天河北承德隆化一带。当时这里归上都路管。契约写的是至正二十二年，腊月十三，比安庆城破晚了约四年。","action"),
      ],
      actions:[
        pin(null,"anqing","安庆 · 上一篇","deed-past"),
        steer("地图向北走",[117.07,37.12,1.10],"镜头向北 · 长江到河北"),
        pin("越过大都","dadu","大都 · 今北京","deed-past"),
        steer("往东北看",[117.28,40.61,1.36],"由大都往东北 · 元代兴州"),
        pin("往东北看","xingzhou","兴州 · 今隆化"),
        pin("归上都路管","shangdu","上都 · 上都路治所","deed-past"),
        stage("腊月十三","date"),
      ],
      sources:[anqing,deed,geography],
    },
    {
      ...base,...village,
      phase:"action",when:"契上地点 · 兴州湾河川河西寨",area:"兴州 / 河西寨（旧址未详）",
      heading:"王清甫交出去的是寨后四块祖田",
      opening:"先从契上认人、认地。图只标兴州一带，四块田用示意图表达。",
      caption:"兴州按区域标示 · 河西寨及田块确址未详",
      sites:["xingzhou"],
      spoken:[
        say("契纸上写，王清甫住在兴州湾河川的河西寨。他手头需要周转，找不到别的办法，就把寨后的四块祖田交给同寨的王福元耕种。","context"),
        say("四块地一共十晌。晌是当地契书用的面积单位，这里的十晌换算成今天有多大，还不能确定。契上也没写各块地的四边到哪里。","action"),
      ],
      actions:[
        pin(null,"xingzhou","兴州 · 河西寨确址未详"),
        mark("王清甫住在","王清甫","deed-owner","河西寨住户 · 立契人","同寨的王福元"),
        stage("手头需要周转","reason"),
        stage("寨后的四块祖田","plots"),
        mark("同寨的王福元","王福元","deed-farmer","同寨 · 接地耕种","一共十晌"),
        stage("一共十晌","area"),
        stage("各块地的四边","limits"),
      ],
      sources:[deed,geography],
    },
    {
      ...base,...village,
      phase:"action",when:"立约 · 粮食与耕种权",area:"河西寨 / 王清甫与王福元",
      heading:"粮食给王清甫，田交王福元种",
      opening:"先看立契当天双方各交什么、各得什么。",
      caption:"以下按契意图解 · 数量按录文",
      sites:["xingzhou"],
      spoken:[
        say("这张纸说的是典地。在这份契里，王清甫拿到眼下能用的东西，王福元得到耕种和收获的权利。将来按约赎回，地还可以回到王家。","context"),
        say("王福元交了九石白米、七石粟。契上没有用纸钞结账。研究者把这同元末钞价下跌联系起来。至于王清甫拿粮去做什么，契纸没有写。","action"),
      ],
      actions:[
        pin(null,"xingzhou","兴州 · 两家立约"),
        stage("王福元得到耕种","giveLand"),
        stage("九石白米","payment"),
        stage("研究者把这","grainNotNotes"),
        stage("拿粮去做什么","useUnknown"),
      ],
      sources:[deed,geography],
    },
    {
      ...base,...village,
      phase:"resolution",when:"条款 · 还粮与赎田",area:"河西寨 / 赎回约定",
      heading:"赎地没有限期，归还米粟才是条件",
      opening:"两种结果都是契约写下的条件。留存下来的纸没有交代后来发生了哪一种。",
      caption:"还粮与赎回是约定 · 结果未详",
      sites:["xingzhou"],
      spoken:[
        say("什么时候能把地拿回来？契上不定年限。还齐原来那些白米和粟，地就归原主。米粟没还齐，王福元就继续种。","resolution"),
        say("这两种往后可能发生的事，纸上都写了。眼下能读到的是这张立契时留下的纸。后来王家有没有还粮、有没有把地赎回来，没有相连的记录。","resolution"),
      ],
      actions:[
        pin(null,"xingzhou","兴州 · 按契意看条款"),
        stage("不定年限","noDeadline"),
        stage("地就归原主","returnLand"),
        stage("王福元就继续种","keepFarming"),
        stage("有没有把地赎回来","outcomeUnknown"),
      ],
      sources:[deed,geography],
    },
    {
      ...base,...village,
      phase:"resolution",when:"契尾 · 邻人、见人与担责条款",area:"河西寨 / 民间立据",
      heading:"有人在契尾作证，也有人要为争议担责",
      opening:"把注意移到契纸最后几行，看民间如何留下见证和责任。",
      caption:"纸尾身份依录文区分 · 画押用文字指示",
      sites:["xingzhou"],
      spoken:[
        say("纸尾除了立契人，还列了邻人、两位见人和一位书见人，名字后有画押。见人就是为这份约定作证的人。","context"),
        say("两家还写明，亲戚或邻里日后若来争这几块地，由立契一方应对，王福元不担这个责任。纸上没有官印，后来有没有到官府办手续，这张契也没交代。","resolution"),
      ],
      actions:[
        pin(null,"xingzhou","兴州 · 民间契纸"),
        stage("两位见人","witnesses"),
        stage("名字后有画押","signatures"),
        stage("由立契一方应对","liability"),
        stage("纸上没有官印","seal"),
      ],
      sources:[deed,geography],
    },
    {
      ...base,map:"today",...lens("discovery",county,[117.58,41.42,.94],"今河北承德 · 隆化及西北山地",[117.52,41.49,.88]),
      phase:"aftermath",eraLabel:"今日寻迹 · 河北承德",when:"1999年 · 鸽子洞窖藏被发现",area:"隆化县城 / 鸽子洞区域",
      heading:"田地没法逐块找，田契却从隆化山里留了下来",
      opening:"契上说到的土地和纸后来出土的地方分开标。地图上的鸽子洞只落到有出处的区域。",
      caption:"鸽子洞在隆化西北 · 旧白虎沟乡一带，非洞口坐标",
      sites:["longhua","cave"],
      spoken:[
        say("把地图换到今天。这里是河北承德的隆化县城。这张纸出土的鸽子洞，在县城西北的山里，属原白虎沟乡一带。田在哪里和纸在哪里出土，是两件事。","context"),
        say("一九九九年，几名上山的少年发现了包裹。附近茶棚村的文物保护员韩文贵和乡亲找回散落的东西，再交给当地文博人员。纸上能读到两家人的约定，谁把它带进洞里，仍然不清楚。","memory"),
        say("宋辽金元这一段，就停在这张契纸上。下一段把地图再转回长江，去看元末之后，明朝是怎样建立的。","memory"),
      ],
      actions:[
        pin("河北承德的隆化","longhua","今隆化县城"),
        pin("鸽子洞","cave","鸽子洞 · 白虎沟一带","deed-find"),
        steer("县城西北",[117.49,41.48,1.05],"从县城向西北看 · 契约出土地"),
        stage("少年发现了包裹","discovery","cave",true),
        stage("文物保护员韩文贵","recovered","cave",true),
        stage("谁把它带进洞里","hiddenUnknown","cave"),
        stage("宋辽金元这一段","eraClose","cave"),
      ],
      sources:[deed,caveReport,protection,baihugou],
    },
  ],{eraLabel:"元末 · 上都路兴州",shortLabels:true});
}
