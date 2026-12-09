import {callout,character,episode,focus,link,original,place,say} from "./pre-qin-episode-tools.mjs";

export const dunhuangWomenId = "civilian-dunhuang-womens-association";
export const dunhuangWomenTitle = "敦煌女人社重立约定";

const charter = ["敦煌研究院数字藏经洞 · 女人社再立条件 S.527","https://cave17.e-dunhuang.com/item/GBR.BL.S@527@WX.Chs.html"];
const reading = ["《中国妇女报》访敦煌研究院赵晓星 · S.527社约与署押","https://peopleweekly.cn/html/2024/wenshi_0718/217640.html"];
const hao = ["郝春文《唐五代宋初敦煌私社的社会功能》 · S.4472背物资合计","https://www.nopss.gov.cn/n1/2023/0605/c219544-40006485.html"];
const ledgerCatalogue = ["《英藏敦煌文献》目录 · S.4472背辛酉年聚赠历，条目1116","https://www.toho-shoten.co.jp/export/sites/default/er07/list/tonkoubunkenn1.pdf#page=26"];
const donor = ["冯培红《从敦煌文献看归义军时代的吐谷浑人》 · S.4472背所列慕容营田","https://ygx.sxu.edu.cn/db/%E6%9C%9F%E5%88%8A/lzdxxb-shkxb/lzdx2004/0401pdf/040104.pdf#page=7"];
const donorEntry = ["《吐谷浑入迁河西及其影响浅析》公开索引所引 S.4472背条目","https://www.lzwenhuawang.com/show-46-1197-1.html"];
const mogao = ["敦煌研究院 · 莫高窟第61窟与曹元忠治下的沙州","https://www.dha.ac.cn/info/1425/3588.htm"];
const exhibit = ["国际敦煌项目 · 大英图书馆敦煌展展品清单","https://idp.bl.uk/wp-content/uploads/2025/01/Dunhuang-Exhibition-Exhibit-List.pdf#page=5"];
const jianzhou = ["《资治通鉴》卷二八五 · 南唐攻建州","https://zh.wikisource.org/zh-hant/資治通鑒_(胡三省音注)/卷285"];
const zhou = ["《资治通鉴》卷二九四 · 后周显德六年柴荣北进","https://zh.wikisource.org/zh-hans/資治通鑑/卷294"];
const quote = {text:"遇危则相扶，难则相救。",by:"敦煌《女人社再立条件》S.527"};
const next = "emotion-horizon-chai-rong";
const loc = (name,coords,source,description,side,precision="region") =>
  ({...place(name,coords,source,description,side),mapName:name.split(" · ",1)[0],precision});
const places = {
  jianzhou:loc("建州 · 今福建建瓯",[118.324,27.039],jianzhou,"上一篇的地点。地图向西北转往沙州，表示导览换场。","left"),
  shazhou:loc("沙州 · 今甘肃敦煌",[94.66,40.14],mogao,"曹氏归义军所治。两份文书都在这里按沙州范围定位，社员居处和丧家的门址未详。","left"),
  cave:loc("藏经洞 · 莫高窟第17窟",[94.803,40.042],charter,"规约的发现地，图点取莫高窟遗址群坐标。","right","site"),
  kaifeng:loc("开封 · 后周京城",[114.35,34.8],zhou,"同年后周柴荣从中原动兵北进。","right"),
};

const continental = [87,23,125,48];
const hexi = [89,35.8,103,43.8];
const local = [94.39,39.81,95.07,40.4];
const base = {
  map:"five-dynasties",mapLayout:"dunhuang-women",caseContext:"沙州 · 两份互助文书",
  physical_map:true,prioritizeCityLabels:true,
  characterArt:{src:"assets/tour/portraits/dunhuang-women.svg",cellSize:96,columns:2,
    roles:["nun","organizer","donor","family"],caption:"人物身份示意"},
};
const reference = (name,coords) => ({name,coords,idleLabel:name,pointOnly:true});
const camera = (part,bounds,start,locatorOverview,references=[]) => ({
  regionalCamera:{id:dunhuangWomenId+"-"+part,bounds,start},
  contextMap:{replaceTerritories:true,territories:{},region:bounds,references,locatorOverview},
});
const localCamera = part => camera(part,local,[94.72,40.097,1],"沙州 · 今敦煌");
const look = (cue,view,text) => ({...callout(cue,text),view});
const pin = (cue,site,label,owner="reg") => ({type:"city-control",cue,place:site,owner,label});
const person = (cue,name,role,detail) =>
  ({...character(cue,"shazhou",name,role,detail),slot:"charter-witness"});
const step = (name,symbol,role) => ({name,symbol,role});
const strip = (cue,step,note) => ({type:"story-strip",cue,step,note});
const record = (title,steps,kind="charter") => ({kind,title,steps,topFirst:true,minWidth:196});

export function dunhuangWomenEpisode() {
  return episode(places,[
    {
      ...base,...camera("from-jianzhou",continental,[100.1,38.5,1.13],"建州与河西 · 地图转场",[
        reference("河西走廊",[99.6,39.6]),
      ]),
      phase:"opening",when:"945—959年 · 从福建到河西",area:"建州 → 沙州敦煌",
      heading:"十四年后，沙州有人把互助写进纸上",
      opening:"上篇在闽北建州。沿河西走廊找到沙州，再看同一时代另一处的民间生活。",
      caption:"视线从建州转向沙州 · 示意导览换场",
      sites:["jianzhou","shazhou"],
      spoken:[
        say("上一站是闽北建州。现在把视线往西北移，沿河西走廊找到沙州，也就是今天甘肃敦煌一带。时间到了九五九年，当地由曹元忠主持的归义军治理。","context"),
        say("这一年，女人社留下了一张纸。文书写的是显德六年，用的是中原后周的年号。正月初三，沙州有一群女子把互相帮忙的规矩重新定了一遍。","resolution"),
      ],
      actions:[
        pin(null,"jianzhou","建州 · 上一站"),
        look("往西北移",[99,39,1.2],"西北 · 河西走廊西端"),
        pin("找到沙州","shazhou","沙州 · 今敦煌"),
        look("归义军治理",[95.4,39.97,1.95],"959年 · 沙州由曹氏归义军治理"),
        focus("显德六年","shazhou","book","文书用后周年号","沙州由曹氏归义军治理"),
        {type:"focus-clear",cue:"正月初三"},
      ],sources:[jianzhou,mogao,charter,reading],
    },
    {
      ...base,...camera("the-signatures",hexi,[95.5,40.02,1.4],"河西走廊西端 · 沙州"),
      phase:"action",when:"959年 · 农历正月初三",area:"沙州 · 女人社",
      heading:"社约最后，两位管事的人留下了名字",
      opening:"社是民间结成的团体。这里的女人社由女子组成，住处未详，人物标在沙州一带。",
      caption:"S.527 · 女人社规约的署押",
      sites:["shazhou"],
      storyStrip:record("959年 · 女人社规约 S.527",[
        step("女人社","book"),step("尼功德进","person","nun"),step("侯富子","person","organizer"),
      ]),
      spoken:[
        say("女人社，是由女子结成的民间团体。规约的末尾写着十五名成员。先看社官功德进。她是位比丘尼，也就是出家的女子，在社里有管事的职分。","context"),
        say("再看社长侯富子，她也参与主持社务。两人的名字后面都有画押，表示认下这份约定。纸上没写她们住在哪一条巷子，也没有留下两人的生平。","resolution"),
      ],
      actions:[
        pin(null,"shazhou","沙州 · 女社人活动区域"),
        strip("由女子结成",0,"从署押里辨认两位社务负责人。"),
        person("社官功德进","功德进","nun","比丘尼 · 社官"),
        strip("社官功德进",1,"社官尼功德进 · 名后有署押。"),
        person("社长侯富子","侯富子","organizer","女人社社长"),
        strip("社长侯富子",2,"社长侯富子 · 名后有署押。"),
      ],sources:[charter,reading],
    },
    {
      ...base,...localCamera("the-promise"),
      phase:"action",when:"959年 · 女人社条文",area:"沙州 · 女人社",
      heading:"新年重立规矩，先把遇到难处谁来帮说好",
      opening:"写本说新岁重订。何时初创、是否因哪一件难事而重订，文书没有交代。",
      caption:"S.527 · 规约写的是社员往后的责任",
      sites:["shazhou"],quote,
      storyStrip:record("959年 · 为什么再立社约",[
        step("新岁重订","pen"),step("遇难相救","house"),step("礼佛祈福","book"),
      ]),
      spoken:[
        say("纸上写明，是趁新年重订规矩。“再立”说明以前已有这个社，初建哪一年，纸上没有记。她们怎样说立约的用意？读一句原文。","context"),
        say(quote.text,"quote"),
        say("日常相处，年长的像姐姐，年少的像妹妹。正月还约好一起做功德，为父母祈福。等哪一家真遇到难处，规约里已有办法。","resolution"),
      ],
      actions:[
        pin(null,"shazhou","沙州 · 女人社立约地点未详"),
        strip("趁新年重订",0,"重订缘由见卷首，初建年未记。"),
        strip(quote.text,1,"日常相待如姊妹，遇到难事便扶持。"),
        original(quote,"日常相处"),
        strip("一起做功德",2,"正月同做功德，也为父母祈福。"),
      ],sources:[charter,reading],
    },
    {
      ...base,...localCamera("how-to-help"),
      phase:"action",when:"959年 · 规约的助丧条款",area:"沙州 · 女人社",
      heading:"有一家办丧事，其他社人按例分担",
      opening:"纸上规定每位社员要出的物资和需要到场做的事。保留旧量单位。",
      caption:"S.527 · 条文约定的每人分担量",
      sites:["shazhou"],
      storyStrip:record("959年规约 · 每位社人怎么帮",[
        step("油一合","jug"),step("白面一斤","bowl"),step("粟一斗","grain"),step("送殡","house"),
      ]),
      spoken:[
        say("有社员家里死了亲人，其他人各出一小份油，旧量叫一合，再各出一斤白面、一斗小米，帮丧家备饮食。","action"),
        say("如果去世的就是社员本人，大家照样出这些东西，还要一起送殡。丧家怎样招待，量力就行，丰俭都不罚。约定先写在纸上，办丧时谁来帮，就有了可照办的条目。","resolution"),
      ],
      actions:[
        pin(null,"shazhou","沙州 · 受助各户地址未详"),
        strip("各出一小份油",0,"每人油一合。"),
        strip("一斤白面",1,"每人白面一斤。"),
        strip("一斗小米",2,"每人粟一斗，供丧家备饮食。"),
        strip("一起送殡",3,"社员本人去世，社众还要送殡。"),
      ],sources:[charter,reading],
    },
    {
      ...base,...localCamera("the-other-group"),
      phase:"action",when:"961年 · 农历十一月二十日",area:"沙州 · 张友子家",
      heading:"两年后的另一张纸，记着一户真正办过的丧事",
      opening:"账簿与规约各有写本号。账簿所记是一次已经发生的助丧，两份写本没有证据连到同一社。",
      caption:"S.4472背 · 另一家社的聚赠账簿",
      sites:["shazhou"],
      storyStrip:record("961年账簿 · 另一家社 S.4472背",[
        step("张友子家","house","family"),step("列名送赠","pen","donor"),
      ],"ledger"),
      spoken:[
        say("地图仍在沙州。时间往后走两年，换看另一家社的账簿。辛酉年十一月二十日，张友子家的新妇去世。账首这么称呼她，没留下她本人的姓名。","context"),
        say("送东西来的是这一次参加聚赠的社人。研究引用的账目里，有一位写作慕容营田，和他的称呼列在一笔的是粟和饼。其余物资能核到合计，谁各自送了多少，还不能逐笔确认。","resolution"),
      ],
      actions:[
        pin("另一家社的账簿","shazhou","沙州 · 聚赠发生地约位","gift"),
        strip("张友子家的新妇",0,"丧户记作张友子家，新妇本人未记名。"),
        person("张友子家的新妇","张友子家","family","家中有人身故"),
        person("慕容营田","慕容营田","donor","账中列有粟、饼"),
        strip("列在一笔的是粟和饼",1,"现有转引将慕容营田与粟、饼列在一笔。"),
      ],sources:[hao,ledgerCatalogue,donor,donorEntry],
    },
    {
      ...base,...localCamera("food-and-fuel"),
      phase:"action",when:"961年 · 实收物资",area:"沙州 · 张友子家",
      heading:"送到张家的东西，账簿分项写了下来",
      opening:"以下是郝春文按账簿整理的合计。每项数量保留原来的单位。",
      caption:"S.4472背 · 实收合计，非每人分担量",
      sites:["shazhou"],
      storyStrip:record("961年账簿 · 丧家收到的物资",[
        step("粟3石4斗","grain"),step("油30合","jug"),step("褐布101丈","loom"),step("柴33束","clearing"),
      ],"ledger"),
      spoken:[
        say("按郝春文整理的账目，这家收到三石四斗小米，另外有八百四十枚饼。油一共三十合。前一张纸写每个人应出多少，这里算的是丧家实收多少。","action"),
        say("还有各种褐布，合计一百零一丈，另有三十三束柴。要备饭食，有人出粮，有人带来油和柴。布也从社人手里送过来，每样东西都在账上有了位置。","resolution"),
      ],
      actions:[
        pin(null,"shazhou","沙州 · 张友子家，地址未详","gift"),
        strip("三石四斗小米",0,"小米三石四斗 · 饼八百四十枚。"),
        strip("油一共三十合",1,"实收油三十合。"),
        strip("各种褐布",2,"各种褐布共一百零一丈。"),
        strip("三十三束柴",3,"实收柴三十三束。"),
      ],sources:[hao,ledgerCatalogue],
    },
    {
      ...base,...camera("the-paper-remains",continental,[94.66,40.11,2.09],"沙州 · 中原开封"),
      phase:"aftermath",when:"五代末 · 从沙州转向开封",area:"莫高窟 → 开封",
      heading:"一张约好怎么帮，一张记下帮了多少",
      opening:"两张写本各自回答一个问题。规约留下姓名和分工，账簿留下实际交付。",
      caption:"两份文书对读 · 下一站后周开封",
      sites:["shazhou","cave","kaifeng"],
      storyStrip:record("把两张纸分开读",[
        step("959规约","letter"),step("961账簿","book"),step("藏经洞","cave"),
      ],"dunhuang-review"),
      spoken:[
        say("把两张纸放在一起看，女人社先问，邻里哪家碰上变故，社人该如何帮忙。另一家社的账簿记下，后来真有人送粮、送油、送布和柴。那份由功德进和侯富子署押的规约，经莫高窟藏经洞保存下来，今天藏在大英图书馆。","memory"),
        say("再把地图向东拉回开封。仍从九五九年讲起，后周的柴荣那一年带兵往北。哪些关城交了出去，新边界留下了谁，下一篇接着看。","resolution"),
      ],
      actions:[
        pin(null,"shazhou","沙州 · 两种文书"),
        strip("女人社先问",0,"社约 · 谁该来、应当带些什么。"),
        strip("另一家社的账簿记下",1,"账簿 · 一次丧事真正收到的物资。"),
        pin("莫高窟藏经洞","cave","莫高窟第17窟 · 规约发现地"),
        strip("莫高窟藏经洞",2,"规约 S.527 · 今藏大英图书馆。"),
        look("向东拉回开封",[105.6,37.35,1.07],"同是959年 · 地图向东回到开封"),
        pin("柴荣","kaifeng","开封 · 后周京城"),
      ],relatedStories:[link(next,"柴荣北进")],sources:[charter,exhibit,hao,zhou],
    },
  ],{eraLabel:"五代 · 沙州归义军",shortLabels:true});
}
