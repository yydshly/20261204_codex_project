import {westernJinCharacterArt} from "./character-art.mjs";
import {callout,character,episode,focus,link,original,place as namedPlace,say} from "./pre-qin-episode-tools.mjs";

export const liuKunId = "emotion-hero-liu-kun";
export const liuKunTitle = "刘琨与晋阳 · 让人回来，守一座城";

const jin = ["《晋书》卷六十二 · 刘琨传","https://zh.wikisource.org/wiki/晉書/卷062#劉琨"];
const han = ["《晋书》卷一〇一 · 刘元海载记","https://zh.wikisource.org/wiki/晉書/卷101#劉元海"];
const fall = ["《资治通鉴》卷八十八 · 312年晋阳失守与收复","https://zh.wikisource.org/wiki/資治通鑑/卷088"];
const departure = ["《资治通鉴》卷八十九 · 乐平之战与刘琨入蓟","https://zh.wikisource.org/wiki/資治通鑑/卷089"];
const aftermath = ["《资治通鉴》卷九十 · 刘琨遇害及余部去向","https://zh.wikisource.org/wiki/資治通鑑/卷090"];
const archaeology = ["晋阳古城考古与遗址保护 · 山西省文物部门消息","https://www.jcgov.gov.cn/dtxx/sxyw/202211/t20221126_1706303.shtml"];
const huguan = ["《山西通志》 · 壶口关与古壶关","https://www.shidianguji.com/mid-page/7556361724842704942"];
const yangyi = ["复旦大学历史地理研究中心 · 阳邑故城","https://tgaz.fudan.edu.cn/tgaz/placename/hvd_95592"];
const yangqu = ["《永乐大典》 · 阳曲县建置沿革","https://www.shidianguji.com/book/YLDD00001/chapter/1loj8jhhdquy2"];
const feihu = ["中国农业大学老教授协会 · 涞源、蔚州与飞狐道","https://ljs.cau.edu.cn/art/2020/1/6/art_17617_658308.html"];
const jicheng = ["北京市文物局《北京史地》· 蓟城与幽州","https://wwj.beijing.gov.cn/bjww/resource/cms/article/bjww_362762/10831107/2020072009052967306.pdf#page=72"];
const atlas = ["中国疆域变迁 · 永嘉之乱与南渡","../geography/#chapter/yongjia-southern-northern"];
const place = (name,...details)=>({...namedPlace(name,...details),mapName:name.split(" · ",1)[0]});

const places = {
  jinyang:place("晋阳 · 今太原晋源古城一带",[112.447,37.711],archaeology,"并州治所在晋阳。旧城位于今太原西南、汾河以西。城门、军营与当时农田的位置未在这张图上复原。","left"),
  lishi:place("离石 · 今山西吕梁离石一带",[111.134,37.517],han,"刘渊在西河郡离石起兵。这里只标离石一带，左国城及当年营地未定位。","left"),
  ye:place("邺 · 今河北临漳一带",[114.63,36.27],jin,"东嬴公司马腾从晋阳移镇邺，不少百姓跟随。虚线连接两地，沿途停驻未详。","right"),
  gate:place("壶口关 · 上党一带约位",[113.30,36.10],huguan,"刘琨任上疏提到壶口关。方志区分不同的壶口关旧地，这里只取上党区域。","left"),
  luoyang:place("洛阳 · 西晋旧都",[112.645,34.722],fall,"晋怀帝时的都城。311年被刘聪所建政权的军队攻入。","left"),
  pingyang:place("平阳 · 今山西临汾一带",[111.52,36.08],fall,"312年刘聪的朝廷在平阳。图以两地标出攻晋阳的大致来向，不还原各营行程。","left"),
  yanmen:place("雁门 · 今晋北一带",[112.83,39.10],jin,"《晋书》记刘琨出御雁门乌丸。北移的虚线只标大方向，晋军具体驻点未详。","left"),
  changshan:place("常山 · 今冀中西部一带",[114.55,38.14],fall,"《资治通鉴》载刘琨东往常山、中山一带收兵。图仅取常山郡方向，未定驻地和道路。","right"),
  daidi:place("代地 · 平城一带参照",[113.30,40.09],jin,"以今大同一带帮助定位代地。刘琨向拓跋猗卢求援，与后来拓跋部众来投是两次不同的事。","left"),
  yangyi:place("阳邑 · 今太谷阳邑一带",[112.68,37.41],yangyi,"《晋书·刘琨传》记收复晋阳后，刘琨移居阳邑城，招集离散的人。这里取古地望约位。","right"),
  yangqu:place("阳曲 · 今太原东北一带约位",[112.64,38.01],yangqu,"《资治通鉴》记刘琨招集离散者的驻地是阳曲。地名沿革有迁移，图只标太原东北一带以区分阳邑。","right"),
  leping:place("乐平 · 今晋中东部约位",[113.68,37.62],departure,"韩据在乐平坫城受围。只用今昔阳附近指出乐平一带，伏击位置未定。","right"),
  xiangguo:place("襄国 · 今河北邢台一带",[114.54,37.06],departure,"石勒的据点。并州易手后，《资治通鉴》记阳曲和乐平居民被迁到襄国。","right"),
  feihu:place("飞狐 · 今涞源与蔚县之间",[114.58,39.65],feihu,"太行山北段的通道。《晋书》和《资治通鉴》都记刘琨从飞狐入蓟，逐段行程未详。","left"),
  ji:place("蓟 · 今北京西南一带",[116.35,39.88],jicheng,"西晋末幽州治所。段匹磾在此接纳刘琨，刘琨后来在段氏内争中遭拘并被杀，地点按城址范围约标。","left"),
  liaoxi:place("辽西 · 今辽西一带约位",[120.5,41.15],aftermath,"刘琨死后，卢谌、崔悦率部分旧部往辽西，拥立刘群。此点标区域，不指具体营地。","right"),
  jiankang:place("建康 · 今南京一带",[118.78,32.06],aftermath,"东晋朝廷所在。温峤先奉刘琨表到建康，后来也为刘琨上疏。","right"),
  jingkou:place("京口 · 今江苏镇江一带",[119.45,32.21],jin,"祖逖曾寓居京口。下一篇转到长江沿岸，看他如何招募部曲北渡。","right"),
};

const early = {id:"jin",name:"西晋",color:"#21566c"};
const court = {id:"jin",name:"东晋朝廷",color:"#21566c"};
const rival = {id:"liu-han",name:"刘氏的汉",color:"#983f26"};
const north = {id:"tuoba",name:"拓跋部 · 援晋",color:"#366249"};
const shi = {id:"shi-le",name:"石勒部 · 襄国",color:"#743756"};
const duan = {id:"duan",name:"段匹磾 · 蓟",color:"#365e53"};
const frame = {map:"western-jin",mapLayout:"jinyang-return",eraLabel:"西晋",prioritizeCityLabels:true,characterArt:westernJinCharacterArt};
const near = [110.20,35.9,114.75,39.15];
const northChina = [109.4,33.7,118.6,42.1];
const taiyuan = [111.84,37.17,113.08,38.22];
const exit = [111.5,36.55,117.1,40.65];
const last = [111.4,30.2,122.55,42.35];
const camera = (name,bounds,start)=>({id:liuKunId+"-"+name,bounds,start});
const city = (cue,place,owner,label)=>({type:"city-control",cue,place,owner,label});
const move = (cue,path,direction,tone,traveler,until)=>({
  type:"bearing",cue,paths:[path],direction,tone,traveler,until,travelMs:4700,
  approximate:true,arrow:true,compact:true,priorityLabel:true,
});
const ring = (cue,place,until)=>({type:"bearing",cue,rings:[place],tone:"army",until});
const show = (cue,...parties)=>({type:"faction-focus",cue,parties});
const steer = (cue,view,guidance)=>({...callout(cue,guidance),view});
const cards = (cue,step)=>({type:"palace-sequence",layout:"jinyang-rebuild",compact:true,place:"jinyang",cue,step,diagram:{
  title:"晋阳的城里与城外",rows:[
    ["收葬遗骨","先安置死者","resident"],
    ["重建市集","让活人回来","house"],
    ["带盾耕地","城门也要守","stalk"],
  ],
}});

const near311 = {
  replaceTerritories:true,territories:{},principal:"jin310",region:northChina,locatorOverview:"西晋北部与刘氏的汉",
  references:[
    {place:"jin310",coords:[115.29,35.51],name:"西晋",shape:{id:"Western Jin",year:310},color:"#568498"},
    {place:"han310",coords:[110.55,36.39],name:"汉",shape:{id:"Former Zhao",year:310},color:"#b87353"},
    {place:"chengHan310",coords:[104.14,29.9],name:"成汉",shape:{id:"Cheng Han",year:310},color:"#879577"},
  ],
};
const by318 = {
  replaceTerritories:true,territories:{},principal:"jin318",region:last,locatorOverview:"并州、幽州与江南",
  references:[
    {place:"jin318",coords:[117.55,30.58],name:"东晋",shape:{id:"Western Jin",year:318},color:"#568498"},
    {place:"han318",coords:[110.07,35.68],name:"汉",shape:{id:"Former Zhao",year:318},color:"#b87353"},
    {place:"chengHan318",coords:[104.14,29.9],name:"成汉",shape:{id:"Cheng Han",year:318},color:"#879577"},
  ],
};

export function liuKunEpisode(quote) {
  return episode(places,[
    {
      ...frame,phase:"opening",regionalCamera:camera("arrive",northChina,[112.87,36.96,1.1]),
      when:"307年 · 永嘉元年",area:"并州晋阳 · 西面离石 · 东南邺",
      heading:"庾衮在山上避乱，刘琨到晋阳接了一座残城",
      caption:"底色为西晋旧范围 · 307年按据点辨势力",
      sites:["jinyang","lishi","ye","gate"],
      opening:"先找太原西南的晋阳，再看刘渊所在的离石，以及人口离开的方向。",
      factions:[early,rival],
      spoken:[
        say("上一回，庾衮带乡亲在山里避兵。这一回把时间拨回三百零七年。往北来到今天山西太原的西南一带，这里是晋阳，西晋并州官府所在的地方。","context"),
        say("西晋的朝廷还在洛阳，地方已经打乱。晋阳往西，是刘渊起兵的离石。他原是匈奴的部帅，三年前自立为汉王。这里的汉，是刘渊新建的政权。"),
        say("并州饥荒，先前镇守这里的司马腾移到东南的邺。不少百姓跟他走，路上还有携老扶弱的人。接任并州刺史的是刘琨。他上表说经过壶口关，后来带着招募来的一千多人，边打边走，到了晋阳。"),
      ],
      actions:[
        city("这里是晋阳","jinyang","jin","晋阳 · 今太原晋源"),show("这里是晋阳","jin"),
        city("朝廷还在洛阳","luoyang","jin","洛阳 · 西晋朝廷"),
        city("刘渊起兵的离石","lishi","liu-han","离石 · 刘渊据点"),
        character("刘渊起兵的离石","lishi","刘渊","emperor","在离石起兵","司马腾移到东南的邺"),
        show("刘渊起兵的离石","jin","liu-han"),
        city("司马腾移到东南的邺","ye","jin","邺 · 司马腾移镇"),
        move("司马腾移到东南的邺",["jinyang","ye"],"司马腾部 · 东南移邺","army","column","不少百姓跟他走"),
        move("不少百姓跟他走",["jinyang","ye"],"并州百姓 · 随往东南","civilian","family","他上表说经过壶口关"),
        character("司马腾移到东南的邺","ye","司马腾","prince","移镇到邺","他上表说经过壶口关"),
        city("他上表说经过壶口关","gate","jin","壶口关 · 上党约位"),
        steer("他上表说经过壶口关",[112.75,37.03,1.48],"只连上表提及的壶口关与到任的晋阳。"),
        move("他上表说经过壶口关",["gate","jinyang"],"刘琨 · 取道上党赴晋阳","planned","column"),
        character("到了晋阳","jinyang","刘琨","officer","并州刺史到任"),
      ],
      sources:[jin,han,huguan,archaeology],
    },
    {
      ...frame,phase:"action",regionalCamera:camera("city",taiyuan,[112.46,37.71,1.17]),
      when:"307年起 · 招集流民与重整城防",area:"晋阳 · 城门与城外田地",
      heading:"要守下去，先让还有家可回的人回来",
      caption:"城门、田地和人物均为示意 · 古城约位",
      sites:["jinyang"],factions:[early],
      opening:"把镜头留在晋阳。市集重新开了，出城耕种的人还得带盾。",
      spoken:[
        say("刘琨到晋阳时，官署已经被烧，活下来的人也饿得厉害。他带人清掉荆棘，收葬遗骨，重建官署和市集，再招抚逃散的百姓。","context"),
        say("流民渐渐回来，史书写城里又能听见鸡鸣狗叫。可是外面还有劫掠，城门常成了交战的地方，百姓得背着盾出城耕地。白天要种地，遇到来袭又得护住自己。"),
        say("刘琨在城里收留来投的人，也得让他们愿意留下。本传说，他善于招抚，却难以约束部众。有人来，也有人接着走。史书没有写下这些人家各姓什么，也没有说最后有多少户留下。","resolution"),
      ],
      actions:[
        city("刘琨到晋阳时","jinyang","jin","晋阳 · 并州治所"),show("刘琨到晋阳时","jin"),
        character("刘琨到晋阳时","jinyang","刘琨","officer","接管晋阳"),
        cards("收葬遗骨",0),cards("重建官署和市集",1),
        character("流民渐渐回来","jinyang","归来百姓","villager","回到晋阳耕种"),
        cards("百姓得背着盾出城耕地",2),
        {type:"field-plot",cue:"百姓得背着盾出城耕地",place:"jinyang"},
        {type:"field-state",cue:"百姓得背着盾出城耕地",place:"jinyang",state:"plowing"},
        callout("有人来，也有人接着走","招抚让一部分人返乡，来去和留下的人数没有完整记载。"),
      ],
      sources:[jin,archaeology],
    },
    {
      ...frame,map:"yongjia",physical_map:true,contextMap:near311,phase:"action",
      regionalCamera:camera("breach",northChina,[112.7,36.6,1.12]),
      when:"311—312年 · 洛阳失守，晋阳遇袭",area:"平阳 · 洛阳 · 雁门 · 晋阳",
      heading:"晋阳守了几年，为什么会从内部失去防备",
      caption:"310年疆域例 · 311、312年城池易手另标",
      sites:["pingyang","luoyang","jinyang","yanmen","changshan"],factions:[early,rival],
      opening:"先看汉军拿下洛阳，再看刘琨出兵在外时，晋阳城里发生了什么。",
      spoken:[
        say("三百一十一年，刘渊已经去世。他的儿子刘聪继位，汉军从平阳一方攻入洛阳，晋怀帝被俘。第二年，刘琨仍在晋阳，处置了一件改变战局的事。","context"),
        say("晋阳令徐润是刘琨信任的人。将领令狐盛多次劝刘琨不要让徐润干政，反被徐润进谗。刘琨没有查清就杀了令狐盛。令狐盛的儿子令狐泥投奔刘聪，告诉了对方晋阳的虚实。"),
        say("关于刘琨离城做什么，本传写他到北面的雁门应敌，《资治通鉴》写他往东收兵。两书都写汉军乘虚到了晋阳，太原太守高乔降了。刘琨没能赶回去救城，他的父亲和母亲也在这场变故中遇害。","resolution"),
      ],
      actions:[
        city("他的儿子刘聪继位","pingyang","liu-han","平阳 · 刘聪的朝廷"),show("他的儿子刘聪继位","jin","liu-han"),
        character("他的儿子刘聪继位","pingyang","刘聪","emperor","汉主在平阳","第二年，刘琨仍在晋阳"),
        move("汉军从平阳一方攻入洛阳",["pingyang","luoyang"],"汉军 · 洛阳失守","army","column","第二年，刘琨仍在晋阳"),
        city("晋怀帝被俘","luoyang","liu-han","311年 · 洛阳失守"),
        steer("第二年，刘琨仍在晋阳",[112.12,37.54,1.55],"下一年，注意晋阳、西南的平阳和北面的雁门。"),
        city("第二年，刘琨仍在晋阳","jinyang","jin","晋阳 · 刘琨驻守"),
        character("晋阳令徐润","jinyang","徐润","officer","晋阳县令"),
        character("将领令狐盛多次劝","jinyang","令狐盛","officer","劝阻徐润干政","刘琨没有查清就杀了令狐盛"),
        character("令狐盛的儿子令狐泥","jinyang","令狐泥","officer","出城投奔汉","本传写他到北面的雁门应敌"),
        move("令狐盛的儿子令狐泥",["jinyang","pingyang"],"令狐泥 · 向西南投汉","custody","rider","两书都写汉军乘虚到了晋阳"),
        city("到北面的雁门应敌","yanmen","jin","雁门 · 本传所记"),
        move("到北面的雁门应敌",["jinyang","yanmen"],"北向雁门 · 《晋书》","planned",null,"两书都写汉军乘虚到了晋阳"),
        city("写他往东收兵","changshan","jin","常山 · 《通鉴》所记"),
        move("写他往东收兵",["jinyang","changshan"],"东向常山 · 《通鉴》","envoy",null,"两书都写汉军乘虚到了晋阳"),
        callout("写他往东收兵","刘琨离城，《晋书》写向北应敌，《资治通鉴》写向东收兵。去路有异记。"),
        move("两书都写汉军乘虚到了晋阳",["pingyang","jinyang"],"汉军 · 趁虚逼近晋阳","army","column"),
        city("太原太守高乔降了","jinyang","liu-han","312年 · 晋阳失守"),
        character("太原太守高乔降了","jinyang","高乔","officer","太原太守降汉"),
      ],
      sources:[jin,fall,atlas],
    },
    {
      ...frame,map:"yongjia",physical_map:true,contextMap:near311,phase:"action",
      regionalCamera:camera("rescue",northChina,[112.30,38.35,1.55]),
      when:"312年 · 拓跋部出援",area:"代地 · 晋阳 · 阳邑或阳曲",
      heading:"盟军夺回城，刘琨还得再找走散的人",
      caption:"310年例 · 阳邑、阳曲分标",
      sites:["daidi","jinyang","yangyi","yangqu"],factions:[early,rival,north],
      opening:"分开看三件事：北来的援军、城里被掠走的居民、刘琨重新招集的人。",
      spoken:[
        say("刘琨向北面的拓跋猗卢求援。猗卢是鲜卑拓跋部的首领，此时受西晋封为代公。猗卢派兵南下，自己也带兵跟进。刘琨重新收拢的散兵，为来援的人引路。","context"),
        say("汉军撤走时，掳走了不少晋阳居民。拓跋军追上去击败汉军，留下箕澹等人守晋阳，又送给刘琨车马和牲畜。城夺回来了，百姓被掳到哪里，史书没按户交代。"),
        say("刘琨又开始招集失散的人。他这次住在哪里，《晋书》写阳邑，《资治通鉴》写阳曲。把两个地点分开看。城里还有盟军，刘琨一时能再站稳。","resolution"),
      ],
      actions:[
        city("北面的拓跋猗卢求援","daidi","tuoba","代地 · 北方援军"),
        city("北面的拓跋猗卢求援","jinyang","liu-han","晋阳 · 此时尚未收复"),
        character("拓跋部的首领","daidi","拓跋猗卢","prince","代公出援","汉军撤走时"),
        show("拓跋部的首领","jin","liu-han","tuoba"),
        move("猗卢派兵南下",["daidi","jinyang"],"拓跋援兵 · 向南赴晋阳","envoy","column"),
        callout("为来援的人引路","刘琨收拢失散士卒，为拓跋援兵向导。"),
        focus("掳走了不少晋阳居民","jinyang","resident","汉军退走时掳走居民","被掳者各自的去向未详","civilian"),
        city("留下箕澹等人守晋阳","jinyang","jin","312年 · 晋阳收复"),
        character("留下箕澹等人守晋阳","jinyang","箕澹","officer","留守晋阳"),
        {type:"focus-clear",cue:"城夺回来了"},
        steer("他这次住在哪里",[112.65,37.47,2.55],"阳邑、阳曲是两部书写的不同驻地，都标区域约位。"),
        city("《晋书》写阳邑","yangyi","jin","阳邑 · 《晋书》"),
        city("《资治通鉴》写阳曲","yangqu","jin","阳曲 · 《通鉴》"),
      ],
      sources:[jin,fall,yangyi,yangqu],
    },
    {
      ...frame,map:"yongjia",physical_map:true,contextMap:{replaceTerritories:true,territories:{},references:[],region:northChina,locatorOverview:"并州与太行山东西两侧"},phase:"action",
      regionalCamera:camera("leping",northChina,[113.25,38.11,1.4]),
      when:"316年 · 乐平失守，并州易手",area:"平城 · 乐平 · 襄国",
      heading:"新到的人还没安顿，刘琨决定出兵救乐平",
      caption:"316年按据点显示 · 进出路线为示意",
      sites:["daidi","leping","xiangguo","yangqu"],factions:[early,shi],
      opening:"看清太行两边。乐平在晋中东部，石勒的据点襄国在山脉另一侧。",
      spoken:[
        say("三百一十六年，猗卢死了，拓跋部离散。刘琨的儿子刘遵和箕澹，带着一批部众来归。刘琨到平城一带接纳他们。这时，太行山东面的石勒派兵，围住了乐平太守韩据。","context"),
        say("韩据在乐平求救。箕澹和卫雄劝刘琨，先守住险要，让新来的人休息和耕种，等站稳再打。刘琨想趁刚集结的势头救乐平，还是派箕澹带兵去。箕澹追击时中了埋伏，军队大败，韩据弃城离开。"),
        say("并州又遇大旱。刘琨手下的李弘把并州交给石勒。石勒把阳曲、乐平的百姓迁到襄国，就是今天河北邢台一带。刘琨当年招人返乡。到这里，史书记下的是一批百姓被迫离开家园。","resolution"),
      ],
      actions:[
        city("刘琨到平城一带","daidi","jin","平城 · 接纳来归部众"),
        character("刘琨到平城一带","daidi","刘琨","officer","接纳新来部众","韩据在乐平求救"),
        city("太行山东面的石勒派兵","xiangguo","shi-le","襄国 · 石勒据点"),
        character("太行山东面的石勒派兵","xiangguo","石勒","officer","兵围乐平","箕澹追击时"),
        show("太行山东面的石勒派兵","jin","shi-le"),
        move("太行山东面的石勒派兵",["xiangguo","leping"],"石勒部 · 西向围乐平","army","column","箕澹和卫雄劝刘琨"),
        city("韩据在乐平求救","leping","jin","乐平 · 韩据求援"),
        ring("韩据在乐平求救","leping","韩据弃城离开"),
        character("韩据在乐平求救","leping","韩据","officer","守城向刘琨求援"),
        callout("箕澹和卫雄劝刘琨","先守险、耕种和休整，还是马上出兵救乐平？"),
        character("箕澹追击时","leping","箕澹","officer","援军中伏","韩据弃城离开"),
        city("韩据弃城离开","leping","shi-le","316年 · 乐平失守"),
        steer("把阳曲、乐平的百姓迁到襄国",[113.68,36.69,2.0],"从阳曲、乐平往东南看襄国。两条虚线标被迁方向。"),
        city("把阳曲、乐平的百姓迁到襄国","yangqu","shi-le","阳曲 · 百姓被迁"),
        move("把阳曲、乐平的百姓迁到襄国",["leping","xiangguo"],"乐平 → 襄国","custody","family"),
        move("把阳曲、乐平的百姓迁到襄国",["yangqu","xiangguo"],"阳曲 → 襄国","civilian","family"),
        character("就是今天河北邢台一带","xiangguo","迁来百姓","villager","阳曲乐平居民"),
      ],
      sources:[jin,departure,atlas],
    },
    {
      ...frame,map:"yongjia",physical_map:true,contextMap:{replaceTerritories:true,territories:{},references:[],region:exit,locatorOverview:"并州至幽州"},phase:"action",
      regionalCamera:camera("flight",exit,[114.97,38.57,.91]),
      when:"316—317年 · 自飞狐入蓟",area:"晋阳 · 飞狐道 · 蓟",
      heading:"并州守不住了，刘琨经飞狐到蓟城",
      caption:"并州易手后按据点显示 · 过飞狐的路线示意",
      sites:["jinyang","feihu","ji"],factions:[shi,duan],
      opening:"刘琨不能再守并州。东去蓟城的路，史书明确记了飞狐。",
      spoken:[
        say("并州已经守不住，幽州刺史段匹磾派人来请刘琨。段匹磾是鲜卑段部的首领之一，驻在蓟，就是今天北京城西南一带。两人有共同的对手，都是石勒。","context"),
        say("刘琨带人向东北去，经飞狐进了蓟。飞狐是今河北涞源和蔚县之间的古道。史书只记这条通道和最终到了蓟。地图画的是方向，中途每个落脚点并不清楚。"),
        say("段匹磾和刘琨结为兄弟，两家结亲，后来还一道谋划打石勒。刘琨有了暂时落脚的地方。他在晋阳招回的居民有多少也到了这里，两书都没留下名单。","resolution"),
      ],
      actions:[
        city("并州已经守不住","jinyang","shi-le","晋阳 · 并州失守"),show("并州已经守不住","shi-le","duan"),
        steer("驻在蓟",[115.55,39.34,1.16],"段匹磾在蓟，刘琨由并州通过飞狐往东。"),
        city("驻在蓟","ji","duan","蓟 · 幽州治所"),
        character("驻在蓟","ji","段匹磾","officer","幽州刺史邀约"),
        city("经飞狐进了蓟","feihu","jin","飞狐 · 古道约位"),
        move("经飞狐进了蓟",["feihu","ji"],"刘琨与随众 · 经飞狐东去","civilian","party"),
        steer("飞狐是今河北涞源",[115.26,39.52,1.32],"并州最后离开的地点未详。虚线从史书记下的飞狐画到蓟。"),
        character("段匹磾和刘琨结为兄弟","ji","刘琨","officer","入蓟与段氏结盟"),
      ],
      sources:[jin,departure,feihu,jicheng],
    },
    {
      ...frame,map:"yongjia",physical_map:true,contextMap:by318,phase:"aftermath",eraLabel:"东晋初",
      regionalCamera:camera("memory",last,[118.12,39.01,1.3]),
      when:"318年及此后 · 蓟、辽西、建康",area:"蓟城 · 辽西 · 建康",
      heading:"一封被截的信，和一首留下来的诗",
      caption:"318年疆域例 · 段氏与余部按地点标示",
      sites:["ji","liaoxi","jiankang","jingkou"],factions:[duan,court],
      opening:"先看蓟城里的人，再沿地图看旧部往辽西、奏表到建康。",
      spoken:[
        say("段家内争时，刘琨的儿子刘群随段匹磾外出，被段末波扣住。段末波想借刘群的信拉拢刘琨，信让段匹磾的人截住了。刘琨说，即使收到儿子的信，也不会背弃盟约。段匹磾起初没有杀他的意思，后来怕有人拥戴刘琨，还是把他扣下。","context"),
        say("刘琨被拘，写诗给旧部卢谌。《晋书》留下了最后两句。"),
        say(quote.text,"quote"),
        say("三百一十八年，段匹磾杀了刘琨，几名子侄也一同遇害。卢谌、崔悦带一部分旧部往辽西，继续奉刘群为主。后来他们和在建康的温峤上书，晋廷准许吊祭，追赠刘琨。","memory"),
        say("晋阳有人回来耕种，也有人后来被迁走。那几年还有人选择带着亲族渡江。下一篇回到三百一十三年，沿长江去看祖逖。","resolution"),
      ],
      actions:[
        city("段家内争时","ji","duan","蓟 · 段匹磾驻地"),show("段家内争时","duan","jin"),
        character("信让段匹磾的人截住了","ji","段匹磾","officer","截获刘群来信"),
        focus("信让段匹磾的人截住了","ji","letter","给父亲的信被截","史书记文书被截，没有确切的送信路线","custody"),
        city("刘琨被拘","ji","duan","蓟 · 刘琨被拘"),
        character("刘琨被拘","ji","刘琨","officer","被拘时赠诗","段匹磾杀了刘琨"),
        {type:"focus-clear",cue:"刘琨被拘"},
        original(quote,"三百一十八年"),
        city("段匹磾杀了刘琨","ji","duan","318年 · 刘琨遇害"),
        city("卢谌、崔悦带一部分旧部","liaoxi","duan","辽西 · 旧部落脚约位"),
        move("卢谌、崔悦带一部分旧部",["ji","liaoxi"],"卢谌、崔悦 · 往辽西","civilian","party","后来他们和在建康的温峤"),
        character("继续奉刘群为主","liaoxi","刘群","officer","与刘琨旧部会合","沿长江去看祖逖"),
        steer("后来他们和在建康的温峤",[117.5,34.8,.94],"旧部从辽西上表，温峤也在建康为刘琨上疏。"),
        city("后来他们和在建康的温峤","jiankang","jin","建康 · 东晋朝廷"),
        character("后来他们和在建康的温峤","jiankang","温峤","officer","为刘琨上疏","沿长江去看祖逖"),
        city("沿长江去看祖逖","jingkou","jin","京口 · 下一篇祖逖"),
      ],
      nextTheme:link("guard-early-zu-ti","祖逖渡江"),
      sources:[jin,aftermath,jicheng,atlas],
    },
  ],{shortLabels:true});
}
