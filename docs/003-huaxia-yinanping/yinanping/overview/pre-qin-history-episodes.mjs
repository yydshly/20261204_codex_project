import {arrow,callout,episode,focus,link,original,place,point,say} from "./pre-qin-episode-tools.mjs";

const shiji = (title,volume) => ["《史记·"+title+"》","https://zh.wikisource.org/wiki/史記/卷"+volume];
const zhaoCity = ["河北省文物局 · 邯郸赵王城","https://wenwu.hebei.gov.cn/system/2023/09/26/030253467.shtml"];
const weiCity = ["河南博物院 · 开封城下城","https://www.chnmus.net/hdzt/2014-12/29/content_209794.htm"];
const mianchiSite = ["渑池县人民政府 · 历史沿革","https://www.mianchi.gov.cn/33103/617042592/1923523.html"];
const chuCity = ["湖北省文化和旅游厅 · 荆州纪南城","https://wlt.hubei.gov.cn/bmdt/ztzl/zshb/201912/t20191226_1799529.shtml"];
const dragonBoat = ["中国非物质文化遗产网 · 汨罗江畔端午习俗","https://www.ihchina.cn/project_details/14916.html"];
const tongjian = ["《资治通鉴·周纪五》","https://zh.wikisource.org/zh-hans/資治通鑑/卷005"];
const atlas = ["中国疆域变迁 · 战国列国年例","../geography/index.html"];
const yearMap = "约前250年列国底图";

const handan = place("赵都邯郸",[114.458,36.584],zhaoCity,"以赵王城一带定位赵都，古书所记的街道或宅第没有落点。");
const daliang = place("魏都大梁 · 今开封",[114.32,34.81],weiCity,"战国魏都位于今开封一带。底图概化边界与城址点有偏差，地名以城址为准。","left");
const qinCity = place("秦都咸阳",[108.87,34.4],atlas,"秦都在关中的渭河一带，地图以区域范围参照。","left");
const oldYing = place("楚旧郢都 · 今荆州纪南城",[112.177,30.423],chuCity,"用纪南城定位白起攻取旧郢都一事，约前250年例反映其后的格局。");
const miluo = place("汨罗江下游一带",[113.073,28.822],dragonBoat,"以河段作方位参照，史传没有给出屈原投江地点的精确坐标。");
const historic = (q,places,frames) => episode(places,frames.map(frame=>({
  map:"qin-before",caption:yearMap+" · 城址作方位参照",lensSpan:6.5,...frame,quote:q,
})));

export function lianpoEpisode(q){
  const life = shiji("廉颇蔺相如列传","081");
  const opera = ["中国文化大学机构典藏 ·《将相和》的来源与排演","https://irlib.pccu.edu.tw/bitstream/987654321/16367/2/39.pdf#page=77"];
  const shouchun = ["寿县人民政府 · 历史文化","https://www.shouxian.gov.cn/zjsx/lswh/index.html"];
  return historic(q,{
    qin:qinCity,handan,daliang,
    mianchi:place("渑池 · 今三门峡渑池",[111.76,34.77],mianchiSite,"史书记秦赵会于渑池，图点按今县域定位。"),
    shouchun:place("楚地寿春 · 今安徽寿县",[116.78,32.57],shouchun,"廉颇最后去楚，史书记他死在寿春。"),
  },[
    {
      phase:"opening",heading:"赵王赴渑池，两个人一个随行，一个守后方",when:"前279年 · 秦赵会于渑池",
      area:"秦咸阳 · 渑池 · 赵都邯郸",sites:["qin","mianchi","handan"],lensSpan:10.6,
      caption:"约前250年例示秦赵方位 · 会盟在此前",
      opening:"从西面的秦到东北的赵。渑池是赵王这次向西赴会的地方。",
      spoken:[
        say("回到战国。先看西边的秦和东北面的赵。公元前二七九年，秦王约赵王在渑池会面。赵王担心有去无回。","context"),
        say("赵将廉颇和大臣蔺相如都劝他去。蔺相如陪赵王西行，廉颇只送到边上，之后赵国仍在国内严阵以待。"),
        say("宴上，秦王让赵王弹瑟。蔺相如也当席请秦王击缶，让赵国的记事官同样写下来。双方都回了国。","resolution"),
      ],
      actions:[point(null,"qin","handan"),point("在渑池会面","mianchi"),
        arrow("蔺相如陪赵王西行",["handan","mianchi"],"向西 · 赵王赴会"),
        focus("廉颇只送到边上","handan","soldier","廉颇 · 留在赵国布防","赵国边地未实定","geography"),
        focus("秦王击缶","mianchi","book","渑池会 · 两边都记","蔺相如陪赵王赴会")],
      sources:[life,mianchiSite,zhaoCity,atlas],
    },
    {
      phase:"action",heading:"为什么蔺相如见到廉颇的车就让开",when:"渑池会后 · 邯郸",
      area:"赵都邯郸 · 两个大臣的选择",sites:["handan"],lensSpan:4.2,
      opening:"地图留在赵都。史书只记了遇车与登门，街道确址未详。",
      spoken:[
        say("会后，蔺相如的位次排在廉颇之前。廉颇有多年战功，觉得蔺相如凭口舌居上，在外放话说要使他难堪。"),
        say("《史记》写蔺相如遇到廉颇的车，就把自己的车引开。门客问他为什么一再回避，他说，两人若争下去，对秦国有利。"),
        say("廉颇听见这番话，背着荆条登门请罪。此后两人成了生死之交。","resolution"),
      ],
      actions:[point(null,"handan"),focus("廉颇有多年战功","handan","soldier","廉颇 · 武将","不服蔺相如位次居前"),
        focus("把自己的车引开","handan","cart","蔺相如 · 让车","担心将相相争给秦以机会","message"),
        focus("背着荆条登门","handan","house","廉颇登门请罪","史书没有写出宅第确址","memory")],
      sources:[life,zhaoCity],
    },
    {
      phase:"action",heading:"赵王想再用老将，使者带回了什么",when:"数十年后 · 廉颇在魏",
      area:"赵都邯郸 ⇄ 魏都大梁",sites:["handan","daliang"],lensSpan:5.0,
      opening:"赵在北，大梁在南。两条线依次画使者往返方向。",
      spoken:[
        say("几十年后，赵王换了人，廉颇被换下。他和接替的乐乘发生冲突，随后离赵南下，去了魏国的大梁。"),
        say("赵国几次受秦军逼迫，赵王派使者去看老将还能不能用。廉颇当着来使吃饭，又披甲上马，想让来人亲眼看看。"),
        say("《史记》说，廉颇的对头郭开用钱买通来使。使者回去报告他已经太老，赵王也就没有再召他。","resolution"),
      ],
      actions:[point(null,"handan"),arrow("离赵南下",["handan","daliang"],"向南 · 廉颇离赵"),
        point("去了魏国的大梁","daliang"),focus("又披甲上马","daliang","rider","廉颇披甲上马","给赵使看自己还能带兵"),
        arrow("使者回去报告",["daliang","handan"],"向北 · 使者返赵","message","letter"),
        focus("赵王也就没有再召","handan","letter","赵王没有发出召令","《史记》载使者受郭开嘱托","blocked")],
      sources:[life,zhaoCity,weiCity],
    },
    {
      phase:"aftermath",heading:"他去了寿春，也没能再领赵人",when:"寿春 · 史传与舞台",
      area:"魏都大梁 → 楚地寿春",sites:["daliang","shouchun"],lensSpan:6.4,
      opening:"从大梁向东南找寿春。舞台所演的请罪仍去前幕邯郸看。",
      relatedStories:[link("qu-yuan-poetry","屈原与楚地的诗歌")],
      spoken:[
        say("楚后来请廉颇去做将军。《史记》说他在那里没有立功，还说过这样一句话。"),
        say(q.text,"quote"),
        say("他最后死在楚地寿春。后世的京剧《将相和》把镜头留在早年的渑池与负荆，让人记住他怎样去向蔺相如认错。","memory"),
        say("地图已经到了楚地。接下来把时间拨回渑池会前后，去看楚臣屈原和汨罗江。","resolution"),
      ],
      actions:[point(null,"daliang"),arrow("请廉颇去做将军",["daliang","shouchun"],"东南 · 从魏到楚"),
        point("最后死在楚地寿春","shouchun"),original(q,"他最后死"),
        focus("最后死在楚地寿春","shouchun","book","廉颇 · 死在寿春","他一直惦记赵人","memory")],
      sources:[life,opera,shouchun],
    },
  ]);
}

export function quYuanEpisode(q){
  const life = shiji("屈原贾生列传","084");
  const lisao = ["《离骚》传世本文字","https://zh.wikisource.org/wiki/離騷"];
  const jia = ["贾谊《吊屈原赋》","https://zh.wikisource.org/wiki/弔屈原賦"];
  return historic(q,{
    qin:qinCity,ying:oldYing,miluo,
    changsha:place("汉代长沙一带",[112.94,28.22],life,"贾谊赴长沙任太傅，过湘水作赋。定位长沙与汨罗的相对方位。"),
  },[
    {
      phase:"opening",heading:"秦在西，楚在长江中游",when:"战国后期 · 楚怀王与秦周旋",
      area:"秦都咸阳 · 楚旧郢都",sites:["qin","ying"],lensSpan:8.7,
      caption:"约前250年例示相对方位 · 郢都是旧址",
      opening:"先把秦的关中与楚的江汉分开。楚旧都郢在今天荆州纪南城一带。",
      spoken:[
        say("前一篇到了楚地。这一次从秦都咸阳往东南看，找到楚国原来的郢都，在今天湖北荆州一带。","context"),
        say("屈原名平，楚怀王时做过左徒。《史记》写他在国内议论政事，在外接待宾客、应对诸侯。"),
        say("后来他受到排挤。秦楚关系越来越紧，楚怀王去秦国会面，最终被扣留，死在秦国。","resolution"),
      ],
      actions:[point(null,"qin","ying"),focus("湖北荆州一带","ying","fort","楚旧郢都 · 纪南城","楚的政治中心之一","geography"),
        focus("楚怀王时做过左徒","ying","official","屈原 · 当过左徒","参与政务与接待宾客"),
        arrow("楚怀王去秦国会面",["ying","qin"],"西北 · 楚怀王赴秦","planned","official"),
        focus("死在秦国","qin","book","楚怀王没有回来","图点是秦都方位参照","blocked")],
      sources:[life,chuCity,atlas],
    },
    {
      phase:"action",heading:"王换了，屈原还是没能回到朝廷",when:"楚顷襄王时 · 史传写放逐",
      area:"楚旧郢都 · 江汉和湘水一带",sites:["ying","miluo"],lensSpan:5.7,
      opening:"用旧郢和汨罗看楚地南北。放逐的路线没有确证。",
      spoken:[
        say("楚怀王的儿子顷襄王继位。《史记》说，子兰让大夫在王面前诋毁屈原，屈原被迁逐。"),
        say("司马迁把他的遭遇和《离骚》一起读。诗里有很远的路，也有还要走下去的念头。"),
        say(q.text,"quote"),
        say("诗里的上下求索，用的是诗歌的天地。地图留着楚地的水和城，让人分清作品和实际经过。","resolution"),
      ],
      actions:[point(null,"ying"),focus("屈原被迁逐","ying","letter","《史记》所记 · 屈原被迁逐","具体行路没有确证","blocked"),
        focus("《离骚》一起读","miluo","book","《离骚》 · 诗中的路","诗句按传世本文字","message"),
        original(q,"诗里的上下求索")],sources:[life,lisao,chuCity],
    },
    {
      phase:"action",heading:"走到汨罗，史书留下几句话",when:"传统卒年约前278年 · 《史记》记汨罗",
      area:"楚旧郢都 · 汨罗江下游",sites:["ying","miluo"],lensSpan:5.4,
      caption:"白起攻郢与屈原卒年用传统编年 · 汨罗按河段约位",
      opening:"先标旧郢，再把视线移到汨罗江。两件事的直接因果未详。",
      spoken:[
        say("约在公元前二七八年，白起带秦军攻破旧郢都。楚廷继续向东移。这个年份也常被当作屈原的卒年。","context"),
        say("《史记》写屈原来到水边，叙到他和渔父的一段问答，之后记他投汨罗江。它没有写出确切日期，也没有留下江边的确址。","resolution"),
      ],
      actions:[point(null,"ying"),focus("攻破旧郢都","ying","fort","前278年 · 秦军攻取旧郢","楚的政治中心继续东移","blocked"),
        point("投汨罗江","miluo"),focus("投汨罗江","miluo","water","汨罗江 · 《史记》所记","只定位河段，具体地点未详","geography")],
      sources:[life,chuCity,dragonBoat],
    },
    {
      phase:"aftermath",heading:"有人过湘水吊他，有人年年到江边",when:"西汉贾谊 · 后世节俗",
      area:"长沙与汨罗 · 两处文字和记忆",map:"today",physical_map:true,sites:["changsha","miluo"],lensSpan:4.4,
      caption:"今日湖南 · 访迹及习俗所涉地区",
      opening:"贾谊在赴长沙途中写赋。汨罗保存着后世端午纪念活动。",
      relatedStories:[link("emotion-v4-bai-qi","白起与长平")],
      spoken:[
        say("到了西汉，贾谊被调到长沙做太傅。过湘水时，他写赋吊屈原，也借此说自己被贬的感受。司马迁后来把两人合写在一卷。","memory"),
        say("在汨罗江边，后世的人把龙舟、祭祀和纪念屈原连在一起。端午各地另有讲法，汨罗这一支留下了自己怎么过节的记录。","memory"),
        say("回到战国的时间线。攻下旧郢的白起，后来又在长平和赵国交手。地图下一篇从楚地转向上党。","resolution"),
      ],
      actions:[point(null,"changsha"),focus("他写赋吊屈原","changsha","book","贾谊 · 过湘水而作赋","后世史家将二人合传","memory"),
        point("在汨罗江边","miluo"),focus("把龙舟","miluo","boat","汨罗的端午纪念","祭祀与龙舟留到后代","memory")],
      sources:[life,jia,dragonBoat,chuCity],
    },
  ]);
}

export function baiQiEpisode(q){
  const life = shiji("白起王翦列传","073");
  const changping = ["晋城市文化和旅游局 · 长平之战遗址","https://xxgk.jcgov.gov.cn/szfgzbm/jcswhhlyj/fdzdgknr_31403/tadf_wlj/202308/t20230801_1831432.shtml"];
  const duyou = ["《咸阳市志》· 杜邮亭","https://dfz.shaanxi.gov.cn/zslm/fzzlk/xbsxsxz/xbsxz/xys_16200/201405/P020240923612271781799.pdf#page=151"];
  return historic(q,{
    qin:qinCity,ying:oldYing,handan,
    shangdang:place("上党 · 太行山以西",[112.99,36.20],life,"上党是秦、韩、赵争夺的地区。图点只用于示意山区相对方位。"),
    changping:place("长平 · 今山西高平一带",[112.90,35.84],changping,"长平之战遗址在今高平境内。战线和降卒遇害的各处位置没有在本图复原。"),
    duyou:place("杜邮 · 今咸阳西一带",[108.663,34.342],duyou,"按咸阳西一带作杜邮区域参照，未指认白起最后停留处。","left"),
  },[
    {
      phase:"opening",heading:"从郢都转到上党，秦韩赵为什么碰在一起",when:"前278年至前260年 · 秦向东推进",
      area:"楚旧郢都 · 上党 · 长平",sites:["ying","qin","shangdang","changping"],lensSpan:10.5,
      caption:"约前250年例 · 作长平战事的地理参照",
      opening:"沿白起经历，从江汉转到太行山以西。上党与长平在赵都邯郸以西。",
      spoken:[
        say("屈原篇里，白起带秦军攻下了楚国旧都郢。他因此封武安君。几年以后，秦的用兵又转向韩和赵。","context"),
        say("秦攻韩国，切断上党往韩国腹地的通道。上党守将冯亭提出把当地交给赵国，赵国接受。"),
        say("《史记》写秦军攻取上党时，当地百姓有人逃向赵国。赵军进驻长平，秦军和赵军在这里交战。","resolution"),
      ],
      actions:[point(null,"ying","qin"),focus("因此封武安君","ying","soldier","白起 · 秦国武安君","先前攻下楚国旧郢"),
        point("上党往韩国腹地","shangdang"),focus("上党守将冯亭","shangdang","fort","冯亭 · 上党守将","韩地被截，提议上党归赵","geography"),
        callout("当地百姓有人逃向赵国","史书记上党有人逃向赵地 · 具体去处未详"),
        focus("赵军进驻长平","changping","fort","长平 · 今高平一带","秦赵在此相持")],
      sources:[life,chuCity,changping,atlas],
    },
    {
      phase:"action",heading:"长平胜了，投降的赵卒后来怎样",when:"前260年 · 长平",
      area:"上党 · 长平一带",sites:["shangdang","changping"],lensSpan:4.4,
      caption:"长平遗址区域 · 战线与遇难点未逐一复原",
      opening:"只标长平和上党。被围、断粮、投降依旁白逐步出现。",
      spoken:[
        say("起初，廉颇带赵军坚守。赵王后来以赵括代替廉颇。秦国把白起调来领兵。"),
        say("《史记》写赵军被围，粮道断了，赵括战死。其余大批士卒投降，秦军在白起的命令下杀了降卒。"),
        say("古书记下的是大批人的结局。具体数字难以逐一核定，那些士卒的姓名和家人在等什么，也没有留下完整记录。","resolution"),
      ],
      actions:[point(null,"changping"),focus("廉颇带赵军坚守","changping","fort","廉颇坚守 · 后来换将","赵括接手赵军"),
        {type:"route",rings:["changping"],tone:"march",cue:"赵军被围",until:"杀了降卒"},
        focus("粮道断了","changping","grain","赵军断粮","随后赵军败降","blocked"),
        focus("杀了降卒","changping","book","长平降卒被杀","用文字记录人数众多的遇难者","memory")],
      sources:[life,changping,tongjian],
    },
    {
      phase:"action",heading:"秦又围邯郸，白起为什么不去",when:"前259年至前257年 · 邯郸之围",
      area:"秦都咸阳 · 长平 · 赵都邯郸",sites:["qin","changping","handan"],lensSpan:9.0,
      opening:"秦军向东转向邯郸。白起人在秦，图上分开他和实际去围城的军队。",
      spoken:[
        say("长平之后还有一场仗，就是前面侯嬴、朱亥篇讲过的邯郸之围。秦王先派王陵攻赵，白起当时有病。","context"),
        say("秦王要他接任时，白起说，长平虽胜，秦军也死伤很多。秦军离家远，赵国守自己的都城，楚魏援兵也会到。"),
        say("他拒绝领兵。秦王后来改用王龁。楚魏来援，邯郸的围就解了。","resolution"),
      ],
      actions:[point(null,"qin","changping"),arrow("王陵攻赵",["qin","handan"],"向东 · 秦军转攻邯郸","march","column"),
        point("秦军离家远","handan"),focus("白起说","qin","official","白起在秦拒绝出战","秦军有伤亡，赵有外援","message"),
        {type:"route",rings:["handan"],tone:"march",cue:"改用王龁",until:"围就解了"},
        focus("围就解了","handan","fort","楚魏来援 · 邯郸解围","围城部队与白起分开标示","geography")],
      sources:[life,tongjian,zhaoCity],
    },
    {
      phase:"aftermath",heading:"从咸阳到杜邮，两地又记住不同的人",when:"前257年 · 杜邮与长平后记",
      area:"秦都咸阳 · 杜邮 · 长平遗址",sites:["qin","duyou","changping"],lensSpan:8.8,
      caption:"杜邮只标咸阳西一带 · 与长平遗址对读",
      opening:"先看咸阳以西的杜邮，再看今天山西高平的长平遗址。",
      relatedStories:[link("perspective-dujiangyan","李冰与都江堰")],
      spoken:[
        say("秦王削去白起的爵位，命他离开咸阳。他走到咸阳以西的杜邮一带，秦王遣使让他自尽。"),
        say(q.text,"quote"),
        say("《史记》说，白起随后想到长平被杀的降卒。秦地的乡邑后来有人祭祀白起。今天在山西高平，还能找到长平战事留下的遗迹。","memory"),
        say("同样是在战国秦国，另一批人正往西南的蜀地修水渠。接下来从关中拉向成都平原。","resolution"),
      ],
      actions:[point(null,"qin"),point("走到咸阳以西","duyou"),focus("走到咸阳以西","duyou","book","杜邮 · 咸阳西一带","白起在这里收到秦王的命令","blocked"),
        original(q,"《史记》说"),point("今天在山西高平","changping"),
        focus("还能找到长平","changping","stele","今高平 · 长平遗址","也记得没有名字的赵卒","memory")],
      sources:[life,tongjian,duyou,changping],
    },
  ]);
}

export function dujiangyanEpisode(q){
  const riverBook=shiji("河渠书","029");
  const heritage=["联合国教科文组织 · 青城山与都江堰","https://whc.unesco.org/en/list/1001/"];
  const statue=["国家民委 · 都江堰与李冰石像","https://www.neac.gov.cn/seac/c103391/202308/1166522.shtml"];
  const repair=["重庆市档案馆 · 抢修都江堰的快邮代电","https://jda.cq.gov.cn/web/article/1464361204072914944/web/content_1464361204072914944.html"];
  const waterPlan = (cue,path,direction) => ({...arrow(cue,path,direction,"supply","direction"),water:true});
  return historic(q,{
    qin:qinCity,
    weir:place("都江堰 · 岷江出山处",[103.605,31.01],heritage,"成都平原西缘的渠首一带，公元前3世纪始建，现有工程经后世修治。"),
    river:place("岷江上游方向",[103.579,31.045],heritage,"现代河道上游方向参照，用来解释山谷出平原后的分水。"),
    plain:place("成都平原",[103.94,30.72],heritage,"地图示意灌区所在方向。数千年的支渠变化，不能画成一条战国原渠。"),
  },[
    {
      phase:"opening",heading:"从关中向西南，找到岷江出山的地方",when:"战国 · 公元前3世纪中叶",
      area:"秦都咸阳 · 蜀郡 · 成都平原",sites:["qin","weir","plain"],lensSpan:9.4,
      caption:"约前250年例 · 秦所辖关中与蜀地",
      opening:"从战国秦的关中转到蜀地。成都平原的西缘是岷江出山口。",
      spoken:[
        say("离开白起篇的咸阳，沿地图往西南看。战国时秦已经取得蜀地，在这里设蜀郡。成都平原在群山的东面。","context"),
        say("岷江从山里流出来，到了平原西缘。传统记年把都江堰的开端放在公元前二五六年前后。李冰在蜀做郡守，主持治水。","resolution"),
      ],
      actions:[point(null,"qin"),callout("沿地图往西南看","从关中向西南 · 秦所辖蜀地"),
        point("成都平原在","plain"),point("到了平原西缘","weir"),
        focus("李冰在蜀做郡守","weir","official","李冰 · 秦国蜀郡守","在岷江出山处主持治水","geography")],
      sources:[riverBook,heritage,atlas],
    },
    {
      phase:"action",heading:"从一股水到能灌田的两路水",when:"战国开渠 · 用今渠首解释原理",
      area:"岷江出山 → 渠首 → 成都平原",map:"today",physical_map:true,
      sites:["river","weir","plain"],lensSpan:2.0,
      caption:"蓝线示水流方向 · 现有工程形态包括历代修治",
      opening:"蓝线先到渠首，再走向平原。今天的分水、排沙和进水关系可在此辨认。",
      spoken:[
        say("水从上游向渠首来。用今天能看到的工程讲，鱼嘴把水分开，飞沙堰可以排沙、泄洪，宝瓶口让一部分水进入平原。"),
        say("《史记》说，李冰开渠，引水穿过成都。这些水道能行船，余下的水可以灌田。后一句是书里留下的原话。"),
        say(q.text,"quote"),
        say("今天看到的三处工程经过历代修治。地图上的蓝线只示水流方向，战国时每条渠道的走法无法照今天描出来。","resolution"),
      ],
      actions:[point(null,"river"),waterPlan("水从上游向渠首来",["river","weir"],"岷江来水 · 流向示意"),
        point("鱼嘴把水分开","weir"),focus("鱼嘴把水分开","weir","water","渠首 · 分水、排沙、进水","鱼嘴、飞沙堰、宝瓶口","geography"),
        waterPlan("进入平原",["weir","plain"],"向东南 · 引水入平原"),point("进入平原","plain"),
        original(q,"今天看到的")],
      sources:[riverBook,heritage,statue],
    },
    {
      phase:"action",heading:"开了渠，后面还有一代代人修",when:"战国以后 · 工程多次修治",
      area:"岷江渠首 · 成都平原的支渠",map:"today",physical_map:true,sites:["weir","plain"],lensSpan:3.3,
      caption:"地点为当前渠首和灌区 · 水路为方向示意",
      opening:"从渠首进入平原，再想水怎样沿支渠送到不同地块。",
      spoken:[
        say("渠修成以后，百姓要用水种田，堰和支渠也要不断修护。世界遗产资料记下，唐宋元明都有修治扩建。"),
        say("后来的档案还留下一个细节。一九四九年末，温江等地方联名发电报，请求尽快修堰，免得耽误下一年的用水。"),
        say("至于最早开渠的人有多少、叫什么，现有文字没有给出名册。工程留在地上，许多做工的人没有留下姓名。","resolution"),
      ],
      actions:[point(null,"weir"),waterPlan("百姓要用水种田",["weir","plain"],"渠首 → 平原 · 灌溉方向"),
        point("温江等地方","plain"),focus("请求尽快修堰","plain","letter","1949年冬 · 联名请修","用水要靠人一代代维护","memory")],
      sources:[riverBook,heritage,repair],
    },
    {
      phase:"aftermath",heading:"后来的人把李冰写在石上",when:"东汉石像 · 今日都江堰",
      area:"都江堰渠首一带",map:"today",physical_map:true,sites:["weir"],lensSpan:2.2,
      caption:"历史工程遗存 · 今日寻迹",
      opening:"回到渠首。东汉石像和仍在运行的水利工程，分别记录两种延续。",
      relatedStories:[link("emotion-v4-li-mu","李牧守赵地")],
      spoken:[
        say("在都江堰后来发现的东汉石像上，刻着李冰的名字。离最初的开渠已经过了几百年，还有人做石像记得他。","memory"),
        say("今天，岷江的水仍从这一带分出去。石像留住人名，渠道经过次次整修，留住了当地人怎样用水的办法。","memory"),
        say("接下来回到战国后期。从蜀地往东北看，秦军又向赵国施压，下一篇去看李牧怎样守赵地。","resolution"),
      ],
      actions:[point(null,"weir"),focus("东汉石像上","weir","stele","东汉李冰石像","石像铭文留有李冰名字","memory"),
        focus("岷江的水仍","weir","water","今日都江堰","渠首至今仍在分水","geography")],
      sources:[riverBook,statue,heritage],
    },
  ]);
}

export function jingKeEpisode(q){
  const life=shiji("刺客列传","086");
  const qinAnnals=shiji("秦始皇本纪","006");
  const song=["陶渊明《咏荆轲》","https://zh.wikisource.org/wiki/詠荊軻_(陶潛)"];
  const yanSite=["河北省文物局 · 易县燕下都遗址","https://wenwu.hebei.gov.cn/system/2023/08/15/030241790.shtml"];
  const tower=["河北省文物局 · 圣塔院塔","https://wenwu.hebei.gov.cn/system/2023/10/16/030257948.shtml"];
  return historic(q,{
    qin:qinCity,handan,
    yan:place("燕地 · 今河北易县一带",[115.50,39.36],yanSite,"燕下都遗址帮助定位燕的南部，易水送别用同一地区约位，渡口确址未详。"),
    jicheng:place("燕都蓟 · 今北京一带",[116.40,39.90],qinAnnals,"《史记》记燕的都城失守。点标蓟的大致方位。"),
    liaodong:place("辽东一带",[123.17,40.83],qinAnnals,"燕王喜一行东保辽东的地区参照。具体行路没有实定。"),
    tower:place("易县 · 圣塔院塔",[115.50,39.36],tower,"现存圣塔院塔又称荆轲塔，建筑始于辽代。本图标区域参照。"),
  },[
    {
      phase:"opening",heading:"赵都已经失守，燕在秦军前面",when:"前228年至前227年 · 赵亡与燕的处境",
      area:"秦都咸阳 · 赵都邯郸 · 燕地易水",sites:["qin","handan","yan","jicheng"],lensSpan:11.0,
      caption:"约前250年列国底图 · 邯郸在前228年已归秦",
      opening:"秦在西南。秦军先破赵都邯郸，燕的南边就是赵地。",
      spoken:[
        say("接上李牧篇。公元前二二八年，秦军攻破邯郸。再向东北，就是燕国。往今天河北易县看，可以找到燕下都和易水一带。","context"),
        say("燕太子丹担心秦接着进兵。燕国的田光把荆轲推荐给他，荆轲答应替燕国走这一趟。","resolution"),
      ],
      actions:[point(null,"qin","handan"),focus("秦军攻破邯郸","handan","fort","邯郸失守 · 前228年","旧赵都已经归秦","blocked"),
        point("再向东北","yan","jicheng"),focus("田光把荆轲推荐","yan","person","田光推荐荆轲","太子丹想应对秦军压力")],
      sources:[life,qinAnnals,yanSite,atlas],
    },
    {
      phase:"action",heading:"易水送别，跟荆轲一起走的还有谁",when:"前227年 · 从燕地西行",
      area:"燕地易水 → 秦都咸阳",sites:["yan","qin"],lensSpan:10.6,
      caption:"燕秦之间为方向示意 · 易水送别处未实定",
      opening:"地图从易水一带西南伸向咸阳，线条只表方向。",
      spoken:[
        say("《史记》说，太子丹派荆轲入秦，同行的是秦舞阳。他们带着燕地的地图，也带着从前投奔燕国的秦将樊於期的首级。"),
        say("到了易水，高渐离击筑送行，荆轲唱这一句。","context"),
        say(q.text,"quote"),
        say("史书写他上车后不再回头。图上只画从燕往秦的方向，不能逐站排出他们走过的路。","resolution"),
      ],
      actions:[point(null,"yan"),focus("高渐离击筑送行","yan","music","易水送别 · 高渐离击筑","史书所记场面，送别处未详","memory"),
        original(q,"史书写他上车后"),arrow("不再回头",["yan","qin"],"西南 · 从燕入秦"),
        point("从燕往秦","qin")],
      sources:[life,yanSite],
    },
    {
      phase:"action",heading:"地图带进了秦廷，计划没有成功",when:"前227年 · 秦廷",
      area:"关中 · 秦都咸阳一带",sites:["qin"],lensSpan:4.3,
      caption:"咸阳用区域参照 · 宫室位置未实定",
      opening:"镜头留在咸阳。宫廷里的经过用人物和地图签条交代。",
      spoken:[
        say("到了秦廷，秦舞阳在台阶前神色有变，《史记》说秦王让荆轲接过地图上前。"),
        say("秦王看地图时，荆轲的行动没有成功。荆轲当场被杀。司马迁说，社会上后来关于秦王受伤的讲法并不可信。","resolution"),
      ],
      actions:[point(null,"qin"),focus("秦舞阳在台阶前","qin","resident","秦舞阳 · 同行者","《史记》记他神色有变"),
        focus("荆轲接过地图","qin","book","燕地地图到了秦廷","地图是燕秦会见的凭物","message"),
        focus("荆轲当场被杀","qin","fort","行动失败","秦廷确切宫室位置未详","blocked")],
      sources:[life,qinAnnals],
    },
    {
      phase:"aftermath",heading:"燕还在往东退，易水一歌传了下来",when:"前226年至前222年 · 后世回望",
      area:"燕都蓟 → 辽东 · 易县纪念地",sites:["jicheng","liaodong","tower"],lensSpan:9.9,
      caption:"燕东退为方向示意 · 荆轲塔是后世遗存",
      opening:"先沿燕地往东看辽东，再回到易水一带的后世记忆。",
      relatedStories:[link("civilian-qin-family-letter","黑夫与惊的家书")],
      spoken:[
        say("秦军继续攻燕，次年攻破燕都蓟。燕王喜退往辽东，太子丹被杀。又过几年，秦军拿下辽东，燕国灭亡。","resolution"),
        say("后来陶渊明写《咏荆轲》，又写回易水送行。今天易县还有一座俗称荆轲塔的古塔，它建于辽代，留着后代对故事的记忆。","memory"),
        say("秦夺取燕国后继续兼并。进到秦汉这一段，我们先读战国末年两个秦卒寄回家的木牍，看看普通人怎样走进这场统一。","resolution"),
      ],
      actions:[point(null,"jicheng"),focus("次年攻破燕都蓟","jicheng","fort","秦破燕都蓟 · 前226年","燕王由此向东退","blocked"),
        arrow("退往辽东",["jicheng","liaodong"],"向东 · 燕退辽东"),point("退往辽东","liaodong"),
        focus("秦军拿下辽东","liaodong","fort","前222年 · 燕亡","辽东地区约位","blocked"),
        point("还有一座俗称荆轲塔","tower"),focus("还有一座俗称荆轲塔","tower","stele","易县 · 圣塔院塔","辽代起建，属于后世记忆","memory")],
      sources:[life,qinAnnals,song,tower,yanSite],
    },
  ]);
}
