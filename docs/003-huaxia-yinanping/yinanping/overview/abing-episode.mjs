import {character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";

export const abingId="emotion-ed-abing";
export const abingTitle="借来的琴 · 阿炳的六首录音";

const archive=["中国艺术研究院艺术与文献馆 · 阿炳演奏原录音（六首）","https://lib.zgysyjy.org.cn/ting_detail/598530.html"];
const life=["杨荫浏《瞎子阿炳小传》· 中国艺术研究院艺术与文献馆藏","https://lib.zgysyjy.org.cn/Uploads/File/2019/04/17/u5cb687f44c227.pdf#page=21"];
const edition=["中国艺术研究院艺术与文献馆 · 唱片出版及《瞎子阿炳曲集》后记","https://lib.zgysyjy.org.cn/Uploads/File/2019/04/17/u5cb687f44c227.pdf#page=37"];
const eyewitness=["无锡市梁溪区 · 黎松寿等参与借琴和录音的记述","https://www.wxlx.gov.cn/doc/2025/05/30/4583886.shtml"];
const versions=["《音乐艺术》陈正生文 · 录音日期、房间和曲名的不同回忆","https://www.huain.com/article/erhu/2024/0423/2645.html"];
const home=["无锡市党史方志办公室 · 阿炳故居（原雷尊殿）","https://daj.wuxi.gov.cn/doc/2013/01/22/2426779.shtml"];
const photo=["Zhangzhugang · 阿炳故居照片与拍摄点（CC BY-SA 4.0）","https://commons.wikimedia.org/wiki/File:Wuxi_Abing_Guju_2015.04.24_15-40-53.jpg"];
const huishan=["维基共享资源 · 惠山寺与惠山泉一带坐标","https://commons.wikimedia.org/wiki/Category:Huishan_Temple,_Wuxi"];
const bridge=["无锡市党史方志办公室 · 清名桥与阿炳在桥堍演奏的记述","https://daj.wuxi.gov.cn/doc/2018/03/28/2424966.shtml"];
const bridgeGeo=["维基共享资源 · 有坐标的清名桥北侧照片","https://commons.wikimedia.org/wiki/File:Wuxi_Qingming_Qiao_2015.04.24_18-56-40.jpg"];
const before=["重庆中国三峡博物馆 · 江竹筠狱中托孤信","https://www.3gmuseum.cn/web/article/1430011797078773760/web/content_1430011797078773760.html"];
const qian=["上海交通大学钱学森图书馆 · 钱学森生平","https://qianxslib.sjtu.edu.cn/about"];

const places={
  chongqing:place("重庆 · 上一回",[106.5754,29.5657],before,"上一回的托孤信从重庆歌乐山传出；此幕从两江会合处转场。","left"),
  wuxi:place("无锡城区",[120.3,31.574],archive,"六首录音都在无锡采录，地图用城区约位。不同亲历回忆所述的具体房间有出入。","right"),
  taihu:place("太湖",[120.15,31.3],home,"太湖作为今天辨认无锡方位的参照。","left"),
  home:{...place("阿炳故居 · 原雷尊殿",[120.29746,31.57879],photo,"以故居照片定位今址；故居是生平及寻迹点。","right"),precision:"site"},
  bridge:{...place("清名桥 · 古运河",[120.312,31.559],bridgeGeo,"按清名桥南北两侧照片坐标取桥区。无锡地方志记阿炳曾在桥边奏二胡。","right"),precision:"site"},
  huishan:place("惠山 · 天下第二泉一带",[120.26485,31.5816],huishan,"以惠山寺一带定位曲名所用的地名；没有证据把湖边或泉边定成录音地点。","left"),
};
const lens=(id,bounds,start,compactStart)=>({regionalCamera:{id:"abing-"+id,bounds,start,compactStart}});
const handoff=lens("handoff",[103.8,25.1,123,35],[112.5,31.02,.90],[113.45,33.34,.71]);
const lake=lens("lake",[119.68,30.87,120.86,31.93],[120.24,31.47,1],[120.25,31.70,.86]);
const city=lens("city",[120.197,31.516,120.37,31.628],[120.279,31.572,1.02],[120.28,31.598,.85]);
const base={
  map:"postwar-islands-ports",segment:0,mapLayout:"abing-record",physical_map:true,prioritizeCityLabels:true,
  contextMap:{replaceTerritories:true,references:[]},
  characterArt:{src:"assets/tour/portraits/modern-abing.svg",cellSize:96,columns:4,
    roles:["abing","li","cao","yang"],caption:"头像为身份示意，录音设备为原理图。开场运镜只表示两篇的地理衔接。"},
};
const pin=(cue,place,label,owner="place")=>({type:"city-control",cue,place,label,owner:"abing-"+owner});
const person=(cue,place,name,role,detail,until)=>({
  ...character(cue,place,name,role,detail,until),compact:true,cardWidth:Math.max(124,58+name.length*14,58+detail.length*11),
});
const panel=(cue,state,place,extra={})=>({type:"abing-visual",cue,state,place,locate:false,
  panelHeight:state==="score"?169:state==="home"?156:151,...extra});
const camera=(cue,view,compactView,guidance)=>({type:"guidance",cue,view,compactView,guidance});

export function abingEpisode(){
  return episode(places,[
    {
      ...base,...handoff,phase:"opening",when:"1950年 · 从重庆到太湖边",area:"重庆 / 无锡",
      heading:"从歌乐山的一张信纸，到无锡留下的一段琴声",
      opening:"这一次，沿长江向东转到太湖边的无锡。地图的移动只表示两篇的地理衔接。",sites:["chongqing","wuxi","taihu"],
      spoken:[
        say("上一回，江竹筠在重庆留下了一封信。这一回，让地图沿长江往东，来到太湖边的无锡。","context"),
        say("一九五零年，有几个人带着录音机来找阿炳，想留下他的琴声。见了面，他们得先帮他借琴。"),
      ],
      actions:[
        pin(null,"chongqing","重庆 · 上一回"),panel(null,"letter","chongqing"),
        camera("沿长江往东",[120.1,31.43,1.10],[120.1,33.10,.83],"向东移到长江下游，找到太湖东北侧的无锡。"),
        pin("太湖边","taihu","太湖"),pin("太湖边的无锡","wuxi","无锡 · 采录地","focus"),
        panel("想留下他的琴声","opening","wuxi"),
      ],sources:[before,archive,eyewitness],
    },
    {
      ...base,...city,phase:"opening",when:"录音以前 · 无锡",area:"雷尊殿 / 清名桥 / 惠山泉",
      heading:"阿炳叫华彦钧，无锡人早就听过他的琴",
      opening:"雷尊殿在旧城，清名桥在城南古运河上，惠山泉在城西。",sites:["home","bridge","huishan"],
      spoken:[
        say("阿炳本名华彦钧。他年轻时在城里的雷尊殿做道士，随人学乐器。眼睛看不见以后，他曾在无锡街头卖艺。"),
        say("无锡地方资料记下，他也曾在城南的清名桥边拉二胡。"),
        say("旧城西面是惠山，那里有天下第二泉。听到《二泉映月》时，可以从这里认出曲名里的地名。","context"),
      ],
      actions:[
        pin("雷尊殿","home","雷尊殿 · 无锡旧城","focus"),
        person("本名华彦钧","home","阿炳","abing","华彦钧","清名桥边"),
        panel("街头卖艺","street","home"),
        pin("清名桥边","bridge","清名桥 · 古运河"),panel("清名桥边","bridge","bridge"),
        pin("旧城西面是惠山","huishan","惠山 · 天下第二泉"),
        panel("天下第二泉","spring","huishan"),
      ],sources:[life,home,bridge,bridgeGeo,eyewitness,huishan],
    },
    {
      ...base,...city,phase:"action",when:"1950年夏末 · 借琴",area:"无锡旧城",
      heading:"黎松寿借来二胡，曹安和借出琵琶",
      opening:"只标无锡城区。中兴乐器店的确址未详，借琴的先后用图卡交代。",sites:["wuxi","home"],
      spoken:[
        say("杨荫浏、曹安和都是研究音乐的人。这年夏末，两人回到无锡。熟悉阿炳的黎松寿帮他们联络。"),
        say("按黎松寿的回忆，他从中兴乐器店借来二胡，曹安和把自己的琵琶借给阿炳。阿炳让他们等几天，好先把手练熟。"),
      ],
      actions:[
        pin(null,"wuxi","无锡城区","focus"),
        person("杨荫浏","wuxi","杨荫浏","yang","音乐研究者","黎松寿"),
        person("曹安和","wuxi","曹安和","cao","音乐研究者","黎松寿"),
        person("黎松寿","wuxi","黎松寿","li","协助联络","练熟"),
        panel("从中兴乐器店借来二胡","erhu-loan","wuxi"),
        panel("把自己的琵琶借给阿炳","pipa-loan","wuxi"),
        panel("先把手练熟","practice","wuxi"),
      ],sources:[eyewitness,versions,life],
    },
    {
      ...base,...city,phase:"action",when:"1950年9月 · 钢丝录音",area:"无锡城区 · 录音房间说法不一",
      heading:"琴声进了机器，又被放了出来",
      opening:"亲历回忆对首场确日、具体房间和先后有出入，这里标无锡城区。机器为原理示意。",sites:["wuxi"],
      spoken:[
        say("九月，妻子董催弟等人在场，阿炳给他们演奏。杨荫浏、曹安和用机器，把琴声录在一卷细钢丝上。"),
        say("据在场人回忆，机器放出录好的二胡声。阿炳听出是自己拉的，很高兴。"),
      ],
      actions:[
        pin(null,"wuxi","无锡城区 · 录音约位","focus"),
        panel("董催弟等人在场","listener","wuxi"),
        person("阿炳给他们演奏","wuxi","阿炳","abing","录下演奏","放出录好的二胡声"),
        panel("录在一卷细钢丝上","record","wuxi"),
        panel("放出录好的二胡声","playback","wuxi"),
      ],sources:[archive,eyewitness,versions],
    },
    {
      ...base,...city,phase:"action",when:"1950年9月 · 留下六首",area:"无锡城区",
      heading:"三首用弓拉，三首用手拨",
      opening:"二胡和琵琶曲分开陈列。曲名按馆藏著录，画面不排定实际录制先后。",sites:["wuxi"],
      spoken:[
        say("留下来的二胡曲有三首，《二泉映月》《听松》和《寒春风曲》。"),
        say("琵琶曲也有三首，《大浪淘沙》《龙船》和《昭君出塞》。演奏的人都是阿炳。"),
      ],
      actions:[
        pin(null,"wuxi","无锡 · 六首录音","focus"),
        panel("二胡曲有三首","erhu-tracks","wuxi",{panelHeight:169}),
        panel("琵琶曲也有三首","pipa-tracks","wuxi",{panelHeight:169}),
      ],sources:[archive,edition],
    },
    {
      ...base,...city,phase:"resolution",when:"1950年冬 · 再录未成",area:"无锡旧城",
      heading:"原还想再录一次，阿炳没能等到",
      opening:"把约定和最终保住的六首分开。更多曲子没有录下来，后人无法从这六首推知原貌。",sites:["wuxi"],
      spoken:[
        say("阿炳说，自己还有许多曲子没有奏。大家原还想再录一次。","resolution"),
        say("那年冬天，阿炳在无锡去世。新的录音没能录成，已经录好的六首，成了他留下来的演奏。"),
      ],
      actions:[
        pin(null,"wuxi","无锡","focus"),
        panel("还有许多曲子没有奏","appointment","wuxi"),
        panel("阿炳在无锡去世","six-remain","wuxi"),
      ],sources:[life,archive,eyewitness],
    },
    {
      ...base,...lake,phase:"aftermath",when:"1951年以后 · 唱片、乐谱与转录",area:"无锡 / 原录音采集地",
      heading:"唱片可以听，曲集可以照着练",
      opening:"此幕保留录音地无锡。用图卡区分当年出版的唱片、曲集记谱和后来的馆藏转录。",sites:["wuxi"],
      spoken:[
        say("一九五一年，四首曲子先出了唱片。次年，杨荫浏、曹安和、储师竹合编的曲集出版，有了可以照着练的谱。"),
        say("后来，中国艺术研究院又用修好的机器重放钢丝，把六首全都转成了数字录音。今天打开馆藏，还能听到阿炳自己拉和拨的声音。"),
      ],
      actions:[
        pin(null,"wuxi","无锡 · 采录地","focus"),
        panel("四首曲子先出了唱片","records","wuxi"),
        panel("曲集出版","score","wuxi"),
        panel("把六首全都转成了数字录音","digital","wuxi"),
      ],sources:[edition,archive],
    },
    {
      ...base,map:"today",...city,phase:"aftermath",when:"今日寻迹 · 无锡旧城",area:"阿炳故居 / 太平洋彼岸",
      heading:"今天能去雷尊殿，也能听到当年留下的琴声",
      opening:"无锡点位指向今天的故居。下一篇的钱学森在太平洋彼岸，不从无锡画人物路线。",sites:["home","wuxi"],
      spoken:[
        say("如果今天去无锡，还能去看雷尊殿留下的阿炳故居。刚才听过名字的六首曲子，可以在中国艺术研究院的馆藏里听。","memory"),
        say("接下来，把视线移到太平洋彼岸的美国加州。一九五零年，钱学森也想回到中国，一时却走不了。","transition"),
      ],
      actions:[
        pin(null,"home","阿炳故居 · 今日","focus"),
        panel("阿炳故居","home","home"),
        panel("在中国艺术研究院的馆藏里听","listen","home"),
        panel("太平洋彼岸的美国加州","next","wuxi"),
      ],sources:[home,archive,photo,qian],
      relatedStories:[link("emotion-exp-qian-xuesen","钱学森 · 一封求援信怎样送回来")],
    },
  ],{eraLabel:"当代 · 无锡",shortLabels:true});
}
