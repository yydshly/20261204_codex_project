import {tangCharacterArt} from "./character-art.mjs";
import {arrow,callout,character,episode,focus,link,original,place,say} from "./pre-qin-episode-tools.mjs";

export const nanJiyunId = "emotion-ed-nan-jiyun";
export const nanJiyunTitle = "南霁云 · 那顿饭吃不下";

const chronicle = ["《资治通鉴》卷二百一十九 · 睢阳、临淮和宁陵","https://zh.wikisource.org/wiki/資治通鑑/卷219"];
const collapse = ["《资治通鉴》卷二百二十 · 睢阳陷落与收复两京","https://zh.wikisource.org/wiki/資治通鑑/卷220"];
const newTang = ["《新唐书》卷一百九十二 · 南霁云、张巡等传","https://zh.wikisource.org/wiki/新唐書/卷192"];
const oldTang = ["《旧唐书》卷一百八十七下 · 张巡、许远传","https://zh.wikisource.org/wiki/舊唐書/卷187下"];
const hanYu = ["韩愈《张中丞传后叙》","https://zh.wikisource.org/wiki/張中丞傳後敘"];
const temple = ["柳宗元《南府君睢阳庙碑》","https://www.shidianguji.com/zh/book/SBCK148/chapter/SBCK148_69"];
const linhuaiSite = ["淮安市委宣传部 · 盱眙泗州城遗址与古汴河入淮口","https://www.jsxc.gov.cn/whwy/whcc/202510/t20251021_87253.shtml"];

const loc = (name,...args) => ({...place(name,...args),mapName:name.split(" · ",1)[0]});
const sites = {
  suiyang:loc("睢阳 · 今河南商丘一带",[115.648,34.389],chronicle,"张巡、许远合守的睢阳。标城址所在区域。","left"),
  ningling:loc("宁陵 · 今河南宁陵一带",[115.31,34.45],chronicle,"宁陵在睢阳以西。《通鉴》记守宁陵的廉坦与南霁云一起回援。","left"),
  linhuai:loc("临淮 · 唐泗州，今江苏盱眙附近",[118.45,33.05],linhuaiSite,"唐代泗州治临淮，扼古汴河入淮口。图示泗州城遗址所在区域。","right"),
  changan:loc("长安 · 今陕西西安",[108.94,34.26],collapse,"757年唐军先收复长安，之后睢阳失陷。","left"),
  luoyang:loc("洛阳 · 唐东都",[112.48,34.63],collapse,"唐历十月，睢阳陷落后，唐军收复洛阳。","right"),
};

const tang = {id:"tang",name:"唐军与守城军民",color:"#305e50"};
const yan = {id:"yan",name:"燕军 · 安史叛军",color:"#934834"};
const region = [108.1,29.9,121.3,38.5];
const road = [114.65,32.38,119.04,35.03];
const walled = [114.64,33.71,116.29,35.10];
const port = [117.53,32.25,119.36,33.99];
const west = [104.7,29.78,119.6,39.34];
const frame = {
  map:"tang-before-rebellion",mapLayout:"suiyang-relief",physical_map:true,
  contextMap:{
    replaceTerritories:true,territories:{},principal:"tang",region,
    locatorOverview:"睢阳 · 宁陵 · 临淮",
    references:[{place:"tang",name:"唐",coords:[117.6,35.48],shape:{id:"Tang Dynasty",year:754},color:"#bba17d"}],
  },
  initialTerritories:["tang"],factions:[tang,yan],characterArt:tangCharacterArt,prioritizeCityLabels:true,
  caption:"754年例 · 城池按旁白切换",
};
const camera = (part,bounds,start) => ({id:nanJiyunId+"-"+part,bounds,start});
const city = (cue,site,owner,label) => ({type:"city-control",cue,place:site,owner,label});
const person = (cue,site,name,role,detail,until) => ({...character(cue,site,name,role,detail,until),slot:name});
const travel = (cue,path,label,tone,traveler,until) =>
  ({...arrow(cue,path,label,tone,traveler,until),compact:true,priorityLabel:true,travelMs:4250});
const look = (cue,view,tip) => ({...callout(cue,tip),view});
const ring = cue => ({type:"route",cue,rings:["suiyang"],tone:"army"});
const clear = cue => ({type:"focus-clear",cue});
const tally = (cue,site,count,label) => ({
  type:"tally",cue,place:site,total:3000,perDot:250,count,label,approximate:true,
  keepVisible:["ningling","suiyang"],
});

export function nanJiyunEpisode(quote) {
  return episode(sites,[
    {
      ...frame,phase:"opening",regionalCamera:camera("garrison",road,[116.18,34.03,1.07]),
      when:"757年 · 睢阳围城",area:"睢阳 · 江淮方向",
      heading:"在城里等粮的人，把消息托给了一个会骑射的旧船工",
      opening:"睢阳在今河南商丘。由这里向东南，才是淮河上的临淮。",
      sites:["suiyang","linhuai"],
      spoken:[
        say("接上睢阳。包围这座城的是燕军，也就是安史叛军。守城的是唐朝的张巡、许远，百姓也困在里面。睢阳在今天河南商丘一带，往东南走能到淮河。城里的粮越来越少，守将要派人出去求援。","context"),
        say("被派出去的人叫南霁云。《新唐书》说，他年轻时替人驾船。安禄山起兵后，他跟着唐军打仗，后来受命去睢阳和张巡议事。他觉得张巡待人诚恳，就自己留下来，成了守城的将领。","resolution"),
      ],
      actions:[
        city(null,"suiyang","tang","睢阳 · 唐军与城中居民"),
        ring("包围这座城的是燕军"),
        focus("包围这座城的是燕军","suiyang","shield","燕军围住睢阳","安庆绪接掌燕政权，尹子奇领兵围城。","ink"),
        focus("城里的粮越来越少","suiyang","grain","城里军民都在等粮","城外的援兵和补给还没有进城。","ink"),
        clear("被派出去的人叫南霁云"),
        person("被派出去的人叫南霁云","suiyang","南霁云","soldier","旧船工 · 张巡部将"),
      ],sources:[newTang,chronicle,collapse],
    },
    {
      ...frame,phase:"action",regionalCamera:camera("breakout",road,[117.01,33.64,1]),
      when:"757年 · 出城求援",area:"睢阳 → 临淮 · 古汴河入淮口",
      heading:"从睢阳往东南，骑兵要穿过包围去临淮",
      opening:"先找睢阳，再顺青线走向临淮。虚线只连接史书记下的两地。",
      sites:["suiyang","linhuai"],
      spoken:[
        say("据《资治通鉴》，张巡派南霁云带三十名骑兵出城。冲过围城的燕军时，两名骑兵没能跟上。史书没有留下他们的名字。","context"),
        say("从睢阳往东南，就到了临淮。临淮是唐朝泗州的治所，在今江苏盱眙附近。古汴河在这一带入淮，能接上江淮水路。河南节度使贺兰进明驻在这里，南霁云向他讨的是能去睢阳解围的兵。","resolution"),
      ],
      actions:[
        city(null,"suiyang","tang","睢阳 · 从这里突围"),
        ring("带三十名骑兵出城"),
        focus("带三十名骑兵出城","suiyang","soldier","三十骑出睢阳","据《资治通鉴》。史书没有逐一留下同行者的名字。","ink"),
        clear("从睢阳往东南"),
        travel("从睢阳往东南",["suiyang","linhuai"],"向东南 · 睢阳去临淮求援","envoy","rider"),
        city("临淮是唐朝泗州的治所","linhuai","tang","临淮 · 唐泗州"),
        focus("古汴河在这一带入淮","linhuai","water","临淮 · 古汴河入淮一带","唐代泗州城所在的水陆要冲。","ink"),
        clear("贺兰进明驻在这里"),
        person("贺兰进明驻在这里","linhuai","贺兰进明","official","河南节度使 · 驻兵临淮"),
      ],sources:[chronicle,linhuaiSite,oldTang],
    },
    {
      ...frame,phase:"action",regionalCamera:camera("meal",port,[118.39,32.91,1.15]),
      when:"临淮 · 到了能出兵的地方",area:"临淮 · 今盱眙附近",
      heading:"饭菜已经端来，他想到睢阳的人还在挨饿",
      opening:"宴席与席间原声出自韩愈追记。饭碗为示意。",
      sites:["linhuai"],quote,
      spoken:[
        say("贺兰进明对南霁云说，睢阳现在还在不在都不知道，派兵去能有什么用。南霁云提醒他，睢阳若被攻下，临淮也会有危险。","context"),
        say("韩愈几十年后听老人说，贺兰进明想留下南霁云，叫人摆好饭菜。南霁云想起城里挨饿的人。韩愈把他的话记成这样。"),
        say(quote.text,"quote"),
        say("意思是，我就是想独自吃，也不忍心，饭到嘴边也咽不下去。韩愈和《资治通鉴》都写到他断指表明心意，细节却写得不同。结果一样，临淮没有派兵。","resolution"),
      ],
      actions:[
        city(null,"linhuai","tang","临淮 · 唐军驻地"),
        person("贺兰进明对南霁云说","linhuai","贺兰进明","official","问睢阳还有没有得救","南霁云提醒他"),
        person("南霁云提醒他","linhuai","南霁云","soldier","睢阳一失，临淮也会有危险","叫人摆好饭菜"),
        focus("叫人摆好饭菜","linhuai","bowl","临淮摆了宴席","韩愈转述老人所讲的见闻。","ink"),
        original(quote,"意思是"),
        focus("细节却写得不同","linhuai","book","断指细节有异文","韩愈记刀断，《资治通鉴》记咬断。两书均记未得到临淮援兵。","ink"),
        city("临淮没有派兵","linhuai","tang","临淮 · 未发援兵"),
      ],sources:[hanYu,chronicle,oldTang],
    },
    {
      ...frame,phase:"action",regionalCamera:camera("command",road,[117.18,33.70,1.02]),
      when:"同在唐军一方 · 命令与兵权",area:"临淮 · 宁陵 · 睢阳",
      heading:"临淮为什么没动，宁陵为什么能出兵",
      opening:"临淮只标未发兵。青线是南霁云自己离开临淮再去求援。",
      sites:["linhuai","ningling","suiyang"],
      spoken:[
        say("为什么明明同属唐军，贺兰进明还是不发兵？韩愈转述的旧闻说，他忌惮守将的声望。《旧唐书》还记，手里有精兵的许叔冀不听他调度，贺兰进明怕自己一分兵就受袭。","context"),
        say("南霁云等不到这一路，便离开临淮。《资治通鉴》记他又走到西北的宁陵。那里在睢阳以西，守宁陵的廉坦肯出兵，和他一起去救城。","resolution"),
      ],
      actions:[
        city(null,"linhuai","tang","临淮 · 未发援兵"),
        focus("许叔冀不听他调度","linhuai","letter","临淮军中，调兵受阻","同为唐军。《旧唐书》记许叔冀不听贺兰进明节制。","ink"),
        clear("便离开临淮"),
        travel("便离开临淮",["linhuai","ningling"],"向西北 · 南霁云转往宁陵","envoy","rider"),
        city("又走到西北的宁陵","ningling","tang","宁陵 · 廉坦驻守"),
        person("守宁陵的廉坦肯出兵","ningling","廉坦","general","愿同南霁云带兵回援"),
      ],sources:[hanYu,oldTang,chronicle],
    },
    {
      ...frame,phase:"action",regionalCamera:camera("return",walled,[115.45,34.44,1.10]),
      when:"757年 · 宁陵援兵连夜入城",area:"宁陵 → 睢阳",
      heading:"从宁陵出发约三千人，进城时只剩约一千",
      opening:"箭头由宁陵向东。点阵用《资治通鉴》的记数示意。",
      sites:["ningling","suiyang"],
      spoken:[
        say("《资治通鉴》说，南霁云和廉坦从宁陵带了约三千名步兵和骑兵。地图上，睢阳就在宁陵东面。夜里，这支队伍往东打过燕军的营地，冒着围兵冲到城下。","context"),
        say("扣掉一路的死伤，只有约一千人进城。城里的将士听说临淮没有出兵，都哭了。南霁云已经回到他们中间，这点援兵却没能把围困打开。","resolution"),
      ],
      actions:[
        city(null,"ningling","tang","宁陵 · 援军出发"),
        city(null,"suiyang","tang","睢阳 · 援军目的地"),
        tally("约三千名步兵和骑兵","ningling",3000,"从宁陵出发"),
        ring("夜里，这支队伍往东"),
        travel("夜里，这支队伍往东",["ningling","suiyang"],"向东 · 夜里冲向睢阳","envoy","column"),
        tally("只有约一千人进城","suiyang",1000,"进入睢阳"),
        city("这点援兵却没能把围困打开","suiyang","tang","睢阳 · 援兵到，围未解"),
      ],sources:[chronicle,newTang],
    },
    {
      ...frame,phase:"aftermath",regionalCamera:camera("fall",walled,[115.64,34.31,1.22]),
      when:"757年唐历十月 · 睢阳失守",area:"睢阳 · 守军与城中居民",
      heading:"城破后三天，张镐才赶到睢阳",
      opening:"城池颜色随失守切换，受难经过用文字交代。",
      sites:["suiyang"],
      spoken:[
        say("后来，唐肃宗派张镐接替贺兰进明，也让他调各地兵去救睢阳。张镐赶到时，睢阳已失守三天。城破是在七百五十七年唐历十月。","resolution"),
        say("南霁云被俘。韩愈记燕军劝降，他最终不屈。史书说，南霁云和张巡、雷万春等人被杀。围城里饿死或被杀的居民，多数没有留下姓名。唐军收复长安是在睢阳陷落之前，睢阳等的援军却没赶上。","resolution"),
      ],
      actions:[
        city(null,"suiyang","tang","睢阳 · 唐军等援"),
        ring("唐肃宗派张镐"),
        city("睢阳已失守三天","suiyang","yan","睢阳 · 失守"),
        focus("张镐赶到时","suiyang","tablet","朝廷援军抵达时，城已破三天","《资治通鉴》记。未画张镐的实际行军路线。","ink"),
        clear("南霁云被俘"),
        person("南霁云被俘","suiyang","南霁云","soldier","被俘后不降","南霁云和张巡"),
        focus("多数没有留下姓名","suiyang","resident","许多受困百姓无名可查","史书写下了饥饿与杀害，没有给他们留下名册。","ink"),
      ],sources:[collapse,chronicle,newTang,hanYu],
    },
    {
      ...frame,phase:"aftermath",map:"today",contextMap:undefined,initialTerritories:undefined,factions:undefined,
      regionalCamera:camera("memory",west,[115.5,33.82,1.48]),
      when:"757年以后 · 舟人、读书人与立碑的人",area:"临淮 · 睢阳 · 长安",
      heading:"船上人讲的旧事，后来写进文章，也刻上石碑",
      opening:"临淮和睢阳按今日地望标出。舟人讲的旧事与后世著述通过图签串联。",
      caption:"今日地望 · 泗州旧闻与睢阳纪念",
      sites:["linhuai","suiyang","changan"],
      relatedStories:[link("guard-medieval-two-capitals","郭子仪随军收复两京")],
      storyStrip:{kind:"record",title:"谁记住了南霁云",topFirst:true,
        steps:[{name:"舟人讲述",symbol:"boat"},{name:"韩愈写文",symbol:"book"},{name:"承嗣请刻碑",symbol:"stele"}]},
      spoken:[
        say("几十年后，韩愈经过泗州，船上还有人指点南霁云的旧事。他也去祭过双庙，听过当地老人讲张巡和许远。八百零七年，韩愈和张籍翻到李翰写的《张巡传》，韩愈后来把这些见闻补写进《张中丞传后叙》。","memory"),
        say("南霁云的儿子南承嗣也想把父亲的事留下来，请人刻碑。柳宗元写下《南府君睢阳庙碑》。舟人传下来的旧闻，和后来写进文章、刻在碑上的字，给我们留下了那顿没有吃下去的饭。","memory"),
        say("回到七百五十七年。下一篇，我们把地图往西拉回长安，看看郭子仪等人怎样先打回长安，再收复洛阳。","resolution"),
      ],
      actions:[
        city("韩愈经过泗州","linhuai","tang","临淮 · 舟人讲旧闻"),
        {type:"story-strip",cue:"船上还有人",step:0,note:"韩愈自述经过泗州时，舟人仍在讲那段往事。"},
        {type:"story-strip",cue:"补写进《张中丞传后叙》",step:1,note:"807年，韩愈、张籍重读李翰《张巡传》。"},
        city("南霁云的儿子南承嗣","suiyang","tang","睢阳 · 双庙和庙碑留下名字"),
        {type:"story-strip",cue:"柳宗元写下",step:2,note:"碑文说，南承嗣担心庙里的记忆渐渐湮没。"},
        look("把地图往西拉回长安",[112.05,34.05,1.12],"镜头往西，回到757年收复两京的战线。"),
        city("往西拉回长安","changan","tang","长安 · 下一篇"),
        city("再收复洛阳","luoyang","tang","洛阳 · 唐东都"),
      ],sources:[hanYu,temple,collapse,linhuaiSite],
    },
  ],{eraLabel:"唐 · 安史之乱",shortLabels:true});
}
