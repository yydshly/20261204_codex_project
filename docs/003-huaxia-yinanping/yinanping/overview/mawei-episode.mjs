import {tangMaweiArt} from "./character-art.mjs";
import {arrow,callout,character,episode,focus,link,original,place,say} from "./pre-qin-episode-tools.mjs";

export const maweiId = "emotion-v4-mawei";
export const maweiTitle = "马嵬之变 · 一场停步，两条路";

const chronicle = ["《资治通鉴》卷二百一十八 · 马嵬兵变与玄宗、李亨分途","https://zh.wikisource.org/wiki/資治通鑑/卷218"];
const xuanzong = ["《旧唐书》卷九 · 玄宗本纪，离京、入蜀与回京","https://zh.wikisource.org/wiki/舊唐書/卷9#天寶十五載"];
const suzong = ["《旧唐书》卷十 · 肃宗本纪，北上与灵武即位","https://zh.wikisource.org/wiki/舊唐書/卷10#至德一載"];
const consort = ["《旧唐书》卷五十一 · 杨贵妃传","https://zh.wikisource.org/wiki/舊唐書/卷51#楊貴妃"];
const poem = ["白居易《长恨歌》","https://zh.wikisource.org/wiki/長恨歌"];
const poemTale = ["陈鸿《长恨歌传》· 元和元年作诗缘起","https://zh.wikisource.org/wiki/長恨歌傳"];
const maweiSite = ["《兴平县志》· 马嵬驿地望","https://dfz.shaanxi.gov.cn/zslm/fzzlk/xbsxsxz/xbsxz/xys_16200/201405/P020240923610153985830.pdf#page=97"];
const westRoad = ["简锦松《蜀道：长安至成都驿路现地研究》","https://see.org.tw/wp-content/uploads/2025/12/107%E2%80%94202510%E2%80%94tangshiroad.pdf#page=1"];
const shuRoad = ["汉中市地方志办公室 · 蜀道与唐代皇帝的出奔","https://hzdqw.hanzhong.gov.cn/hzdfz/zjsy/202407/ad9b03f79daa470dbba4f636bda6906c.shtml"];
const fengtianSite = ["陕西师范大学历史文化名城数据库 · 乾县历史沿革","https://lishiwenhua.snnu.edu.cn/zz/qx/gk/lsyg.htm"];
const lingwuSite = ["艾冲《灵州治城的变迁新探》· 唐灵州地望","https://www.nopss.gov.cn/NMediaFile/2013/0402/MAIN201304021557000480494521470.pdf"];
const shuYin = ["《资治通鉴》卷二百一十九 · 江淮防线与睢阳","https://zh.wikisource.org/wiki/資治通鑑/卷219"];

const loc = (name,...args) => ({...place(name,...args),mapName:name.split(" · ",1)[0]});
const places = {
  tongguan:loc("潼关 · 关中东口",[110.269,34.606],chronicle,"潼关失守，安史叛军得以进入关中。沿用前篇唐代关城约位。","right"),
  changan:loc("长安 · 唐朝京师",[108.94,34.26],xuanzong,"玄宗在天宝十五载六月出延秋门。此处标长安城区域。","right"),
  xianyang:loc("咸阳 · 望贤宫一带",[108.74,34.34],westRoad,"《通鉴》记玄宗一行渡过便桥后到咸阳望贤宫。此处取今咸阳区域，古宫与桥址均为方向参照。","right"),
  jincheng:loc("金城 · 今陕西兴平一带",[108.48,34.298],westRoad,"玄宗一行首夜宿金城。用古县治区域参照，与今兴平马嵬一带的驿站分开。","left"),
  mawei:loc("马嵬 · 今陕西兴平马嵬一带",[108.370,34.316],maweiSite,"《通鉴》记马嵬驿军变，图点只定位驿站所在区域。","left"),
  weiRiver:loc("渭水 · 现代河道参照",[109.451,34.55],chronicle,"史书记有渡渭。加深现有底图中的渭河作方向参照，渡口位置未详。","right"),
  fengtian:loc("奉天 · 今陕西乾县一带",[108.245,34.528],fengtianSite,"《通鉴》记太子从奉天北上。渡渭的确址不画。","right"),
  fufeng:loc("扶风郡 · 郡治今宝鸡凤翔一带",[107.398,34.523],shuRoad,"唐扶风郡治在今凤翔一带。玄宗到这里安抚随从士卒。","left"),
  chencang:loc("陈仓 · 今陕西宝鸡一带",[107.24,34.37],chronicle,"玄宗离扶风后宿陈仓，再去散关。","left"),
  sanguan:loc("散关 · 今宝鸡西南秦岭道口",[106.94,34.25],shuRoad,"古散关。玄宗从关中转向秦岭，线路只连记载地点。","left"),
  hanzhong:loc("汉中郡 · 秦岭南侧",[107.03,33.07],shuRoad,"玄宗入蜀经过汉中一带。图点用于认秦岭以南的交通节点。","right"),
  jiange:loc("剑门 · 今四川剑阁一带",[105.57,32.215],shuRoad,"经金牛道入蜀时的方向节点，未画道路细部。","left"),
  chengdu:loc("蜀郡 · 今四川成都",[104.08,30.66],xuanzong,"玄宗入蜀后到成都。后来在此收到太子已经即位的消息。","left"),
  xinping:loc("新平郡 · 今陕西彬州一带",[108.08,35.04],suzong,"李亨率余部自奉天北上，途经新平。图取区域约位。","right"),
  anding:loc("安定郡 · 今甘肃泾川一带",[107.36,35.33],suzong,"李亨途经的安定郡。图标泾川一带，途中还有其他停留地。","right"),
  lingwu:loc("灵武郡 · 唐灵州，今宁夏吴忠一带",[106.18,37.99],lingwuSite,"唐灵州治回乐。考古研究据墓志提出吴忠古城湾一带，此点标地望，登基城楼确址未定。","left"),
  suiyang:loc("睢阳 · 今河南商丘一带",[115.65,34.39],shuYin,"安史之乱中的江淮通道节点，本篇末尾预告。"),
};

const tang = {id:"tang",name:"唐",color:"#695139"};
const rebels = {id:"rebels",name:"安史叛军",color:"#974533"};
const emperor = {id:"xuanzong",name:"玄宗一行",color:"#87622d"};
const prince = {id:"li-heng",name:"太子李亨一行",color:"#215f70"};
const capital = [105.8,32.15,114.0,37.28];
const westOfCapital = [107.67,33.93,109.42,34.82];
const atMawei = [107.65,33.80,109.46,34.99];
const branchView = [103.15,32.60,109.85,38.78];
const southern = [102.26,29.56,110.95,36.12];
const larger = [101,26.88,119.42,42.77];
const context = {
  replaceTerritories:true,territories:{},principal:"tang",region:[102.4,29.3,111.4,39.6],
  locatorOverview:"潼关 · 马嵬 · 成都 · 灵武",
  references:[{place:"tang",name:"唐",coords:[111.9,34.3],shape:{id:"Tang Dynasty",year:754},color:"#bba17d"}],
};
const frame = {
  map:"tang-before-rebellion",mapLayout:"mawei-crossroads",physical_map:true,contextMap:context,
  initialTerritories:["tang"],factions:[tang,rebels],characterArt:tangMaweiArt,prioritizeCityLabels:true,
  caption:"754年疆域参照 · 城池颜色随事件变化",
};
const divided = {...frame,factions:[emperor,prince,rebels],caption:"两路均属唐 · 路线只串见载地点"};
const camera = (id,bounds,start) => ({id:maweiId+"-"+id,bounds,start});
const pin = (cue,site,owner,label) => ({type:"city-control",cue,place:site,owner,label});
const portrait = (cue,site,name,role,detail,until) => ({...character(cue,site,name,role,detail,until),slot:name});
const travel = (cue,path,label,tone,traveler="party",until) =>
  ({...arrow(cue,path,label,tone,traveler,until),compact:true,priorityLabel:true,travelMs:4200});
const look = (cue,view,guidance) => ({...callout(cue,guidance),view});
const strip = (cue,step,note) => ({type:"story-strip",cue,step,note});
const item = (name,symbol,role) => ({name,symbol,role});
const clear = cue => ({type:"focus-clear",cue});

export function maweiEpisode(quote) {
  return episode(places,[
    {
      ...frame,phase:"opening",regionalCamera:camera("capital",capital,[109.45,34.33,1.13]),
      when:"756年夏 · 潼关失守，玄宗撤出长安",area:"潼关 · 长安 · 咸阳",
      heading:"潼关守不住，长安就失去了东面的屏障",
      opening:"先看叛军从东面破关，再看玄宗从长安向西离城。",
      sites:["tongguan","changan","xianyang"],
      spoken:[
        say("接上篇。哥舒翰出关在灵宝一带兵败，潼关失守。地图上，潼关在长安东面。关口一破，叛军就能沿着渭河平原逼近京城。","context"),
        say("宰相杨国忠建议玄宗往蜀地去。玄宗一面下令说要亲征，一面命禁军将领陈玄礼悄悄整队。天刚亮，他带着杨贵妃、杨国忠、部分皇族和近臣，从延秋门出城。太子李亨也随队西行。"),
        say("城里还有人照常去上朝，到了宫门才发现皇帝已经离开。叛军后来才进长安。我们先跟上当天向西走的队伍，看他们怎么到咸阳。","resolution"),
      ],
      actions:[
        pin("潼关失守","tongguan","rebels","潼关 · 叛军破关"),
        pin("潼关在长安东面","changan","tang","长安 · 唐朝京师"),
        {type:"river-feature",cue:"沿着渭河平原",place:"weiRiver",river:"Wei",bounds:[107.7,34.18,110.36,34.79],tone:"river"},
        portrait("宰相杨国忠建议","changan","杨国忠","guozhong","宰相 · 提议入蜀","天刚亮"),
        portrait("陈玄礼悄悄整队","changan","陈玄礼","chen","整顿禁军","天刚亮"),
        travel("从延秋门出城",["changan","xianyang"],"向西 · 玄宗一行出长安","mawei-south","party","叛军后来才进长安"),
        portrait("太子李亨也随队西行","xianyang","太子李亨","prince","随玄宗一同出京","城里还有人"),
        pin("叛军后来才进长安","changan","rebels","长安 · 叛军随后进入"),
        travel("叛军后来才进长安",["tongguan","changan"],"向西 · 叛军后来进入长安","march","soldier","我们先跟上当天"),
        look("我们先跟上当天",[108.90,34.37,1.29],"叛军后来进城，下面继续按玄宗离京当天的行程讲。"),
      ],sources:[chronicle,xuanzong,suzong],
    },
    {
      ...frame,phase:"context",regionalCamera:camera("food",westOfCapital,[108.64,34.34,1.0]),
      when:"西行第一天 · 咸阳找不到备好的饭",area:"咸阳望贤宫 · 金城 · 马嵬",
      heading:"走到咸阳才找吃的，百姓拿出了麦豆饭",
      opening:"沿渭河一带标西行节点。着重看咸阳送饭、金城夜宿和马嵬停步。",
      sites:["xianyang","jincheng","mawei"],
      spoken:[
        say("走到咸阳望贤宫时，奉命来安排食宿的人和县令已经跑了。快到中午，杨国忠到市上买胡饼。百姓也给这一行人端来粗饭，里头掺着麦和豆。皇孙们用手捧着吃，很快就吃完了。","context"),
        say("当地有位老人郭从谨，还把从前有人报过安禄山会反、朝廷却没有听进去的事说给玄宗听。史书记玄宗承认自己没有看清。"),
        say("队伍到金城过夜，驿站里连灯也没有。次日往西到马嵬，军士又饥又累，先前的不满已经压不住了。","resolution"),
      ],
      actions:[
        pin("走到咸阳望贤宫时","xianyang","xuanzong","咸阳 · 望贤宫一带"),
        focus("端来粗饭","xianyang","grain","百姓送来掺麦豆的粗饭","皇孙用手捧食，仍未吃饱。","ink"),
        clear("当地有位老人郭从谨"),
        portrait("当地有位老人郭从谨","xianyang","郭从谨","elder","当面提醒玄宗","队伍到金城"),
        travel("队伍到金城过夜",["xianyang","jincheng"],"向西 · 咸阳至金城","mawei-south","party","次日往西"),
        pin("到金城过夜","jincheng","xuanzong","金城 · 夜宿驿站"),
        travel("次日往西到马嵬",["jincheng","mawei"],"向西 · 次日到马嵬","mawei-south"),
        pin("次日往西到马嵬","mawei","xuanzong","马嵬 · 队伍停步"),
      ],sources:[chronicle,westRoad,maweiSite],
    },
    {
      ...frame,phase:"action",factions:[emperor],regionalCamera:camera("stop",atMawei,[108.377,34.36,1.24]),
      when:"756年 · 马嵬驿，护卫停止西行",area:"马嵬驿 · 今兴平",
      heading:"马嵬驿前，军士把怒气指向杨国忠",
      opening:"镜头停在驿站一带。人物签按陈玄礼、使者求食、军士停步的顺序出现。",
      caption:"马嵬驿所在区域 · 驿站内部位置未详",
      sites:["mawei"],
      spoken:[
        say("带领护卫的是陈玄礼。他认为这场祸乱和宰相杨国忠有关，已有杀他的打算。他通过太子身边的宦官李辅国把话传给李亨。《资治通鉴》写，太子当时没有作决定。","context"),
        say("就在这时，一群吐蕃使者挡住杨国忠的马，说没有吃的。杨国忠还没来得及回答，军士就喊他和使者谋反。这是现场军士的指控。史书记下的是使者来求食。"),
        say("军士追杀了杨国忠，他的儿子杨暄等人也被杀。护卫接着围住驿站。行程能不能继续，已经由这些士卒决定了。","resolution"),
      ],
      actions:[
        pin("带领护卫的是陈玄礼","mawei","xuanzong","马嵬驿 · 护卫止步"),
        portrait("带领护卫的是陈玄礼","mawei","陈玄礼","chen","禁军将领","一群吐蕃使者"),
        portrait("宦官李辅国把话传给李亨","mawei","太子李亨","prince","史书写他未决","一群吐蕃使者"),
        focus("一群吐蕃使者挡住","mawei","grain","吐蕃使者到马前求食","军士随即指控杨国忠。","ink"),
        portrait("杨国忠还没来得及回答","mawei","杨国忠","guozhong","宰相 · 被围指控","军士追杀了"),
        focus("军士追杀了杨国忠","mawei","fort","杨国忠被杀，军士围驿","队伍暂停西行。","ink"),
        {type:"actor",cue:"护卫接着围住驿站",place:"mawei",symbol:"soldier"},
        {type:"route",cue:"护卫接着围住驿站",rings:["mawei"]},
      ],sources:[chronicle,suzong,maweiSite],
    },
    {
      ...frame,phase:"action",factions:[emperor],regionalCamera:camera("consort",atMawei,[108.365,34.34,1.26]),
      when:"同一处马嵬 · 杨贵妃被赐死",area:"马嵬驿 · 驿站佛堂确址不详",
      heading:"杨国忠死后，陈玄礼仍要求处置杨贵妃",
      opening:"镜头留在马嵬。原声是史书所记高力士的话，杨贵妃本人的话没有留下。",
      caption:"马嵬驿区域 · 据史书所载",
      sites:["mawei"],quote,
      spoken:[
        say("杨国忠和杨贵妃是同族。玄宗出来叫军士收队，众人没有应。陈玄礼却说，杨国忠已经被杀，杨贵妃不能继续留在皇帝身边。玄宗问，她在宫中，怎么会知道杨国忠的事。","context"),
        say("高力士在玄宗身边侍从多年。《资治通鉴》记他先说了这几个字。"),
        say(quote.text,"quote"),
        say("他接着说，士卒已经杀了杨国忠，只要贵妃还在皇帝身边，士卒就怕事后被追究。玄宗最终下令，让高力士把杨贵妃带到佛堂。她在那里被缢死。史书没有记下她当时说了什么。此后护卫才重新整队。","resolution"),
      ],
      actions:[
        pin("杨国忠和杨贵妃是同族","mawei","xuanzong","马嵬驿 · 杨贵妃被赐死"),
        portrait("杨国忠和杨贵妃是同族","mawei","杨贵妃","consort","杨氏同族","陈玄礼却说"),
        portrait("玄宗出来叫军士收队","mawei","唐玄宗","emperor","召军士收队","高力士在玄宗身边"),
        portrait("高力士在玄宗身边","mawei","高力士","gaolishi","向玄宗进言","他接着说"),
        original(quote,"他接着说"),
        portrait("把杨贵妃带到佛堂","mawei","杨贵妃","consort","史传记她死于马嵬","史书没有记下她当时说了什么"),
        focus("史书没有记下她当时说了什么","mawei","book","马嵬 · 杨贵妃之死","史书留下军士与玄宗的处置经过。","ink"),
        clear("此后护卫才重新整队"),
      ],sources:[chronicle,consort,maweiSite],
    },
    {
      ...divided,phase:"action",regionalCamera:camera("fork",branchView,[107.96,34.69,1.34]),
      when:"756年 · 马嵬分途",area:"马嵬 · 扶风 · 奉天 · 朔方方向",
      heading:"马嵬之后，一队继续西行，一队留下来",
      opening:"棕线指玄宗先去扶风，蓝线指李亨留在关中并转向西北。",
      sites:["mawei","fufeng","fengtian"],
      spoken:[
        say("要重新上路，先得决定去哪儿。有人担心杨国忠的部属还在蜀地，有人请还长安。京兆官员韦谔说，当下兵少，先走到扶风再议。众人同意了。","context"),
        say("玄宗准备西行时，当地父老拦道请他留下。玄宗让太子李亨留下安抚。父老转请太子带他们的子弟收复长安。李亨起初想跟上父亲，儿子李俶也劝他留下。另一个儿子李倓和李辅国劝他去西北收兵。"),
        say("玄宗得知后，分出一部分后军和马匹给李亨。玄宗继续向西去扶风。李亨留在关中，接下来取奉天一线北上。","resolution"),
      ],
      actions:[
        pin("当下兵少，先走到扶风","fufeng","xuanzong","扶风郡 · 先往此地"),
        pin("当地父老拦道","mawei","tang","马嵬 · 父老拦道请留"),
        focus("父老转请太子","mawei","person","父老愿带子弟跟随李亨","《通鉴》记他们请太子留下，争取收复长安。","ink"),
        portrait("玄宗让太子李亨留下","mawei","太子李亨","prince","安抚父老","玄宗得知后"),
        clear("玄宗得知后"),
        travel("玄宗继续向西",["mawei","fufeng"],"向西 · 玄宗往扶风","mawei-south"),
        travel("取奉天一线北上",["mawei","fengtian"],"向北 · 李亨往奉天","mawei-north"),
        pin("取奉天一线北上","fengtian","li-heng","奉天 · 李亨北上"),
      ],sources:[chronicle,suzong,fengtianSite,shuRoad],
    },
    {
      ...divided,phase:"aftermath",regionalCamera:camera("south",southern,[106.8,32.81,1.12]),
      when:"756年 · 玄宗越秦岭，抵达成都",area:"扶风 · 陈仓 · 散关 · 汉中 · 剑门 · 成都",
      heading:"玄宗从扶风转入秦岭，过蜀道到成都",
      opening:"从关中西端开始，沿史书与地望研究所见的节点一路向南。",
      sites:["fufeng","chencang","sanguan","hanzhong","jiange","chengdu"],
      spoken:[
        say("先走玄宗这一支。到了扶风郡，军中仍有人想回家。碰巧成都进献的一批绢帛送到，玄宗叫人搬出来，愿意让士卒分作路费，自行回乡。史书写，将士听完决定继续随行。","memory"),
        say("再往西到陈仓，也就是今天宝鸡一带。从那里过散关，翻过秦岭，到汉中一带。随后继续南下，走过剑门一带，到达成都。史书还记，到成都的随从已经比出发时少了。","resolution"),
      ],
      actions:[
        pin("到了扶风郡","fufeng","xuanzong","扶风 · 玄宗安抚随行军士"),
        portrait("玄宗叫人搬出来","fufeng","唐玄宗","emperor","许士卒分帛还家","再往西到陈仓"),
        focus("分作路费","fufeng","garment","扶风 · 玄宗提出分帛","《通鉴》记玄宗请随行军士自行决定去留。","ink"),
        clear("再往西到陈仓"),
        travel("再往西到陈仓",["fufeng","chencang","sanguan"],"转西南 · 陈仓过散关","mawei-south","party","翻过秦岭"),
        pin("到陈仓","chencang","xuanzong","陈仓 · 今陕西宝鸡一带"),
        pin("从那里过散关","sanguan","xuanzong","散关 · 秦岭北面的道口"),
        travel("翻过秦岭",["sanguan","hanzhong"],"向南 · 越秦岭入汉中","mawei-south","party","随后继续南下"),
        pin("到汉中一带","hanzhong","xuanzong","汉中 · 秦岭以南"),
        look("随后继续南下",[106.18,30.94,1.09],"秦岭之后还有一程，经剑门道到成都。"),
        travel("随后继续南下",["hanzhong","jiange","chengdu"],"向西南 · 过剑门入蜀","mawei-south"),
        pin("走过剑门一带","jiange","xuanzong","剑门 · 蜀道关口"),
        pin("到达成都","chengdu","xuanzong","成都 · 玄宗抵达"),
      ],sources:[chronicle,xuanzong,shuRoad],
    },
    {
      ...divided,phase:"aftermath",regionalCamera:camera("north",branchView,[107.05,36.41,1.06]),
      when:"756年 · 李亨一路北上到朔方军镇",area:"马嵬 · 奉天 · 新平 · 安定 · 灵武",
      heading:"李亨走向朔方，想在那里重新集结军队",
      opening:"蓝线从马嵬经奉天指向灵武。北上据史传节点标，渭水渡点和中间驿程留白。",
      sites:["mawei","fengtian","xinping","anding","lingwu"],
      spoken:[
        say("再看太子这一支。过渭水前后，他们遇见潼关败兵，一度误打起来。没有马的人，有的没能跟上。太子一行从奉天经新平、安定继续往西北，兵马和器械在路上已经散失许多。","memory"),
        say("途中有人送来衣粮，太子也重新募兵。朔方是唐在西北的军镇，灵武一带有兵有粮。朔方官员杜鸿渐等派人接应，裴冕也劝李亨到那里集结。于是，队伍沿西北方向，到了灵武。","resolution"),
      ],
      actions:[
        pin("过渭水前后","mawei","li-heng","马嵬 · 李亨由此转向北"),
        focus("遇见潼关败兵","fengtian","person","渡渭前后 · 误遇溃兵","《通鉴》所记。图点取奉天区域，渡口位置未详。","ink"),
        clear("从奉天经新平"),
        travel("从奉天经新平",["mawei","fengtian","xinping","anding"],"向西北 · 奉天经新平、安定","mawei-north","family","于是，队伍"),
        pin("从奉天经新平","fengtian","li-heng","奉天 · 今陕西乾县"),
        pin("经新平","xinping","li-heng","新平 · 今陕西彬州一带"),
        pin("安定继续往西北","anding","li-heng","安定 · 今甘肃泾川一带"),
        pin("灵武一带有兵有粮","lingwu","li-heng","灵武郡 · 朔方军镇"),
        portrait("杜鸿渐等派人接应","lingwu","杜鸿渐","officer","派人迎接李亨","于是，队伍"),
        travel("沿西北方向",["anding","lingwu"],"向西北 · 进入灵武","mawei-north","party"),
        pin("到了灵武","lingwu","li-heng","灵武 · 今宁夏吴忠一带"),
      ],sources:[chronicle,suzong,fengtianSite,lingwuSite],
    },
    {
      ...divided,phase:"aftermath",regionalCamera:camera("two-courts",[100.9,27.3,113.41,41.1],[106.51,33.85,1.0]),
      when:"756年秋 · 灵武即位，成都收到消息",area:"灵武 · 长安 · 成都",
      heading:"李亨在灵武即位，玄宗在成都成了太上皇",
      opening:"同图看灵武、成都和失陷的长安。由北向南移动的是报信使者。",
      sites:["lingwu","changan","chengdu"],
      spoken:[
        say("七月，裴冕、杜鸿渐等人多次请李亨即位。李亨在灵武登基，就是后来的唐肃宗，改年号为至德。长安仍在叛军手里，平叛的军队要在北面重组。","memory"),
        say("玄宗此时一路往蜀地去，随后在成都收到灵武送来的消息。他接受太上皇的称号，下令从成都北送册书和传国宝。马嵬分开的父子，从这时起一个在成都，一个在灵武。","resolution"),
      ],
      actions:[
        pin("裴冕、杜鸿渐等人","lingwu","li-heng","灵武 · 群臣请即位"),
        portrait("李亨在灵武登基","lingwu","唐肃宗李亨","prince","即位 · 改元至德"),
        pin("长安仍在叛军手里","changan","rebels","长安 · 仍为叛军控制"),
        look("在成都收到灵武送来的消息",[106.3,33.0,1.0],"使者把即位的消息送到成都，玄宗随后派人带册书和传国宝北行。"),
        travel("在成都收到灵武送来的消息",["lingwu","chengdu"],"向南 · 即位消息送往成都","dispatch","letter","下令从成都北送"),
        pin("在成都收到灵武送来的消息","chengdu","xuanzong","成都 · 收到灵武来使"),
        portrait("他接受太上皇的称号","chengdu","唐玄宗","emperor","以太上皇身份与北方通信"),
        focus("下令从成都北送册书和传国宝","chengdu","tablet","成都 · 派使携册书、传国宝北行","《通鉴》另记使臣随后在顺化郡见到李亨。","ink"),
      ],sources:[chronicle,suzong,xuanzong],
    },
    {
      ...frame,map:"today",contextMap:undefined,initialTerritories:undefined,factions:undefined,phase:"aftermath",
      regionalCamera:camera("poem-and-memory",larger,[109.5,34.5,1.11]),
      when:"757年回京 · 806年写成《长恨歌》",area:"马嵬 · 长安 · 睢阳",
      heading:"史书记下了驿站的事，诗接着写下了思念",
      opening:"文学一幕只用真实地点回望。海上仙山出现在读诗提示里。",
      caption:"今日地望 · 史书记载与文学演绎",
      sites:["mawei","changan","suiyang"],
      relatedStories:[link("city-suiyang","睢阳之守")],
      storyStrip:{kind:"record",title:"从史书记载到《长恨歌》",topFirst:true,
        steps:[item("马嵬史事","fort"),item("诗写分离","book","poet"),item("仙山想象","wave")]},
      spoken:[
        say("下一年，唐军收复长安。玄宗从蜀地回京。到了八百零六年，离马嵬之变已有半个世纪，白居易写成《长恨歌》。诗里记住了军士不肯走、杨贵妃在马嵬死去，也把玄宗后来的思念写了下去。","memory"),
        say("海上仙山、方士在那里找到杨贵妃，是《长恨歌》的想象。用这一段读白居易如何写离别。回到当年马嵬，史书留下的是求食、停步和一道死令。"),
        say("把时间再拨回唐军收复长安前。地图向东，到河南的睢阳。那里的人还等不到援兵。","resolution"),
      ],
      actions:[
        pin("唐军收复长安","changan","tang","长安 · 757年重新收复"),
        pin("离马嵬之变已有半个世纪","mawei","xuanzong","马嵬 · 756年史事"),
        strip("离马嵬之变已有半个世纪",0,"史书写军士停步、杨国忠被杀、杨贵妃被赐死。"),
        strip("白居易写成《长恨歌》",1,"诗沿马嵬的历史事件，写生死分别和思念。"),
        strip("海上仙山",2,"海上仙山、寻找魂魄属于文学想象。"),
        look("地图向东",[112.87,34.85,1.25],"由关中转到河南。进入睢阳篇，回到两京收复之前。"),
        pin("到河南的睢阳","suiyang","tang","睢阳 · 下一篇"),
      ],sources:[chronicle,xuanzong,poem,poemTale,shuYin],
    },
  ],{eraLabel:"唐 · 天宝与至德之交",shortLabels:true});
}
