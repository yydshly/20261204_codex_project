import {arrow,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";

export const luZuofuId="emotion-sent-lu-zuofu";
export const luZuofuTitle="卢作孚和宜昌大撤退";

const archive=["重庆市档案馆 · 民生公司、宜昌抢运和《非常时期客运救济办法》","https://jda.cq.gov.cn/web/article/web/content_1463121864266047488.html"];
const family=["卢国伦回忆父亲卢作孚及所引码头装运记录 · 新华网转载","https://www.xinhuanet.com/mil/2015-08/20/c_128148857.htm"];
const voices=["《我的见证》· 民生职员萧怀柱、张常武2005年口述，《文汇报》摘刊","https://whb-oss.oss-cn-shanghai.aliyuncs.com/zhuzhan/dushu/20190719/277951.html"];
const port=["宜昌市档案馆 · 峡江大转运的船工和码头工人","https://daj.yichang.gov.cn/content-62300-974932-1.html"];
const report=["人民网 · 分段运输和卢作孚对装卸现场的记述","https://cpc.people.com.cn/n/2013/0401/c87228-20979554.html"];
const wanzhou=["重庆市万州区人民政府 · 历史沿革，1935年四川省第九行政督察区","https://www.wz.gov.cn/zjwz/lsyg/202003/t20200331_6847589.html"];
const relics=["故宫博物院 · 文物西迁中路，汉口经宜昌入川的时间","https://www.dpm.org.cn/topic/move_south/move_west.html"];
const colleges=["清华大学校史馆 · 《长沙临时大学筹备委员会工作报告书》","https://xsg.tsinghua.edu.cn/info/1003/1326.htm"];
const memory=["央视网 · 汉口的陈怀民路","https://m.news.cntv.cn/2015/06/16/ARTI1434416437977897.shtml"];

const places={
  wuhan:place("武汉 · 汉口",[114.305,30.593],memory,"接上陈怀民篇，回到长江中游的武汉。图点只取城区。","right"),
  yichang:place("宜昌 · 三峡东口",[111.29,30.69],archive,"川江上的转运门户。取宜昌城区沿江一带，不据此推定某条船靠泊的位置。","right"),
  badong:place("巴东 · 湖北",[110.33,31.04],family,"有的器材先运到巴东卸下，岸线与县城今昔有变化。","right"),
  wushan:place("巫山 · 当时属四川",[109.88,31.08],wanzhou,"峡江沿岸可供中转的地点之一。按今河道附近标示大致方位。","right"),
  fengjie:place("奉节 · 当时属四川",[109.48,31.02],wanzhou,"曾是短程卸货地。位置只标奉节一带，不指认旧码头。","left"),
  wan:place("万县 · 今重庆万州",[108.38,30.81],wanzhou,"抗战时属四川。既有设备在这里换船，也是萧怀柱回忆中民风号这段旅程的终点。","left"),
  chongqing:place("重庆 · 长江上游",[106.55,29.553],archive,"很难反复装卸的笨重设备，从宜昌直运重庆。","left"),
  palace:place("北平故宫 · 今北京",[116.397,39.916],relics,"故宫文物西迁与高校南迁是不同的经历。下一篇回到北平，从这里看三所学校。","right"),
};
const camera=(id,bounds,start,compactStart)=>({regionalCamera:{id:"minsheng-"+id,bounds,start,compactStart}});
const river=camera("jiang",[104.86,27,116.1,33.62],[110.49,30.15,.94],[110.55,31.67,.73]);
const crossing=camera("chuan",[105.26,28.51,112.86,32.9],[109.11,30.31,.97],[109.03,31.37,.75]);
const reach=camera("xia",[107.49,29.42,112.14,32.31],[109.88,30.94,.98],[109.91,31.39,.78]);
const dock=camera("port",[110.26,30.04,112.24,31.39],[111.26,30.69,.96],[111.31,30.89,.74]);
const returnNorth=camera("north",[101.1,26,121.95,44.26],[111.86,34.91,.88],[112.15,38.9,.47]);
const base={map:"wartime-control",segment:0,mapLayout:"lu-zuofu",physical_map:true,prioritizeCityLabels:true,
  contextMap:{replaceTerritories:true,references:[]},
  characterArt:{src:"assets/tour/portraits/republic-yichang.svg",cellSize:96,columns:6,
    roles:["director","clerk","crew","porter","children","trainee"],caption:"图标只区分人物身份，不复原肖像、人数或具体站位。"}};
const pin=(cue,place,label,kind="port")=>({type:"city-control",cue,place,label,owner:"lu-"+kind});
const person=(cue,name,role,detail,until,site="yichang")=>({...character(cue,site,name,role,detail,until),compact:true});
const card=(cue,state,place="yichang",extra={})=>({type:"lu-zuofu-visual",cue,state,place,locate:false,panelHeight:148,...extra});
const water=(cue,from,to,direction,ms,until,tone="cargo",traveler="transport")=>({
  ...arrow(cue,[from,to],direction,"lu-"+tone,traveler,until),travelMs:ms,riverTrack:"Yangtze",water:true,channelClearance:15,
  compact:true,priorityLabel:true,directionOverall:true,travelerCount:1});
const portView={...base,...dock,area:"湖北 / 宜昌江边",sites:["yichang"],caption:"宜昌港约位 · 装运示意"};
const wharf=()=>pin(null,"yichang","宜昌 · 换船处");
const ledger=(cue,state)=>card(cue,state,"yichang",{material:"minsheng-transfer"});

export function luZuofuEpisode(quote){
  return episode(places,[
    {
      ...base,...river,phase:"opening",when:"1938年秋 · 武汉失守前后",area:"武汉 / 宜昌 / 重庆",
      heading:"人到了宜昌，为什么还得等下一条船",
      caption:"长江向西溯行 · 今河道示意",sites:["wuhan","yichang","chongqing"],
      opening:"接上汉口的陈怀民路。从武汉沿长江逆流向西，先找宜昌，再找更上游的重庆。船过宜昌，就要进三峡。",
      spoken:[
        say("上一站，我们停在汉口的陈怀民路。回到一九三八年秋天，从武汉沿长江往上游走，先到湖北宜昌。过了宜昌，船就要进三峡了。","context"),
        say("再往西，才是重庆。战事逼近，工厂要把机器搬到四川，学校要搬，许多家庭也在往内地逃。"),
        say("十月，武汉失守。下游的船把人和机器一批批送到宜昌。可接着往上游走，能过险滩的船一下就不够了。"),
      ],
      actions:[pin(null,"wuhan","武汉 · 汉口"),card("陈怀民路","autumn","wuhan"),
        water("从武汉","wuhan","yichang","逆流向西",3750,"再往西","people"),
        pin("湖北宜昌","yichang","宜昌 · 进峡"),card("三峡","gateway"),
        water("再往西","yichang","chongqing","穿过三峡",4200,"十月","people"),
        pin("重庆","chongqing","重庆","inland"),card("工厂","families","chongqing"),
        pin("武汉失守","wuhan","武汉 · 失守","warning"),card("武汉失守","arrive"),
        water("下游的船","wuhan","yichang","运抵宜昌",3600,"过险滩"),card("过险滩","bottleneck")],
      sources:[memory,archive,family,voices],
    },
    {
      ...portView,phase:"action",when:"1938年10月 · 码头与仓库",
      heading:"一个仓库装不下，连河滩也堆满了",
      opening:"民生公司职员张常武回忆，器材从港口仓库堆到了郊区的河滩。川江就要进入枯水期，江水也在往下落。",
      spoken:[
        say("把地图放大到宜昌江边。民生公司的职员张常武记得，仓库已经装满了。器材从码头堆到沿江大道，有的干脆堆到了郊外的河滩上。"),
        say("从宜昌到重庆，船要走一段川江。水急，险滩多。到了枯水期，水浅下去，大船就开不过去了。留给他们的时间，只有四十来天。"),
      ],
      actions:[wharf(),card("宜昌江边","store"),person("张常武","张常武","clerk","民生职员","川江"),
        card("沿江大道","beach"),card("川江","rapids"),card("枯水期","shallow"),card("四十来天","limit")],
      sources:[voices,archive,port],
    },
    {
      ...portView,phase:"action",when:"1938年10月 · 谁来调船",heading:"东西先从江边往后挪",
      opening:"卢作孚既是民生公司总经理，也担任交通部次长。先听民生公司的宗旨，再看他怎样腾出江滩、安排每天的船。",
      spoken:[
        say("来主持抢运的卢作孚，是民生公司的总经理，当时还担任交通部次长。他办的这家公司，有这样一句宗旨。"),
        say(quote.text,"quote"),
        say("这一回，民生、招商局、三北几家的船一起上。各家工厂都急着先走。卢作孚却让大家把货往后挪，把江边空出来，给抬机器的工人让路。"),
        say("各家再把东西按轻重缓急列成清单。哪一件装哪一条船，照着每天的计划来。"),
      ],
      actions:[wharf(),card("抢运","dispatch"),person("卢作孚","卢作孚","director","民生总经理"),
        card(quote.text,"motto","yichang",{text:quote.text}),card("招商局","companies"),card("往后挪","clear"),
        ledger("清单","list")],
      sources:[archive,family,report,voices],
    },
    {
      ...base,...crossing,phase:"action",when:"调船 · 直达和中转",area:"宜昌 / 万县 / 重庆",
      heading:"往返至少六天，能不能早点把船调回来",
      caption:"从右往左是上游 · 沿今江道示意",sites:["yichang","wan","chongqing"],
      opening:"按卢作孚的回忆，直达重庆，上行至少四天，返程至少两天。把不必直达的货先卸在中途，船就能更早回来。",
      spoken:[
        say("按卢作孚后来的回忆，船从宜昌顶着水走到重庆，至少四天。再顺流开回宜昌，至少两天。要是条条船都跑完全程，岸上的人等得起吗？"),
        say("他把货分开。最难装卸的大机器，尽量一次送到重庆，免得反复搬。轻一些的，先送到万县，也就是今天重庆的万州，换船再往上游走。"),
      ],
      actions:[wharf(),pin("走到重庆","chongqing","重庆","inland"),
        water("从宜昌","yichang","chongqing","上水 ≥ 4天",2700,"再顺流"),
        card("顶着水","up"),card("再顺流","down","chongqing"),
        water("再顺流","chongqing","yichang","下水 ≥ 2天",2350,"条条船","back"),
        card("条条船","six"),ledger("大机器","direct"),
        water("大机器","yichang","chongqing","重件直达",3750,"轻一些"),
        pin("轻一些","wan","万县 · 今万州","transfer"),card("轻一些","relay","wan"),
        water("轻一些","yichang","wan","先到万县",3250,"换船再"),
        water("换船再","wan","chongqing","换船续运",1850,undefined,"people")],
      sources:[archive,family,wanzhou],
    },
    {
      ...base,...reach,phase:"action",when:"峡江 · 短程周转",area:"巴东 / 巫山 / 奉节",
      heading:"这几处能卸货，不用每一站都停",
      caption:"几处可选的中转地 · 非固定停靠表",sites:["yichang","badong","wushan","fengjie"],
      opening:"不同批次、不同船只的卸货地点有别。这里按长江从下游向上游指认几处中转地，举一段短程折返的例子。",
      spoken:[
        say("还有些器材，只要先撤出宜昌，就能卸下等下一趟船。沿江往上找，湖北有巴东。再往西，有当时四川的巫山、奉节。这几处都能中转。"),
        say("比方说，一条船到了巴东就卸货，它就能早些掉头，回宜昌再接一趟。水浅的地方，派船底入水浅的船。滩急的地方，派马力大的船。木船也来帮着运。"),
      ],
      actions:[wharf(),ledger("器材","options"),pin("巴东","badong","巴东","transfer"),card("巴东","badong","badong"),
        pin("巫山","wushan","巫山","transfer"),pin("奉节","fengjie","奉节","transfer"),card("奉节","ports","fengjie"),
        water("比方说","yichang","badong","就近卸货",2440,"掉头"),
        card("掉头","shuttle","badong"),water("掉头","badong","yichang","折回宜昌",2160,"水浅的地方","back"),
        card("水浅的地方","draft"),card("滩急","power"),card("木船","wood")],
      sources:[family,archive,voices,wanzhou],
    },
    {
      ...portView,phase:"action",when:"宜昌港 · 白天走船，夜里装卸",heading:"船还没靠岸，下一船的货已在水上等着",
      caption:"据装卸记述分步示意 · 非码头复原",
      opening:"船员先开舱，岸上先备货。拖船把装好器材的驳船送到轮船旁，就能起吊。江上白天行船，码头夜里也不停。",
      spoken:[
        say("再回宜昌。那时船过险滩，得趁着白天。夜里，就得赶着把货装好。"),
        say("听卢作孚回忆，下午有轮船回来，还没靠岸，船员已经打开舱盖，起重机的长臂也举起来了。码头工人几个人、几十个人一队，喊着号子抬机器。"),
        say("有的器材已经装上了驳船，就是挨着大船转运货物的船。轮船一停稳，拖船就把驳船拉到旁边，起重工把重件吊进船舱。两岸的灯，亮了一夜。"),
        say("张常武还记得，空袭中，有船工和搬运工受了重伤，也有人没能活下来。"),
      ],
      actions:[wharf(),card("再回宜昌","shift"),person("船员","船员","crew","开舱备吊","码头工人"),card("打开舱盖","open"),
        person("码头工人","码头工人","porter","合力抬运","张常武"),card("码头工人","carry"),
        card("装上了驳船","barge"),card("拖船","alongside"),card("起重工","lift"),card("两岸的灯","lights"),
        person("张常武","张常武","clerk","亲历者口述"),card("空袭中","workers")],
      sources:[family,voices,report,port],
    },
    {
      ...portView,phase:"action",when:"候船 · 难民和旅客",heading:"等船的人，船票怎么买，晚上住哪儿",
      caption:"客运办法与家属回忆 · 分开讲述",
      opening:"客运救济办法讲的是普通人怎样等船、买票。另有一船孩子出发的情景，见于卢作孚儿子卢国伦的记述。",
      spoken:[
        say("岸上的人也得等。拖家带口逃出来，票买不起怎么办？轮不到自己上船，夜里又住在哪儿？"),
        say("重庆市档案馆的资料里，有民生公司的《非常时期客运救济办法》。买票看先来后到，票价降下来，还增设了水上旅馆，安顿等船的旅客。"),
        say("卢作孚的儿子卢国伦，记下了一船逃难的孩子。开船前，父亲嘱咐船长照看好孩子们。船开了，孩子们站在船边，朝码头上的人鞠躬，唱起抗战歌曲。"),
      ],
      actions:[wharf(),card("岸上","waiting"),card("客运救济办法","aid"),card("先来后到","tickets"),card("水上旅馆","hotel"),
        person("卢国伦","卢作孚","director","儿子记述","船开了"),card("一船逃难","children"),
        person("船开了","孩子们","children","向岸上鞠躬"),card("鞠躬","farewell")],
      sources:[archive,family],
    },
    {
      ...base,...crossing,phase:"resolution",when:"从宜昌撤出 · 约四十天",area:"宜昌 / 川江",
      heading:"人已离港，还有器材在等船",
      caption:"数字据重庆市档案馆 · 指撤离宜昌",sites:["yichang","wan","chongqing"],
      opening:"这里数的是当时滞留在宜昌的待运人员，不含整个抗战期间的难民。货物从宜昌运走以后，有些还要在上游转船。",
      spoken:[
        say("照重庆市档案馆的记载，四十天后，滞留在宜昌等着走的三万多人，都已经运走了。这时，物资才运走三分之二。","resolution"),
        say("剩下的又抢运了一阵，才撤出宜昌。可离开码头，离安顿下来，还有多远？有一位跟着家属一起走的年轻人，记得自己上船的那个晚上。","resolution"),
      ],
      actions:[wharf(),card("档案馆","tally"),card("三万多","departed"),card("三分之二","freight"),
        card("剩下的","later"),card("年轻人","lastNight")],
      sources:[archive,family,voices],
    },
    {
      ...portView,phase:"aftermath",when:"萧怀柱口述 · 夜里登船",heading:"水退了，要先坐小船去找大船",
      caption:"萧怀柱口述 · 换船过程示意",opening:"萧怀柱是民生公司练习生，分在宜昌船务处。他回忆，水浅时接人的民风号停在江中，工作人员用小船分批接人。",
      spoken:[
        say("他叫萧怀柱，考进民生公司当练习生，分在宜昌船务处。据他回忆，等到他们这些人撤的时候，江水已经浅了。","memory"),
        say("那一晚，他跟民生公司的家属一起走。来接他们的民风号，已经靠不了岸，只能停在江中。工作人员用小船，一批一批把人送上大船。","memory"),
        say("萧怀柱记得，刚来宜昌那晚，码头灯火通明。等到这回开船，他回头再看，岸上连灯光也看不见了。","memory"),
      ],
      actions:[wharf(),person("萧怀柱","萧怀柱","trainee","船务处练习生"),card("萧怀柱","trainee"),
        card("民风号","steamer"),card("小船","tender"),card("刚来宜昌","before"),card("回头再看","quiet")],
      sources:[voices,archive],
    },
    {
      ...base,...reach,phase:"aftermath",when:"民风号 · 萧怀柱一行",area:"宜昌 / 三峡 / 万县",
      heading:"两天后，他们到了四川万县",caption:"一行人的经历 · 不推定途中停靠",sites:["yichang","wan"],
      opening:"按萧怀柱本人的口述，从宜昌登船到万县只标首尾。两天是他这一次的经历，不能当作所有人的船期。",
      spoken:[
        say("跟着民风号，从宜昌往西，穿过三峡。萧怀柱说，两天以后，他们平安抵达万县。找到今天的重庆万州，就找到了他们当年抵达的地方。那时候，这里已经是四川了。","memory"),
        say("他在万县等公司的新差事，又碰上了一次日机轰炸。船把人送出了宜昌，空袭还没有离开他们。","memory"),
      ],
      actions:[wharf(),card("民风号","sail"),water("从宜昌","yichang","wan","民风号入川",4600,"空袭","people"),
        pin("两天以后","wan","万县 · 今万州","inland"),card("两天以后","land","wan"),
        person("抵达万县","萧怀柱","trainee","等候派工",undefined,"wan"),card("四川","province","wan"),card("轰炸","shelter","wan")],
      sources:[voices,wanzhou,family],
    },
    {
      ...base,...returnNorth,phase:"aftermath",when:"战时后方 · 下一篇回到1937年",area:"重庆 / 宜昌 / 北平",
      heading:"机器进了工厂，学生到哪里上课",caption:"回看另一场迁移 · 非同批客货",sites:["chongqing","yichang","palace"],
      opening:"抢运来的设备在四川重新开工。更早途经宜昌的还有故宫文物。下一篇，回到北平，接着看三所大学怎样迁校。",
      spoken:[
        say("再看那些机器。运到后方的设备，在重庆周围和四川各地，帮着工厂重新开工，生产军民需要的东西。","memory"),
        say("还记得故宫南迁的文物吗？其中一批也在宜昌换过船。早在这场秋天的抢运之前，它们就已经到了重庆。","memory"),
        say("机器要进厂，书要有地方放，跟着学校离开家的人，又去哪里上课？下一篇，把时间拨回一九三七年，从北平讲起。","transition"),
      ],
      actions:[pin(null,"chongqing","重庆 · 后方","inland"),card("那些机器","workshop","chongqing"),
        pin("宜昌","yichang","宜昌 · 转运"),card("文物","cases"),card("学校","college","chongqing"),
        pin("一九三七年","palace","北平 · 今北京","transfer"),card("北平","next","palace")],
      sources:[archive,relics,colleges],relatedStories:[link("emotion-v3-xinan-lianda","西南联大")],
    },
  ],{eraLabel:"民国 · 宜昌大撤退",shortLabels:true});
}
