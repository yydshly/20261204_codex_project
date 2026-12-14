import {arrow,callout,episode,link,place,say} from "./pre-qin-episode-tools.mjs";

export const shiErId="emotion-exp-lu-you";
export const shiErTitle="陆游《示儿》 · 留给孩子的消息";

const song=["《宋史》卷三百九十五 · 陆游传",
  "https://www.shidianguji.com/zh/book/LS0020/chapter/1kma2xgxz1w6e"];
const border=["《中国疆域变迁》· 宋金对峙","../geography/#chapter/song-jin"];
const hanzhong=["汉中市地方志办公室 · 征西幕府和吴园遗址",
  "https://hzdqw.hanzhong.gov.cn/hzdfz/zjsy/202212/9b42beeba8b44b708052442b5e2961f9.shtml"];
const relief=["绍兴文理学院校报 · 陆游抚州赈灾记载","https://ywh.usx.edu.cn/__local/D/AF/C8/51EDF7B4385369EA6BE418AF114_0F70AACA_1AE6B7.pdf#page=3"];
const poem=["陆游《示儿》·《剑南诗稿》卷八十五","https://zh.wikisource.org/zh-hans/示兒_(陸游)"];
const chronology=["邹志方《〈宋史·陆游传〉若干问题之探讨》· 陆游卒年","https://www.sohu.com/a/470628343_99960016"];
const edition=["《四库全书总目》·《剑南诗稿》八十五卷","https://www.shidianguji.com/book/SK0000A/chapter/1kgsnw1w1a9m0"];
const printing=["《从江州到海东》· 宋刊《剑南诗稿》与东亚选本",
  "https://journal-s.scnu.edu.cn/cn/article/pdf/preview/810051c3-e5b3-4b1c-9d95-979fd0aa21b8.pdf#page=9"];
const yuJie=["《宋史纪事本末》卷九十四 · 余玠守蜀",
  "https://zh.wikisource.org/wiki/宋史紀事本末/卷94"];

const loc=(name,coords,source,description,labelSide,precision="city")=>({
  ...place(name,coords,source,description,labelSide),precision,mapName:name.split(" · ",1)[0],
});
const places={
  shanyin:loc("山阴 · 今绍兴一带",[120.582,30.000],song,"今绍兴旧城约位，陆游晚年归居山阴。","right"),
  huai:loc("淮河 · 东段位置参照",[117.35,32.95],border,"宋金在东段大体沿淮河划界，西段另有边界。","right","region"),
  kaifeng:loc("开封 · 中原地理参照",[114.35,34.80],border,"宋金对峙时开封在北方一侧，用作中原地理参照。","right"),
  kuizhou:loc("夔州 · 今重庆奉节一带",[109.47,31.02],hanzhong,"陆游赴川陕幕府前任夔州通判，古州城所在区域约位。","right"),
  nanzheng:loc("南郑 · 今汉中城区一带",[107.03,33.07],hanzhong,"南宋南郑是兴元府附郭县，取今日汉中旧城区一带定位。","right"),
  longyou:loc("陇右 · 陇山以西一带",[105.70,34.65],song,"经略长安的建议中所说的陇右，区域约位。","left","region"),
  changan:loc("长安 · 今西安一带",[108.94,34.26],song,"陆游建议先经略的关中城市。","right"),
  fuzhou:loc("抚州 · 今江西抚州一带",[116.36,27.98],relief,"陆游任江西常平官时的驻地一带。水灾与放粮涉及范围不作精确还原。","left"),
  jiangzhou:loc("江州 · 今九江一带",[116.00,29.71],edition,"陆子虡刊刻《剑南诗稿》时任职的州，标城市约位。","left"),
  hezhou:loc("合州 · 今重庆合川",[106.28,29.98],yuJie,"下一篇的川蜀山城与合州州治，标合川一带。","right"),
};

const east=[108.3,25.2,124.7,38.8];
const west=[102.3,27.8,113.4,38.4];
const jiangnan=[112.7,25.0,123.1,33.8];
const wide=[99.4,24.8,123.7,38.8];
const base={map:"huai",mapLayout:"shi-er",prioritizeCityLabels:true};
const camera=(name,bounds,start,locatorOverview)=>({
  regionalCamera:{id:shiErId+"-"+name,bounds,start},
  contextMap:{labelsOnly:true,references:[],locatorOverview},
});
const pin=(cue,place,label,owner="document")=>({type:"city-control",cue,place,owner,label});
const visual=(cue,place,state)=>({type:"shi-er-visual",cue,place,state});
const steer=(cue,view,guidance)=>({...callout(cue,guidance),view});
const northWish={text:"王师北定中原日，家祭无忘告乃翁。",by:"陆游《示儿》"};
const grief={text:"死去元知万事空，但悲不见九州同。",by:"陆游《示儿》"};

export function shiErEpisode() {
  return episode(places,[
    {
      ...base,...camera("shanyin",east,[119.42,29.95,1.38],"山阴与淮河 · 宋金格局"),
      phase:"opening",when:"1210年 · 晚年山阴",area:"山阴 / 淮河 / 开封",
      heading:"从沈园回到山阴，再往北看",
      opening:"山阴在今绍兴一带。从这里向北看淮河与开封。",
      caption:"宋金格局 · 参照1141—1142年例",
      sites:["shanyin","huai","kaifeng"],
      spoken:[
        say("从沈园回到山阴，也就是今天绍兴一带。陆游晚年住在这里。","context"),
        say("从山阴往北看，东段大体以淮河为界，南边是南宋，北边是金。","context"),
        say("开封在淮河以北。陆游说的中原，可以先从这里认位置。","resolution"),
      ],
      actions:[
        pin(null,"shanyin","山阴 · 今绍兴","memory"),
        visual("晚年住在这里","shanyin","shanyinHome"),
        steer("从山阴往北看",[116.85,32.85,1.09],"视线往北 · 从山阴到淮河与开封"),
        pin("以淮河为界","huai","淮河 · 宋金东段界线","context"),
        visual("南边是南宋","huai","huaiDivide"),
        pin("开封在淮河以北","kaifeng","开封 · 中原参照","north"),
        visual("陆游说的中原","kaifeng","centralPlain"),
      ],
      sources:[song,border,poem],
    },
    {
      ...base,...camera("nanzheng",west,[108.64,31.85,1.20],"夔州 / 南郑 / 陇右与长安"),
      phase:"action",when:"1172年 · 到南郑入幕",area:"夔州 / 南郑 / 陇右 / 长安",
      heading:"在南郑，他曾把愿望写成一项主张",
      opening:"实走只连夔州、南郑两端。陇右、长安对应陆游向王炎陈说的主张。",
      caption:"行进只标方向 · 建议另用灰蓝虚线",
      sites:["kuizhou","nanzheng","longyou","changan"],
      spoken:[
        say("把时间拨回一一七二年。陆游从长江边的夔州，往西北到南郑，今陕西汉中。","context"),
        say("王炎负责川陕军务，邀他进幕府做事。","action"),
        say("陆游建议先从陇右着手，再图长安，并先储粮练兵。","action"),
        say("这是一项建议。陆游没有从南郑打到长安。","resolution"),
      ],
      actions:[
        pin(null,"kuizhou","夔州 · 今奉节","context"),
        pin("往西北到南郑","nanzheng","南郑 · 今汉中","document"),
        arrow("往西北到南郑",["kuizhou","nanzheng"],"西北赴南郑 · 方向示意","dispatch","party","陆游建议"),
        steer("往西北到南郑",[107.85,32.55,1.23],"向西北推近 · 长江边的夔州与汉中"),
        visual("往西北到南郑","nanzheng","northwest"),
        visual("邀他进幕府","nanzheng","staff"),
        pin("从陇右着手","longyou","陇右 · 区域约位","proposal"),
        steer("从陇右着手",[107.18,34.55,1.10],"从汉中看向陇右、长安 · 政议"),
        pin("再图长安","changan","长安 · 今西安","proposal"),
        {...arrow("再图长安",["longyou","changan"],"图长安 · 建议","planned"),type:"bearing",traveler:null,priorityLabel:true},
        visual("再图长安","changan","proposal"),
        visual("先储粮练兵","nanzheng","reserve"),
      ],
      sources:[song,hanzhong,border],
    },
    {
      ...base,...camera("relief",jiangnan,[116.20,28.72,1.3],"江西 · 抚州水灾"),
      phase:"action",when:"1180年 · 江西水灾",area:"江西抚州",
      heading:"到了抚州，仓里的粮要发给眼前的人",
      opening:"点位取抚州一带，发粮是办法示意。",
      caption:"江西赈灾 · 抚州区域位置",
      sites:["fuzhou"],
      spoken:[
        say("一一八〇年，陆游在江西任职，抚州发了大水。","context"),
        say("他上奏要用备荒的义仓救灾，也下令各州把粮发给灾民。","action"),
        say("后来他被召回，给事中赵汝愚驳了他的做法。","resolution"),
      ],
      actions:[
        pin(null,"fuzhou","抚州 · 江西"),
        visual("抚州发了大水","fuzhou","flood"),
        visual("义仓救灾","fuzhou","granary"),
        visual("把粮发给灾民","fuzhou","distribute"),
        visual("召回","fuzhou","recall"),
      ],
      sources:[song,relief],
    },
    {
      ...base,...camera("poem",east,[117.97,31.12,1.12],"山阴 → 淮河以北 · 诗的方向"),
      phase:"resolution",when:"1210年初 · 《示儿》",area:"山阴 / 淮河以北",
      heading:"他把等不到的消息，托给孩子在家祭时告诉他",
      evidenceLabel:"陆游原诗 · 家祭是诗中的嘱托",
      opening:"诗中的愿望以方向标示。山阴取今绍兴旧城区域约位。",
      caption:"陆游原诗 · 《剑南诗稿》卷八十五",
      sites:["shanyin","huai","kaifeng"],
      quote:northWish,
      spoken:[
        say("晚年回到山阴时，陆游仍没等到收复中原。按年谱，他在公历一二一〇年初去世。晚年，他留下《示儿》。","context"),
        say(grief.text,"quote"),
        say(northWish.text,"quote"),
        say("家祭就是家人祭告先人。他托孩子，若将来收复了中原，祭告时把消息告诉他。","resolution"),
      ],
      actions:[
        pin(null,"shanyin","山阴 · 陆游故里","memory"),
        visual("留下《示儿》","shanyin","poem1210"),
        {...visual("死去元知","shanyin","shiErGrief"),text:grief.text},
        pin("王师北定中原日","kaifeng","中原方向 · 开封参照","north"),
        pin("王师北定中原日","huai","淮河 · 东段界线","context"),
        steer("王师北定中原日",[116.85,32.05,1.07],"向北望 · 诗里的愿望"),
        visual("王师北定中原日","shanyin","shiErWish"),
        visual("家祭就是","shanyin","familyRite"),
      ],
      sources:[song,poem,border,chronology],
    },
    {
      ...base,...camera("printing",jiangnan,[118.1,29.9,1.14],"山阴编次 · 江州刊印"),
      phase:"aftermath",when:"南宋 · 编次与江州刊印",area:"山阴 / 江州",
      heading:"儿子把诗稿编次刊印，这句话才传到后来",
      opening:"山阴、江州分别标编次与刊刻地。印书过程为示意。",
      caption:"陆子虡跋 · 江州刊本",
      sites:["shanyin","jiangzhou"],
      spoken:[
        say("陆游生前让儿子陆子虡整理后来的诗，自己还校过稿。","memory"),
        say("后来陆子虡把前后的诗稿合编，在江州，也就是今天九江，刊成八十五卷。","action"),
        say("《示儿》在最后一卷，写给孩子的话，也印给了后来的读者。","resolution"),
      ],
      actions:[
        pin(null,"shanyin","山阴 · 编次和校稿","memory"),
        visual("陆子虡整理","shanyin","sonEdits"),
        pin("在江州","jiangzhou","江州 · 今九江","memory"),
        steer("在江州",[116.83,29.73,1.24],"向西切到江州 · 刊印地"),
        visual("在江州","jiangzhou","jiangzhouPrint"),
        visual("刊成八十五卷","jiangzhou","eightyFive"),
        visual("在最后一卷","jiangzhou","lastVolume"),
      ],
      sources:[poem,edition,printing],
    },
    {
      ...base,...camera("handoff",wide,[113.6,30.04,1.06],"从江州向西 · 四川合州"),
      physical_map:true,
      phase:"aftermath",when:"下一篇 · 1243年四川",area:"江州 / 四川合州",
      heading:"沿着长江向西，去看四川怎么守",
      opening:"地理底图用于定位下一篇的合州。",
      caption:"地理位置 · 转入四川",
      sites:["jiangzhou","hezhou"],
      spoken:[
        say("诗留在江州刊本里。再往西看，几十年后，南宋在四川要面对的，是蒙古军。","memory"),
        say("下一篇去合州，看余玠为什么让合州军民迁到山上。","resolution"),
      ],
      actions:[
        pin(null,"jiangzhou","江州 · 今九江","memory"),
        steer("往西看",[108.20,30.65,1.10],"向西看 · 从江州转到川东"),
        pin("去合州","hezhou","合州 · 今重庆合川"),
        visual("去合州","hezhou","toHezhou"),
      ],
      sources:[edition,yuJie],
      relatedStories:[link("emotion-fl-yu-jie","余玠与川蜀山城")],
    },
  ],{eraLabel:"南宋 · 宋金对峙",shortLabels:true});
}
