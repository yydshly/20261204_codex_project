import {arrow,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";
import {pacificAtlas} from "./chinese-exclusion-atlas.mjs";
import {californiaAtlas,letterAtlas} from "./qian-xuesen-atlas.mjs?v=2";

export const qianXuesenId="emotion-exp-qian-xuesen";
export const qianXuesenTitle="钱学森与蒋英 · 一封绕路的信";

const life=["上海交通大学钱学森图书馆 · 钱学森生平","https://qianxslib.sjtu.edu.cn/about"];
const voice=["上海交通大学钱学森图书馆 · 蒋英生平","https://qianxslib.sjtu.edu.cn/about/jy"];
const abing=["中国艺术研究院艺术与文献馆 · 无锡阿炳的六首录音","https://lib.zgysyjy.org.cn/ting_detail/598530.html"];
const exhibits=["上海交通大学钱学森图书馆 · 行踪报告、离境通知、电报与船票","https://qianxslib.sjtu.edu.cn/exhibit_resources"];
const letter=["中国国家博物馆 · 钱学森写给陈叔通的信函","https://www.chnmuseum.cn/zp/zpml/gshww/202104/t20210401_249471.shtml"];
const transcript=["共产党员网 · 1955年6月15日信函全文","https://www.12371.cn/special/tjspcx/qxs/"];
const oral=["清华大学 · 钱学森教授归国纪实","https://www.tsinghua.edu.cn/info/1856/74096.htm"];
const science=["中国科学院档案馆 · 英文《工程控制论》与中译本","https://www.acas.ac.cn/byyxc/bydt/202607/t20260731_8258191.html"];
const work=["中国科学院力学研究所 · 力学所初建与早期分组","https://www.imech.ac.cn/zt/qxs/jzzj/200911/t20091101_2644793.html"];
const research=["荣正通、胡礼忠 · 《中美日内瓦会谈与钱学森回国》","https://www.qianxslib.sjtu.edu.cn/tess/upload/1431092264_9zd.pdf#page=1"];
const talks=["美国国务院历史文献 · 1955年日内瓦中美大使级会谈","https://history.state.gov/milestones/1953-1960/china-talks"];
const telegram=["美国国务院外交档案 · 1955年8月8日会谈电报，提及钱学森与离境事","https://history.state.gov/historicaldocuments/frus1955-57v03mSupp/d44"];
const sailing=["上海交通大学钱学森图书馆 · 离美、抵港与过境经过","https://www.qianxslib.sjtu.edu.cn/mobile/edu/edu0505_details.php?articleid=816"];
const lowu=["上海交通大学钱学森图书馆 · 1955年10月8日罗湖过境","https://www.qianxslib.sjtu.edu.cn/mobile/edu/edu0505_details.php?articleid=1050"];
const next=["退役军人事务部转载央视 · 东固黄富财一家守墓与认亲","https://www.mva.gov.cn/xinwen/mtbd/202504/t20250407_488239.html"];

const places={
  wuxi:place("无锡 · 上一回",[120.3,31.574],abing,"上一回的录音地，用无锡城区约位。","left"),
  pasadena:place("帕萨迪纳 · 加州理工学院",[-118.125,34.138],life,"用加州理工学院所在区域标示钱学森教学研究处，不指认他写信的住址。"),
  losAngeles:place("洛杉矶城区",[-118.2437,34.0522],exhibits,"图示报到所涉城市，不指认报到机关具体楼宇、住宅或拘押地点。"),
  port:place("洛杉矶港区",[-118.269,33.735],sailing,"以港区标示登船地，不推定泊位。"),
  belgium:place("比利时 · 蒋华转递",[4.54,50.71],transcript,"以比利时境内作为转递国的约位。信件中转的城市、邮局和邮路没有画出。"),
  shanghai:place("上海 · 钱均夫",[121.4737,31.2304],transcript,"钱学森父亲钱均夫接信所在城市，不指认其宅址。","left"),
  beijing:place("北京",[116.407,39.904],telegram,"陈叔通交信和在北京组建力学研究所的叙述都以城市约位。","right"),
  geneva:place("日内瓦",[6.143,46.204],talks,"中美大使级会谈所在城市。","right"),
  hongkong:place("香港港区",[114.17,22.294],sailing,"取维多利亚港一带作为抵港方向参照，不指认靠泊点。","right"),
  luohu:{...place("罗湖口岸",[114.1174,22.5312],lowu,"用今日两地间罗湖口岸作定位参照，市内接送线路不详。","left"),precision:"site"},
  donggu:place("江西吉安 · 东固一带",[115.392,26.726],next,"以下一篇所涉的东固畲族乡集镇作方位参照。","left"),
};
const camera=(id,bounds,start,compactStart)=>({regionalCamera:{id:"qian-letter-"+id,bounds,start,compactStart}});
const asia=camera("coast",[96,17.7,134,47],[113.3,33.9,.88],[115.8,39.6,.79]);
const south=camera("ports",[112.1,21,115.9,24.15],[114,22.49,1.02],[114.04,22.87,.86]);
const north=camera("return",[107,20.2,126,43.8],[114.6,31.68,.92],[114.55,37.9,.8]);
const base={
  map:"postwar-islands-ports",segment:0,mapLayout:"qian-letter",physical_map:true,prioritizeCityLabels:true,
  contextMap:{replaceTerritories:true,references:[]},
  characterArt:{src:"assets/tour/portraits/modern-qian-xuesen.svg",cellSize:96,columns:4,
    roles:["qian","jiang","wang","translator"],caption:"人物缩略图仅表示身份。地理线条标记有记录的地点和方向。"},
};
const pin=(cue,place,label)=>({type:"city-control",cue,place,label,owner:"qian-site"});
const person=(cue,place,name,role,detail,until)=>({
  ...character(cue,place,name,role,detail,until),compact:true,cardWidth:Math.max(122,56+name.length*14,56+detail.length*11),
});
const panel=(cue,state,place,extra={})=>({type:"qian-letter-visual",cue,state,place,locate:false,
  panelHeight:state==="letter-quote"?172:149,...extra});
const placeLabel=(place,name,dx,dy,anchor="start")=>({place,name,dx,dy,anchor});
const map=(cue,from,to,title,atlas,labels,{traveler=null,person=null,caption="只标城市方位 · 海岸线为现代底图"}={})=>({
  type:"journey-inset",cue,from,to,title,atlas,labels,expanded:true,connect:Boolean(traveler),
  traveler,person,travelerCount:1,travelMs:4400,caption,
});
const close=cue=>({type:"journey-inset-close",cue});
const hide=cue=>({type:"qian-letter-visual",cue,state:"close"});
const steer=(cue,view,compactView,guidance)=>({type:"guidance",cue,view,compactView,guidance});
const route=(cue,from,to,direction,traveler=null,until)=>({
  ...arrow(cue,[from,to],direction,"qian-homeward",traveler,until),compact:true,priorityLabel:true,directionOverall:true,
});
const china=placeLabel("wuxi","无锡",8,12);
const campus=placeLabel("pasadena","帕萨迪纳",9,-9);
const pacificCampus=placeLabel("pasadena","加州 · 帕萨迪纳",-7,-11,"end");
const los=placeLabel("losAngeles","洛杉矶城区",-10,18,"end");
const pier=placeLabel("port","洛杉矶 · 登船",-8,-11,"end");
const hongkong=placeLabel("hongkong","香港 · 抵港",8,17);
const belgium=placeLabel("belgium","比利时 · 蒋华",7,-9);
const shanghai=placeLabel("shanghai","上海 · 钱均夫",7,16,"end");
const geneva=placeLabel("geneva","瑞士日内瓦",-7,17,"end");
const beijing=placeLabel("beijing","北京 · 陈叔通",-6,-10,"end");
const viaMail={traveler:"letter",caption:"箭头只示转递方向，未标具体邮路。"};

export function qianXuesenEpisode(quote){
  return episode(places,[
    {
      ...base,...asia,phase:"opening",when:"1950年 · 太平洋两岸",area:"江苏无锡 / 美国加州",
      heading:"从无锡往东看，太平洋另一边是加州",
      opening:"先在亚洲底图定位无锡，再用跨太平洋小图交代加州的位置。此处是导览视线。",sites:["wuxi","pasadena"],
      spoken:[
        say("上一回，在无锡，人们借了两把琴，录下阿炳的演奏。这次把视线越过太平洋，移到美国西海岸的加州。","context"),
        say("钱学森在洛杉矶近郊的帕萨迪纳工作，是加州理工学院的教授。他研究气流和飞行。一九五零年，他想带家人回中国。"),
      ],
      actions:[
        pin(null,"wuxi","无锡 · 上一回"),panel(null,"abing","wuxi"),
        hide("越过太平洋"),
        map("越过太平洋","wuxi","pasadena","太平洋两岸 · 从无锡望向加州",pacificAtlas,[china,pacificCampus]),
        map("帕萨迪纳工作","pasadena","losAngeles","加州南部 · 钱学森工作的地方",californiaAtlas,[campus,los],
          {person:{place:"pasadena",role:"qian",name:"钱学森"}}),
      ],sources:[abing,life,exhibits],
    },
    {
      ...base,...asia,phase:"opening",when:"1950年 · 归国受阻",area:"加州 · 洛杉矶地区",
      heading:"人获释之后，出境限制还在",
      opening:"1950年的短期拘押与后来长期不能离境是两件事。地图只标有关城市。",sites:["pasadena","losAngeles"],
      spoken:[
        say("那年夏天，钱学森向学校提出回国探亲。托运的行李被扣。他随后被拘押，一段时间后获释。"),
        say("放出来以后，美国当局仍不许他离境。后来去洛杉矶的移民局报告行踪，留下了档案。等多久，他和妻子蒋英都不知道。"),
      ],
      actions:[
        map(null,"pasadena","losAngeles","洛杉矶地区 · 工作与报到",californiaAtlas,[campus,los]),
        close("托运的行李被扣"),panel("托运的行李被扣","held","wuxi"),
        panel("仍不许他离境","restricted","wuxi"),
        hide("移民局报告行踪"),
        map("移民局报告行踪","losAngeles","pasadena","获释之后 · 仍须在洛杉矶报告行踪",californiaAtlas,[los],
          {person:{place:"losAngeles",role:"qian",name:"钱学森"}}),
      ],sources:[life,exhibits,telegram],
    },
    {
      ...base,...asia,phase:"action",when:"1954年 · 等待中写书",area:"加州 · 帕萨迪纳",
      heading:"归期未定，《工程控制论》先出了书",
      opening:"著作在限制离境期间完成。本幕书页为排版示意。",sites:["pasadena"],
      spoken:[
        say("不能离境，钱学森就在加州继续研究。一九五四年，他写的《工程控制论》在美国出版。"),
        say("他后来在求援信里谈到，能思考的学问就尽量做，准备将来带回中国用。"),
      ],
      actions:[
        map(null,"pasadena","losAngeles","帕萨迪纳 · 继续研究",californiaAtlas,[campus]),
        close("《工程控制论》"),panel("《工程控制论》","book-en","wuxi"),
        panel("准备将来带回中国用","book-wait","wuxi"),
      ],sources:[science,transcript,exhibits],
    },
    {
      ...base,...asia,phase:"action",when:"1955年6月15日 · 写信",area:"加州 · 写信地点按地区标示",
      heading:"写给父亲的世交，也写到还有谁回不去",
      opening:"只取信里有的文字和名字。原件可在中国国家博物馆馆藏页对读，投邮地点从略。",sites:["pasadena"],
      spoken:[
        say("一九五五年六月十五日，钱学森给陈叔通写信。陈叔通是父亲的世交，当时是全国人大常委会副委员长。钱学森在信里写道。"),
        say(quote.text,"quote"),
        say("信里还点到郭永怀一家。他知道，想回国却走不了的，还有别人。"),
      ],
      actions:[
        panel(null,"write","wuxi"),panel("给陈叔通写信","addressee","wuxi"),
        panel(quote.text,"letter-quote","wuxi",{text:quote.text,cueKind:"quote"}),
        panel("郭永怀一家","others","wuxi"),
      ],sources:[letter,transcript,research],
    },
    {
      ...base,...asia,phase:"action",when:"1955年夏 · 家书转寄",area:"美国加州 / 比利时 / 上海 / 北京",
      heading:"这封信夹在家书里，换了几次手",
      opening:"三段线分别表示亲属转递、信到上海和交给陈叔通；比利时只标到国家层级。",sites:["pasadena","belgium","shanghai","beijing"],
      spoken:[
        say("蒋英把求援信夹进家书，寄给在比利时的妹妹蒋华。"),
        say("蒋华接到信，再把它寄往上海，交到钱学森的父亲钱均夫手里。后来，信交给陈叔通，由他转到周恩来手上。"),
      ],
      actions:[
        panel(null,"envelope","wuxi"),
        hide("寄给在比利时"),
        map("寄给在比利时","pasadena","belgium","信的第一程 · 加州寄往比利时",letterAtlas,[campus,belgium],viaMail),
        map("再把它寄往上海","belgium","shanghai","信的第二程 · 转寄上海给钱均夫",letterAtlas,[belgium,shanghai],viaMail),
        map("信交给陈叔通","shanghai","beijing","信的第三程 · 上海转到北京",letterAtlas,[shanghai,beijing],viaMail),
      ],sources:[letter,transcript,oral,voice],
    },
    {
      ...base,...asia,phase:"resolution",when:"1955年8月 · 交涉与离境通知",area:"日内瓦 / 洛杉矶",
      heading:"日内瓦会谈谈归国，加州一端拿到离境通知",
      opening:"分开标示8月1日开谈、8月4日离境通知落款和8月8日会谈记录。",sites:["beijing","geneva","losAngeles"],
      spoken:[
        say("八月一日，中美两国在瑞士日内瓦开始大使级会谈。两边都有人盼着回国，先谈的就是侨民回返。"),
        say("八月四日，美国移民部门发出通知，准许钱学森离境。八月八日的会谈记录里，中方代表王炳南还援引了他的信，说明当时确有人想回国却走不了。","resolution"),
      ],
      actions:[
        map("在瑞士日内瓦","beijing","geneva","日内瓦 · 中美大使级会谈",letterAtlas,[beijing,geneva],
          {person:{place:"geneva",role:"wang",name:"王炳南"}}),
        close("八月四日"),panel("八月四日","permit","beijing"),
        panel("王炳南还援引了他的信","talks","beijing"),
      ],sources:[letter,talks,telegram,exhibits,research],
    },
    {
      ...base,...south,phase:"resolution",when:"1955年9月17日—10月8日 · 归国",area:"洛杉矶港 / 香港 / 罗湖",
      heading:"一封信先到了，随后一家人才真正上了船",
      opening:"跨太平洋箭头只连可核实的两端。抵港后镜头切回珠江口，标出罗湖的陆上过境。",sites:["port","hongkong","luohu"],
      spoken:[
        say("九月十七日，钱学森、蒋英和两个孩子从洛杉矶登上克利夫兰总统号。船向西，穿过太平洋。"),
        say("十月八日，他们抵达香港。当天，一家人通过罗湖口岸，到了深圳这一侧。五年的等待，到这里才算结束。","resolution"),
      ],
      actions:[
        map("从洛杉矶登上","port","hongkong","9月17日 · 一家人从洛杉矶登船",pacificAtlas,[pier,hongkong],
          {person:{place:"port",role:"jiang",name:"蒋英"}}),
        map("船向西","port","hongkong","向西横渡太平洋 · 克利夫兰总统号",pacificAtlas,[pier,hongkong],
          {traveler:"boat",caption:"洛杉矶至香港的航向示意，未绘停靠港。"}),
        close("他们抵达香港"),pin("他们抵达香港","hongkong","香港 · 10月8日抵港"),
        route("通过罗湖口岸","hongkong","luohu","向北 · 香港至罗湖","direction"),
        pin("罗湖口岸","luohu","罗湖 · 当天过境"),panel("五年的等待","arrived","luohu"),
      ],sources:[life,sailing,lowu,oral],
    },
    {
      ...base,...north,phase:"aftermath",when:"1956—1958年 · 北京",area:"北京 / 上海",
      heading:"等待时写的书，在回国后有人接着读、接着译",
      opening:"北京标组建研究所，上海标英文首版收藏地。用两版书区分研究、翻译和展存。",sites:["beijing","shanghai"],
      spoken:[
        say("回到中国，钱学森在北京和钱伟长等人组建力学研究所。成立以后，有人做流体力学，也有人做弹性力学。"),
        say("戴汝为和何善堉把《工程控制论》译成中文，一九五八年出版。今天到上海的钱学森图书馆，可以查到英文初版的展览记录。"),
      ],
      actions:[
        pin(null,"beijing","北京 · 力学研究所"),
        person("钱学森在北京","beijing","钱学森","qian","首任所长","有人做流体力学"),
        panel("组建力学研究所","institute","beijing"),
        person("戴汝为和何善堉","beijing","戴汝为、何善堉","translator","合译中文本","今天到上海"),
        panel("译成中文","book-cn","beijing"),
        steer("今天到上海",[120.8,31.49,1.02],[120.8,34.64,.83],"地图转到上海，寻找英文首版的展览记录。"),
        pin("今天到上海","shanghai","上海 · 钱学森图书馆"),
        panel("英文初版的展览记录","editions","shanghai"),
      ],sources:[life,work,science,exhibits],
    },
    {
      ...base,map:"today",...north,phase:"aftermath",when:"今日寻迹 · 信与书还在",area:"北京 / 上海 / 江西东固",
      heading:"家书、离境通知和两版书，留下了五年里的不同片段",
      opening:"北京和上海是今日寻迹点。最后的镜头向西南转向江西东固，接下一篇。",sites:["beijing","shanghai","donggu"],
      spoken:[
        say("北京的国家博物馆保存求援信，上海的钱学森图书馆保存离境通知和船票。想知道那五年怎样过去，可以从这几件东西看起。","memory"),
        say("接下来，从上海往西南转，来到江西吉安东固。那里一家人记住了一个墓址，后来，有了从远方来认亲的人。","transition"),
      ],
      actions:[
        pin("北京的国家博物馆","beijing","北京 · 国博藏信"),panel("北京的国家博物馆","archive-letter","beijing"),
        pin("上海的钱学森图书馆","shanghai","上海 · 钱学森图书馆"),panel("保存离境通知和船票","archive-ship","shanghai"),
        steer("往西南转",[115.95,27.81,1.06],[115.54,31.07,.88],"从长江下游转到江西吉安，进入下一个故事。"),
        pin("江西吉安东固","donggu","吉安东固 · 下一篇"),panel("一家人记住了一个墓址","next","donggu"),
      ],sources:[letter,exhibits,next],
      relatedStories:[link("emotion-folk-tomb-keepers","东固 · 守着没有写名字的墓")],
    },
  ],{eraLabel:"当代 · 归国",shortLabels:true});
}
