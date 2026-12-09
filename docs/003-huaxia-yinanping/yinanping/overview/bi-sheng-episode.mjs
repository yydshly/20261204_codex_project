import {callout,episode,focus,link,original,place,say} from "./pre-qin-episode-tools.mjs";

export const biShengId = "emotion-ed-bi-sheng";
export const biShengTitle = "毕昇 · 一个字能用到下一页";

const chronicle = ["《续资治通鉴长编》卷五十八 · 澶州及宋辽议和","https://zh.wikisource.org/zh-hans/續資治通鑑長編/卷058"];
const song = ["《宋史》卷十一 · 仁宗纪与庆历和议","https://zh.wikisource.org/zh-hans/宋史/卷011"];
const xia = ["《宋史》卷四八五 · 夏国上与兴庆府","https://zh.wikisource.org/zh-hans/宋史/卷485"];
const printing = ["沈括《梦溪笔谈》卷十八《技艺》 · 庆历活板记载","https://www.shidianguji.com/book/NGJ892411999017476224376/chapter/1lve4bf3kpq22"];
const process = ["国家古籍保护中心 · 何谓活字印刷术","https://www.nlc.cn/pcab/zlyj/zlyj_djsh/20190418_177776.shtml"];
const model = ["中国科学技术馆 · 活字印刷与工艺演示","https://www.cdstm.cn/museum/zphc/fxsczldzh/art/2019/art_438d105e66c84fe6826d30200e3799e2.html"];
const dreamBrook = ["镇江日报 · 镇江梦溪园与《梦溪笔谈》","https://www.zgjssw.gov.cn/shixianchuanzhen/zhenjiang/202308/t20230830_8066358.shtml"];
const fan = ["钱公辅《义田记》· 范仲淹设置义田","https://www.shidianguji.com/book/SBCK192/chapter/SBCK192_603"];
const atlas = ["015 北宋疆域 · 1100年三方区位参照","../geography/index.html"];

const loc = (name,coords,source,description,labelSide) =>
  ({...place(name,coords,source,description,labelSide),mapName:name.split(" · ",1)[0]});
const places = {
  chan:loc("澶州 · 今河南濮阳一带",[115.044,35.709],chronicle,"澶渊之盟所在。","right"),
  capital:loc("开封 · 北宋都城",[114.35,34.8],song,"东京开封在黄河以南一带。这里只标都城。","left"),
  youzhou:loc("辽南京 · 今北京一带",[116.37,39.89],chronicle,"辽管辖燕云地区的重镇。","right"),
  xingqing:loc("兴庆府 · 今宁夏银川一带",[106.23,38.49],xia,"李元昊所都。宋与西夏在西北交战，直到庆历四年达成和议。","left"),
  zhenjiang:loc("润州 · 今江苏镇江",[119.46,32.20],dreamBrook,"沈括晚年在梦溪园著述的地方。","left"),
  suzhou:loc("苏州",[120.62,31.30],fan,"下一篇范氏义庄所在的城市。","right"),
};

const dated = (key,name,coords,id,color) =>
  ({place:key,name,coords,idleLabel:name,shape:{year:1100,id},color});
const realms = [
  dated("song","北宋",[112,31.2],"Northern Song","#587660"),
  dated("liao","辽",[120.5,43.2],"Liao Dynasty","#507087"),
  dated("xia","西夏",[103.3,39.6],"Western Xia","#976844"),
  dated("dali","大理",[100.45,25.5],"Kingdom of Dali","#71654a"),
];
const wide = [96,22,127,46];
const river = [110.5,27.8,124,37.5];
const base = {
  map:"kaifeng",mapLayout:"bi-sheng",physical_map:true,prioritizeCityLabels:true,
  caption:"疆域借 015 的1100年例辨方位 · 毕昇制字地点未详",
  mapAttribution:atlas,
};
const camera = (part,bounds=wide,start=[112.1,33.8,1.17]) => ({
  regionalCamera:{id:biShengId+"-"+part,bounds,start},
  contextMap:{replaceTerritories:true,territories:{},principal:"song",region:bounds,references:realms,locatorOverview:"庆历年间 · 北宋与周边"},
});
const byName = (cue,place,label,owner="song") => ({type:"city-control",cue,place,label,owner});
const view = (cue,target,guidance) => ({...callout(cue,guidance),view:target});
const highlight = (cue,...places) => ({type:"orientation",cue,places});
const demo = (cue,step) => ({type:"movable-type",cue,step});
const workshop = (part) => ({
  ...base,...camera(part),
  phase:"action",when:"1041—1048年间 · 北宋庆历",area:"北宋 · 制字地点未详",sites:[],
  caption:"制字地点未详 · 活字图按文献示意",
  sources:[printing,process,model],
});

export function biShengEpisode(quote) {
  return episode(places,[
    {
      ...base,...camera("northern-song"),phase:"opening",when:"1005年后 → 1041—1048年间",area:"澶州 · 开封 · 宋辽夏",
      heading:"澶州议和之后，地图上多了一个西夏",
      opening:"从濮阳一带回到北宋都城开封，再顺着地图向北、西北辨认辽与西夏。毕昇的活动只定位到北宋。",
      sites:["chan","capital","youzhou","xingqing"],sources:[chronicle,song,xia,model],
      spoken:[
        say("上篇在黄河边的澶州。宋辽议和以后，把视线往西南移，就到北宋都城开封。开封以北，燕云仍在辽手里，今天的北京一带是辽的南京。","context"),
        say("再看西北，李元昊建西夏，都城兴庆府在今天银川一带。宋和西夏打过仗，到庆历四年，也就是一零四四年，双方达成和议。","context"),
        say("毕昇就在庆历年间试做泥活字。沈括称他是布衣，也就是平民。文献没有留下他制字的地点，地图只标北宋的范围。","resolution"),
      ],
      actions:[
        byName(null,"chan","澶州 · 上一站"),
        byName("都城开封","capital","开封 · 北宋都城"),
        view("开封以北",[113.2,36.3,1.30],"向北看 · 燕云仍在辽"),
        highlight("燕云仍在辽","liao"),
        byName("今天的北京","youzhou","辽南京 · 今北京","liao"),
        view("再看西北",[110,36.7,1.21],"向西北看 · 西夏都兴庆府"),
        highlight("李元昊建西夏","xia"),
        byName("兴庆府","xingqing","兴庆府 · 今银川","xia"),
        highlight("试做泥活字","song"),
        callout("没有留下他制字的地点","毕昇制字 · 只知在北宋，地点未详"),
      ],
    },
    {
      ...workshop("cut"),heading:"先把整页拆成一枚枚反字",
      opening:"雕版是一页一块。泥活字是一字一枚，刷印后纸上才是正字。",
      spoken:[
        say("宋人原来用雕版印书。一页刻成一块版，同一页可以反复印。换成另一页，就得另刻。毕昇把整页拆成一个个字，改用黏性很强的胶泥。","context"),
        say("每块只刻一个字。你看图里的山和水，字模正面是反字，接触纸以后，印出来才是正字。刻完就用火烧硬。","action"),
      ],
      actions:[demo(null,"woodblock"),demo("改用黏性很强的胶泥","carve"),demo("用火烧硬","fire")],
    },
    {
      ...workshop("store"),heading:"同一页要用几个“之”，就得备几枚",
      opening:"常字备多枚，按韵放进木格。生僻字临时制作。",
      spoken:[
        say("常用字要多备几枚。沈括特意说，像之、也这样的字，每个字有二十多枚。这样一页里碰到同一个字好几次，也排得进去。","context"),
        say("不用的时候，按韵也就是读音分组，放进木格。遇到木格里找不到的生僻字，可以临时刻一枚，用草火烧硬。","resolution"),
      ],
      actions:[demo(null,"copies"),demo("放进木格","store"),demo("临时刻一枚","new")],
    },
    {
      ...workshop("make-form"),heading:"铁框管排齐，火和压板管平整",
      opening:"铁板托住活字，铁框围住版面，黏料冷却后固定字模。",
      spoken:[
        say("排版先摆铁板，铺上松脂、蜡和纸灰调成的黏料。板上套一个铁框。照文稿挑出字来，一枚挨一枚，排满铁框。","action"),
        say("把版放到火边烘，黏料受热变软。再拿一块平板往下按，让字面一样高。等它冷下来，字就固定在铁板上。","resolution"),
      ],
      actions:[demo(null,"base"),demo("板上套一个铁框","frame"),demo("一枚挨一枚","compose"),
        demo("放到火边烘","heat"),demo("往下按","level"),demo("冷下来","set")],
    },
    {
      ...workshop("make-print"),heading:"揭开纸，正字就留在上面",
      opening:"把反字印成正字，再看两块铁板如何轮着用。",
      spoken:[
        say("版固定好，就在字面上刷墨，再把纸盖上去，轻轻刷印。揭开纸，刚才铁板上的反字，就成了纸上的正字。","action"),
        say("毕昇备了两块铁板。看左边这一板在印，右边已经在排下一页。等这边印完，就换另一块。沈括说，只印两三本还谈不上简便，印数十上百本，才显出这套办法的快处。","resolution"),
      ],
      actions:[demo(null,"set"),demo("字面上刷墨","ink"),demo("把纸盖上去","cover"),demo("揭开纸","print"),
        demo("右边已经在排下一页","alternate"),demo("就换另一块","switch")],
    },
    {
      ...workshop("removal"),heading:"一页印完，字还能回来",
      opening:"把黏料重新烘软，字模分开收好，下一页再取用。",
      spoken:[
        say("一页的印数够了，就把铁板再烘一遍。黏料软下来，轻轻一拂，泥字就从板上落下来。字可以收到木格里，下次挑出来，换个位置又能用。","action"),
        say("沈括还记下为什么选烧过的泥。木头纹理不匀，沾水容易高低不平，又容易粘住黏料。泥字拆下来，字面不粘脏东西。","resolution"),
      ],
      actions:[demo(null,"heat"),demo("泥字就从板上落下来","release"),demo("收到木格里","store"),
        demo("换个位置又能用","rearrange"),demo("选烧过的泥","whyClay")],
    },
    {
      ...base,...camera("dream-brook",river,[117.1,32.7,1.12]),
      phase:"aftermath",when:"北宋 · 沈括晚年追记",area:"润州梦溪园 → 苏州",
      heading:"字模有沈家人收着，做法被沈括写下来",
      opening:"润州是沈括晚年著述地。毕昇的泥字在哪里做成、这些字模后来去了哪里，现有记载未能回答。",
      caption:"润州 · 沈括晚年著述地　｜　毕昇制字地点未详",
      sites:["zhenjiang","suzhou"],quote,
      spoken:[
        say("毕昇去世后，那些泥字到了沈括族中亲属手里。沈括晚年在润州，也就是今天江苏镇江一带，写下《梦溪笔谈》。书里提到毕昇时，用了这样一句。","context"),
        say(quote.text,"quote"),
        say("沈括把做字、排版和拆版写得很细。毕昇的生卒和做活字的地点，这一条都没写。下一站沿江往东南看，到苏州，讲范仲淹怎么让田里收的米，接济族里需要帮忙的人。","memory"),
      ],
      actions:[
        byName("沈括晚年在润州","zhenjiang","润州 · 今镇江"),
        focus("写下《梦溪笔谈》","zhenjiang","book","沈括 · 《梦溪笔谈》","润州是沈括晚年著述地"),
        original(quote,"沈括把做字"),
        {type:"focus-clear",cue:"沈括把做字"},
        callout("这一条都没写","毕昇的生卒、制字地点未详"),
        view("到苏州",[119.7,31.65,1.42],"顺江南看 · 下一站在苏州"),
        byName("到苏州","suzhou","苏州 · 下一站","memory"),
      ],sources:[printing,model,dreamBrook,fan],
      relatedStories:[link("emotion-middle-fan-estate","范仲淹与范氏义庄")],
    },
  ],{eraLabel:"北宋 · 庆历年间",shortLabels:true});
}
