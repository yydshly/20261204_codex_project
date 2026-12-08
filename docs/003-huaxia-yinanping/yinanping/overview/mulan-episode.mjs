import {mulanCharacterArt,westernJinCharacterArt} from "./character-art.mjs";
import {northernCourts547} from "./northern-courts-547.mjs";
import {callout,character,episode,focus,link,original,place as namedPlace,say} from "./pre-qin-episode-tools.mjs";

export const mulanId = "emotion-folk-mulan-fubing";
export const mulanTitle = "《木兰诗》 · 军帖到了家里";

const poem = ["《乐府诗集》卷二十五 · 《木兰诗》古辞与唐人拟作","https://zh.wikisource.org/wiki/樂府詩集_(四庫全書本)/卷025"];
const poemStudy = ["王一樵：《木兰诗》的作时与文本经典化","https://www.jsus.shu.edu.cn/CN/Y2019/V36/I1/74"];
const songWei = ["Zunkir 据 Graff、Xiong 绘制 · 约450年宋魏格局，CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Tuoba-Wei_et_Liu-Song.svg"];
const northernForts = ["公元520年代：北魏六镇风云","https://www.ccdi.gov.cn/2020/202005/t20200515_217393.html"];
const moved = ["识典古籍 · 所引《魏书》孝文帝迁都记载","https://www.shidianguji.com/zh/mid-page/7595699899765866534"];
const split = ["《资治通鉴》卷一百五十六 · 北魏分裂","https://zh.wikisource.org/wiki/資治通鑑/卷156"];
const states = ["《资治通鉴》卷一百五十七 · 东西魏与梁","https://zh.wikisource.org/zh-hans/資治通鑑_(四庫全書本)/卷157"];
const mapCredit = ["Bennett 等 · Cliopatria v0.2.1，约547年疆域概形，CC BY 4.0","https://github.com/Seshat-Global-History-Databank/cliopatria/releases/tag/v0.2.1"];
const southwestChronology = ["《蜀鉴》卷六 · 汉中与成都较晚入西魏","https://zh.wikisource.org/zh-hans/蜀鑑_(四庫全書本)/卷06"];
const registers = ["甘肃省文物局 · S.0613 西魏瓜州效谷郡计帐","https://www.gswbj.gov.cn/a/2023/01/17/16216.html"];
const households = ["薛海波：《文史哲》· 瓜州帐籍所见田租、草料与代役","https://www.lhp.sdu.edu.cn/__local/4/8E/94/0699A4D4CBBD0E63F33E1994BA4_B68911F8_1CF8289.pdf#page=99"];
const qi = ["《北齐书》卷四 · 文宣帝高洋","https://zh.wikisource.org/wiki/北齊書/卷4"];

const place = (name,...args)=>({...namedPlace(name,...args),mapName:name.split(" · ",1)[0]});
const places = {
  gubu:place("瓜步 · 上篇停在长江北岸",[118.864,32.244],songWei,"约450年北魏军到今南京六合瓜埠一带，用来接续檀道济篇末。","right"),
  jiankang:place("建康 · 今南京",[118.79,32.04],states,"从上篇的刘宋都城到六世纪中叶的梁都，城的位置仍在长江南岸。","right"),
  pingcheng:place("平城 · 今山西大同",[113.30,40.08],moved,"北魏早期都城。五世纪末朝廷从这里南迁洛阳。","right"),
  forts:place("北魏北部军镇 · 阴山南北一带",[111.35,41.28],northernForts,"这里指阴山及其东西一带的戍边军镇，只标大范围。","left"),
  rouran:place("柔然 · 北方草原",[105.6,46.25],northernForts,"在北魏以北活动的草原政权，标志是区域参照。","left"),
  luoyang:place("洛阳 · 今洛阳东部古城一带",[112.65,34.72],moved,"北魏孝文帝迁都于此，北魏分裂时两边的政治中心分别向西、向东转移。","right"),
  ye:place("邺城 · 今河北临漳一带",[114.632,36.28],split,"东魏都城，之后也是北齐都城。","right"),
  changan:place("长安 · 今西安一带",[108.89,34.31],states,"西魏定都长安，以关中及更西的地区为重要支撑。","left"),
  guazhou:place("西魏瓜州 · 今甘肃敦煌",[94.660,40.141],registers,"西魏时期瓜州在敦煌一带，547年效谷郡《计帐》所涉地区；不指木兰家乡，也不指现代同名县城。","right"),
  hexizone:place("河西走廊 · 长安以西",[101.4,39.02],registers,"用来辨认敦煌与关中的相对方位。","left"),
  yellow:place("黄河 · 诗中河段未详",[111.90,34.85],poem,"诗提到黄河，没有留下木兰经过的河段。线条取今河道，帮助辨认这条河。","left"),
};

const formerWei = {id:"northern-wei",name:"北魏"};
const song = {id:"liu-song",name:"刘宋"};
const westernWei = {id:"western-wei",name:"西魏"};
const easternWei = {id:"eastern-wei",name:"东魏"};
const liang = {id:"liang",name:"梁"};
const northernQi = {id:"northern-qi",name:"北齐"};
const national = [94.4,24.8,124.0,47.75];
const west = [91.8,32.8,111.9,45.0];
const courts = {
  replaceTerritories:true,territories:northernCourts547,references:[
    {place:"westernWei",name:"西魏",coords:[104.0,36.3],color:"#ae7750"},
    {place:"easternWei",name:"东魏",coords:[116.0,38.9],color:"#796082"},
    {place:"liang",name:"梁",coords:[112.6,28.6],color:"#4d8475"},
  ],region:[92,24,123,44.6],locatorOverview:"约547年 · 东魏、西魏与梁",
};
const literatureMap={replaceTerritories:true,territories:{},references:[],region:[97,27,122,46],locatorOverview:"《木兰诗》的北方语境"};
const frame={map:"jiankang",mapLayout:"mulan-ballad",physical_map:true,prioritizeCityLabels:true,
  eraLabel:"南北朝",evidenceLabel:"史籍与地图 · 北朝格局",characterArt:westernJinCharacterArt,contextMap:literatureMap};
const poemFrame={...frame,characterArt:mulanCharacterArt,evidenceLabel:"文学叙事 · 诗中人物，家乡未定位"};
const camera=(id,bounds,start)=>({id:mulanId+"-"+id,bounds,start});
const city=(cue,place,owner,label)=>({type:"city-control",cue,place,owner,label});
const label=(cue,place,tone)=>({type:"light",cue,places:[place],symbol:"label",tone});
const view=(cue,to,guidance)=>({...callout(cue,guidance),view:to});
const arrow=(cue,from,to,direction,tone,until)=>({type:"bearing",cue,paths:[[from,to]],direction,tone,until,approximate:true,arrow:true,compact:true,priorityLabel:true,travelMs:4000});
const strip=(cue,step,note)=>({type:"story-strip",cue,step,note});
const icon=(name,symbol,role)=>({name,symbol,role});

export function mulanEpisode(quote) {
  return episode(places,[
    {
      ...frame,phase:"opening",physical_map:false,contextMap:undefined,factions:[formerWei,song],
      regionalCamera:camera("song-to-north",national,[113.5,35.1,.87]),
      when:"约450年 · 宋魏相对，北面还有边防",area:"瓜步 · 建康 · 平城 · 北方军镇",
      heading:"从长江的宋魏对峙，看到北魏自己的北边",
      caption:"约450年宋魏疆域 · 军镇只标区域",
      sites:["gubu","jiankang","pingcheng","forts","rouran"],
      opening:"沿上一回的地图往北，先看平城，再看北方的军镇与草原。",
      spoken:[
        say("上一回，北魏军到了瓜步，隔着长江就是刘宋的都城建康。现在从建康把地图往北拉，平城就在今天山西大同一带。那时北魏的朝廷还在平城。","context"),
        say("平城再往北，是北魏防备草原势力的军镇。更北的草原上有柔然，两边有过多次交战。边地有在军镇长期戍守的人家，守边的事也落在一家人的日子里。"),
        say("《木兰诗》常放在北朝的背景里读。这里先认清当时的北方。诗是哪一年写成、木兰家住哪里、她参加过哪场仗，都没有可以确定的记载。","resolution"),
      ],
      actions:[
        label("北魏军到了瓜步","gubu","army"),
        city("刘宋的都城建康","jiankang","liu-song","建康 · 刘宋都城"),
        view("把地图往北拉",[111.90,40.16,1.02],"从长江往北找到平城，继续向外看草原和军镇。"),
        city("山西大同一带","pingcheng","northern-wei","平城 · 北魏都城"),
        label("防备草原势力的军镇","forts","army"),
        label("草原上有柔然","rouran","memory"),
        callout("都没有可以确定的记载","这里展示的是北朝历史。木兰的故乡、出征年份和战场没有定位。"),
      ],
      sources:[songWei,northernForts,poem,poemStudy],
    },
    {
      ...frame,phase:"context",contextMap:courts,initialTerritories:[],
      factions:[formerWei,westernWei,easternWei,liang],
      regionalCamera:camera("capital-divided",national,[112.0,35.4,.95]),
      when:"五世纪末—547年 · 迁都与北魏分裂",area:"平城 · 洛阳 · 邺 · 长安 · 建康",
      heading:"北魏从平城迁都洛阳，后来分成东魏和西魏",
      caption:"迁都与分立按年讲 · 色块为约547年",
      sites:["pingcheng","luoyang","ye","changan","jiankang"],
      opening:"先看平城到洛阳的迁都，再看长安、邺与建康。",
      spoken:[
        say("五世纪末，北魏孝文帝把都城从平城迁到洛阳。京城南移以后，北方军镇仍要守边。到了六世纪二十年代，北方几座军镇相继起兵，动荡逐渐扩散。","context"),
        say("后来北魏分裂。五百三十四年，东魏定都邺，就在今天河北临漳一带。次年，西魏在关中的长安立国。往南看，这时的建康已经是南朝梁的都城。"),
        say("地图上的色块取五百四十七年前后，西魏在关中和河西，东魏在它东边，梁在江南。接下来先读诗里到了一户人家的军帖，再看六世纪官府留下的另一种册子。","resolution"),
      ],
      actions:[
        {type:"faction-focus",cue:"五世纪末",parties:["northern-wei"]},
        city("北魏孝文帝","pingcheng","northern-wei","平城 · 从此迁都"),
        arrow("都城从平城迁到洛阳","pingcheng","luoyang","北魏迁都 · 由平城向南","envoy","后来北魏分裂"),
        city("迁到洛阳","luoyang","northern-wei","洛阳 · 北魏新都"),
        character("迁到洛阳","luoyang","孝文帝","emperor","由平城迁都洛阳","后来北魏分裂"),
        label("军镇相继起兵","forts","army"),
        {type:"faction-focus",cue:"后来北魏分裂",parties:["eastern-wei","western-wei","liang"]},
        {type:"territory-context",cue:"后来北魏分裂",places:["easternWei","westernWei","liang"],caption:"约547年疆域 · 东魏、西魏、梁"},
        view("东魏定都邺",[114.85,35.65,1.42],"朝东看邺。它在今河北临漳一带，是东魏的都城。"),
        city("东魏定都邺","ye","eastern-wei","邺 · 东魏都城"),
        view("次年，西魏在关中",[110.85,33.78,1.28],"朝西看关中的长安。西魏在这里立国。"),
        city("长安立国","changan","western-wei","长安 · 西魏都城"),
        view("往南看",[114.25,31.92,1.27],"越过淮河看建康。这里是南朝梁的都城。"),
        city("南朝梁的都城","jiankang","liang","建康 · 梁的都城"),
        view("地图上的色块",[110.78,32.63,1.01],"把视线拉远，重新看西魏、东魏和梁的相对位置。"),
      ],
      sources:[moved,northernForts,split,states,mapCredit,southwestChronology],
    },
    {
      ...poemFrame,phase:"action",regionalCamera:camera("the-conscription-slip",national,[111.6,36.7,.97]),
      when:"《木兰诗》开头 · 具体年代未详",area:"家乡未定位 · 诗中一家人",
      heading:"军帖上有父亲的名字，木兰说她去",
      caption:"文学叙事 · 木兰一家没有地理定位",
      sites:[],
      opening:"左到右是诗的叙事顺序。屏幕里的这户人家没有地图点位。",
      storyStrip:{kind:"poem",title:"诗里的一户人家",steps:[
        icon("木兰当户织","loom","weaver"),icon("军帖写父名","tablet","father"),icon("木兰愿替父","garment","soldier"),
      ]},
      spoken:[
        say("诗先写木兰对着门织布。后来听见的只有她叹气。她昨夜看到军帖，也就是征兵的文书，里面写着父亲的名字。诗把下令点兵的君主称作可汗。","context"),
        say(quote.text,"quote"),
        say("这里的爷，指父亲。诗说家里没有成年的哥哥可以替父出征，木兰自己开口，愿去置办鞍马，替父应征。后来才写到她还有个小弟。征兵的事，打乱了这家人的日常。","resolution"),
      ],
      actions:[
        strip("木兰对着门织布",0,"原本在家织布"),
        strip("她昨夜看到军帖",1,"军帖是征兵文书"),
        original(quote,"这里的爷"),
        strip("这里的爷",1,"爷是父亲。诗没有写父亲的姓名。"),
        strip("木兰自己开口",2,"家里没有长兄，木兰愿替父去"),
        callout("她还有个小弟","诗到归家时才写到小弟。家乡和家人的姓名没有留下可核对的记载。"),
      ],
      sources:[poem,poemStudy],
    },
    {
      ...frame,phase:"action",contextMap:courts,initialTerritories:["westernWei","easternWei","liang"],
      factions:[westernWei,easternWei,liang],regionalCamera:camera("the-dunhuang-register",west,[100.7,38.4,.89]),
      evidenceLabel:"出土文书 · 西魏瓜州计帐",
      when:"547年 · 西魏瓜州效谷郡计帐",area:"关中以西 · 河西走廊 · 敦煌",
      heading:"敦煌出土的计帐把人户、田地和租役记在一起",
      caption:"出土文书 · 瓜州在当时的敦煌",
      sites:["changan","hexizone","guazhou"],
      opening:"从西魏都城向西认河西走廊，再到敦煌。这里说的是计帐的出处。",
      storyStrip:{kind:"record",title:"瓜州计帐 · S.0613",steps:[
        icon("人户","person"),icon("田地","stalk"),icon("租粮与草料","grain"),
      ]},
      spoken:[
        say("现在把地图往西移。经过河西走廊，来到今天的敦煌。当时这里在西魏，叫瓜州。五百四十七年的一份计帐，也就是官府的统计册，从这里留存下来。","context"),
        say("学者整理这份账，能看到邓延天官等三十三户，田地分到各户，每户的田亩数并不一样。官府按户和成年男丁计算税役。有些田租要折成草料，能够用作军队给养。"),
        say("册子让人看见，打仗时，负担也可能落在留在村里的人身上，有人缴粮，有人缴草料。这份瓜州计帐记录的是西魏当地的赋役。写着木兰父亲名字的军帖，仍只见于诗。","resolution"),
      ],
      actions:[
        city("把地图往西移","changan","western-wei","长安 · 西魏都城"),
        label("经过河西走廊","hexizone","memory"),
        city("来到今天的敦煌","guazhou","western-wei","瓜州 · 今敦煌"),
        {type:"faction-focus",cue:"当时这里在西魏",parties:["western-wei"]},
        view("当时这里在西魏",[95.6,39.9,1.55],"瓜州效谷郡计帐留存于敦煌。这里是文书的实地锚点。"),
        strip("邓延天官等三十三户",0,"册中所见户主之一是邓延天官"),
        strip("每户的田亩数",1,"登记各户受田与田亩"),
        strip("田租要折成草料",2,"草料可以用于军队给养"),
        callout("写着木兰父亲名字的军帖","画面依据的是西魏当地的计帐，诗中的军帖另讲。"),
      ],
      sources:[registers,households,states,mapCredit],
    },
    {
      ...poemFrame,phase:"action",regionalCamera:camera("place-names-in-the-poem",national,[111.4,37.0,1.00]),
      when:"《木兰诗》中段 · 出征路线未详",area:"黄河 · 诗中的黑山与燕山",
      heading:"从家到边地，诗用水声和马声写这一段路",
      caption:"文学叙事 · 虚线只连诗句次序",
      sites:["yellow"],
      opening:"地图只高亮今黄河作参照。黑山、燕山在示意卡上按诗句顺序出现。",
      storyStrip:{kind:"poem",title:"诗中行程 · 顺序示意",steps:[
        icon("置办鞍马","horse","soldier"),icon("夜宿黄河边","water"),icon("黑山与燕山","pass"),icon("多年征战","shield","soldier"),
      ]},
      spoken:[
        say("回到诗里。木兰到几处集市买了马、鞍、缰绳和鞭子。告别爹娘后，晚上宿在黄河边。她已听不到父母的呼唤，只听到黄河的水声。","context"),
        say("诗接着写黑山和燕山，又从水声换成边地马鸣。有研究把这些线索放进北魏和柔然的战争里解释。具体地望和行军路线都还不能确定，地图上只能拿今天的黄河给你辨个大概。"),
        say("战地生活在诗里只写了几句，寒夜里还有巡更的声音，有人战死，也有人归来。哪些人去了哪里、经历过哪些战役，诗都没有写。它把更长的篇幅留给了木兰回家。","resolution"),
      ],
      actions:[
        strip("到几处集市买了马",0,"几处集市和家乡的位置未详"),
        {type:"river-feature",cue:"晚上宿在黄河边",place:"yellow",river:"Huang",bounds:[105.5,34.20,117.0,40.25],tone:"river"},
        strip("晚上宿在黄河边",1,"诗没有写黄河的哪一段"),
        strip("接着写黑山和燕山",2,"地望有不同说法，不画在实地图上"),
        strip("战地生活在诗里",3,"战事略写；参战地点和年份未详"),
      ],
      sources:[poem,poemStudy],
    },
    {
      ...poemFrame,phase:"memory",regionalCamera:camera("turn-home",national,[111.0,35.8,.98]),
      when:"《木兰诗》结尾 · 归乡",area:"故乡未定位 · 诗里家人与同袍",
      heading:"她没有留下做官，家里人各自忙了起来",
      caption:"文学叙事 · 室内外画面按古辞",
      sites:[],
      opening:"示意卡按古辞跟着家人迎接、备饭、换衣。诗没有写她回的是哪座城。",
      storyStrip:{kind:"poem",title:"木兰归来",steps:[
        icon("只求归家","tablet","soldier"),icon("父母迎女","house","mother"),icon("姐姐梳妆","house","sister"),
        icon("小弟备饭","bowl","brother"),icon("换回旧衣","garment","weaver"),
      ]},
      spoken:[
        say("诗里的木兰立了功。天子问她想要什么，她谢绝了尚书郎的官职，只求回故乡。父母听说女儿回来，互相搀扶着，出了城去迎她。","context"),
        say("姐姐在门边梳妆，小弟忙着磨刀，准备席上的猪羊。木兰打开自己旧屋的门，换下战袍，穿回从前的衣裳。"),
        say("她再出来见同伍的人，伙伴们这才惊觉，跟他们一起征战的木兰原来是女子。诗把她留在熟悉的家里。家人以后怎样，同袍各自去了哪里，古辞没有再往下写。","memory"),
      ],
      actions:[
        strip("谢绝了尚书郎的官职",0,"立功后只求回故乡"),
        strip("父母听说女儿回来",1,"相互搀扶，出城去迎女儿"),
        strip("姐姐在门边梳妆",2,"姐姐听说妹妹回了家"),
        strip("小弟忙着磨刀",3,"小弟准备席上的猪羊"),
        strip("换下战袍",4,"换回旧衣，同袍才认出木兰"),
        view("诗把她留在熟悉的家里",[112.24,36.5,.78],"地图退回北朝全景。故乡和归路仍留在诗中。"),
      ],
      sources:[poem,poemStudy],
    },
    {
      ...frame,phase:"aftermath",contextMap:courts,initialTerritories:["westernWei","easternWei","liang"],
      factions:[westernWei,easternWei,liang,northernQi],regionalCamera:camera("on-to-ye",national,[108.8,36.7,.90]),
      evidenceLabel:"文献流传 · 转入北齐",
      when:"北朝古辞的流传 · 550年北齐建立",area:"敦煌 · 邺城",
      heading:"文书留下了人户，古辞留下了一个家的团圆",
      caption:"约547年旧图过渡 · 550年只标邺城易手",
      sites:["guazhou","ye"],
      opening:"从瓜州计帐的敦煌回到邺。看清史事的年份，再走向下一篇。",
      spoken:[
        say("回望刚才的敦煌，瓜州计帐记着一户一户的田地和税役。《木兰诗》留下的，是歌里一家人遇到征兵、又把女儿迎回来的经过。唐人韦元甫另写过木兰，北宋的郭茂倩把古辞和拟作都收进《乐府诗集》。","memory"),
        say("再把镜头移到邺城。五百五十年，高洋取代东魏，建立北齐。这是北齐建国的年份。《木兰诗》的故事和作成时间仍待考。下一篇从邺城接着讲北齐将领斛律光。","resolution"),
      ],
      actions:[
        {type:"faction-focus",cue:"回望刚才的敦煌",parties:["western-wei","eastern-wei","liang"]},
        city("回望刚才的敦煌","guazhou","western-wei","敦煌 · 留下西魏计帐"),
        city("镜头移到邺城","ye","eastern-wei","邺 · 东魏都城"),
        view("镜头移到邺城",[113.9,36.1,1.78],"从河西移到邺，按五百五十年标出东魏与北齐的交替。"),
        {type:"territory-context",cue:"高洋取代东魏",places:[],caption:"550年 · 东魏让位于北齐，点标邺城"},
        {type:"faction-focus",cue:"高洋取代东魏",parties:["northern-qi"]},
        city("建立北齐","ye","northern-qi","邺 · 550年北齐建立"),
        character("建立北齐","ye","高洋","emperor","建立北齐"),
      ],
      nextTheme:link("emotion-hero-hulu-guang","北齐将领斛律光"),
      sources:[registers,poem,poemStudy,qi,mapCredit],
    },
  ],{shortLabels:true});
}
