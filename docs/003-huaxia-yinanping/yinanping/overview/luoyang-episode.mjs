import {liYuId} from "./li-yu-episode.mjs";

export const luoyangId = "emotion-middle-luoyang-return";

const annals = ["《资治通鉴》卷二五七 · 洛阳兵乱、十八县招户","https://zh.wikisource.org/zh-hans/資治通鑑_(胡三省音注)/卷257"];
const biography = ["《旧五代史》卷六十三 · 张全义传","https://zh.wikisource.org/wiki/舊五代史/卷63#張全義"];
const local = ["张齐贤《洛阳缙绅旧闻记》卷二 · 耕作、邻里与祠祀","https://zh.wikisource.org/zh-hans/洛陽縉紳舊聞記_(四庫全書本)/卷2"];
const chronology = ["山西大学云冈学 · 五代十国历史纪年","https://ygx.sxu.edu.cn/portals/15wdsg"];
const geography = ["《中国海疆通史》· 五代十国疆域","https://zjjcmspublic.oss-cn-hangzhou-zwynet-d01-a.internet.cloud.zj.gov.cn/jcms_files/jcms1/web2476/site/attach/0/中国边疆通史丛书·中国海疆通史.pdf#page=17"];
const laterTang = ["《资治通鉴》卷二七二 · 后唐接收汴洛","https://zh.wikisource.org/zh-hans/資治通鑑/卷272"];
const southernTang = ["《新五代史》卷六十二 · 南唐世家","https://www.shidianguji.com/book/LS0019/chapter/LS0019_424"];

const place = (name,lon,lat) => ({name,coords:[lon,lat]});
const scene = {places:{
  shazhou:place("沙州 · 今敦煌",94.66,40.14),
  changan:place("长安",108.94,34.26),
  luoyang:place("洛阳",112.57,34.72),
  bianzhou:place("汴州 · 今开封",114.35,34.8),
  taiyuan:place("太原",112.47,37.72),
  fengxiang:place("凤翔",107.40,34.52),
  weizhou:place("魏州 · 今大名一带",115.22,36.36),
  liao:place("契丹 · 上京一带",119.38,44.02),
  chengdu:place("成都",104.07,30.67),
  jiangdu:place("江都 · 今扬州",119.42,32.40),
  jinling:place("金陵 · 今南京",118.80,32.04),
  hangzhou:place("杭州",120.16,30.25),
  fuzhou:place("福州",119.30,26.08),
  changsha:place("潭州 · 今长沙",112.94,28.22),
  guangzhou:place("广州",113.27,23.13),
  jiangling:place("江陵 · 今荆州",112.22,30.34),
  heyang:place("河阳 · 黄河两岸",112.77,34.90),
  yanshi:place("偃师一带",112.79,34.72),
  xinan:place("新安一带",112.15,34.71),
  dengfeng:place("登封一带",113.04,34.45),
  westVillage:place("",111.96,34.89),
  eastVillage:place("",113.02,34.86),
  southVillage:place("",112.88,34.30),
  field:place("",112.87,34.61),
  neighbor:place("",112.97,34.62),
  palace:place("洛阳宫城区域",112.45,34.69),
}};

const riverlands = [110.9,33.1,114.15,36.05];
const region = [92,19,127,46];
const broad = [111.25,34.3,1.05];
const fromHexi = [108.2,35.5,1.0];
const middle = [112.68,35.66,1.65];
const south = [113.3,28.15,1.46];
const city = [112.55,34.67,2.9];
const fields = [112.60,34.59,3.14];
const farm = [112.93,34.61,7.6];
const yangtze = [117.72,32.58,2.85];
const fiveMap = "five-dynasties";

const line = (text,kind="narration") => ({kind,text});
const at = (cue,fallback=0,cueOffset=0) => ({cue,fallback,cueOffset});
const light = (places,timing={},options={}) => ({type:"light",places,...timing,...options});
const focus = (place,beat,symbol,title,detail,timing={},tone="geography") =>
  ({type:"focus",place,beat,symbol,title,detail,tone,placement:"below",...timing});
const actor = (place,symbol,timing) => ({type:"actor",place,symbol,...timing});
const evidence = (place,symbol,label,timing) => ({type:"evidence",place,symbol,label,...timing});
const hint = (guidance,view,timing) => ({type:"guidance",guidance,view,...timing});
const movement = (paths,traveler,tone,direction,timing,options={}) =>
  ({type:"route",paths,traveler,tone,direction,approximate:true,arrow:true,compact:true,travelMs:3900,...timing,...options});
const person = (name,role,summary) => ({name,role,summary});
const guide = (place,label,detail) => ({place,label,detail});

const regionalGuide = [
  guide("shazhou","沙州","今敦煌。唐亡以后，归义军仍在这里治事。"),
  guide("luoyang","洛阳","后梁时曾是都城。后唐灭梁后，又把朝廷移到这里。"),
  guide("bianzhou","汴州","今开封。后梁在这里建立，北宋后来也在这里定都。"),
];
const villageGuide = [
  guide("luoyang","洛阳","张全义任河南尹后，派人到城外各县招回流民。"),
  guide("xinan","新安","《资治通鉴》胡三省注列出的十八县之一。此处按区域定位。"),
  guide("yanshi","偃师","与新安、登封同属当时河南府，图中取三处示意。"),
];
const southernGuide = [
  guide("chengdu","成都","王建在此建立前蜀。后来后蜀也以成都为都。"),
  guide("jiangdu","江都","今天扬州一带。五代前期是淮南吴的统治中心。"),
  guide("jinling","金陵","今南京。李昪代吴后把都城定在这里。"),
];

function shot({heading,when,area,lead,spoken,view=broad,places=regionalGuide,
  map=fiveMap,eraLabel="五代十国",regionalBounds=region,...visual}) {
  return {
    scene,map,heading,orientation:{when,area,eraLabel},spoken,
    regionalCamera:{id:regionalBounds===riverlands?"luoyang-villages":luoyangId,bounds:regionalBounds,start:view},
    mapGuide:{opening:lead,places},showStoryMarkers:false,roomForEraRail:true,
    shortSubtitles:true,speechPacing:"continuous",inlinePlayback:true,
    narration:spoken.filter(item=>item.kind!=="quote").map(item=>item.text).join(""),
    time:spoken.reduce((ms,item)=>ms+item.text.length*240+420,1200),
    ...visual,
  };
}

export function luoyangEpisode() {
  return [
    shot({
      phase:"opening",heading:"唐亡以后，沙州有人守，洛阳另有朝廷",
      when:"907—923年 · 唐亡以后",area:"沙州 · 洛阳 · 汴州",
      map:"tang-luoyang",next_map:fiveMap,
      cutCue:"用九百二十三年",cutAfter:16500,
      view:fromHexi,caption:"905年例 · 唐亡前夕",afterCaption:"923年四月 · 城标辨归属",
      lead:"沿上一段的河西往东，认沙州、洛阳和汴州。",
      spoken:[
        line("上一段的沙州，就是今天的敦煌。唐朝亡了，归义军还在当地，抄经的人和结社的妇女也还在过日子。","context"),
        line("往东看，九百零七年，朱温在汴州称帝，建后梁。汴州就是今天的开封。洛阳也在后梁手中，朱温后来还把都城迁到这里。"),
        line("用九百二十三年的图看后梁末年。北面的太原是河东晋的根基，李存勖在魏州立了后唐。汴州和洛阳那时还在后梁手中。"),
        line("往西是凤翔的岐，往北还有契丹。沙州和中原这些城，各有自己的官府和守军。"),
      ],
      actions:[
        light(["shazhou","luoyang","bianzhou"]),
        focus("shazhou","shazhou-continues","book","沙州 · 归义军延续","唐亡以后，当地仍有抄经和结社的记录"),
        hint("从沙州向东看，洛阳和汴州都在黄河以南。",middle,at("往东看",10000)),
        focus("bianzhou","liang-founded","fort","907年 · 朱温在汴州建后梁","都城汴州 · 今开封",at("朱温在汴州称帝",11500,1900)),
        focus("luoyang","liang-luoyang","fort","洛阳 · 后梁西都","909年，朱温迁都洛阳",at("把都城迁到这里",15400,9500)),
        light(["taiyuan","weizhou"],at("用九百二十三年",18100)),
        focus("taiyuan","jin","fort","河东晋 · 太原","李氏军府的根基",at("太原是河东晋",24100,3300)),
        focus("weizhou","tang-proclaimed","official","923年 · 李存勖在魏州称帝","国号唐，史称后唐",at("李存勖在魏州",23900,5700)),
        light(["fengxiang","liao"],at("往西是凤翔",28100)),
        hint("凤翔在汴洛以西，契丹在更北面。",broad,at("往西是凤翔",28100)),
        focus("fengxiang","qi","fort","岐 · 凤翔","李茂贞所据",at("往西是凤翔",28600)),
        focus("liao","khitan","fort","北方的契丹政权","年例图中的「辽」指当时的契丹",at("往北还有契丹",30700,1700)),
      ],
      sources:[chronology,laterTang,["敦煌研究院 · 归义军写本与世系","https://www.dha.ac.cn/info/1109/7585.htm"]],
    }),
    shot({
      phase:"action",heading:"过长江，看各自掌兵管粮的地方",
      when:"923年前后 · 南方分立",area:"成都 · 江陵 · 江都 · 杭州 · 岭南",
      segment:0,view:south,places:southernGuide,caption:"923年例 · 城标是各地治所",
      lead:"先认长江沿线，再往东南和岭南看。",
      spoken:[
        line("顺长江看，西边的成都归前蜀。江陵由高季兴经营，那时是荆南军镇，后来称南平。再向东，淮南吴以江都为中心，就在今天的扬州。","context"),
        line("过江往东南，杭州是吴越的都城。再往南，王审知在福州据有闽地。"),
        line("回到长江中游以南，马殷在潭州，也就是今天长沙，建立了楚。再向南到广州，是南汉。"),
        line("这些名字是不同地方的朝廷和军镇。接下来要问的是，北方的洛阳，当初怎么会连回去种地的人都找不到？"),
      ],
      actions:[
        light(["chengdu","jiangling","jiangdu"]),
        focus("chengdu","shu","fort","前蜀 · 成都","王建在四川建立的政权",at("西边的成都",1000,1800)),
        focus("jiangling","jingnan","fort","荆南军镇 · 江陵","高季兴所据，后来称南平",at("江陵由高季兴",4200,3300)),
        focus("jiangdu","wu","fort","吴 · 江都","统治中心在今扬州",at("淮南吴以江都",10500,10100)),
        light(["hangzhou","fuzhou"],at("过江往东南",11500)),
        focus("hangzhou","wuyue","fort","吴越 · 杭州","钱氏政权，控制两浙一带",at("杭州是吴越",11600,1300)),
        focus("fuzhou","min","fort","闽 · 福州","王审知经营闽地",at("王审知在福州",15200,4450)),
        light(["changsha","guangzhou"],at("回到长江中游",17200)),
        focus("changsha","chu","fort","楚 · 潭州","马殷据今长沙一带",at("马殷在潭州",18400,2550)),
        focus("guangzhou","southern-han","fort","南汉 · 广州","刘氏在岭南建立的政权",at("再向南到广州",28500,6200)),
      ],
      sources:[chronology,geography,["《新五代史》吴世家","https://zh.wikisource.org/zh-hans/新五代史/卷61"]],
    }),
    shot({
      phase:"action",heading:"洛阳为什么荒了？",
      when:"黄巢之乱以后至887年 · 唐末",area:"东都洛阳 · 河阳",
      map:"tang-luoyang",physical_map:true,regionalBounds:riverlands,view:city,
      caption:"唐末地望 · 城址为区域定位",lead:"把时间拨回唐末。先看洛阳留下的居民和墙垣。",
      spoken:[
        line("要看洛阳怎样恢复，得把时间拨回唐亡以前。洛阳原是唐的东都。黄巢之乱过后，还留在这里的人聚到几座小城里，互相守护。","context"),
        line("秦宗权和孙儒的部众又来攻掠，河阳的几支军队也争洛阳。战事一轮接一轮，房舍烧毁，许多人离散，城外的田也荒了。"),
        line("八百八十七年，张全义到洛阳任河南尹，也就是管这座城和周围各县的官员。《资治通鉴》说，他最初见到的城中居民还不足一百户。"),
        line("张全义家里世代种田。他参加过黄巢的军队，后来投奔河阳的唐军将领诸葛爽。李罕之据河阳后举荐他管洛阳。"),
      ],
      actions:[
        light(["luoyang","heyang"]),
        focus("luoyang","survivor-walls","house","唐东都 · 遗民聚城自保","几处小城收留留下的人，图上只示洛阳区域",at("几座小城",9200,8950)),
        focus("luoyang","ruin","fort","战乱过后 · 房舍毁坏","居民离散，城外缺人种田",at("房舍烧毁",18800,7050),"blocked"),
        movement([["heyang","luoyang"]],"official","dispatch","由河阳入洛",at("张全义到洛阳",19500,950),
          {travelMs:3000,until:"张全义家里",untilAt:30600}),
        focus("luoyang","zhang-arrival","official","887年 · 张全义到任","河南尹管洛阳城和附近州县",at("到洛阳任河南尹",25800,2500)),
        evidence("palace","house","史书记聚居居民不足百户",at("还不足一百户",33700,10300)),
        focus("heyang","recommendation","official","河阳 · 李罕之举荐","张全义曾投奔河阳的诸葛爽",at("李罕之据河阳",35900,7700)),
      ],
      people:[person("张全义","唐末河南尹","出身农户。先在黄巢军中任职，后来投河阳诸葛爽，887年主持洛阳及周边招户复耕。"),
        person("李罕之","河阳节度使","与张全义一度联手争河阳，随后举荐他做河南尹。")],
      sources:[annals,biography,local],
    }),
    shot({
      phase:"action",heading:"先把旗和告示带到废村",
      when:"887年以后 · 唐末招归",area:"洛阳 · 新安 · 偃师 · 登封",
      map:"tang-luoyang",physical_map:true,regionalBounds:riverlands,view:fields,places:villageGuide,
      caption:"取十八县中的三处示意",lead:"沿朱线看招户的告示送到城外旧村落。",
      spoken:[
        line("张全义手下也只有百来个人。他挑出十八人，给每人一面旗、一道告示，让他们到十八县原有的村落去，就地招人。"),
        line("地图选了西面的新安、东面的偃师、东南的登封，都是胡三省列出的县。县标只指大致位置。","context"),
        line("听到消息，有离散的农户陆续回来，在旧村落开垦。史料记了人逐渐回来，各家原先避到哪里、走了哪条路，没有留下记录。"),
      ],
      actions:[
        light(["luoyang"]),
        focus("luoyang","recruit","tablet","十八人带旗与告示出城","到十八县旧村落招户",at("十八人",1600,2300)),
        movement([["luoyang","xinan"],["luoyang","yanshi"],["luoyang","dengfeng"]],"letter","army","把告示送到旧村落",at("一道告示",5150,5050),
          {allPaths:true,until:"听到消息",untilAt:19100}),
        light(["xinan"],at("西面的新安",10900,800)),
        light(["yanshi"],at("东面的偃师",12100,1950)),
        light(["dengfeng"],at("东南的登封",13250,3080)),
        {type:"guidance",guidance:"沿绿线看农户进村。各家从哪里回来，史料没有记。",...at("听到消息",19000)},
        movement([["westVillage","xinan"],["eastVillage","yanshi"],["southVillage","dengfeng"]],"refugees","supply","返乡方向示意",at("听到消息",19000),
          {allPaths:true,travelMs:4800}),
        focus("yanshi","return-villages","resident","归户回到村落垦荒","小队示意返乡，个人路线未详",at("农户陆续回来",21000,2600)),
        actor("dengfeng","house",at("在旧村落开垦",24000,3900)),
        actor("xinan","house",at("在旧村落开垦",24100,4300)),
      ],
      sources:[annals,biography,local],
    }),
    shot({
      phase:"action",heading:"回来了，缺牛缺人怎么种地？",
      when:"归户逐渐安顿之后",area:"洛阳周围的田村",
      map:"tang-luoyang",physical_map:true,regionalBounds:riverlands,view:farm,places:[villageGuide[0]],
      caption:"田村位置示意 · 户名不详",lead:"先看粮怎么换牛，再看邻伍怎样出人帮耕。",
      spoken:[
        line("回来先得让人种得起田。北宋地方旧闻说，招户之初不征租税。《旧五代史》还写，张全义用粮食换牛，给耕作缺牛的人。"),
        line("地方旧闻记，张全义巡视田地的时候，见田荒了，就叫田主到田边问话。有人说自家牛拉不动，或家里少劳力。"),
        line("他转头召来附近几户，责问他们为什么不帮忙。后来哪家缺牛、哪家缺人，邻里会相互助耕。"),
        line("村里逐渐有人种麦、养蚕。农闲时，张全义也挑成年男子练习防盗。这些事见于史书记载，具体是哪几户，有多少牛，已经查不到。"),
      ],
      actions:[
        {type:"field-plot",place:"field"},
        actor("neighbor","house",at("让人种得起田",350,700)),
        {...evidence("field","grain","招户之初暂不征租税",at("不征租税",2000,4050)),until:"用粮食换牛",untilAt:7000},
        focus("neighbor","grain-for-ox","ox","用粮换牛","给缺牛的农户，让荒田重新下犁",at("用粮食换牛",7000,8150)),
        actor("field","house",at("田主到田边",11700,5200)),
        focus("field","needs","resident","田荒 · 缺牛或缺劳力","地方旧闻记录的难处",at("牛拉不动",15400,7300),"blocked"),
        movement([["neighbor","field"]],"ox","supply","邻里把牛牵来",at("哪家缺牛",19500,4200),{travelMs:3400}),
        focus("field","neighbors","grain","相互助耕","缺牛就帮牛，缺劳力就出人",at("邻里会相互助耕",23200,6300)),
        {type:"field-state",place:"field",state:"plowing",...at("邻里会相互助耕",23200,6300)},
        focus("neighbor","fields-live","stalk","重新种麦、养蚕","农闲还组织丁壮练习防盗",at("种麦、养蚕",26400,1850)),
        {type:"field-state",place:"field",state:"growing",...at("种麦、养蚕",26400,1850)},
      ],
      sources:[biography,annals,local],
    }),
    shot({
      phase:"aftermath",heading:"城郭渐复，洛阳又要给朝廷供用",
      when:"唐末复耕至923年 · 后唐接管",area:"洛阳 · 汴州",
      map:"tang-luoyang",next_map:fiveMap,nextEdition:"result",cutCue:"九百二十三年",cutAfter:19200,
      physical_map:true,view:[113.4,34.74,5.4],
      caption:"唐末与后梁 · 城市恢复",afterCaption:"923年例 · 洛阳归后唐",lead:"从村田回到洛阳城，比较恢复之后多出来的负担。",
      spoken:[
        line("几年以后，城里的街巷渐渐恢复，周围县里有人耕种，重新设置管县的官员。朱温迫唐昭宗迁洛时，也让张全义修缮宫城。","resolution"),
        line("到了后梁，宫里所需的费用，多由河南府筹办。洛阳恢复的田地和财力，也要供给朝廷。"),
        line("九百二十三年，后唐军攻下汴州，后梁亡。张全义仍任河南尹，后唐把朝廷移到洛阳。旧史另外记到权势者夺取田园和宅院，没有留下普通归户逐家的遭遇。"),
      ],
      actions:[
        light(["luoyang","bianzhou"]),
        focus("luoyang","recover","house","街巷渐复，诸县复耕","在史书中，荒城重新有了县官和居民"),
        focus("palace","repair","fort","唐昭宗东迁前 · 修洛阳宫城","张全义奉朱温之命修宫城",at("修缮宫城",10300,10500)),
        evidence("luoyang","grain","河南府筹办宫廷开支",at("多由河南府筹办",14700,2500)),
        focus("bianzhou","liang-falls","fort","923年 · 后梁亡于后唐","原后梁都城汴州被接收",at("后唐军攻下汴州",17400,2050),"army"),
        movement([["bianzhou","luoyang"]],"party","dispatch","后唐移都洛阳",at("把朝廷移到洛阳",21200,6050)),
        focus("luoyang","later-tang-capital","fort","洛阳 · 后唐都城","张全义继续治理河南府",at("把朝廷移到洛阳",23800,7650)),
      ],
      sources:[annals,biography,laterTang],
    }),
    shot({
      phase:"aftermath",heading:"谁记住了回村垦荒的人？",
      when:"五代以后 · 洛阳旧闻",area:"洛阳",
      physical_map:true,regionalBounds:riverlands,view:city,places:[villageGuide[0]],
      caption:"宋人追记 · 祠址在图上不定点",
      lead:"书里有田主和邻伍的行动，留下名字的更多是主政者。",
      spoken:[
        line("到了北宋，张齐贤把洛阳的旧闻写成书。他记得邻伍帮田主耕地的事，也记到后人给张全义的祠堂赐额、修碑楼。","memory"),
        line("张全义有传，有碑。那些从外面回来，扶起犁、帮邻家干活的人，多数连姓名也没有留下。"),
        line("洛阳的故事说到这里，回到它在地图上的位置。向东南过长江，还有一座后来成了都城的金陵。"),
      ],
      actions:[
        light(["luoyang"]),
        focus("luoyang","local-memory","book","张齐贤 · 《洛阳缙绅旧闻记》","北宋写下的归田和邻里旧事",at("张齐贤把",2600,1650)),
        focus("luoyang","memorial","stele","祠额与碑楼","地方记忆延续到北宋",at("赐额、修碑楼",8600,8450)),
        actor("field","resident",at("帮邻家干活",13000,4500)),
        focus("field","unnamed","resident","归户和邻居多未留名","史料记下行动，很少逐户记人",at("多数连姓名",15600,5800)),
      ],
      people:[person("张齐贤","北宋《洛阳缙绅旧闻记》作者","记录洛阳的招户、邻里助耕和后世修祠，记述晚于唐末五代。")],
      sources:[local,biography],
    }),
    shot({
      phase:"aftermath",heading:"从洛阳转向长江边的金陵",
      when:"923—960年 · 中原换朝、江南换都",area:"洛阳 · 汴州 · 江都 · 金陵",
      map:fiveMap,edition:"result",next_map:"song-before",cutCue:"九百六十年",cutAfter:28000,
      caption:"923年例 · 汴洛已归后唐",afterCaption:"960年例 · 南方诸国仍分立",
      view:[115.6,34.7,1.37],places:[regionalGuide[1],regionalGuide[2],southernGuide[2]],
      lead:"顺着汴洛往东南看，江都和金陵在长江两侧。",
      spoken:[
        line("后唐以后，中原又换了后晋、后汉、后周，朝廷的重心回到汴州。","resolution"),
        line("江南也在改朝。九百三十七年，李昪取代淮南吴，把都城定到金陵。他起初国号齐，两年后改为唐，史家叫它南唐。"),
        line("九百六十年，赵匡胤在开封取代后周，建立北宋。太原还有北汉。往南看，后蜀、荆南、南唐、吴越、南汉也各有自己的地方。"),
        line("地图现在停在金陵。下一篇讲南唐的李煜。宋军来到城外的时候，城里的人还在等一张榜。","memory"),
      ],
      relatedStories:[{id:liYuId,label:"接读金陵与李煜"}],
      actions:[
        light(["luoyang","bianzhou"]),
        focus("luoyang","later-tang","fort","洛阳 · 后唐都城","此前也曾是后梁都城"),
        focus("bianzhou","central-succession","fort","汴州 · 后晋、后汉、后周相继","五代的中原朝廷在汴洛之间变化",at("后晋、后汉、后周",4900,2550)),
        hint("看长江两侧。江都在北，金陵在南。",yangtze,at("江南也在改朝",8200)),
        light(["jiangdu","jinling"],at("李昪取代淮南吴",10400,3450)),
        movement([["jiangdu","jinling"]],"direction","dispatch","统治中心南移金陵",at("把都城定到金陵",12400,5450),{travelMs:3200}),
        focus("jinling","southern-tang","official","金陵 · 南唐的都城","李昪代吴立齐，939年改国号为唐",at("史家叫它南唐",17700,10700)),
        {type:"guidance",guidance:"960年后先看开封，再看仍然分立的南方诸国。",...at("九百六十年",23500)},
        focus("bianzhou","song-founder","fort","960年 · 赵匡胤建立北宋","宋都开封，接续后周的主要辖地",at("建立北宋",25400,2800)),
        hint("开封以北是北汉，长江以南还有各国。",south,at("往南看",26100,6250)),
        light(["taiyuan","chengdu","jiangling","hangzhou","guangzhou"],at("往南看",26100,6250)),
        hint("金陵就在长江南岸。下一篇从这座城开始。",yangtze,at("地图现在停在金陵",32500)),
        focus("jinling","jinling-next","tablet","下一篇 · 金陵与李煜","江南还在放榜的时候，宋军已到城外",at("下一篇讲南唐",34600,1250)),
      ],
      sources:[chronology,geography,southernTang],
    }),
  ];
}
