import {tangCharacterArt} from "./character-art.mjs";
import {arrow,callout,character,episode,focus,link,original,place,say} from "./pre-qin-episode-tools.mjs";

export const liYuAfterJinlingId = "emotion-v4-li-yu";
export const liYuAfterJinlingTitle = "金陵城失守以后";

const founding = ["《宋史》卷一 · 960年北宋建立","https://zh.wikisource.org/wiki/宋史/卷001"];
const annals = ["陆游《南唐书》卷三 · 后主本纪","https://zh.wikisource.org/zh-hans/陸氏南唐書/卷03"];
const reign = ["《宋史》卷四七八 · 南唐李氏世家","https://zh.wikisource.org/zh-hans/宋史/卷478"];
const cao = ["《宋史》卷二五八 · 曹彬传、采石渡江","https://zh.wikisource.org/wiki/宋史/卷258#曹彬"];
const record = ["《皇宋通鉴长编纪事本末》卷三 · 入汴、封授、赐钱和崇文院","https://zh.wikisource.org/zh-hans/皇宋通鑑長編紀事本末/卷003"];
const epitaph = ["徐铉《吴王陇西公墓志铭》 · 识典古籍","https://www.shidianguji.com/book/SBCK186/chapter/1jidmhyr7q8eh"];
const analysis = ["方震华《悲剧故事的形成──李煜之死与相关传说》 · 《台大文史哲学报》","https://ejournal.press.ntu.edu.tw/index.php?act=Article%2Fpdf%2F7907%2Fdownload"];
const ci = ["《南唐二主词》 · 李煜《虞美人》《浪淘沙令》","https://zh.wikisource.org/zh-hans/南唐二主詞"];
const ciNotes = ["安徽师范大学图书馆 · 唐圭璋笺注《南唐二主词汇笺》","https://lib1.ahnu.edu.cn/info/1009/190444.htm"];
const taizong = ["《宋史》卷四 · 太宗本纪、吴越纳土与攻北汉","https://zh.wikisource.org/wiki/宋史/卷004"];
const next = "guard-medieval-yang-ye";

const loc = (name,coords,source,description,side) =>
  ({...place(name,coords,source,description,side),mapName:name.split(" · ",1)[0]});
const places = {
  bian:loc("汴京 · 今河南开封",[114.35,34.80],record,"960年北宋定都。李煜976年抵此，978年在京师居处去世。城点按城区约位。","left"),
  jinling:loc("金陵 · 今江苏南京",[118.80,32.04],annals,"南唐都城，在长江南岸。图点表示古都所在区域，不定位某处宫门。","right"),
  yangzhou:loc("扬州 · 长江北岸",[119.42,32.40],annals,"南唐江北州地此前归后周，此后由北宋承接。","right"),
  hangzhou:loc("杭州 · 吴越都城",[120.16,30.25],reign,"吴越在南唐东南。宋攻南唐时，吴越也出兵。978年吴越所辖州县归宋。","right"),
  jiangling:loc("江陵 · 今湖北荆州",[112.22,30.34],cao,"曹彬率军从荆南沿江向东。图用江陵作为出发方向的锚点。","left"),
  caishi:loc("采石 · 今安徽马鞍山一带",[118.45,31.66],cao,"宋军架浮桥渡江。桥址与战船停泊点未在图上逐一定位。","left"),
  mangshan:loc("北邙 · 洛阳北面山区",[112.53,34.78],reign,"《宋史》所载葬地在河南府洛阳县北邙山，图标山地范围。","left"),
  taiyuan:loc("太原 · 北汉都城",[112.45,37.71],taizong,"晋阳古城一带。979年为宋所取，接下来由此讲杨业。","left"),
  you:loc("幽州 · 辽南京，今北京一带",[116.35,39.87],taizong,"北宋平北汉后仍归辽。","right"),
};

const capitals = [110,29.5,122.5,37.5];
const river = [111.1,28.55,122.4,33.65];
const city = [113.85,34.38,114.83,35.26];
const north = [109,30,121.7,42.3];
const captureView = [118.45,31.88,1.42];
const capitalView = [116.33,33.66,1.04];
const base = {
  map:"song-before",mapLayout:"li-yu-after-jinling",caseContext:"南唐亡国 · 从金陵到汴京",
  physical_map:true,prioritizeCityLabels:true,
  characterArt:{...tangCharacterArt,caption:"五代宋初人物服饰示意"},
};
const polity = (place,name,coords,id,color,year=960) =>
  ({place,name,coords,idleLabel:name,shape:{year,id},color});
const before = [
  polity("song","北宋",[115.6,34.05],"Later Zhou","#41695a"),
  polity("nt","南唐",[116.18,29.65],"Southern Tang","#a05a3e"),
  polity("wuyue","吴越",[120.23,30.87],"Wuyue","#547c8e"),
];
const after = [
  before[0],before[2],
  {...polity("former","南唐旧地归宋",[116.18,29.65],"Southern Tang","#41695a"),earlierShape:before[1].shape},
];
const frontier = [
  polity("song","北宋",[114.4,35.31],"Northern Song","#41695a",979),
  polity("liao","辽",[115.93,41.25],"Liao Dynasty","#597793",979),
];
const camera = (part,bounds,start,locatorOverview,references=[],options={}) => ({
  regionalCamera:{id:liYuAfterJinlingId+"-"+part,bounds,start},
  contextMap:{replaceTerritories:true,territories:{},region:bounds,references,locatorOverview,...options},
});
const atBian = part => camera(part,city,[114.38,34.88,1],"汴京 · 今开封一带");
const look = (cue,view,text) => ({...callout(cue,text),view});
const pin = (cue,site,owner,label) => ({type:"city-control",cue,place:site,owner,label});
const person = (cue,site,name,role,detail) =>
  ({...character(cue,site,name,role,detail),slot:"current-figure"});
const travel = (cue,sites,label,tone,traveler,until) =>
  ({...arrow(cue,sites,label,tone,traveler,until),compact:true,priorityLabel:true,travelMs:3900});
const tint = (cue,places,highlight,caption) => ({type:"territory-context",cue,places,highlight,caption});
const highlight = (cue,...places) => ({type:"orientation",cue,places});
const step = (name,symbol) => ({name,symbol});
const strip = (cue,step,note) => ({type:"story-strip",cue,step,note});
const card = (title,steps) => ({kind:"li-yu-documents",title,steps,minWidth:206,topFirst:true});

export function liYuAfterJinlingEpisode(quote) {
  return episode(places,[
    {
      ...base,...camera("after-chai-rong",capitals,[116.36,33.76,1.14],"汴京 · 长江与江南",before,{principal:"nt"}),
      phase:"opening",when:"958—961年 · 后周到北宋",area:"汴京 · 扬州 · 金陵",
      heading:"开封换了朝廷，金陵还在长江南岸",
      opening:"用宋初年图看汴京、扬州和金陵三处。扬州在江北，金陵在江南。",
      caption:"960年例 · 北宋承后周，南唐与吴越仍在",
      sites:["bian","yangzhou","jinling","hangzhou"],
      spoken:[
        say("柴荣篇末，地图从开封转到长江边的金陵。开封又叫汴京。九六零年，赵匡胤在那里建立北宋，接过了后周的地盘。先看北宋和南唐隔在哪里。","context"),
        say("柴荣在位时，南唐国主李璟已把长江以北的州郡交给后周。到这时，扬州在宋的一边，今南京一带的金陵在南唐一边。金陵东南还有以杭州为都的吴越。九六一年，李璟的儿子李煜继位，仍向北宋进贡。","resolution"),
      ],
      actions:[
        pin(null,"jinling","nt","金陵 · 南唐都城"),
        pin("开封又叫汴京","bian","song","汴京 · 今开封"),
        highlight("建立北宋","song"),
        look("扬州在宋的一边",[118.24,32.59,1.9],"先看长江两岸 · 扬州在江北，金陵在江南"),
        pin("扬州在宋的一边","yangzhou","song","扬州 · 江北，归北宋"),
        pin("金陵在南唐一边","jinling","nt","金陵 · 江南，南唐都城"),
        highlight("金陵在南唐一边","nt"),
        pin("以杭州为都的吴越","hangzhou","wuyue","杭州 · 吴越都城"),
        highlight("以杭州为都的吴越","wuyue"),
        person("李煜继位","jinling","李煜","official","南唐末代国主"),
      ],sources:[founding,reign,annals],
    },
    {
      ...base,...camera("the-city-falls",river,[115.8,31.14,1.03],"长江上游 → 金陵",before.concat(after.at(-1)),{principal:"nt"}),
      initialTerritories:["song","nt","wuyue"],
      phase:"action",when:"974—975年 · 开宝八年冬金陵失守",area:"江陵 → 采石 → 金陵",
      heading:"宋军到金陵，李煜出降",
      opening:"水路只画有史据的主要节点。金陵换色表示接管，南唐旧地范围沿用宋初近邻年例。",
      caption:"宋军东下 · 用960年图例辅助定位",
      sites:["jiangling","caishi","jinling"],
      spoken:[
        say("九七四年，宋太祖召李煜去汴京，李煜称病未去。曹彬领宋军从江陵沿江向东，在采石架浮桥渡江，围住金陵。李煜派徐铉、周惟简去请缓兵，北宋没答应。","context"),
        say("到开宝八年冬，宋军攻进城。李煜带着近臣在宫门迎降，南唐就此灭亡。后出的编年记事说，曹彬入城严令禁暴，有被士兵掳走的家属随后被送还。具体是哪些人，史料多没记名。","resolution"),
      ],
      actions:[
        pin(null,"jinling","nt","金陵 · 南唐都城"),
        pin("从江陵沿江向东","jiangling","song","江陵 · 宋军从上游东下"),
        person("曹彬领宋军","jiangling","曹彬","general","北宋南征主帅"),
        travel("从江陵沿江向东",["jiangling","caishi"],"向东 · 顺江到采石","army","boat","围住金陵"),
        pin("在采石架浮桥","caishi","song","采石 · 宋军渡江"),
        look("在采石架浮桥",captureView,"采石在金陵西南 · 宋军过江再向金陵推进"),
        travel("在采石架浮桥",["caishi","jinling"],"向金陵 · 渡江后推进","army","column"),
        {type:"route",cue:"围住金陵",rings:["jinling"],tone:"army",until:"宋军攻进城"},
        person("李煜派徐铉","jinling","徐铉","official","南唐遣使求缓兵"),
        pin("宋军攻进城","jinling","song","金陵 · 宋军入城"),
        tint("南唐就此灭亡",["song","former","wuyue"],["former"],"南唐旧地改用宋色 · 大致范围示意"),
        person("李煜带着近臣","jinling","李煜","official","在宫门出降"),
        {...focus("家属随后被送还","jinling","resident","城里人 · 有被掳家属获送还","编年纪事所记，姓名未详"),placement:"below"},
      ],sources:[annals,reign,cao,record],
    },
    {
      ...base,...camera("to-bianjing",capitals,[118.14,32.22,1.32],"金陵 → 汴京",after,{principal:"song"}),
      initialTerritories:["song","former","wuyue"],
      phase:"action",when:"976年初 · 宋开宝九年正月",area:"金陵 → 汴京",
      heading:"他和子弟、官属北去，在汴京待罪",
      opening:"史书交代出发与抵达两地，沿途逐站未详。用虚线指向西北，走向供辨认。",
      caption:"金陵 → 汴京 · 北行方向示意",
      sites:["jinling","bian"],
      storyStrip:card("从南唐国主到宋廷封侯",[step("离金陵","boat"),step("明德门","fort"),step("违命侯","letter")]),
      spoken:[
        say("金陵失守后，曹彬派人把李煜和他的子弟、官属押送北上。徐铉也跟了去。到九七六年初，一行人到了汴京。史书能确定这两端，沿路怎么走，没留下完整行程。","context"),
        say("到了汴京，他们在明德门下穿素衣等候处置。赵匡胤下令赦免李煜一行，封他为违命侯，给了一个宋朝官职。从南唐国主变成宋朝封的侯，李煜此后就住在汴京。","resolution"),
      ],
      actions:[
        pin(null,"jinling","song","金陵 · 离开故都"),
        pin("押送北上","bian","song","汴京 · 宋都，押送终点"),
        look("押送北上",capitalView,"向西北 · 金陵至汴京，沿途未详"),
        travel("押送北上",["jinling","bian"],"向西北 · 李煜一行北去","dispatch","party","明德门下"),
        strip("押送北上",0,"李煜、子弟、官属从金陵北去。"),
        person("徐铉也跟了去","bian","徐铉","official","随李煜抵达汴京"),
        strip("明德门下",1,"素衣待罪，宋太祖赦免。"),
        look("明德门下",[114.96,34.43,1.52],"汴京 · 史书记在明德门下等候处置"),
        pin("赵匡胤下令赦免","bian","song","汴京 · 宋太祖赦免"),
        person("封他为违命侯","bian","李煜","official","北宋所封违命侯"),
        strip("封他为违命侯",2,"封违命侯，授右千牛卫上将军。"),
      ],sources:[reign,record,epitaph],
    },
    {
      ...base,...atBian("life-in-bian"),
      phase:"action",when:"976—978年 · 李煜住在汴京",area:"汴京 · 居处与崇文院",
      heading:"有官爵，也向朝廷说过家中缺钱",
      opening:"可核的是封号、供给和一次看书，李煜住处与崇文院这里都按都城一带定位。",
      caption:"汴京城区约位 · 居处未定",
      sites:["bian"],
      storyStrip:card("李煜在汴京的三条记录",[step("改封郡公","letter"),step("说家中贫","bowl"),step("看见旧书","book")]),
      spoken:[
        say("九七六年，宋太宗赵光义继位，把李煜改封为陇西郡公。九七七年，李煜说自己家中贫困，朝廷赐钱，后来又在常给的俸禄之外增加供给。","context"),
        say("九七八年，宋太宗召他到崇文院看书，提到那里有不少是他在江南的旧藏。那些书从金陵到了汴京，他曾又见到它们。史书留下这一回，没写他平日每天怎样过。","resolution"),
      ],
      actions:[
        pin(null,"bian","song","汴京 · 李煜居留"),
        person("改封为陇西郡公","bian","李煜","official","改封陇西郡公"),
        strip("改封为陇西郡公",0,"976年 · 去违命侯的封号。"),
        strip("自己家中贫困",1,"977年 · 赐钱，后增给用。"),
        pin("召他到崇文院","bian","song","汴京 · 崇文院观书"),
        strip("在江南的旧藏",2,"978年 · 在宋廷重见江南旧书。"),
      ],sources:[record,reign,epitaph],
    },
    {
      ...base,...camera("finding-jinling-in-the-lyrics",capitals,[114.83,34.69,1.55],"从汴京看金陵",after),
      initialTerritories:["song","former","wuyue"],
      phase:"action",when:"入宋以后 · 词作确年未详",area:"汴京 · 词中的金陵",
      heading:"月下回望故国，梦醒还是客人",
      opening:"留在汴京观察词作，再把视线朝向金陵。这里的回望属于词，地图不画返乡路。",
      caption:"词中回望 · 不是实际返回金陵",
      sites:["bian","jinling"],quote,
      storyStrip:card("李煜怎样把故国写进词",[step("小楼与月","house"),step("故国金陵","fort"),step("梦醒为客","book")]),
      spoken:[
        say("史书写的是封侯、俸钱和旧书，李煜的词写的是他怎样想起从前。《虞美人》从夜里的小楼和风写起，接着说。","context"),
        say(quote.text,"quote"),
        say("故国就在这句词里，地图随之望向金陵。《浪淘沙令》又写梦里忘记自己是客人，醒来，江山已经远了。两首词的写作日期说不准，小楼和梦也没法在地图上点出门牌。","resolution"),
      ],
      actions:[
        pin(null,"bian","song","汴京 · 李煜居留"),
        person("李煜的词","bian","李煜","official","入宋后写故国之思"),
        strip("夜里的小楼和风",0,"《虞美人》从小楼、东风写起。"),
        original(quote,"故国就在这句词里"),
        look("地图随之望向金陵",[116.72,33.60,1.05],"东南 · 金陵是词中故国，李煜未返"),
        pin("地图随之望向金陵","jinling","memory","金陵 · 词里的故国"),
        strip("地图随之望向金陵",1,"故国指向金陵，地图只提示方向。"),
        strip("忘记自己是客人",2,"《浪淘沙令》借梦与醒来写别离。"),
      ],sources:[ci,ciNotes,record],
    },
    {
      ...base,...atBian("what-the-sources-say"),
      phase:"aftermath",when:"978年 · 李煜死于汴京",area:"汴京 · 死因记载与后世说法",
      heading:"能够确定的是卒年和地点，死因有不同记载",
      opening:"依史料成书先后展示。在汴京的图点上只标去世，不在地图上演示后世传说。",
      caption:"978年卒 · 墓志、史书与后出笔记分读",
      sites:["bian"],
      storyStrip:card("李煜之死，三种材料写了什么",[step("徐铉墓志","stele"),step("史书记卒","book"),step("后出笔记","letter")]),
      spoken:[
        say("九七八年，李煜在汴京去世。徐铉是随他北来的旧臣，后来写了墓志，记他在京师的住处因病去世。编年史记下他的死讯和停朝致哀，没说明死因。","context"),
        say("一百多年后，王铚的笔记《默记》记下另一说，称宋太宗赐了毒药。后来又流传成李煜因《虞美人》招祸的故事。这些说法没有当时的材料可以坐实，词也没有留下足以确定死因的证据。","memory"),
      ],
      actions:[
        pin(null,"bian","song","汴京 · 李煜在此去世"),
        strip("后来写了墓志",0,"徐铉是南唐旧臣，墓志记因病而卒。"),
        person("徐铉是随他北来的旧臣","bian","徐铉","official","南唐旧臣 · 撰墓志"),
        strip("编年史记下",1,"记卒与停朝致哀，未说明死因。"),
        strip("王铚的笔记",2,"后出笔记有赐毒说，未能坐实。"),
      ],sources:[epitaph,record,reign,analysis],
    },
    {
      ...base,map:"yanyun",...camera("toward-yang-ye",north,[114.75,34.65,1.18],"汴京 · 太原 · 幽州",frontier,{principal:"song"}),
      phase:"aftermath",when:"978—979年 · 从南唐亡国到宋辽边地",area:"汴京 · 北邙 · 太原与幽州",
      heading:"李煜葬在北邙，地图再向北看",
      opening:"先区分汴京去世、洛阳一带安葬、金陵故国，再拉开到979年的宋辽格局。",
      caption:"979年例 · 太原归宋，幽州仍归辽",
      sites:["bian","mangshan","jinling","taiyuan","you"],
      spoken:[
        say("李煜死后葬在洛阳北面的北邙。陆游后来记下，死讯到了江南，有父老在巷里哭。这是后来的江南旧闻。词流传了下来，后人又把他和父亲李璟的词编在一起。","memory"),
        say("地图再往北。到九七九年，北宋灭北汉，接收太原；再往东北，幽州还在辽手里。下一篇跟着曾在北汉领兵的杨业，看这道边界两侧的人后来怎样。","resolution"),
      ],
      actions:[
        pin(null,"bian","song","汴京 · 去世地"),
        pin("洛阳北面的北邙","mangshan","memory","北邙 · 葬地约位"),
        pin("死讯到了江南","jinling","memory","金陵 · 江南故国"),
        look("地图再往北",[114.45,37.22,1.15],"向北看太原，再往东北看幽州"),
        pin("接收太原","taiyuan","song","太原 · 979年归北宋"),
        pin("幽州还在辽手里","you","liao","幽州 · 仍归辽"),
      ],relatedStories:[link(next,"杨业与宋辽边地")],sources:[reign,annals,ci,taizong],
    },
  ],{eraLabel:"五代末 · 南唐与北宋",shortLabels:true});
}
