import {tangCharacterArt} from "./character-art.mjs";
import {arrow,callout,character,episode,focus,link,place,say} from "./pre-qin-episode-tools.mjs";

export const twoCapitalsId = "guard-medieval-two-capitals";
export const twoCapitalsTitle = "郭子仪随军收复两京 · 进城以后";

const war = ["《资治通鉴》卷二百二十 · 凤翔出兵与两京收复","https://zh.wikisource.org/wiki/資治通鑑/卷220"];
const tang = ["《旧唐书》卷一百二十 · 郭子仪传","https://zh.wikisource.org/wiki/舊唐書/卷120"];
const allies = ["《旧唐书》卷一百九十五 · 回纥传","https://www.shidianguji.com/book/LS0016/chapter/1kgiay4h463nk"];
const court = ["《旧唐书》卷十 · 肃宗本纪","https://zh.wikisource.org/wiki/舊唐書/卷10"];
const fengl = ["陕西师范大学历史文化名城数据库 · 唐代凤翔","https://lishiwenhua.snnu.edu.cn/info/1614/8721.htm"];
const temple = ["《西安市志》第七卷 · 香积寺地望","https://dfz.shaanxi.gov.cn/zslm/fzzlk/xbsxsxz/xbsxz/xas_16198/201711/P020240923626792713048.pdf#page=147"];
const shan = ["三门峡市历史文化保护规划 · 陕州故城遗址","https://www.smx.gov.cn/group1/M00/04/A6/CqDI22aLWMCAHpsnAGVoPuh874A723.pdf#page=77"];
const ling = ["艾冲《灵州治城的变迁新探》· 唐灵武郡地望","https://www.nopss.gov.cn/NMediaFile/2013/0402/MAIN201304021557000480494521470.pdf"];
const hexi = ["《旧唐书》卷一百八十七下 · 袁光庭传","https://zh.wikisource.org/wiki/舊唐書/卷187下#袁光庭"];
const shrine = ["渭南市纪委 · 华州郭子仪祠堂","https://weinan.qinfeng.gov.cn/info/1220/74452.htm"];

const loc = (name,...args) => ({...place(name,...args),mapName:name.split(" · ",1)[0]});
const places = {
  suiyang:loc("睢阳 · 今河南商丘一带",[115.648,34.389],war,"睢阳失陷晚于收复长安、早于收复洛阳。","right"),
  lingwu:loc("灵武 · 唐灵州，今宁夏吴忠一带",[106.18,37.99],ling,"756年肃宗在灵武即位，此处取灵州古城研究所指区域。","left"),
  fengxiang:loc("凤翔 · 今宝鸡市凤翔区",[107.398,34.523],fengl,"757年唐肃宗以凤翔为驻地，广平王李俶从此率军出发。","left"),
  changan:loc("长安 · 唐西京，今陕西西安",[108.94,34.26],war,"图点取唐长安城地望。唐历九月先收复此处。","right"),
  xiangji:loc("香积寺北 · 今西安长安区一带",[108.879,34.15],temple,"以今香积寺地望结合史书所记寺北、沣水以东约示战场。交战线确址未定。","left"),
  changanSouth:loc("长安城南 · 绕城方位",[108.94,34.16],war,"按史书所记城南方向标示。图线不定位城门和道路。","left"),
  changEast:loc("长安东面 · 浐水方向",[109.06,34.275],war,"《通鉴》记回纥及西域援军绕城南，暂驻浐水以东。营地确址未定。","right"),
  tongguan:loc("潼关 · 渭河平原的东口",[110.269,34.606],war,"参照前篇唐关城地望。收复长安后郭子仪追至潼关，再向河南推进。","left"),
  shanzhou:loc("陕州 · 今河南三门峡旧陕州一带",[111.178,34.795],shan,"古陕州在三门峡一带，与现代省名陕西有别。唐军在新店击败燕军后进入陕城。","right"),
  luoyang:loc("洛阳 · 唐东京，今河南洛阳",[112.48,34.63],war,"示唐洛阳城所在区域。广平王李俶于唐历十月进城。","right"),
  ye:loc("邺郡 · 今临漳、安阳交界一带",[114.43,36.29],war,"《通鉴》记安庆绪离开洛阳后，到邺郡重新纠集军队。此处取邺城地区地望。","left"),
  uyghur:loc("回纥 · 北方草原政权，亦写作回鹘",[103.1,46.9],allies,"定位回纥所在的漠北草原区域，无出发营地或详细行程的记录。","left"),
  hexi:loc("河西走廊 · 从内地往西域的通道",[100.51,38.93],hexi,"内地叛乱期间，从西北调来的兵参与平乱，边镇留守的条件随之改变。","right"),
};

const tangArmy = {id:"tang",name:"唐军",color:"#305e50"};
const yanArmy = {id:"yan",name:"燕军 · 安史叛军",color:"#934834"};
const cavalry = {id:"uyghur",name:"回纥援军",color:"#2c5786"};
const corridor = [105.55,31.15,117.78,38.4];
const north = [96.9,31.15,119.8,51.01];
const west = [106.66,33.09,110.45,35.41];
const battle = [108.3,33.82,109.52,34.63];
const east = [108.15,32.74,115.75,37.15];
const luoyangDistrict = [110.99,33.62,114.33,35.89];
const frame = {
  map:"tang-before-rebellion",mapLayout:"two-capitals",physical_map:true,
  contextMap:{
    replaceTerritories:true,territories:{},principal:"tang",region:corridor,
    locatorOverview:"凤翔 · 长安 · 潼关 · 洛阳",
    references:[{place:"tang",name:"唐",coords:[110.69,32.91],shape:{id:"Tang Dynasty",year:754},color:"#bba17d"}],
  },
  initialTerritories:["tang"],factions:[tangArmy,yanArmy],characterArt:tangCharacterArt,prioritizeCityLabels:true,
  caption:"754年例 · 城池按旁白切换",
};
const coalition = {...frame,factions:[tangArmy,yanArmy,cavalry]};
const northContext = {
  ...frame.contextMap,region:north,locatorOverview:"漠北 · 灵武 · 凤翔",
  references:[...frame.contextMap.references,{place:"uyghur",name:"回纥汗国",coords:[102.7,47.5],
    shape:{id:"Uyghur Khaganate",year:754},color:"#738da5"}],
};
const camera = (part,bounds,start) => ({id:twoCapitalsId+"-"+part,bounds,start});
const pin = (cue,site,owner,label) => ({type:"city-control",cue,place:site,owner,label});
const person = (cue,site,name,role,detail,until) => ({...character(cue,site,name,role,detail,until),slot:name});
const travel = (cue,path,label,tone,traveler,until) =>
  ({...arrow(cue,path,label,tone,traveler,until),compact:true,priorityLabel:true,travelMs:4200});
const direction = (cue,path,label,tone,traveler,until) =>
  ({...travel(cue,path,label,tone,traveler,until),type:"bearing"});
const maneuver = (cue,place,vectors,tone,traveler,until) =>
  ({type:"battle-direction",cue,place,vectors,tone,traveler,until,arrow:true,approximate:true,compact:true,travelMs:1900});
const look = (cue,view,tip) => ({...callout(cue,tip),view});
const clear = cue => ({type:"focus-clear",cue});
const strip = (cue,step,note) => ({type:"story-strip",cue,step,note});
const item = (name,symbol) => ({name,symbol});

export function twoCapitalsEpisode() {
  return episode(places,[
    {
      ...frame,phase:"opening",regionalCamera:camera("from-suiyang",corridor,[111.43,34.95,1.08]),
      when:"757年唐历九月 · 先回到长安收复前",area:"睢阳 · 长安 · 洛阳 · 凤翔",
      heading:"睢阳城破前，唐军已经在长安以西集结",
      opening:"从睢阳向西看：长安是西京，洛阳是东京，当时两座都城仍归燕军控制。",
      sites:["suiyang","changan","luoyang","fengxiang"],
      spoken:[
        say("接上南霁云。睢阳失守之前，唐军已经打回长安。我们把时间拨回那一仗以前。长安是西京，洛阳是东京，地图上一西一东。这时，两座都城都在燕军手里。安禄山已死，他的儿子安庆绪在洛阳接掌叛军。","context"),
        say("唐肃宗就是马嵬分途后去了灵武的李亨。到了七百五十七年，他到长安以西的凤翔，在这里集结各地军队。曾率朔方军到灵武会合的郭子仪，也参加了这次收京。","context"),
      ],
      actions:[
        pin(null,"suiyang","tang","睢阳 · 上篇"),
        pin("长安是西京","changan","yan","长安 · 西京，燕军占据"),
        pin("洛阳是东京","luoyang","yan","洛阳 · 东京，燕军占据"),
        person("安庆绪在洛阳","luoyang","安庆绪","official","继安禄山掌燕军","唐肃宗就是"),
        look("到了七百五十七年",[109.0,34.93,1.18],"把视线转向关中西部。此时唐军的集结地是凤翔。"),
        pin("他到长安以西的凤翔","fengxiang","tang","凤翔 · 唐廷集结"),
        person("郭子仪","fengxiang","郭子仪","general","曾领朔方军赴灵武"),
      ],sources:[war,tang,court,fengl],
    },
    {
      ...coalition,phase:"action",contextMap:northContext,initialTerritories:["tang","uyghur"],
      regionalCamera:camera("mobei",north,[106.3,41.56,1.04]),
      when:"757年 · 唐与回纥会师",area:"漠北草原 · 灵武 · 凤翔",
      heading:"唐军在凤翔等到北方来的回纥骑兵",
      opening:"先认回纥在漠北的位置，再看骑兵南下的方向。虚线只示意来向。",
      caption:"754年例 · 回纥援军来向示意",
      sites:["uyghur","lingwu","fengxiang"],
      spoken:[
        say("朔方是唐朝的西北军镇，灵武一带原是肃宗即位后聚兵的地方。这次集结在更南面的凤翔。郭子仪又向肃宗建议向回纥求兵。回纥是北方草原上的政权，在漠北一带，后来的史书也常写作回鹘。","context"),
        say("回纥可汗派儿子叶护和将领帝德等前来。《资治通鉴》记，援军有四千多人，到凤翔与唐军会合。叶护是官号。广平王李俶是肃宗的儿子，他统领这支收京军，和叶护约为兄弟。","resolution"),
      ],
      actions:[
        pin("灵武一带原是","lingwu","tang","灵武 · 此前聚兵"),
        pin("更南面的凤翔","fengxiang","tang","凤翔 · 本次会师"),
        pin("回纥是北方草原上的政权","uyghur","uyghur","回纥 · 漠北一带"),
        direction("可汗派儿子叶护",["uyghur","fengxiang"],"向南 · 回纥骑兵赴凤翔","capital-allies","rider"),
        look("到凤翔与唐军会合",[107.25,39.15,1.27],"四千余人为《资治通鉴》的记数。中途驿程无确证。"),
        person("到凤翔与唐军会合","fengxiang","回纥叶护","soldier","可汗之子 · 援军将领","广平王李俶"),
        person("广平王李俶","fengxiang","广平王李俶","official","唐肃宗之子 · 收京军元帅"),
      ],sources:[war,allies,court,ling,fengl],
    },
    {
      ...coalition,phase:"action",regionalCamera:camera("to-xiangji",west,[108.11,34.20,1.08]),
      when:"757年唐历九月 · 凤翔出兵",area:"凤翔 → 香积寺北 → 长安城",
      heading:"收京军向东，先打长安城外",
      opening:"开进方向从凤翔指向长安城西南。香积寺北是战事所在区域。",
      caption:"香积寺以北 · 战场约位",
      sites:["fengxiang","xiangji","changan"],
      spoken:[
        say("唐历九月，李俶率朔方等军和回纥、西域援兵从凤翔出发，向东打长安。先到长安城西南，在香积寺以北、沣水以东摆阵。香积寺今天仍在西安，战线的细处已经不容易确定。","context"),
        say("《资治通鉴》把唐军分成前、中、后三军。李嗣业领前军，郭子仪在中军，王思礼带后军。燕军就在这支队伍的北面，两边都还在长安城外。","resolution"),
      ],
      actions:[
        pin(null,"fengxiang","tang","凤翔 · 唐军出发"),
        pin(null,"changan","yan","长安 · 仍是燕军占据"),
        travel("从凤翔出发",["fengxiang","xiangji"],"向东 · 凤翔到香积寺北","capital-tang","column","《资治通鉴》把唐军"),
        pin("香积寺以北","xiangji","tang","香积寺北 · 唐军摆阵"),
        look("香积寺今天仍在西安",[108.73,34.18,1.58],"此处按香积寺北、沣水东的大致方位标示。"),
        person("李嗣业领前军","xiangji","李嗣业","soldier","唐军 · 前军","燕军就在"),
        person("郭子仪在中军","xiangji","郭子仪","general","唐军 · 中军","燕军就在"),
        focus("王思礼带后军","xiangji","shield","前军、中军、后军","前军李嗣业，中军郭子仪，后军王思礼。","ink"),
        focus("燕军就在这支队伍的北面","xiangji","pass","北面是燕军，唐军还没有进城","两军在长安城外对阵。","ink"),
      ],sources:[war,tang,temple],
    },
    {
      ...coalition,phase:"action",regionalCamera:camera("battle",battle,[108.88,34.17,1.08]),
      when:"香积寺之战 · 先稳住阵脚，再从两面夹击",area:"香积寺北 · 长安",
      heading:"唐军一度后退，回纥骑兵打掉东面的伏兵",
      opening:"地图标战场约位，图签依次交代唐军前锋、东侧伏兵和侧后合击。",
      caption:"香积寺以北 · 阵势方位示意",
      sites:["xiangji","changan"],
      storyStrip:{kind:"record",title:"香积寺北的战局怎么变",topFirst:true,
        steps:[item("唐前军稳阵","shield"),item("打掉东面伏骑","soldier"),item("从侧后夹击","pass")]},
      spoken:[
        say("燕军先引唐军追过去，再齐力压上来。唐军一度后退，燕兵趁势冲向唐军运粮和军械的车队。李嗣业带前军顶了上去，唐军才稳下来。","context"),
        say("燕军还把精锐骑兵藏在战阵东面，准备绕到唐军身后。唐军探知后，朔方将领仆固怀恩领回纥骑兵，打掉了这支伏兵。李嗣业又同回纥兵绕到燕军阵后，和正面的大军合击。燕军败退，夜里陆续撤离长安。","resolution"),
      ],
      actions:[
        pin(null,"xiangji","tang","香积寺北 · 两军交战"),
        maneuver("再齐力压上来","xiangji",[[0,-84],[0,-17]],"capital-yan","column","李嗣业带前军"),
        maneuver("李嗣业带前军","xiangji",[[0,83],[0,20]],"capital-tang","column","燕军还把"),
        person("李嗣业带前军","xiangji","李嗣业","soldier","唐前军稳住阵脚","燕军还把"),
        strip("唐军才稳下来",0,"燕军压上来后，李嗣业领前军稳住阵脚。"),
        strip("藏在战阵东面",1,"唐军发现东面的伏骑，仆固怀恩带回纥骑兵迎击。"),
        maneuver("打掉了这支伏兵","xiangji",[[9,36],[85,13]],"capital-allies","rider","李嗣业又同"),
        person("朔方将领仆固怀恩","xiangji","仆固怀恩","general","领回纥骑兵击伏","李嗣业又同"),
        strip("绕到燕军阵后",2,"正面唐军与绕到阵后的兵马合击。"),
        maneuver("绕到燕军阵后","xiangji",[[68,22],[73,-63],[12,-61],[8,-20]],"capital-allies","rider","燕军败退"),
        maneuver("和正面的大军合击","xiangji",[[-9,82],[-9,18]],"capital-tang","column","燕军败退"),
        pin("燕军败退","xiangji","tang","香积寺北 · 燕军败退"),
      ],sources:[war,tang,allies,temple],
    },
    {
      ...coalition,phase:"action",regionalCamera:camera("changan-entry",battle,[108.94,34.24,1.12]),
      when:"唐历九月 · 长安先收复",area:"长安 · 城南 · 浐水以东",
      heading:"李俶在马前拦下一场劫掠，长安人出迎",
      opening:"西京的颜色转为唐。蓝线标回纥与西域援军从城南绕行，终点取浐水东面约位。",
      caption:"长安 · 一城收复后的交涉",
      sites:["changan","changEast"],
      spoken:[
        say("次日，唐军进入长安。回纥叶护想按照先前的约定行事。《资治通鉴》记，唐廷曾允回纥在破城后取得金帛，也允许他们掳走子女。长安百姓面对的，还有进城的兵会拿走什么、带走谁。","context"),
        say("李俶在叶护马前下拜。他说，如果现在抢掠长安，洛阳人会害怕，就会帮燕军死守，请把这件事留到洛阳。叶护答应了，带回纥和西域兵绕过城南，在浐水东面扎营。","context"),
        say("李俶带军入城，沿路有老人和孩子，有人欢呼，也有人哭。史书还记他留在长安三天安抚，随后带兵东行。","resolution"),
      ],
      actions:[
        pin(null,"changan","yan","长安 · 燕军夜撤"),
        pin("唐军进入长安","changan","tang","长安 · 唐军收复"),
        focus("按照先前的约定","changan","tablet","唐廷先前许过金帛和子女","长安收复当日，李俶向叶护交涉。","ink"),
        clear("李俶在叶护马前"),
        person("李俶在叶护马前","changan","广平王李俶","official","请求先保全长安","带回纥和西域兵"),
        person("叶护答应了","changan","回纥叶护","soldier","同意绕城东行","在浐水东面扎营"),
        direction("绕过城南",["changanSouth","changEast"],"绕城南 · 驻浐水以东","capital-allies","rider"),
        pin("在浐水东面扎营","changEast","uyghur","浐水东面 · 援军暂驻"),
        focus("沿路有老人和孩子","changan","resident","长安百姓沿街迎接","《通鉴》写有人欢呼，也有人哭。","ink"),
      ],sources:[war,tang,allies],
    },
    {
      ...coalition,phase:"action",regionalCamera:camera("east-road",east,[110.72,34.89,1.12]),
      when:"757年 · 从关中向河南推进",area:"长安 → 潼关 → 陕州 → 洛阳",
      heading:"长安收复后，燕军还在陕州组织抵挡",
      opening:"向东过潼关是陕州。陕州在今河南三门峡一带，图上区分燕军败退和唐军东进。",
      sites:["changan","tongguan","shanzhou","luoyang"],
      spoken:[
        say("长安的燕军先向东退到陕州。陕州不是陕西省，在今天河南三门峡一带。洛阳的安庆绪又派严庄带兵来，让退下来的人和新来的部队合在一起。","context"),
        say("再跟唐军往东。郭子仪先追到潼关，才出了关中。李俶所部向陕州推进。前面一仗夺回来的是长安，洛阳还在燕军手里。两军要在陕州一带再打一场。","resolution"),
      ],
      actions:[
        pin(null,"changan","tang","长安 · 已收复"),
        pin(null,"luoyang","yan","洛阳 · 燕军占据"),
        travel("先向东退到陕州",["changan","tongguan","shanzhou"],"向东撤 · 燕军退守陕州","capital-yan","column","再跟唐军往东"),
        travel("又派严庄带兵来",["luoyang","shanzhou"],"向西 · 燕军增援陕州","capital-yan","column","再跟唐军往东"),
        pin("陕州不是陕西省","shanzhou","yan","陕州 · 今河南三门峡一带"),
        travel("郭子仪先追到潼关",["changan","tongguan"],"向东 · 唐军出潼关","capital-tang","column"),
        pin("郭子仪先追到潼关","tongguan","tang","潼关 · 关中东口"),
        travel("向陕州推进",["tongguan","shanzhou"],"向东 · 潼关往陕州","capital-tang","column"),
      ],sources:[war,tang,shan],
    },
    {
      ...coalition,phase:"action",regionalCamera:camera("xindian",east,[112.87,35.08,1.17]),
      when:"757年唐历十月 · 新店之战与洛阳收复",area:"陕州 · 洛阳 · 邺郡",
      heading:"新店打完，燕军先撤，唐军再进洛阳",
      opening:"新店之战标在陕州区域，南山夹击只标方向。安庆绪撤离另用燕军色路线。",
      caption:"陕州约位 · 新店战场细部未详",
      sites:["shanzhou","luoyang","ye"],
      spoken:[
        say("两军在陕州一带的新店交战。郭子仪所部起初失利，燕军下山追赶。回纥援军从南山一侧袭击燕军后方，唐军再从正面夹击。燕军败了，唐军进入陕城。","context"),
        say("严庄奔回洛阳报信，安庆绪趁夜离城，后来退到黄河以北的邺郡。等到李俶进洛阳时，安庆绪已走。这样，唐军在唐历九月收复长安，十月又收回洛阳。","resolution"),
      ],
      actions:[
        pin(null,"shanzhou","yan","陕州一带 · 燕军守御"),
        pin(null,"luoyang","yan","洛阳 · 燕军尚在"),
        focus("新店交战","shanzhou","pass","新店 · 陕州一带的战事","郭子仪所部起初失利。战场确址不钉点。","ink"),
        maneuver("燕军下山追赶","shanzhou",[[66,-52],[19,-9]],"capital-yan","column","回纥援军从南山"),
        focus("从南山一侧袭击","shanzhou","soldier","南侧 · 回纥袭击燕军后方","《通鉴》记唐军与回纥军夹击燕军。","ink"),
        maneuver("从南山一侧袭击","shanzhou",[[34,85],[57,33],[59,-24]],"capital-allies","rider","燕军败了"),
        maneuver("再从正面夹击","shanzhou",[[-74,1],[-17,1]],"capital-tang","column","燕军败了"),
        clear("唐军进入陕城"),
        pin("唐军进入陕城","shanzhou","tang","陕城 · 唐军进入"),
        travel("严庄奔回洛阳报信",["shanzhou","luoyang"],"向东 · 严庄回洛阳报信","capital-yan","rider","等到李俶进洛阳"),
        travel("黄河以北的邺郡",["luoyang","ye"],"向北 · 安庆绪退到邺郡","capital-yan","party"),
        pin("黄河以北的邺郡","ye","yan","邺郡 · 安庆绪退到这里"),
        travel("等到李俶进洛阳",["shanzhou","luoyang"],"向东 · 唐军进入洛阳","capital-tang","column"),
        pin("等到李俶进洛阳","luoyang","tang","洛阳 · 唐历十月收复"),
      ],sources:[war,tang,allies,shan],
    },
    {
      ...coalition,phase:"aftermath",regionalCamera:camera("luoyang-people",luoyangDistrict,[112.45,34.52,1.1]),
      when:"洛阳收复以后 · 城中百姓",area:"洛阳 · 府库与市井",
      heading:"洛阳父老怎样让掠夺停下来",
      opening:"近看洛阳。图签区分《旧唐书》所记入库、市井受掠与《通鉴》所记父老筹罗锦。",
      caption:"洛阳 · 收复之后的两处史载",
      sites:["luoyang"],
      storyStrip:{kind:"record",title:"洛阳收复后，百姓还经历了什么",topFirst:true,
        steps:[item("唐军入城","fort"),item("府库市井受掠","chest"),item("父老筹罗锦","garment")]},
      spoken:[
        say("洛阳重新归唐后，百姓还没能安心。《旧唐书》的回纥传写，回纥军从府库拿走财帛，又在市井和村坊抢掠了三天。收复洛阳的一支援军，也让当地百姓遭了新的损失。","context"),
        say("《资治通鉴》还写，洛阳当地的父老提出筹措罗锦，拿给回纥，让抢掠停下来。罗锦是纹样精细的丝织品。史书没记下老人各自的名字，也没有逐家交代他们失去了什么。","resolution"),
      ],
      actions:[
        pin(null,"luoyang","tang","洛阳 · 已重新归唐"),
        strip("洛阳重新归唐后",0,"唐军收复东京以后，居民还要面对入城的军队。"),
        strip("在市井和村坊抢掠了三天",1,"府库、市井、村坊受掠见《旧唐书·回纥传》。"),
        strip("父老提出筹措罗锦",2,"《资治通鉴》记父老请以罗锦交涉，抢掠随后停止。"),
      ],sources:[war,allies],
    },
    {
      ...frame,phase:"aftermath",regionalCamera:camera("after",north,[109.35,35.72,1.52]),
      when:"两京收复后 · 战事仍在继续",area:"长安 · 洛阳 · 邺郡 · 河西走廊",
      heading:"有人等到回京，远处还有人等不到消息",
      opening:"回看两京与河北，再沿关中以西的河西走廊，进入下一篇伊州。",
      sites:["changan","luoyang","ye","hexi"],
      relatedStories:[link("emotion-fl-yuan-guangting","袁光庭守伊州")],
      spoken:[
        say("战还在打时，关东送来一百多名俘虏，原本奉命要杀。李勉劝唐肃宗，战乱里许多地方已经陷入敌手，一概处死会让这些人再无回头之路。唐肃宗随即赦了这批人。","context"),
        say("洛阳收复后，肃宗也从凤翔回到长安。又有百姓出城迎接，有人高兴，也有人哭。安庆绪却在河北重新招兵，两京收回来，战乱还没有结束。郭子仪的故乡一带，今天仍有祠堂纪念他。","memory"),
        say("我们把地图沿着长安向西拉开。朝廷要调边兵去东面平乱，远在西域的守军也因此越来越难等到援兵。下一篇沿河西走廊，去看袁光庭守着的伊州。","resolution"),
      ],
      actions:[
        pin(null,"changan","tang","长安 · 唐军收复"),
        pin(null,"luoyang","tang","洛阳 · 唐军收复"),
        focus("唐肃宗随即赦了这批人","fengxiang","tablet","李勉请赦关东送来的俘虏","凤翔标朝廷驻地。史书未记俘虏受赦的确切地点。","ink"),
        clear("肃宗也从凤翔回到长安"),
        travel("肃宗也从凤翔回到长安",["fengxiang","changan"],"向东 · 肃宗自凤翔回京","capital-tang","party"),
        pin("又有百姓出城迎接","changan","tang","长安 · 百姓迎肃宗回京"),
        pin("安庆绪却在河北重新招兵","ye","yan","邺郡 · 燕军重新集结"),
        look("把地图沿着长安向西拉开",[103.47,37.66,1.27],"沿河西走廊回看边兵东调。"),
        direction("调边兵去东面平乱",["hexi","changan"],"向东 · 西北边兵调往内地","capital-tang","column"),
        pin("沿河西走廊","hexi","tang","河西走廊 · 下一篇向西看"),
      ],sources:[war,tang,hexi,shrine],
    },
  ],{eraLabel:"唐 · 安史之乱",shortLabels:true});
}
