import {arrow,character,episode,link,original,place,say} from "./pre-qin-episode-tools.mjs";
import {qiaopiAtlas} from "./qiaopi-atlas.mjs";

export const qiaopiId="emotion-sent-qiaopi";
export const qiaopiTitle="侨批：把家书和养家的钱一起寄回去";

const paper=["上海博物馆 · 《中国女报》第一、二期","https://www.shanghaimuseum.net/mu/frontend/pg/m/article/id/CI00005022"];
const xie=["广东省档案馆 G2013-侨批-0191 · 谢微生寄母侨批","https://www.da.gd.gov.cn/portal_home/archives/viewImg/5284"];
const li=["广东省侨务办公室 · 广东省档案馆藏李心礽银信释文","https://www.qb.gd.gov.cn/qwdt/content/post_1328000.html"];
const scan=["江门市文广旅体局 · 1937年李心礽银信原页","https://www.jiangmen.gov.cn/jmwgj/gkmlpt/content/3/3491/post_3491331.html"];
const delivery=["中国侨网 · 李心礽银信的邮封、家书和实物记录","https://www.chinaqw.com/gqqj/2018/12-04/209978.shtml"];
const archives=["国家档案局 · 侨批征集与保护实践","https://www.saac.gov.cn/daj/sjjygjml/202506/b17b0c2276b847deb3765d2ea29af703/files/fd5b25037f6d4322bfde0e316a9d8d12.pdf#page=1"];
const unesco=["联合国教科文组织 · 侨批和银信《世界记忆名录》","https://www.unesco.org/en/memory-world/qiaopi-and-yinxin-correspondence-and-remittance-documents-overseas-chinese?hub=1081"];
const museum=["泉州市人民政府 · 中山中路陈光纯故居开设泉州侨批馆","https://www.quanzhou.gov.cn/zfb/xxgk/zfxxgkzl/qzdt/qzyw/202110/t20211015_2633997.htm"];
const next=["新华网转载《人民政协报》· 1910年伍连德赴哈尔滨","https://www.xinhuanet.com/politics/2015-03/19/c_127595372.htm"];

const places={
  shanghai:place("上海 · 接秋瑾篇",[121.49,31.234],paper,"沿用秋瑾篇末的上海约位。","above"),
  thailand:place("暹罗 · 今泰国",[100.5,13.75],xie,"与秋瑾篇衔接。此点代表侨居国，寄信城镇与启程港不详。","left"),
  quanzhou:place("福建泉州 · 谢家所在一带",[118.590,24.910],xie,"取泉州城区作籍贯地参照，母亲住址不详。","right"),
  taishan:place("广东台山 · 水步镇一带",[112.815,22.346],li,"信件往来地取水步镇区域，未定位横塘脑头村李家旧居。","below"),
  havana:place("哈瓦那 · 古巴",[-82.365,23.135],delivery,"电邮以前两地通过邮路通信。这里按哈瓦那城市位置标示，不指认李心礽住址或具体码头。"),
  guangzhou:place("广州 · 广东省档案馆",[113.476,23.080],archives,"表示现今档案收藏机构所在城市，未追绘信件入藏路线。","left"),
  archiveQuanzhou:place("泉州侨批馆 · 陈光纯故居",[118.585,24.907],museum,"以中山中路一带约位。图上这个馆是寻迹入口，两封信据广东省档案馆馆藏资料。","right"),
  harbin:place("哈尔滨傅家甸 · 下一篇",[126.638,45.779],next,"沿用下一篇事件地坐标，取哈尔滨旧城相关区域。","above"),
};

const base={map:"qing-ending",mapLayout:"qiaopi",prioritizeCityLabels:true,characterArt:{
  src:"assets/tour/portraits/qing-qiaopi.svg",cellSize:96,columns:4,
  roles:["xie","mother","huang","li"],caption:"人物缩略图为身份示意",
}};
const local={...base,physical_map:true,contextMap:{replaceTerritories:true,references:[]}};
const regional=(id,bounds,start,compactStart)=>({regionalCamera:{id:"qiaopi-"+id,bounds,start,compactStart}});
const southeast=regional("south-seas",[96.8,9.8,127.4,34.9],[112,22,1],[111.7,24.65,.9]);
const chinaCoast=regional("south-coast",[107.1,18.7,123.6,29.0],[115.55,23.6,1],[115.48,25.65,.9]);
const delta=regional("taishan",[110.5,20.3,115.5,24.8],[112.94,22.65,1],[112.94,23.38,.91]);
const national=regional("north",[99.4,17.9,137.5,51.0],[118.85,34.56,1],[117.3,36.8,.85]);
const pin=(cue,place,label)=>({type:"city-control",cue,place,label,owner:"qiaopi-site"});
const card=(cue,state,place,material)=>({type:"qiaopi-visual",cue,state,place,panelHeight:164,locate:false,...(material&&{material})});
const route=(cue,path,direction,tone="qiaopi-view",until,traveler="direction")=>({
  ...arrow(cue,path,direction,tone,traveler,until),compact:true,priorityLabel:true,directionOverall:true,travelMs:4350,travelerCount:1,
});
const world={...local,...delta,map:"today",insetAtlas:qiaopiAtlas,eraLabel:"民国 · 1937年银信"};
const atlasLabels=[
  {place:"taishan",name:"台山 · 黄氏",dx:-8,dy:22,anchor:"start"},
  {place:"havana",name:"哈瓦那 · 李心礽",dx:13,dy:22,anchor:"end"},
];
const journey=(cue,from,to,title,{connect=true,traveler="letter",person}={})=>({
  type:"journey-inset",cue,from,to,title,expanded:true,connect,traveler,travelerCount:1,
  travelMs:5000,labels:atlasLabels,caption:connect?"仅示寄收方向 · 中途港口、航线不详":"跨洋两端的相对位置 · 现代海岸",
  ...(person&&{person}),
});

export function qiaopiEpisode(quote){
  return episode(places,[
    {
      ...base,...southeast,phase:"opening",when:"1908年 · 从上海转向南洋",area:"上海 / 暹罗 / 泉州",
      heading:"一封信带消息，有时还带家用的钱",
      caption:"1910年例底图 · 灰线为导览视线",
      opening:"接秋瑾篇末的上海和暹罗。看一份报刊和一封寄回家的信有什么不同。",
      sites:["shanghai","thailand","quanzhou"],
      spoken:[
        say("上一站在上海，秋瑾用报纸让各地女子互通消息。从上海向西南，到了暹罗，就是今天的泰国。沿海往东北看，福建的泉州，在另一头。","context"),
        say("在外谋生的人，要报平安，也要照应家用。他们把家书、汇款，或两样一起托送回家。闽粤一带常把这类信件叫侨批，有的地方也叫银信。"),
      ],
      actions:[
        pin(null,"shanghai","上海 · 接秋瑾篇"),
        route("从上海向西南",["shanghai","thailand"],"视线往西南 · 上海 → 暹罗","qiaopi-view","沿海往东北看"),
        pin("到了暹罗","thailand","暹罗 · 今泰国"),
        pin("福建的泉州","quanzhou","福建 · 泉州"),
        card("把家书、汇款","meaning","quanzhou"),
      ],sources:[paper,xie,unesco,li],
    },
    {
      ...local,...southeast,phase:"action",when:"1908年 · 一封寄给母亲的信",area:"暹罗 / 福建泉州",
      heading:"谢微生把信寄给母亲，寄信的港口留白",
      caption:"虚线连寄收两端 · 航线、寄出港和转递站不详",
      opening:"先指认寄信人和收信人，再放大档案馆所存的信纸。",
      sites:["thailand","quanzhou"],
      spoken:[
        say("一九零八年，在暹罗的泉州人谢微生写信给母亲。图上从暹罗指向泉州，只标信从哪边寄、往哪边去。具体的港口、沿途怎么换手，现有记录没有交代。"),
        say("打开档案馆的影像，竖行从右往左读，右上先称呼母亲。这封信留下了亲人的称呼和手书。母亲什么时候收到、有没有回信，我们还不知道。"),
      ],
      actions:[
        pin(null,"thailand","暹罗 · 寄信地只知到国家"),
        character("泉州人谢微生","thailand","谢微生","xie","旅暹的泉州籍华侨 · 写信给母亲","打开档案馆"),
        route("从暹罗指向泉州",["thailand","quanzhou"],"家书往东北 · 暹罗 → 泉州","qiaopi-out",undefined,"letter"),
        pin("从暹罗指向泉州","quanzhou","泉州一带 · 谢家所在"),
        character("往哪边去","quanzhou","谢微生的母亲","mother","收信人 · 姓名和住址未见记载","打开档案馆"),
        card("打开档案馆的影像","xie","quanzhou","qiaopi-xie"),
        card("什么时候收到","xieUnknown","quanzhou"),
      ],sources:[xie,unesco],
    },
    {
      ...local,...chinaCoast,map:"today",eraLabel:"民国 · 1937年银信",phase:"action",when:"转到1937年 · 家人先从台山写信",area:"泉州 / 广东台山",
      heading:"台山的黄氏先把孩子出生的消息寄了出去",
      caption:"现代地理参照 · 沿海虚线为导览转场",
      opening:"第一封信停在泉州。往西南到珠江口以西的台山，换看另一户人家。",
      sites:["quanzhou","taishan"],
      spoken:[
        say("把谢家的信留在泉州，镜头沿海往西南，到广东台山。到了民国二十六年，也就是一九三七年，台山水步的黄氏和在古巴谋生的丈夫李心礽，靠家书传消息。"),
        say("这一回是黄氏先写。她把儿子出生、自己和孩子都平安的消息寄给丈夫。她怎么落笔，要从李心礽的回信里看她报了哪些事。"),
      ],
      actions:[
        pin(null,"quanzhou","泉州 · 谢家来信所指方向"),
        route("镜头沿海往西南",["quanzhou","taishan"],"视线往西南 · 泉州 → 台山","qiaopi-view","到了民国二十六年"),
        pin("到广东台山","taishan","台山 · 水步镇一带"),
        character("台山水步的黄氏","taishan","黄氏","huang","留在台山的妻子 · 先写信报平安"),
        card("这一回是黄氏先写","huang","taishan"),
      ],sources:[xie,li,scan,delivery],
    },
    {
      ...world,phase:"action",when:"1937年 · 台山家书到哈瓦那",area:"广东台山 / 古巴哈瓦那",
      heading:"黄氏的消息先跨洋，李心礽在哈瓦那读到",
      caption:"古巴在主图范围之外 · 小图只示寄收方向",
      opening:"主图留在台山。用跨洋小图看黄氏的信怎么从台山一端指向古巴。",
      sites:["taishan","havana"],
      spoken:[
        say("小图左边是台山，另一头是加勒比海的古巴。李心礽在首都哈瓦那，当时有华侨把它叫亚湾。黄氏的信，从台山寄到哈瓦那，他在那一头读到母子平安的消息。"),
        say("二月二十日，他写下回信。现存信纸开头就说，自己收到来信，接着写下这句话。"),
        say(quote.text,"quote"),
        say("黄氏先告诉他家里添了一个孩子，他回信的时候，还惦记着孩子该叫什么。"),
      ],
      actions:[
        pin(null,"taishan","台山水步 · 黄氏寄信"),
        character("小图左边是台山","taishan","黄氏","huang","由台山写信报平安","黄氏的信，从台山"),
        journey("另一头是加勒比海","taishan","havana","认清两地 · 台山与哈瓦那",{connect:false}),
        journey("黄氏的信，从台山","taishan","havana","家书去程 · 台山 → 哈瓦那",{person:{place:"havana",role:"li",name:"李心礽"}}),
        {type:"journey-inset-close",cue:"现存信纸开头"},
        card("现存信纸开头","li","taishan","qiaopi-li"),
        card(quote.text,"close","taishan"),
        {...original(quote,"黄氏先告诉他"),beat:null},
        card("还惦记着孩子该叫什么","naming","taishan"),
      ],sources:[li,scan,delivery,unesco],
    },
    {
      ...world,phase:"resolution",when:"1937年2月20日 · 信与银钱回台山",area:"古巴哈瓦那 / 广东台山",
      heading:"回信由哈瓦那寄出，银钱托人交付",
      caption:"市镇只作方位参照 · 虚线不复原邮船航线",
      opening:"把寄件的箭头反过来。分开看邮寄回信和托人付钱两件事。",
      sites:["havana","taishan"],
      spoken:[
        say("这回的箭头掉过来，从哈瓦那指向台山。李心礽在哈瓦那把回信挂号寄出。现有材料没有交代经过哪些港口，也没法算出信在路上走了多久。"),
        say("信里还交代，由尧时公经手付银五十大元，并托他代买北鹿茸一份、腊鸭两个。谁办购买、银子交多少，都得写明白，隔着大洋也能让家里知道该怎么接收。"),
        say("后来的记录说黄氏收到了回信。孩子后来用的是哪个名字，父亲什么时候见着孩子，手头这封回信没有告诉我们。","resolution"),
      ],
      actions:[
        pin(null,"taishan","台山水步 · 黄氏收信"),
        journey("箭头掉过来","havana","taishan","家书回程 · 哈瓦那 → 台山",{person:{place:"havana",role:"li",name:"李心礽"}}),
        {type:"journey-inset-close",cue:"信里还交代"},
        card("尧时公经手付银","silver","taishan"),
        card("托他代买","supplies","taishan"),
        character("黄氏收到了回信","taishan","黄氏","huang","在台山收到了回信"),
        card("父亲什么时候见着孩子","liUnknown","taishan"),
      ],sources:[li,scan,delivery],
    },
    {
      ...local,...chinaCoast,map:"today",phase:"aftermath",when:"2013年及今天 · 从家中传到档案馆",area:"福建泉州 / 广东广州",
      heading:"家里存下的信，后来能和信封、汇款凭据一起读",
      caption:"寻迹标公共馆藏和展馆 · 个人入藏过程只讲有记录的部分",
      opening:"两封信现据广东省档案馆馆藏资料。今天到泉州，另有侨批馆可以看这个传统。",
      sites:["archiveQuanzhou","guangzhou"],
      spoken:[
        say("有些侨批先由收到信的家庭或民间藏家保管。档案机构后来从民间征集，把纸页、信封和款项凭据分类登记。有的材料还做了影像，让人翻看时少动原纸。"),
        say("二零一三年，侨批和银信档案列入联合国教科文组织的《世界记忆名录》。今天在泉州中山中路的陈光纯故居，可以走进泉州侨批馆。刚才读的两封信，可以从广东省档案馆的公开资料找起。"),
      ],
      actions:[
        card("家庭或民间藏家保管","collect","guangzhou"),
        card("从民间征集","preserve","guangzhou"),
        card("列入联合国教科文组织","unesco","guangzhou"),
        card("可以走进泉州侨批馆","close","archiveQuanzhou"),
        pin("泉州中山中路","archiveQuanzhou","泉州侨批馆 · 陈光纯故居"),
        pin("广东省档案馆的公开资料","guangzhou","广州 · 广东省档案馆"),
      ],sources:[archives,unesco,museum,xie,li],
    },
    {
      ...local,...national,phase:"aftermath",when:"下一站 · 回到1910年",area:"泉州 / 哈尔滨傅家甸",
      heading:"从沿海侨乡拉远，时间回到1910年的东北",
      caption:"北上的线条为导览视线 · 不代表邮路",
      opening:"两封家书看完，回到这条时间线的下一站。",
      sites:["quanzhou","harbin"],
      spoken:[
        say("把两封家书的时间分开记，一封是一九零八年，另一封是一九三七年。沿时间线往下走，我们先回到一九一零年。从泉州拉远，看东北的哈尔滨。下一篇，讲伍连德怎么到了傅家甸。","memory"),
      ],
      actions:[
        pin(null,"quanzhou","泉州 · 离开侨批篇"),
        route("从泉州拉远",["quanzhou","harbin"],"视线向北 · 泉州 → 哈尔滨","qiaopi-view","下一篇"),
        pin("哈尔滨","harbin","哈尔滨傅家甸 · 下一篇"),
      ],sources:[xie,li,next],relatedStories:[link("emotion-v3-wu-liande","伍连德到哈尔滨")],
    },
  ],{eraLabel:"晚清 · 暹罗与福建",shortLabels:true});
}
