import {tangCharacterArt} from "./character-art.mjs";
import {arrow,callout,character,episode,focus,link,original,place,say} from "./pre-qin-episode-tools.mjs";

export const caoYijinId = "emotion-fl-cao-yijin";
export const caoYijinTitle = "曹议金与沙州 · 往来写上了洞窟的墙";

const yulin = ["敦煌研究院 · 榆林窟第16窟及供养人榜题","https://www.dha.ac.cn/info/1426/3670.htm"];
const mogao = ["敦煌研究院 · 莫高窟第61窟及《五台山图》","https://www.dha.ac.cn/info/1425/3588.htm"];
const geography = ["联合国教科文组织丝绸之路预备名单 · 榆林窟、河西与吐鲁番地望","https://whc.unesco.org/fr/listesindicatives/6093/"];
const history = ["荣新江《沙州归义军历任节度使称号研究》 · 914年和924年文书","https://nhuwebfile.nhu.edu.tw/UploadedFiles/2023/3/5b4458aa-6d90-44aa-9a4d-cba674a41872.pdf#page=23"];
const ganzhouStudy = ["荣新江《曹议金征甘州回鹘史事表微》 · 遣使与出兵时间考证","https://wenxueyuan.ruc.edu.cn/UploadFile/20170407/20170407085758900004.pdf"];
const zhang = ["《资治通鉴》卷二四九 · 唐设归义军于沙州","https://zh.wikisource.org/wiki/資治通鑑/卷249"];
const dunhuang = ["荣新江《敦煌城与莫高窟的历史概观》 · 曹氏造窟","https://www.dhafund.cn/cms/whhy/493.html"];
const quote = {text:"敕归义军节度使检校太师兼托西大王谯郡开国公曹议金一心供养",by:"榆林窟第十六窟曹议金像榜题，敦煌研究院释文"};
const next = "emotion-folk-dunhuang-scribes";

const loc = (name,coords,source,description,labelSide,precision="region") =>
  ({...place(name,coords,source,description,labelSide),mapName:name.split(" · ",1)[0],precision});
const places = {
  luoyang:loc("洛阳 · 今河南洛阳",[112.48,34.63],ganzhouStudy,"上一站所在，后唐建都于此。沙州使者入后唐的图线仅标往来两端。","left"),
  shazhou:loc("沙州 · 今甘肃敦煌",[94.66,40.14],dunhuang,"河西走廊西端，曹氏归义军的中心，点位取敦煌一带。","right"),
  ganzhou:loc("甘州 · 今甘肃张掖",[100.45,38.93],geography,"沙州向东的邻居，甘州回鹘政权以此为中心。","right"),
  qocho:loc("西州 · 今新疆吐鲁番高昌一带",[89.53,42.85],geography,"西州回鹘以高昌一带为中心。","left"),
  khotan:loc("于阗 · 今新疆和田绿洲",[79.92,37.09],yulin,"于阗王室与曹氏结亲。点位只标和田绿洲一带。","right"),
  yulin:loc("榆林窟 · 今甘肃瓜州",[95.95,39.95],geography,"点位为遗址群中心参考位置。第16窟甬道保留曹议金夫妇与曹元德的供养像。","right","site"),
  mogao:loc("莫高窟 · 今甘肃敦煌",[94.803,40.042],mogao,"曹氏时期的莫高窟第61窟，保存女供养人像及《五台山图》。","left","site"),
  taiyuan:loc("太原 · 壁画所绘道路西端",[112.55,37.86],mogao,"《五台山图》描绘从太原经五台山至镇州的道路及沿途情形。","left"),
  wutai:loc("五台山 · 今山西东北部",[113.59,39.02],mogao,"地图点只标山地范围。壁画在敦煌，画的是这里。","right"),
  zhenzhou:loc("镇州 · 今河北正定一带",[114.57,38.15],mogao,"《五台山图》所示道路东端。点位取正定一带。","right"),
};

const east = [91,32,115.8,43];
const west = [76,33.4,103,45.4];
const twoCaves = [93.8,39.3,96.55,40.8];
const fiveMountains = [92.5,32.3,117.5,44.2];
const neighbors = [
  {place:"ganzhou",name:"甘州回鹘",coords:[101.45,40.25],shape:{id:"Ganzhou Kingdom",year:923,neighbor:true},color:"#829c87"},
  {place:"qocho",name:"西州回鹘",coords:[87,44],shape:{id:"Qocho Kingdom",year:923,neighbor:true},color:"#8c83aa"},
  {place:"khotan",name:"于阗",coords:[79.7,38.7],shape:{id:"Kingdom of Khotan",year:923,neighbor:true},color:"#b69b63"},
];
const base = {
  map:"five-dynasties",mapLayout:"cao-sand-routes",caseContext:"沙州怎样和四面来往",
  physical_map:true,characterArt:tangCharacterArt,prioritizeCityLabels:true,
  factions:[
    {id:"guiyi",name:"曹氏归义军",color:"#94492f"},{id:"central",name:"中原朝廷",color:"#345e5b"},
    {id:"ganzhou",name:"甘州回鹘",color:"#4d6854"},{id:"qocho",name:"西州回鹘",color:"#6b567c"},
    {id:"khotan",name:"于阗",color:"#775a23"},
  ],
};
const camera = (part,bounds,start,references,locatorOverview) => ({
  regionalCamera:{id:caoYijinId+"-"+part,bounds,start},
  contextMap:{replaceTerritories:true,territories:{},principal:"guiyi",region:bounds,references,locatorOverview},
  initialTerritories:references.map(({place})=>place),
});
const factions = (...ids) => base.factions.filter(({id})=>ids.includes(id));
const pin = (cue,site,owner,label) => ({type:"city-control",cue,place:site,owner,label});
const person = (cue,site,name,role,detail,until) => ({...character(cue,site,name,role,detail,until),slot:name});
const travel = (cue,path,label,tone="envoy",traveler="party") =>
  ({...arrow(cue,path,label,tone,traveler),compact:true,priorityLabel:true,travelMs:4000});
const step = (name,symbol) => ({name,symbol});
const strip = (cue,step,note) => ({type:"story-strip",cue,step,note});
const oldLiang = {place:"central",name:"后梁",coords:[111.85,36.0],shape:{id:"Later Liang Dynasty",year:923,neighbor:true},color:"#9ba878"};

export function caoYijinEpisode() {
  return episode(places,[
    {
      ...base,...camera("from-luo",east,[103.0,37.35,.97],[neighbors[0],oldLiang],"洛阳 · 河西走廊 · 敦煌"),
      factions:factions("guiyi","central","ganzhou"),
      phase:"opening",when:"十世纪初 · 从洛阳回望河西",area:"洛阳 → 河西走廊 → 沙州",
      heading:"从五代洛阳向西看，走廊尽头还有一座沙州",
      opening:"先看两座城的相对方位，再沿河西走廊找到敦煌。",caption:"五代初 · 923年例参考",
      sites:["luoyang","shazhou","ganzhou"],
      spoken:[
        say("上一站在洛阳，看见战乱后回来种地的人。现在把地图向西移，越过关中，沿河西走廊看到它的西端。这里是沙州，也就是今天甘肃的敦煌。","context"),
        say("唐朝已经亡了。中原的后梁从开封、洛阳一带经营北方，沙州却由本地的军府管着。离得这么远，两头的消息仍要靠使者跑。沙州要走出去，也得面对走廊两边的邻居。","resolution"),
      ],
      actions:[
        pin(null,"luoyang","central","洛阳 · 上一站"),
        travel("沿河西走廊",["luoyang","ganzhou","shazhou"],"向西看 · 河西走廊方位","planned"),
        pin("这里是沙州","shazhou","guiyi","沙州 · 今敦煌"),
        {...callout("这里是沙州","洛阳在东，敦煌在河西走廊西端。"),view:[102.4,37.65,1.04]},
      ],sources:[dunhuang,yulin,history],
    },
    {
      ...base,...camera("three-neighbors",west,[90.3,39.85,.99],neighbors,"于阗 · 西州 · 沙州 · 甘州"),
      factions:factions("guiyi","ganzhou","qocho","khotan"),
      phase:"action",when:"914年 · 曹议金接掌沙州",area:"沙州与河西、西域的邻居",
      heading:"曹议金接过沙州，重新使用归义军的名号",
      opening:"沿走廊向东找甘州，向西分别找高昌与和田绿洲。邻境色块用923年例，914年的沙州只标治所。",caption:"邻境取923年例 · 沙州标治所",
      sites:["shazhou","ganzhou","qocho","khotan"],
      spoken:[
        say("九一四年，原来的沙州长史曹议金接手。他换下张承奉所用的金山国名号，恢复归义军旧称。这个名字原是唐朝给张议潮所领军镇的，唐亡之后，沙州又把它用起来了。","context"),
        say("从沙州出发，沿走廊往东是甘州回鹘，中心在今张掖。往西北看，高昌一带是西州回鹘。再向西看，塔里木盆地南缘的和田绿洲，是于阗。几处名字相近，沙州往来时面对的是不同的邻居。","resolution"),
      ],
      actions:[
        pin(null,"shazhou","guiyi","沙州 · 归义军治所"),
        person("沙州长史曹议金","shazhou","曹议金","official","沙州长史，914年接掌归义军","从沙州出发"),
        pin("恢复归义军旧称","shazhou","guiyi","沙州 · 恢复归义军名号"),
        pin("是甘州回鹘","ganzhou","ganzhou","甘州 · 今张掖"),
        pin("高昌一带","qocho","qocho","高昌 · 西州回鹘"),
        pin("和田绿洲","khotan","khotan","于阗 · 和田绿洲"),
      ],sources:[history,yulin,geography,zhang],
    },
    {
      ...base,...camera("letter-to-luo",east,[103.2,37.65,1.02],[neighbors[0]],"沙州 · 河西走廊 · 洛阳"),
      factions:factions("guiyi","central","ganzhou"),
      phase:"action",when:"918—924年 · 通使中原",area:"沙州 → 后唐都城洛阳",
      heading:"中原换了朝廷，沙州又派使者去通报",
      opening:"跟信使从沙州向东。虚线只连往来两端，途中各站没有一一记下。",caption:"通使方向 · 不标实际驿程与924年确界",
      sites:["shazhou","luoyang"],
      spoken:[
        say("曹议金先同后梁联络。到九二三年，后梁被后唐灭掉，后唐定都洛阳。九二四年，沙州派使者去见新的朝廷。敦煌文书和史传记下这趟往来，具体绕过哪些地方，已经不能一一指出。","context"),
        say("后唐在这一年正式授曹议金归义军节度使，也让他兼任沙州刺史。洛阳来的任命到了远方，管瓜州、沙州的仍是这支本地军府。","resolution"),
      ],
      actions:[
        pin(null,"shazhou","guiyi","沙州 · 派出使者"),
        pin("后唐定都洛阳","luoyang","central","洛阳 · 后唐都城"),
        travel("沙州派使者",["shazhou","luoyang"],"向东 · 沙州使者入后唐","envoy","rider"),
        focus("正式授曹议金","luoyang","letter","924年 · 后唐正式册授","授归义军节度使、兼沙州刺史。"),
        travel("洛阳来的任命",["luoyang","shazhou"],"向西 · 后唐册书下达","mawei-south","letter"),
        pin("瓜州、沙州","shazhou","guiyi","瓜、沙 · 曹氏军府管领"),
      ],sources:[history,ganzhouStudy,yulin],
    },
    {
      ...base,...camera("east-and-west",west,[90.6,39.7,.96],neighbors,"和田绿洲 · 敦煌 · 张掖"),
      factions:factions("guiyi","ganzhou","qocho","khotan"),
      phase:"action",when:"曹氏时期 · 与甘州、于阗来往",area:"于阗 ← 沙州 → 甘州",
      heading:"沙州同甘州有过交兵，后来从洞窟里还能看见双方结亲",
      opening:"向东辨甘州，向西辨于阗。交兵和姻亲各用一条提示，婚期和路线没有确证。",caption:"交兵与姻亲分别提示 · 虚线表示方向",
      sites:["shazhou","ganzhou","khotan"],
      spoken:[
        say("往东看甘州。敦煌写本留有曹军征甘州的线索，荣新江据文书考证过出兵的时间。地图只把方向指到甘州，不把这条线当成军队走过的路。","context"),
        say("两边也结了亲。曹议金的回鹘夫人出自甘州可汗家，曹氏也有女眷嫁到甘州。往另一边看，曹氏女子还与于阗王室结亲。下一幕看看从甘州来的那位夫人，在洞窟里怎样被画下来。","resolution"),
      ],
      actions:[
        pin(null,"shazhou","guiyi","沙州 · 曹氏归义军"),
        pin("往东看甘州","ganzhou","ganzhou","甘州 · 今张掖"),
        {...travel("曹军征甘州",["shazhou","ganzhou"],"向东 · 出兵方向示意","mawei-north","column"),until:"两边也结了亲"},
        focus("回鹘夫人出自甘州","ganzhou","person","甘州回鹘夫人","曹议金夫人的榜题和着装见榆林窟。"),
        travel("出自甘州可汗家",["ganzhou","shazhou"],"向西 · 甘州夫人的来处","mawei-south","party"),
        pin("与于阗王室结亲","khotan","khotan","于阗 · 今和田绿洲"),
        travel("与于阗王室结亲",["shazhou","khotan"],"向西 · 曹氏与于阗姻亲","envoy","letter"),
        {type:"focus-clear",cue:"往另一边看"},
      ],sources:[ganzhouStudy,yulin,mogao],
    },
    {
      ...base,...camera("two-walls",twoCaves,[95.48,40.03,.88],[],"敦煌莫高窟 · 瓜州榆林窟"),
      factions:[],
      phase:"action",when:"约936—940年 · 榆林窟第16窟",area:"瓜州 · 榆林窟",
      heading:"第十六窟里，曹议金和回鹘夫人各在一面墙上",
      opening:"从沙州向东找到榆林窟。按南壁、北壁、前室读三位供养人。",caption:"遗址群定位 · 人物图标仅作身份提示",
      sites:["shazhou","yulin"],quote,
      storyStrip:{kind:"record",title:"榆林窟第16窟 · 两侧壁画与前室",topFirst:true,minWidth:398,
        steps:[step("南壁 · 曹议金","person"),step("北壁 · 回鹘夫人","garment"),step("前室 · 曹元德","book")]},
      spoken:[
        say("从敦煌往东到瓜州，走进榆林窟第十六窟。曹议金的长子曹元德为父亲营造这座窟。南壁画曹议金，手里端着香炉，旁边写着他的官衔。","context"),
        say(quote.text,"quote"),
        say("北壁与他相对，是甘州回鹘夫人。她戴着凤冠，也抱着香炉，题记还留下了她的称号。往前室走，又有曹元德的画像，旁边的题名已经残缺。壁上留下了这家人公开使用的身份。","resolution"),
      ],
      actions:[
        pin(null,"shazhou","guiyi","沙州 · 敦煌"),
        pin("榆林窟第十六窟","yulin","guiyi","榆林窟 · 第16窟"),
        strip("南壁画曹议金",0,"曹议金执香炉，榜题列有归义军节度使等称号。"),
        person("南壁画曹议金","yulin","曹议金","official","南壁供养像","北壁与他相对"),
        original(quote,"北壁与他相对"),
        strip("北壁与他相对",1,"甘州回鹘夫人戴凤冠、抱香炉。"),
        person("北壁与他相对","yulin","甘州回鹘夫人","woman","北壁供养像","往前室走"),
        strip("曹元德的画像",2,"长子曹元德的榜题有残损。"),
        person("曹元德的画像","yulin","曹元德","official","曹议金长子 · 营造功德窟"),
      ],sources:[yulin,geography,dunhuang],
    },
    {
      ...base,...camera("mogao-donors",twoCaves,[95.1,40.06,1.06],[],"瓜州榆林窟 · 敦煌莫高窟"),
      factions:[],
      phase:"action",when:"五代晚期 · 曹元忠夫妇营造洞窟",area:"敦煌 · 莫高窟第61窟",
      heading:"莫高窟的女供养人像，接着记下甘州和于阗两边的姻亲",
      opening:"从榆林窟回到敦煌，认出第61窟的位置，再看题记里留下的人。",caption:"莫高窟第61窟 · 各窟供养人分开辨认",
      sites:["yulin","mogao"],
      spoken:[
        say("再把地图移回敦煌。到曹元忠和夫人翟氏那一代，莫高窟有了第六十一窟。夫人翟氏的题记还在。窟里也画了嫁往甘州和于阗的曹氏女性。","context"),
        say("曹元忠的生母宋氏也在这一列，却排在有甘州、于阗王室名号的女眷之后。敦煌研究院用这组排列解读曹氏怎样对待邻国的姻亲。再转身看西壁，画上的地方忽然到了千里之外。","resolution"),
      ],
      actions:[
        pin(null,"yulin","guiyi","榆林窟 · 上一幕"),
        pin("莫高窟有了第六十一窟","mogao","guiyi","莫高窟 · 第61窟"),
        person("夫人翟氏的题记","mogao","翟氏","woman","曹元忠夫人 · 题记可见","曹元忠的生母"),
        person("曹元忠的生母宋氏","mogao","宋氏","woman","曹元忠生母 · 同列女供养人"),
        focus("甘州、于阗王室名号","mogao","book","东壁门南 · 曹氏女供养人","排序是研究者辨认曹氏邻政关系的一项依据。"),
      ],sources:[mogao,yulin,dunhuang],
    },
    {
      ...base,...camera("mountain-on-wall",fiveMountains,[104.0,38.6,1.05],[],"敦煌壁画 · 山西五台山 · 河北正定"),
      factions:[],
      phase:"aftermath",when:"五代晚期 · 《五台山图》留在敦煌",area:"莫高窟 ⇢ 画中的太原、五台山与镇州",
      heading:"画在敦煌墙上的这条路，从太原通到镇州",
      opening:"先找壁画所在的莫高窟，再看画中三地。有实物图可点开。",caption:"虚线展示壁画所绘地望 · 画工行迹无记载",
      sites:["mogao","taiyuan","wutai","zhenzhou"],
      spoken:[
        say("西壁那幅《五台山图》留在莫高窟。画里的道路从太原出发，经五台山，到镇州，也就是今天河北正定一带。先看地图上的三处位置，再看墙上画了什么。","context"),
        say("画上有寺院，还有沿路开店、推磨、舂米的人。能读到不少寺院和地名，现有的洞窟资料却没有列出画工姓名。下一篇仍在敦煌，时间回到五代早些时候，去看一个修经人留在卷末的名字和年岁。","memory"),
      ],
      actions:[
        pin(null,"mogao","guiyi","莫高窟 · 壁画在这里"),
        {...callout("画里的道路","转向画中地望。太原、五台山、镇州从西向东排列。"),view:[113.4,38.42,3.1]},
        pin("道路从太原出发","taiyuan","central","太原"),
        pin("经五台山","wutai","central","五台山"),
        pin("到镇州","zhenzhou","central","镇州 · 今正定"),
        travel("到镇州",["taiyuan","wutai","zhenzhou"],"画中 · 太原—五台山—镇州","planned"),
        {...focus("再看墙上画了什么","mogao","book","《五台山图》 · 莫高窟第61窟","打开壁画，沿山间道路找店铺与行人。"),beat:"cao-wutai-mural"},
        {type:"focus-clear",cue:"下一篇仍在敦煌"},
        {...callout("下一篇仍在敦煌","回到敦煌。下一篇的时间回到934年。"),view:[95.5,40.1,2.9]},
      ],
      relatedStories:[link(next,"卷尾有人写下十九岁")],sources:[mogao,dunhuang,yulin],
    },
  ],{eraLabel:"五代 · 曹氏归义军",shortLabels:true});
}
