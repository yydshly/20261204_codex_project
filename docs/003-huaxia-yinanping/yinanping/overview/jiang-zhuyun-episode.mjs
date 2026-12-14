import {arrow,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";

export const jiangZhuyunId = "emotion-v4-jiang-zhuyun";
export const jiangZhuyunTitle = "信出了歌乐山 · 江竹筠与托孤家书";

const ganyu = ["赣榆区人民政府 · 城头镇中青墩村和董力生故居","https://www.ganyu.gov.cn/gyqzf/gzdt/content/015a4dd1-c5ba-498a-b11b-79f2cb773037.html"];
const archive = ["重庆市档案馆 · 追寻江竹筠烈士的革命足迹","https://jda.cq.gov.cn/web/article/web/content_1461773373587075072.html"];
const school = ["四川大学 · 江姐纪念馆与江志炜学籍原件","https://www.scu.edu.cn/info/1202/12823.htm"];
const east = ["重庆市民政局 · 彭咏梧与下川东工作","https://mzj.cq.gov.cn/sy_218/bmdt/mzyw/202403/t20240306_13001070.html"];
const together = ["重庆市退役军人事务局 · 李青林与江竹筠同由万县押往重庆","https://tyjrswj.cq.gov.cn/martyrs_memorial/ylfc_2022/ylsj_2022/202009/t20200927_7919728.html"];
const steamer = ["重庆市地方志办公室 · 雷震与万县被捕人员的转押","https://dfz.cq.gov.cn/zqlswh/rwby_417819/202312/t20231222_12735578.html"];
const letter = ["新华社 · 狱中托孤信书影、释文与落款","https://www.xinhuanet.com/2023-11/27/c_1129995271.htm"];
const catalog = ["重庆中国三峡博物馆 · 江竹筠狱中托孤信馆藏","https://www.3gmuseum.cn/web/article/1430011797078773760/web/content_1430011797078773760.html"];
const kin = ["四川大学图书馆江姐数据库 · 谭正伦抚养彭云的记述","https://libservice.scu.edu.cn/jiangjie/nodej/41623"];
const son = ["《人民文摘》· 彭云回忆谭正伦的照顾与自己上学","https://paper.people.com.cn/rmwz/html/2009-09/01/content_386381.htm"];
const memorial = ["重庆红岩革命历史博物馆 · 电台岚垭、重庆解放及后来记录","https://www.hongyanmuseum.cn/web/article/1435981996109537280/web/content_1435981996109537280.html"];
const history = ["重庆红岩革命历史博物馆 · 军统重庆集中营史实","https://www.hongyanmuseum.cn/web/article/1435982264675016704/web/content_1435982264675016704.html"];
const prisonMap = ["© OpenStreetMap 贡献者 · 渣滓洞看守所旧址（ODbL）","https://www.openstreetmap.org/way/734137015"];
const memorialSite = ["检察机关报道 · 电台岚垭烈士殉难处与旧址保护","https://tzyygx.jsjc.gov.cn/zt/jcgsf/202408/t20240828_1098855.shtml"];
const versions = ["《重庆日报》· 将家书日期记为8月27日的后来报道","https://epaper.cqrb.cn/cqrb/2021-10/25/005/cqrb20211025005.pdf#page=1"];
const media = ["中央纪委国家监委网站 · 三峡博物馆藏信、《红岩》及影视传播","https://v.ccdi.gov.cn/2022/03/04/VIDEZhg6KUfiLoOr244tsTVJ220304.shtml"];
const abing = ["中国艺术研究院艺术与文献馆 · 1950年9月阿炳六首钢丝录音","https://lib.zgysyjy.org.cn/ting_detail/598530.html"];

const places = {
  ganyu:place("赣榆 · 中青墩村",[118.98785,34.88448],ganyu,"上一回董力生的家乡。","right"),
  chongqing:place("重庆主城 · 长江与嘉陵江会合处",[106.5754,29.5657],archive,"重庆城中心以两江会合处作方位参照；不标家属住址或交信地点。","right"),
  chengdu:place("成都 · 四川大学",[104.0813,30.6334],school,"取今日四川大学望江校区及江姐纪念馆一带定位。","left"),
  fengjie:place("奉节 · 下川东",[109.462,31.018],east,"用奉节地区定位彭咏梧与江竹筠工作的下川东，不指作某一次战斗的地点。","right"),
  wanxian:place("万县 · 今重庆万州",[108.407,30.812],steamer,"取万县城区的区域位。地图不指认具体被捕地点、码头或船的停靠记录。","right"),
  prison:place("渣滓洞 · 被关押与写信处",[106.4298,29.5885],prisonMap,"用今日看守所旧址定位。例如牢房陈列与信的落款资料分开。","left"),
  lan:{...place("电台岚垭 · 歌乐山区域约位",[106.419,29.582],memorialSite,"只在歌乐山范围内提示电台岚垭。区域标记用于导览定位，确切点依纪念地的实地导示。","left"),
    extent:[106.401,29.565,106.437,29.599]},
  family:place("重庆城内 · 家属所在区域",[106.553,29.555],kin,"只标城内的区域位置。传信过程不复原城内路线。","right"),
  museum:place("重庆中国三峡博物馆",[106.5499,29.5633],catalog,"托孤信的现存馆藏机构。","right"),
  wuxi:place("无锡 · 下一篇录音地",[120.3,31.574],abing,"地图指向1950年采录阿炳音乐的无锡城区。","right"),
};
const lens=(id,bounds,start,compactStart)=>({regionalCamera:{id:"jiang-letter-"+id,bounds,start,compactStart}});
const arrival=lens("ganyu-to-chongqing",[102.4,25.7,122.6,38.9],[112.25,31.9,.91],[112.0,35.19,.74]);
const schoolView=lens("chengdu-chongqing",[102.6,28.4,108.3,32.2],[105.23,30.34,1.02],[105.37,30.99,.82]);
const river=lens("east-sichuan",[105.15,28.6,110.17,32.25],[107.5,30.36,1.04],[107.56,31.02,.78]);
const city=lens("chongqing",[106.347,29.484,106.652,29.668],[106.501,29.573,.98],[106.502,29.608,.76]);
const mountain=lens("geleshan",[106.372,29.548,106.498,29.638],[106.431,29.583,.98],[106.432,29.599,.80]);
const handoff=lens("wuxi",[104,26.2,122.4,34.6],[113.33,30.58,.95],[113.06,33.04,.74]);
const base={
  map:"civil-war-advance",segment:0,mapLayout:"jiang-letter",physical_map:true,prioritizeCityLabels:true,
  contextMap:{replaceTerritories:true,references:[]},
  characterArt:{src:"assets/tour/portraits/republic-jiang-zhuyun.svg",cellSize:96,columns:8,
    roles:["jiang","peng","li","zeng","tan","sister","son","editor"],
    caption:"人物头像为身份示意。转押只示大方向，信件由谁传递另用图卡标出。",
  },
};
const pin=(cue,place,label,owner="place")=>({type:"city-control",cue,place,label,owner:"jiang-"+owner});
const person=(cue,place,name,role,detail,until)=>({
  ...character(cue,place,name,role,detail,until),compact:true,
  cardWidth:Math.max(131,58+name.length*14,56+detail.length*11),
});
const panel=(cue,state,place,extra={})=>({type:"jiang-letter-visual",cue,state,place,locate:false,
  panelHeight:extra.material?174:state==="family-chain"?155:148,...extra});
const camera=(cue,view,compactView,guidance)=>({type:"guidance",cue,view,compactView,guidance});
const route=(cue,from,to,label,tone,traveler=null)=>({
  ...arrow(cue,[from,to],label,"jiang-"+tone,traveler),compact:true,priorityLabel:true,directionOverall:true,
});
const letterBeat="jiang-zhuyun-letter";

export function jiangZhuyunEpisode(quote){
  return episode(places,[
    {
      ...base,...arrival,phase:"opening",when:"1949年 · 从苏北转向西南",area:"赣榆 / 重庆",
      heading:"从一辆留下来的车，接到一封从监狱传出来的信",
      caption:"赣榆至重庆 · 导览视线转场",sites:["ganyu","chongqing"],
      opening:"地图从苏北拉到长江与嘉陵江会合处。重庆是个城市，歌乐山在主城西面。",
      spoken:[
        say("上一回在赣榆，那辆独轮车留下了用车人的名字。现在把时间拨回一九四九年，地图往西南走，到长江和嘉陵江会合的重庆。","context"),
        say("重庆城西的歌乐山一带，有当时关押政治犯的渣滓洞。有人从那里送出一封信，惦记着还在城里长大的孩子。写信的人叫江竹筠。"),
      ],
      actions:[
        pin(null,"ganyu","赣榆 · 上一回"),panel(null,"cart","ganyu"),
        camera("往西南走",[106.1,29.64,1.03],[106.2,32.78,.81],"从海边向西南，落到长江与嘉陵江边的重庆。"),
        pin("会合的重庆","chongqing","重庆 · 两江会合","focus"),panel("会合的重庆","rivers","chongqing"),
        panel("送出一封信","first-letter","chongqing"),
      ],sources:[ganyu,history,letter],
    },
    {
      ...base,...schoolView,phase:"opening",when:"1944—1946年 · 在成都读书",area:"成都 / 重庆",
      heading:"“江竹筠”和入学表上的“江志炜”是同一个人",
      caption:"川大学籍与今天的纪念馆 · 分开标示",sites:["chengdu","chongqing"],
      opening:"成都在重庆西北。四川大学留存她用另外一个姓名填写的学籍。",
      spoken:[
        say("先倒回她还在读书的时候。江竹筠已经在重庆参加地下工作。一九四四年，她用江志炜这个名字到成都的四川大学读书。"),
        say("今天还能查到她亲手填过的入学登记表。纸上写的是一个学生的名字。后来，她回到重庆，又与同事一起做地下工作。"),
      ],
      actions:[
        pin(null,"chongqing","重庆 · 地下工作"),
        pin("到成都的四川大学","chengdu","成都 · 四川大学","focus"),
        person("江志炜","chengdu","江竹筠","jiang","以江志炜姓名入学","回到重庆"),
        panel("江志炜","school","chengdu"),panel("入学登记表","registration","chengdu"),
        pin("回到重庆","chongqing","重庆 · 回来工作","focus"),
        route("回到重庆","chengdu","chongqing","成都至重庆 · 方位","work"),
        panel("回到重庆","work","chongqing"),
      ],sources:[archive,school],
    },
    {
      ...base,...river,phase:"action",when:"1947年秋至1948年初",area:"重庆 / 下川东",
      heading:"夫妇去下川东，谭正伦在重庆照料彭云",
      caption:"重庆向长江下游 · 只标下川东方位",sites:["chongqing","wanxian","fengjie"],
      opening:"长江下游是下川东。图上分清去那里工作的夫妇、留在重庆的孩子。",
      spoken:[
        say("一九四七年秋，江竹筠和丈夫彭咏梧到下川东开展工作。沿长江往东，是万县和奉节。孩子彭云还小，留在重庆，由彭咏梧的原配妻子谭正伦照顾。"),
        say("到一九四八年初，彭咏梧在下川东牺牲。江竹筠回重庆见过彭云，后来又继续做联络工作。照料孩子的担子，仍由谭正伦和家里人扛着。"),
      ],
      actions:[
        pin(null,"chongqing","重庆 · 彭云留在城里"),
        pin("沿长江往东","wanxian","万县 · 沿江向东"),
        pin("万县和奉节","fengjie","奉节 · 下川东","focus"),
        route("沿长江往东","chongqing","fengjie","向东 · 下川东方向","work"),
        person("丈夫彭咏梧","fengjie","彭咏梧","peng","与江竹筠赴下川东","孩子彭云"),
        panel("到下川东","east","fengjie"),
        person("谭正伦照顾","chongqing","谭正伦","sister","在重庆照顾年幼的彭云","彭咏梧在"),
        panel("谭正伦照顾","child","chongqing"),panel("下川东牺牲","peng","fengjie"),
        person("回重庆见过","chongqing","江竹筠","jiang","回重庆看望孩子"),
        panel("回重庆见过","home","chongqing"),
      ],sources:[east,archive,kin,media],
    },
    {
      ...base,...river,phase:"action",when:"1948年6月 · 万县至重庆",area:"万县 / 长江 / 重庆歌乐山",
      heading:"在万县被捕，江竹筠和李青林一同被押往重庆",
      caption:"万县至重庆 · 溯长江而上，路线示意",sites:["wanxian","chongqing","prison"],
      opening:"万县就是今天的万州。从万县向西上溯到重庆，转押后关在渣滓洞。",
      spoken:[
        say("一九四八年六月十四日，江竹筠在万县被捕。后来同批转押的有万县县委副书记李青林。地方档案记载，被捕的一批人被押上船，从万县逆江送到重庆。"),
        say("押到重庆后，江竹筠和李青林等人被关进渣滓洞。平常能同家里往来已经做不到。能带出消息的机会很少，要有人愿意接手。"),
      ],
      actions:[
        pin(null,"wanxian","万县 · 今万州","focus"),
        person("在万县被捕","wanxian","江竹筠","jiang","在万县被捕","县委副书记"),
        person("县委副书记","wanxian","李青林","li","万县县委副书记，后来同被关押","从万县逆江"),
        panel("县委副书记","li","wanxian"),
        pin("从万县逆江","chongqing","重庆城 · 转押到这里"),
        {...route("从万县逆江","wanxian","chongqing","向西逆江 · 水路走向","custody","boat"),riverTrack:"Yangtze"},
        panel("从万县逆江","boat","wanxian"),
        pin("关进渣滓洞","prison","重庆歌乐山 · 渣滓洞","focus"),panel("关进渣滓洞","cell","prison"),
        person("关进渣滓洞","prison","江竹筠","jiang","关押在渣滓洞"),panel("能带出消息","limited","prison"),
      ],sources:[archive,together,steamer,history],
    },
    {
      ...base,...city,phase:"action",when:"1949年8月 · 渣滓洞",area:"歌乐山渣滓洞 / 城里谭家",
      heading:"信写给竹安弟，谈的是云儿将来跟谁生活",
      caption:"家书按落款 · 8月26日",sites:["prison","family"],
      opening:"谭竹安是谭正伦的弟弟。原信落款8月26日，后来也有报道记作8月27日。",
      spoken:[
        say("家书的落款是八月二十六日。江竹筠写给谭竹安，也就是谭正伦的弟弟。按馆方记述，狱里缺笔墨，她用竹签和棉灰配出的墨水写。"),
        say("信里说，如果谭正伦还在重庆，彭云就可以不必送托儿所。她还问怎样养孩子，交代生活俭省，盼着很快能见面。信里有一句托付。"),
        say(quote.text,"quote"),
      ],
      actions:[
        pin(null,"prison","渣滓洞 · 写信处","focus"),
        person(null,"prison","江竹筠","jiang","托信给在重庆城内的亲友","如果谭正伦"),
        panel("八月二十六日","letter-photo","prison",{material:letterBeat}),
        pin("谭正伦的弟弟","family","重庆城内 · 谭家一带"),
        panel("棉灰","ink","prison"),
        person("如果谭正伦","family","谭正伦","sister","信里称幺姐，已照顾彭云","信里有一句"),
        panel("不必送托儿所","cost","family"),
        panel(quote.text,"quote","prison",{text:quote.text}),
      ],sources:[letter,versions,catalog,kin],
    },
    {
      ...base,...city,phase:"action",when:"1949年 · 从狱中带出家书",area:"渣滓洞 / 重庆城内",
      heading:"曾紫霞把纸带出，谭竹安把它保存下来",
      caption:"传递链示意 · 城内交信点未详",sites:["prison","family"],
      opening:"依新华社与馆方资料交代传递的人。城里接信的位置未详。",
      spoken:[
        say("写好以后，这张纸得先离开监狱。按新华社的采访记录，难友曾紫霞出狱时把信带了出来，后来交给谭竹安。在哪里交到手里，材料没有交代。"),
        say("写信的是江竹筠，带出的是曾紫霞，收信和保管的是谭竹安。信里牵挂的彭云，仍由谭正伦照看。"),
      ],
      actions:[
        pin(null,"prison","渣滓洞 · 信从这里出去","focus"),
        panel("得先离开监狱","fold","prison"),
        person("难友曾紫霞","prison","曾紫霞","zeng","出狱时带出了家书","后来交给"),
        panel("把信带了出来","pass","prison"),
        pin("后来交给","family","城内 · 交信点未详","focus"),
        person("后来交给","family","谭竹安","tan","收信并保存家书","仍由谭正伦"),
        panel("后来交给","received","family"),
        panel("收信和保管","family-chain","family"),
      ],sources:[letter,catalog,media,kin],
    },
    {
      ...base,...mountain,phase:"resolution",when:"1949年11月14日 · 重庆仍在国民党军控制下",area:"渣滓洞 / 歌乐山电台岚垭",
      heading:"写信地点和遇害地点在歌乐山的不同位置",
      caption:"据红岩旧址资料 · 两地只作方位对照",sites:["prison","lan"],
      opening:"用地图分别定位关押、写信处和遇难地。押往电台岚垭的细路没有复原。",
      spoken:[
        say("一九四九年十一月十四日，重庆还没有解放。江竹筠被从监狱带走。她和从万县一同被押来的李青林，都在歌乐山电台岚垭遇害。","resolution"),
        say("渣滓洞是关押和写信的地方。现在地图标出的电台岚垭，是两人遇害的地方。江竹筠没能等到再看见彭云。"),
      ],
      actions:[
        pin(null,"prison","渣滓洞 · 关押和写信"),
        panel("十一月十四日","nov14","prison"),
        person("李青林","lan","李青林","li","和江竹筠同日遇难","电台岚垭"),
        {...pin("电台岚垭","lan","歌乐山区域 · 岚垭确址未标","focus"),symbol:"region"},
        panel("电台岚垭","sites","lan"),
        panel("没能等到","absence","lan"),
      ],sources:[letter,history,memorialSite,together],
    },
    {
      ...base,...city,phase:"aftermath",when:"1949年11月底以后",area:"重庆 / 歌乐山 / 谭家",
      heading:"谭正伦带着彭云去找，孩子后来由她养大",
      caption:"重庆解放日期、寻人记述与家属回忆",sites:["family","prison"],
      opening:"重庆11月30日解放。家属寻找经过见后来记述，具体沿哪些街巷未详。",
      spoken:[
        say("十一月三十日，重庆解放。后来记述里，谭正伦听说有人从牢里逃出来，背着彭云到处找，盼江竹筠也能回来。她没找到。"),
        say("彭云在她的照料下长大，在重庆读完中学。成年后他回忆自己称谭正伦为大妈。留在渣滓洞外面的人，帮那封信里的孩子继续过日子。","memory"),
      ],
      actions:[
        pin(null,"prison","歌乐山 · 牢房旧址"),
        pin("重庆解放","family","重庆城内 · 家属所在区域","focus"),
        panel("重庆解放","nov30","family"),
        person("谭正伦听说","family","谭正伦","sister","带着彭云寻找江竹筠","在她的照料下"),
        panel("背着彭云","search","family"),
        person("在她的照料下","family","彭云","son","在重庆长大并读书"),
        panel("读完中学","grow","family"),
      ],sources:[memorial,kin,son],
    },
    {
      ...base,...city,phase:"aftermath",when:"后来 · 家书收藏与作品流传",area:"重庆中国三峡博物馆 / 成都四川大学",
      heading:"家书被交给博物馆，学籍被学校保留下来",
      caption:"馆藏、学籍、文学和电影分开看",sites:["museum","prison"],
      opening:"原信由三峡博物馆收藏。后来的小说、电影和歌剧另列为创作。",
      spoken:[
        say("谭竹安保存了信，后来把它捐给重庆市博物馆，也就是今天的重庆中国三峡博物馆。四川大学保存的入学档案，则还能让人看到多年以前的江志炜。","memory"),
        say("脱险者后来把狱中经历写进小说《红岩》。电影《烈火中永生》和歌剧《江姐》又让更多人认识这个人物。信上那几句托付，仍可以从书影和释文读起。"),
      ],
      actions:[
        pin(null,"museum","重庆中国三峡博物馆","focus"),
        person("谭竹安保存","museum","谭竹安","tan","保存并捐出家书","入学档案"),panel("重庆中国三峡博物馆","archive","museum"),
        panel("入学档案","registration","museum"),panel("小说《红岩》","books","museum"),
        panel("电影《烈火中永生》","adaptation","museum"),
        panel("书影和释文","letter-photo","prison",{material:letterBeat}),
      ],sources:[catalog,media,school,letter],
    },
    {
      ...base,...handoff,phase:"aftermath",when:"下一篇 · 1950年9月",area:"重庆 / 江苏无锡",
      heading:"从一封留下的信，转到六首留下的曲子",
      caption:"重庆至无锡 · 导览视线转场",sites:["chongqing","wuxi"],
      opening:"从重庆沿长江向东转到无锡。下一篇从阿炳借来的琴和钢丝录音讲起。",
      spoken:[
        say("这封信是几个人接过手才留下来的。往后一年，地图向东走，到江苏无锡。","memory"),
        say("那里也有人忙着留下一样东西。阿炳借来琴，音乐研究者带来录音机，录下他亲手拉、亲手弹的六首曲子。","transition"),
      ],
      actions:[
        pin(null,"chongqing","重庆 · 上一回"),panel(null,"first-letter","chongqing"),
        camera("地图向东走",[119.89,31.25,1.06],[119.61,33.09,.82],"从长江上游转到江苏无锡。"),
        pin("到江苏无锡","wuxi","无锡 · 下一篇","focus"),
        panel("阿炳借来琴","next","wuxi"),
      ],sources:[catalog,abing],relatedStories:[link("emotion-ed-abing","阿炳与留下的六首录音")],
    },
  ],{eraLabel:"民国 · 重庆",shortLabels:true});
}
