import {callout,episode,link,place,say} from "./pre-qin-episode-tools.mjs";

export const liangZhuId = "emotion-v4-liang-zhu";
export const liangZhuTitle = "梁祝 · 方志与化蝶";

const siming = ["南宋《乾道四明图经》卷二 · 鄞县义妇冢","https://www.shidianguji.com/zh/book/CADAL02121203/chapter/1lmn68aju8jsb"];
const geography = ["《浙江方志概论》· 乾道五年重修《四明图经》","https://zjjcmspublic.oss-cn-hangzhou-zwynet-d01-a.internet.cloud.zj.gov.cn/jcms_files/jcms1/web2476/site/attach/0/8-9fzlltx-2/%E6%B5%99%E6%B1%9F%E6%96%B9%E5%BF%97%E6%A6%82%E8%AE%BA.pdf#page=43"];
const quoteHistory = ["《通俗编》转引《宣室志》· 上虞、会稽、鄞地","https://zh.wikisource.org/zh-hans/梁祝史傳"];
const scholarship = ["焦杰《梁祝故事的文献梳理及传播问题研究》","https://ccj.pku.edu.cn/article/info?id=382640993"];
const piling = ["南宋《咸淳毗陵志》· 宜兴古迹，善权山祝陵","https://taiyi.me/book/index?id=6977107757744805903"];
const stone = ["宜兴市政府 · 善卷洞石刻保护范围与坐标","https://www.yixing.gov.cn/doc/2019/05/01/762464.shtml"];
const folklore = ["中国非物质文化遗产网 · 梁祝传说","https://www.ihchina.cn/project_details/12189"];
const yueOpera = ["上海越剧艺术研究中心 · 《梁山伯与祝英台》","https://www.yueju.net/news/473.html"];
const chuanOpera = ["四川艺术研究院 · 川剧《柳荫记》","https://cjfzyjzx.scyishu.org.cn/shows/2/20174.html"];
const bird = ["卢婕 · 川剧《柳荫记》化鸟结局研究","https://aj.xhu.edu.cn/xhdxxbzskb/cn/article/pdf/preview/5e68194b-47f5-4519-ac7f-ed03b33f301a.pdf#page=3"];
const park = ["宁波海曙区文旅局 · 梁祝文化园","https://www.haishu.gov.cn/art/2023/7/21/art_1229827523_4494282.html"];
const parkMap = ["梁祝文化园 · 园区范围与约位","https://mapcarta.com/W329915695"];
const daihu = ["山东地情档案《辛弃疾志》· 上饶带湖","https://shandong-chorography.org/database/zzmj/section/7/article/42/"];

const loc = (name,coords,source,description,labelSide) =>
  ({...place(name,coords,source,description,labelSide),mapName:name.split(" · ",1)[0]});

const places = {
  daihu:loc("上饶带湖 · 上一篇收尾",[117.97,28.47],daihu,"辛弃疾的退居地。从这里过渡到同一时代的浙东。","left"),
  linan:loc("临安 · 今杭州",[120.16,30.25],geography,"南宋都城，作江南地理参照。","left"),
  kuaiji:loc("会稽 · 今绍兴一带",[120.58,30.00],quoteHistory,"清人转引的故事称梁山伯是会稽人，仅标文献地名的大致位置。","left"),
  shangyu:loc("上虞 · 今浙江绍兴上虞",[120.87,30.03],quoteHistory,"清人转引的故事称祝英台是上虞祝氏女，仅标文献地名。","right"),
  mingzhou:loc("明州鄞县 · 今宁波旧城一带",[121.550,29.876],siming,"《乾道四明图经》鄞县条。古县城位置以旧城一带说明。","right"),
  shanjuan:loc("宜兴善卷山 · 今善卷洞一带",[119.664,31.300],stone,"《咸淳毗陵志》写祝陵的地方。点位取今善卷洞石刻保护区的公布坐标。","left"),
  shanghai:loc("上海 · 越剧与电影传播",[121.474,31.230],yueOpera,"这里标舞台改编及影视传播城市，按今上海城区约位。","right"),
  sichuan:loc("四川 · 川剧《柳荫记》",[104.07,30.67],chuanOpera,"用成都一带指示川剧的地域，非具体版本的首演地点。","left"),
  park:loc("梁祝文化园 · 今宁波海曙高桥",[121.480,29.911],parkMap,"点位取现今梁祝文化园范围中心，代表纪念与展示地点。","right"),
};

const jiangnan = [116.6,27.6,124.2,33.0];
const zhedong = [118.8,28.6,123.0,31.65];
const localMap = [118.5,28.6,122.9,32.7];
const stageMap = [99,24,126,38];

const base = {map:"huai",mapLayout:"liang-zhu",prioritizeCityLabels:true};
const camera = (id,bounds,start,locatorOverview) => ({
  regionalCamera:{id:liangZhuId+"-"+id,bounds,start},
  contextMap:{labelsOnly:true,references:[],locatorOverview},
});
const pin = (cue,place,label,owner="document") => ({type:"city-control",cue,place,owner,label});
const steer = (cue,view,text) => ({...callout(cue,text),view});
const visual = (cue,place,state) => ({type:"liang-zhu-visual",cue,place,state});
const grave = {
  text:"义妇冢，即梁山伯祝英台同葬之地也。",
  by:"《四明图经》卷二所记地方传说",
};

export function liangZhuEpisode() {
  return episode(places,[
    {
      ...base,...camera("date",jiangnan,[118.70,29.75,1.10],"从上饶向东 · 浙东明州"),
      phase:"opening",when:"1169年 · 方志成书",area:"上饶带湖 / 临安 / 明州",
      heading:"为什么梁祝排在南宋这一段",
      evidenceLabel:"传说 · 用文献年代排序",
      opening:"从上饶往东看临安和明州。地图标出记载传说的地方。",
      caption:"南宋底图 · 按方志年代排序",
      sites:["daihu","linan","mingzhou"],
      spoken:[
        say("从辛弃疾的上饶带湖往东看，过临安，到明州，也就是今天的宁波。","context"),
        say("梁祝常被讲作东晋人。导览排在南宋，因为一一六九年重修的《乾道四明图经》记下了这个传说。","resolution"),
      ],
      actions:[
        pin(null,"daihu","上饶 · 带湖","memory"),
        pin("过临安","linan","临安","context"),
        steer("过临安",[120.15,29.89,1.23],"向东看 · 从上饶到浙东"),
        pin("到明州","mingzhou","明州 · 今宁波"),
        visual("东晋人","mingzhou","earlyDate"),
        visual("一一六九年","mingzhou","songDate"),
      ],
      sources:[siming,geography,scholarship],
    },
    {
      ...base,...camera("retelling",zhedong,[120.79,29.98,1.27],"浙东 · 会稽、上虞与鄞县"),
      phase:"action",when:"早期资料说法 · 见后人转引",area:"会稽 / 上虞 / 鄞县",
      heading:"引文里的两个人、三个地名",
      evidenceLabel:"后人转引 · 唐代原书是否已载仍有争议",
      opening:"点位是引文讲到的地名。两人同窗的地点未详。",
      caption:"清人转引 · 标出文献地名",
      sites:["shangyu","kuaiji","mingzhou"],
      spoken:[
        say("清人转引《宣室志》，说祝英台是上虞人，改扮男子求学。梁山伯来自会稽。","context"),
        say("两人同窗，书里没写书院在哪儿。引文又说梁山伯在鄞县任官；这段文字是否出自唐代原书，仍有争议。","resolution"),
      ],
      actions:[
        pin("上虞人","shangyu","上虞 · 祝英台","retold"),
        visual("改扮男子","shangyu","zhu"),
        pin("来自会稽","kuaiji","会稽 · 梁山伯","retold"),
        visual("来自会稽","kuaiji","liang"),
        visual("没写书院","kuaiji","classmates"),
        pin("在鄞县任官","mingzhou","鄞县 · 引文称梁在此任官","retold"),
        steer("在鄞县任官",[121.02,29.95,1.23],"往东看鄞县 · 图上点位取自引文"),
        visual("在鄞县任官","mingzhou","magistrate"),
      ],
      sources:[siming,quoteHistory,scholarship],
    },
    {
      ...base,...camera("gazetteer",zhedong,[121.35,29.95,1.32],"明州鄞县 · 方志的原文"),
      phase:"action",when:"1169年 · 《乾道四明图经》",area:"鄞县 / 县西方位",
      heading:"宁波的方志，写的是同窗和同冢",
      evidenceLabel:"文献记载 · 地方志所录传说",
      opening:"据方志标古鄞县旧城与县西方位，墓的位置未在图上定位。",
      caption:"原文据《四明图经》卷二",
      sites:["mingzhou"],
      quote:grave,
      spoken:[
        say("翻到《四明图经》的鄞县条，来看它怎么写这座墓。","context"),
        say(grave.text,"quote"),
        say("方志说县西十里有墓，也有一座庙。它还写两人同窗，没有写两人化蝶。","resolution"),
      ],
      actions:[
        pin(null,"mingzhou","鄞县 · 今宁波旧城"),
        visual("鄞县条","mingzhou","folio"),
        visual("义妇冢","mingzhou","quote"),
        visual("县西十里","mingzhou","west"),
        visual("两人同窗","mingzhou","record"),
        steer("县西十里",[121.20,29.91,1.34],"向西看 · 方志只给出墓庙的方位"),
      ],
      sources:[siming,geography,scholarship],
    },
    {
      ...base,...camera("local-tradition",localMap,[120.72,30.18,1.08],"从宁波到太湖西侧 · 宜兴"),
      phase:"action",when:"南宋晚期 · 《咸淳毗陵志》",area:"宁波 / 宜兴善卷山",
      heading:"到宜兴，方志里已经有化蝶的讲法",
      evidenceLabel:"地方传说 · 方志记录乡人说法",
      opening:"明州、宜兴代表两地的文献。移镜表示换读一份资料。",
      caption:"宜兴与宁波 · 两地方志",
      sites:["mingzhou","shanjuan"],
      spoken:[
        say("往太湖西边看宜兴。《咸淳毗陵志》记善卷山有刻字，写的是祝英台读书处。","context"),
        say("它也记下乡人讲的化蝶。编方志的人自己有疑问。","resolution"),
      ],
      actions:[
        pin(null,"mingzhou","明州 · 方志所记同冢"),
        steer("太湖西边",[120.00,30.79,1.20],"向西北看宜兴 · 换读一份方志"),
        pin("善卷山","shanjuan","善卷山 · 宜兴","folklore"),
        visual("祝英台读书处","shanjuan","inscription"),
        visual("乡人讲的化蝶","shanjuan","comparison"),
      ],
      sources:[piling,stone,scholarship],
    },
    {
      ...base,...camera("stage",stageMap,[119.65,31.0,1.35],"长江下游的越剧 · 西南的川剧"),
      map:"today",eraLabel:"戏曲演绎",
      phase:"action",when:"后来的戏曲 · 越剧与川剧",area:"上海 / 四川",
      heading:"戏台上，两种结局",
      evidenceLabel:"戏曲演绎 · 上海越剧 / 四川川剧",
      opening:"地图标剧种流传地。人物、楼台、动物都是舞台意象。",
      caption:"当代底图 · 标剧种流传地",
      sites:["shanghai","sichuan"],
      spoken:[
        say("到上海看越剧。","context"),
        say("十八相送，两个人在路上告别。","action"),
        say("楼台相会时，婚事已经由家里定下。","action"),
        say("化蝶同飞，是越剧的结尾。","action"),
        say("往西看四川的川剧《柳荫记》。","context"),
        say("两人化作一对鸟，飞走了。","resolution"),
      ],
      actions:[
        pin("上海","shanghai","上海 · 越剧","stage"),
        visual("到上海","shanghai","yueStage"),
        visual("十八相送","shanghai","farewell"),
        visual("楼台相会","shanghai","balcony"),
        visual("化蝶同飞","shanghai","butterflies"),
        steer("往西看四川",[107.45,30.82,1.28],"向西看 · 从上海越剧换到四川川剧"),
        pin("往西看四川","sichuan","四川 · 川剧","stage"),
        visual("往西看四川","sichuan","sichuanStage"),
        visual("化作一对鸟","sichuan","birds"),
      ],
      sources:[yueOpera,chuanOpera,bird],
    },
    {
      ...base,...camera("today",localMap,[120.54,30.36,1.08],"今日寻迹 · 宜兴与宁波"),
      map:"today",eraLabel:"传说在今天",
      phase:"aftermath",when:"今日 · 两处可寻的地方",area:"宁波梁祝文化园 / 宜兴善卷洞",
      heading:"今天还能在哪里找到这些讲述",
      evidenceLabel:"今日寻迹 · 传说与纪念",
      opening:"地图标今日文化园和善卷洞石刻。",
      caption:"今天可寻 · 两处地点",
      sites:["park","shanjuan"],
      spoken:[
        say("今天，可以去宁波的梁祝文化园，也可以到宜兴的善卷洞看题刻。","memory"),
        say("接下来把地图移回绍兴，去沈园读陆游留下的诗。","resolution"),
      ],
      actions:[
        pin("梁祝文化园","park","宁波 · 梁祝文化园","memory"),
        visual("梁祝文化园","park","park"),
        steer("梁祝文化园",[121.05,29.93,1.32],"转回浙东 · 今宁波海曙高桥"),
        pin("善卷洞","shanjuan","宜兴 · 善卷洞","memory"),
        visual("看题刻","shanjuan","stone"),
        steer("善卷洞",[120.49,30.36,1.08],"并列两处今天可走到的地方"),
        pin("移回绍兴","kuaiji","绍兴 · 沈园","context"),
        steer("移回绍兴",[120.62,30.06,1.38],"回到绍兴 · 下一篇读陆游和沈园"),
        visual("去沈园","kuaiji","garden"),
      ],
      sources:[park,parkMap,stone,folklore],
      relatedStories:[link("emotion-v4-lu-you-shen-garden","陆游与沈园")],
    },
  ],{eraLabel:"南宋 · 文献所载传说",shortLabels:true});
}
