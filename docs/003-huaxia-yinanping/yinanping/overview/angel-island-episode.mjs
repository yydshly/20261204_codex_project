import {episode,link,original,place,say} from "./pre-qin-episode-tools.mjs";
import {bayAtlas,pacificAtlas} from "./chinese-exclusion-atlas.mjs";

export const angelIslandId="emotion-v4-angel-island";
export const angelIslandTitle="天使岛：等候入境的人，把话刻在了木墙上";

const fuzhou=["福州市鼓楼区 · 林觉民故居","https://www.gl.gov.cn/xjwz/rw/mdgl/gjms/202408/t20240812_4874520.htm"];
const nps=["美国国家公园管理局 · 天使岛移民站历史、泊地与营房","https://www.nps.gov/places/u-s-immigration-station-angel-island.htm"];
const parks=["加州州立公园 · 天使岛旧移民站历史与展陈","https://parks.ca.gov/?page_id=1309"];
const law=["美国国家档案馆 · 1882年排华法案原件","https://www.archives.gov/milestone-documents/chinese-exclusion-act"];
const file=["美国国家档案馆 DocsTeach · 李女士1939年在香港的宣誓文件与个案","https://docsteach.org/document/affidavit-of-ngim-ah-oy-filed-with-the-united-states-consulate-in-hong-kong/"];
const letter=["美国国家档案馆 DocsTeach · 李女士1939年写给申报父亲的信原件","https://docsteach.org/document/exhibit-m-letter-from-ngim-ah-oy-to-her-father-ngim-lin/"];
const interview=["谭碧芳 · 天使岛拘留者 Lee Puey You 的口述及案档研究","https://wsu.tonahangen.com/hi320/wp-content/uploads/2012/03/Yung.BowlfulTearsAngelIsland.pdf"];
const testimony=["美国国家档案馆 · 《Attachments》展览所录李女士口述","https://www.archives.gov/publications/prologue/2012/summer/attachments.html"];
const poems=["天使岛移民站基金会 · 诗壁选读及第53首","https://www.aiisf.org/vor-chinese-poetry"];
const rescue=["天使岛移民站基金会 · 诗壁重见、社区保护及整理","https://www.aiisf.org/vor-exhibit"];
const publication=["单德兴 · 《重访天使岛》及诗集整理者","https://lawdata.com.tw/tw/detail.aspx?no=262383"];
const books=["华盛顿大学出版社 · 《Island》诗壁和口述史整理本","https://uwapress.uw.edu/book/9780295994079/island/"];
const visit=["加州州立公园 · 旧营房与现存木壁题刻","https://parks.ca.gov/?page_id=31877"];
const song=["中华英烈网 · 宋教仁生平及1913年上海遇刺","https://www.chinamartyrs.gov.cn/x_lsynml/dycgmzzsq/202003/t20200326_38362.html"];
const atlasSource=["Natural Earth · 现代海岸线公有领域数据","https://www.naturalearthdata.com/about/terms-of-use/"];

const places={
  fuzhou:place("福州 · 接林觉民篇",[119.299,26.084],fuzhou,"从上一篇福州旧城与家书转场，不当作候审者出发地。","above"),
  hongkong:place("香港 · 李女士离境地",[114.169,22.285],file,"以香港港区作方向参照，未定位登船码头。","left"),
  sanfrancisco:place("旧金山 · 海湾南侧",[-122.399,37.795],nps,"表示旧金山城市与口岸一带，不确定每艘船的停泊位置。"),
  angel:place("天使岛 · 湾内北岸旧移民站",[-122.426,37.869],parks,"取天使岛北岸旧站，不与今天公园渡轮入口混用。"),
  shanghai:place("上海 · 下一篇宋教仁",[121.474,31.231],song,"沿用下一篇上海城区坐标。","left"),
};

const art={src:"assets/tour/portraits/republic-angel-island.svg",cellSize:96,columns:2,
  roles:["lee","weiss"],caption:"身份剪影示意，人物史实以档案为准"};
const base={map:"qing-ending",mapLayout:"angel-island",prioritizeCityLabels:true,characterArt:art};
const local={...base,physical_map:true,contextMap:{replaceTerritories:true,references:[]}};
const lens=(id,bounds,start,compactStart)=>({regionalCamera:{id:"angel-island-"+id,bounds,start,compactStart}});
const coast=lens("south-coast",[108.7,18.6,126.1,34.3],[117,25.7,1],[116.8,28.15,.89]);
const wide=lens("china",[98.9,16.3,138.1,47.0],[116.9,30.9,1],[116.8,32.6,.9]);
const globe={...local,...coast,map:"today",insetAtlas:pacificAtlas,eraLabel:"民国时期 · 1939年移民个案"};
const bay={...globe,insetAtlas:bayAtlas};
const pin=(cue,place,label)=>({type:"city-control",cue,place,label,owner:"angel-site"});
const panel=(cue,state,place,material)=>({type:"angel-island-visual",cue,state,place,panelHeight:166,locate:false,...(material&&{material})});
const close=cue=>({type:"journey-inset-close",cue});
const pacificLabels=[
  {place:"hongkong",name:"香港",dx:7,dy:16,anchor:"start"},
  {place:"sanfrancisco",name:"旧金山湾",dx:7,dy:17,anchor:"end"},
];
const bayLabels=[
  {place:"sanfrancisco",name:"旧金山",dx:-8,dy:14,anchor:"end"},
  {place:"angel",name:"天使岛 · 北岸移民站",dx:12,dy:-6,anchor:"start"},
];
const inset=(cue,from,to,title,{labels=bayLabels,person,connect=true,traveler="boat",caption="地理位置示意 · 现代海岸"}={})=>({
  type:"journey-inset",cue,from,to,title,expanded:true,connect,traveler,travelerCount:1,travelMs:4700,labels,caption,
  ...(person&&{person}),
});
const lee={place:"angel",name:"李女士",role:"lee"};
const weiss={place:"angel",name:"亚历山大·韦斯",role:"weiss"};
const crossing=(cue,from,to,title)=>inset(cue,from,to,title,{
  labels:pacificLabels,caption:"只示起讫方向 · 中途经过的港口和航线不详",
});

export function angelIslandEpisode(){
  const remembered={text:"我想，我流的眼泪足能盛满一碗。",by:"李女士晚年回忆 · 据美国国家档案馆所载英文节译"};
  const wallPoem={text:"苍天为什么把我关在这座木楼里？",by:"天使岛诗壁第53首 · 作者不详 · 据基金会所刊英译节译"};
  return episode(places,[
    {
      ...base,...coast,insetAtlas:bayAtlas,phase:"opening",when:"1910年开站 · 从福建海岸到旧金山湾",area:"福州 / 太平洋东岸 / 旧金山湾",
      heading:"从福州的家书转到海的另一边",
      caption:"1910年例 · 美国天使岛在跨洋小图中定位",
      opening:"接林觉民篇末的福州。事件从1910年起，延续到民国年间；小图先认清旧金山和湾里的天使岛。",
      sites:["fuzhou","sanfrancisco","angel"],
      spoken:[
        say("上一站在福州，我们看到了后来保存下来的家书。这回把时间拨回一九一零年，朝太平洋对岸看。旧金山湾里有一座天使岛，移民站在岛的北岸。","context"),
        say("移民站开在晚清最后几年，后来一直用到一九四零年。把它放在这段导览，是因为许多等待入境的人，是在民国年间走进营房的。"),
      ],
      actions:[
        pin(null,"fuzhou","福州 · 接林觉民篇"),
        inset("朝太平洋对岸看","sanfrancisco","angel","旧金山湾 · 天使岛在哪里",{connect:false}),
        close("移民站开在"),
        panel("一九四零年","period","fuzhou"),
      ],sources:[fuzhou,nps,parks,atlasSource],
    },
    {
      ...bay,eraLabel:"1910年以后 · 入境审查",phase:"action",when:"1910年起 · 船到湾里仍要审查",area:"旧金山港区 / 天使岛北岸",
      heading:"到港和获准入境，中间隔着一座岛",
      caption:"小图连港区与旧站 · 当年码头、摆渡线路没有逐一复原",
      opening:"借旧金山湾的小图看船只与拘留营房的位置。分清法律和审查过程。",
      sites:["sanfrancisco","angel"],
      spoken:[
        say("那时，美国对华人入境有限制。排华法案把中国劳工拒之门外，另有一些可以申请入境的身份。监察官先在抵港轮船上查证件，需要进一步审查的人便被送到岛上。"),
        say("他们会被问到家里的亲属、家乡村里是什么样子，回答还要跟其他证词核对。有人审完能上岸；有人等着补证、等着申诉，还有人被遣返。"),
      ],
      actions:[
        panel("排华法案把中国劳工","law","angel"),
        panel("在抵港轮船上","close","angel"),
        inset("先在抵港轮船上","sanfrancisco","angel","湾内转运 · 港区水域 → 天使岛",{caption:"转运方向示意 · 未复原船只或码头"}),
        close("他们会被问到"),
        panel("他们会被问到","review","angel"),
        panel("有人审完能上岸","outcomes","angel"),
      ],sources:[law,nps,parks],
    },
    {
      ...globe,phase:"action",when:"1939年 · 从香港坐船到旧金山湾",area:"香港 / 旧金山 / 天使岛",
      heading:"跟着一份档案，认出岛上一位姓李的候审者",
      caption:"她在香港办理文件并登船 · 途中停靠不详",
      opening:"先在主图认香港，再用跨洋小图跟到湾内。史料中姓名用英文拼写，讲述称她为李女士。",
      sites:["hongkong","sanfrancisco","angel"],
      spoken:[
        say("看一位姓李的女士。她家境贫困，离乡是为了去美国成婚。她在香港办了文件，又从香港登船。她后来回忆，在船上待了十九天。一九三九年四月，她到旧金山，自称是美国公民的女儿。"),
        say("移民官问了她三天。她和申报父亲的回答有出入，就被送进漫长的等候。她写给那位申报父亲的一封信，也被当成证据收进了卷宗。"),
      ],
      actions:[
        pin(null,"hongkong","香港 · 1939年办文件"),
        crossing("又从香港登船","hongkong","sanfrancisco","跨洋去程 · 香港 → 旧金山湾"),
        close("移民官问了她"),
        panel("移民官问了她三天","leeReview","angel"),
        panel("被当成证据收进了卷宗","letter","angel","angel-island-lee-letter"),
      ],sources:[file,letter,interview,testimony,atlasSource],
    },
    {
      ...bay,quote:remembered,phase:"action",when:"1939—1940年 · 拘留、等待与遣返",area:"天使岛 / 旧金山",
      heading:"等候的时间拖长了，李女士后来仍记得那二十个月",
      caption:"依据个案卷宗及晚年口述 · 结束于1940年遣返香港",
      opening:"画面留在天使岛。办公室的案卷和当事人的回忆，说的是同一段等待的两个方面。",
      sites:["angel","sanfrancisco","hongkong"],
      spoken:[
        say("李女士的案子一路申诉，她在岛上前后等了约二十个月。她后来回想，有时看见别人获准离开，自己还不知道案件走到哪一步。美国国家档案馆保存了她回忆中的一句话。"),
        say(remembered.text,"quote"),
        say("一九四零年，站里的办公楼失火。移民站后来迁到旧金山市区。她的口述说，自己也被转到市区，不久被遣返回香港。一九四七年，她又赴美国。多年后她接受访问，把岛上的经历讲了出来。","resolution"),
      ],
      actions:[
        inset(null,"sanfrancisco","angel","天使岛 · 李女士的拘留地",{connect:false,person:lee}),
        close("前后等了约二十个月"),
        panel("前后等了约二十个月","waiting","angel"),
        panel(remembered.text,"close","angel"),
        {...original(remembered,"一九四零年"),beat:null},
        inset("后来迁到旧金山市区","angel","sanfrancisco","1940年 · 移民站迁往旧金山市区",{caption:"湾内迁移方向 · 办公楼火灾后"}),
        {...crossing("被遣返回香港","sanfrancisco","hongkong","1940年遣返 · 旧金山湾 → 香港"),atlas:pacificAtlas},
        pin("被遣返回香港","hongkong","香港 · 遣返地"),
        close("一九四七年，她又赴美国"),
        panel("一九四七年，她又赴美国","deported","angel"),
        panel("多年后她接受访问","interview","angel"),
      ],sources:[file,nps,parks,testimony,interview],
    },
    {
      ...bay,quote:wallPoem,eraLabel:"旧移民站 · 营房诗壁",phase:"action",when:"1910—1940年 · 匿名题刻",area:"天使岛旧移民站",
      heading:"审查问身份，墙上的文字留下了等候是什么滋味",
      caption:"照片拍的是今天仍在的木刻 · 诗作作者不详",
      opening:"案卷记问话和决定，墙面记录等待。点开细看营房木板上留下的字。",
      sites:["angel"],
      spoken:[
        say("回到岛上的营房。李女士有一份可追查的卷宗，也有自己的访问记录。另一些等待的人，在木墙上写字、刻诗。有人写离乡，有人留下一句问话。"),
        say(wallPoem.text,"quote"),
        say("现在还能看到这些字的刻痕。许多诗作的作者没有办法辨认。我们读到一个人在等待时怎么想，却无法知道他后来是上了岸，还是回了故乡。"),
      ],
      actions:[
        panel("在木墙上写字、刻诗","wood","angel","angel-island-wall"),
        panel(wallPoem.text,"close","angel"),
        {...original(wallPoem,"现在还能看到"),beat:null},
        panel("许多诗作的作者","unknown","angel"),
      ],sources:[nps,parks,poems,interview,visit],
    },
    {
      ...bay,eraLabel:"1970年以后 · 诗壁保留",phase:"aftermath",when:"1970年及以后 · 从废弃营房到原址展览",area:"天使岛旧移民站",
      heading:"木楼差点拆掉，后来是谁把诗壁留下来",
      caption:"现代海岸 · 小图标原址",
      opening:"先看巡护员怎样重新发现题刻，再看社区和整理者怎样保下木墙。",
      sites:["angel","sanfrancisco"],
      spoken:[
        say("移民站停用多年，旧楼原本准备拆除。一九七零年，州立公园巡护员亚历山大·韦斯在废弃营房里重新发现那些中文刻字。社区人士随后组织保护，争取把营房和诗壁一起留下来。"),
        say("麦礼谦、林小琴和谭碧芳等整理诗作，也访问曾在那里候审的人。今天还能去旧营房看木墙。加州州立公园后来也安排过诗歌诵读。"),
        say("这些后来读出来的诗，和营房里还看得见的刻痕，一起提醒人们那里曾有人等候。","memory"),
      ],
      actions:[
        inset("州立公园巡护员","sanfrancisco","angel","天使岛原址 · 重新发现诗壁",{connect:false,person:weiss}),
        close("社区人士随后组织保护"),
        panel("社区人士随后组织保护","preservation","angel"),
        panel("麦礼谦、林小琴和谭碧芳","collect","angel"),
        panel("今天还能去旧营房","visit","angel"),
      ],sources:[nps,rescue,books,publication,visit,["加州州立公园 · 诗歌诵读活动单","https://www.parks.ca.gov/pages/712/files/2009angelislandpoetry.pdf#page=1"]],
    },
    {
      ...local,...wide,map:"republic-formed",phase:"aftermath",when:"下一篇 · 回到1913年的上海",area:"旧金山湾 / 上海",
      heading:"把诗壁留在旧金山湾，下一站回到1913年的上海",
      caption:"底图为1912年例 · 转场只示讲述视线",
      opening:"从美国的入境窗口，回到民国初年上海的车站。",
      sites:["shanghai","angel"],
      spoken:[
        say("把诗壁留在旧金山湾，视线回到中国。我们把时间拨回一九一三年，到上海。下一篇，从一座火车站讲起，看看本来准备北上的宋教仁，后来为什么没能走到北京。","memory"),
      ],
      actions:[
        pin("到上海","shanghai","上海 · 下一篇宋教仁"),
      ],sources:[nps,song],relatedStories:[link("emotion-v4-song-jiaoren","宋教仁与民初国会")],
    },
  ],{eraLabel:"美国 · 天使岛移民站",shortLabels:true});
}
