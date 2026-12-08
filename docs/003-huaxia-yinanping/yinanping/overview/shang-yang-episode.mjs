import {warringStates,warringStatesSource} from "./warring-states.mjs";

export const shangYangId = "emotion-exp-shang-yang";

const life = ["《史记·商君列传》","https://zh.wikisource.org/zh-hans/史記/卷068"];
const qinAnnals = ["《史记·秦本纪》","https://zh.wikisource.org/zh-hans/史記/卷005"];
const yueyangSite = ["中国考古学会、上海大学 · 秦汉栎阳城遗址","https://atics.shu.edu.cn/info/1005/1035.htm"];
const measure = ["上海博物馆 · 商鞅方升","https://www.shanghaimuseum.net/mu/show/202411/4335e32d-3cce-4602-955b-17ed7e0b9e59/"];
const stateMap = ["《中外历史纲要（上）》· 战国形势图","https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/aadd94cd-2d05-4716-aa25-dab70c9fc7a4.pkg/pdf.pdf#page=17"];
const hexiHistory = ["《陕西省志·大事记》· 秦魏争河西","https://dfz.shaanxi.gov.cn/zslm/fzzlk/xbsxsz/szdylpdf/201404/P020240923616206405975.pdf#page=40"];
const weyHistory = ["濮阳市人民政府 · 历史沿革","https://www.puyang.gov.cn/channel/list/18.html"];
const jinHistory = ["《资治通鉴·周纪一》","https://www.shidianguji.com/ens/book/SBCK029/chapter/SBCK029_2"];
const jinOutline = ["015 · 约前460年晋国范围的数据说明","../geography/territory-data.md"];

// Dots are regional anchors. Routes trace the direction given in the accounts.
const scene = {places:{
  jin:{name:"晋都新田",coords:[111.33,35.61]},
  qin:{name:"关中 · 秦",coords:[108.70,34.34]},
  yong:{name:"雍城（旧都）",coords:[107.39,34.52],labelSide:"left"},
  yueyang:{name:"栎阳（秦都）",coords:[109.28,34.64]},
  xianyang:{name:"咸阳",coords:[108.87,34.38]},
  yellowRiver:{name:"黄河",coords:[110.56,35.849]},
  hexi:{name:"河西 · 秦魏争地",coords:[110.07,35.15],labelSide:"left"},
  wei:{name:"魏 · 安邑一带",coords:[111.23,35.14]},
  wey:{name:"卫国 · 帝丘",coords:[115.00,35.71]},
  zhao:{name:"赵 · 邯郸",coords:[114.48,36.61]},
  han:{name:"韩 · 新郑",coords:[113.73,34.40]},
  qi:{name:"齐 · 临淄",coords:[118.32,36.86]},
  chu:{name:"楚 · 江汉",coords:[112.22,30.61]},
  yan:{name:"燕 · 蓟城一带",coords:[116.40,39.90]},
  zhou:{name:"东周 · 洛邑",coords:[112.45,34.66]},
  shang:{name:"商於一带",coords:[110.33,33.69]},
  qinEdge:{name:"秦东境（约位）",coords:[110.21,34.55]},
  chongquan:{name:"重泉（今蒲城一带）",coords:[109.59,34.95]},
}};

const bounds = [103.4,26.8,124.5,42.2];
const overview = [112.75,33.25,.98];
const jinView = [112.7,35.0,1.20];
const corridor = [110.25,34.14,1.75];
const qinWei = [109.65,34.95,2.20];
const guanzhong = [109.16,34.35,3.1];
const contextMap = {
  replaceTerritories:true, period:"战国", region:[103.4,27,123,42],
  caption:"战国初期 · 列国疆域示意",
  references:[
    {place:"qin",name:"秦 · 关中",idleLabel:"秦 · 关中",labelSide:"left",tone:"wu",locatorOffset:[-4,5],color:"#ac5a38"},
    {place:"wei",name:"魏 · 安邑一带",periodLabel:"魏国",compactName:"魏国",tone:"court",locatorOffset:[-5,-6],color:"#a77a40"},
    {place:"zhao",name:"赵 · 邯郸",periodLabel:"赵国",tone:"context",locatorOffset:[3,-7],color:"#8c819f"},
    {place:"han",name:"韩 · 新郑",periodLabel:"韩国",tone:"context",locatorOffset:[8,5],color:"#9e9b58"},
    {place:"qi",name:"齐 · 临淄",tone:"context",locatorOffset:[8,-4],color:"#6284a0"},
    {place:"chu",name:"楚 · 江汉",tone:"yue",locatorOffset:[-2,6],color:"#6c8b72"},
    {place:"yan",name:"燕 · 蓟城",tone:"context",locatorOffset:[8,-4],color:"#668d8f"},
    {place:"zhou",name:"周 · 洛邑",tone:"court",locatorOffset:[-2,7],color:"#8e6256"},
    {place:"jin",name:"晋国 · 新田",periodLabel:"晋国 · 都城新田",tone:"yue",locatorOffset:[-4,-7],color:"#347a71",
      earlierShape:{id:"Jin",year:-460}},
  ],
  territories:warringStates,
  principal:"qin",
};
const places = [
  {label:"关中",title:"战国秦国 · 渭水两岸的关中",description:"雍城、栎阳和咸阳都在秦的关中范围内。色块取《江山时序》前403至前331年的分镜。河西另标为秦魏争地。",source:warringStatesSource},
  {label:"栎阳",title:"秦都栎阳 · 今西安阎良一带",description:"秦孝公早期的都城。遗址出土了带有“栎阳”字样的陶片。",source:yueyangSite},
  {label:"河西",title:"秦魏争夺的河西",description:"这一段黄河的西岸，约在今陕西韩城、大荔一带，魏曾攻占少梁、临晋等地。黄色带标示位置，边缘只作示意。",source:hexiHistory},
  {label:"咸阳",title:"秦都咸阳",description:"前350年前后，秦迁都咸阳，继续推行县制、田制等改革。",source:measure},
  {label:"方升",title:"商鞅方升 · 上海博物馆藏",description:"器身刻有秦孝公时的容量标准，器底后来加刻秦统一后的诏书。",source:measure},
];

const cue = (text,fallback=0,cueOffset=0) => ({cue:text,fallback,cueOffset});
const say = (text,kind="narration") => ({text,kind});
const beat = (beat,title,detail) => ({beat,title,detail});
const key = (places,beat,timing) => ({type:"orientation",places,beat,...timing});
const focus = (place,beat,symbol,title,detail,timing,tone="ink") =>
  ({type:"focus",place,beat,symbol,title,detail,tone,...timing});
const move = (from,to,tone,traveler,travelMs,timing,options={}) =>
  ({type:"route",paths:[[from,to]],tone,traveler,travelMs,approximate:true,arrow:true,...timing,...options});
const guide = (guidance,timing,view) => ({type:"guidance",guidance,view,...timing});
const light = (places,timing) => ({type:"light",places,...timing});
// Locate the west bank against the existing Natural Earth river, without claiming a historical boundary.
const river = (timing,westBank) => ({type:"river-feature",river:"Huang",bounds:[110.20,34.63,110.65,35.94],
  place:westBank ? "hexi" : "yellowRiver", tone:westBank ? "contested" : "river",westBank,...timing});

function frame({phase,heading,when,area,lead,spoken,view=corridor,caption,...visual}) {
  return {
    phase,heading,orientation:{when,area,eraLabel:"东周·战国"},spoken,scene,contextMap,
    map:"jin-after",physical_map:true,roomForEraRail:true,showStoryMarkers:false,speechPacing:"continuous",
    regionalCamera:{id:shangYangId,bounds,start:view},mapGuide:{opening:lead,places},
    caption:caption || contextMap.caption,
    narration:spoken.map(({text})=>text).join(""),
    time:spoken.reduce((ms,{text})=>ms+[...text].length*225+400,1000),
    ...visual,
  };
}

export function shangYangEpisode() {
  return [
    frame({
      phase:"opening",heading:"战国初中期，秦国面对谁",when:"前361年 · 秦孝公即位",area:"关中 · 黄河 · 东方列国",
      lead:"青绿色是晋国。都城新田在今山西侯马。",view:jinView,inlinePlayback:true,
      initialTerritories:["jin"],caption:"约前460年 · 晋国范围示意",
      stageBeats:[beat("three-jin","晋国分成三国","韩、赵、魏"),beat("qin-position","秦魏相邻","关中、黄河、河西"),beat("qin-appeal","秦孝公招人","想收回河西")],
      spoken:[
        say("春秋时有一个晋国。韩、赵、魏三家原来都在晋国掌权。","context"),
        say("后来三家瓜分了晋国的土地，分别建立韩、赵、魏三个国家。","context"),
        say("再往东是齐，北面是燕，南面是楚。","context"),
        say("秦在关中，也就是今天陕西中部的渭河一带。魏在秦的东面。","context"),
        say("魏国曾夺走秦在黄河西岸的一些土地。这一带叫河西。","context"),
        say("前三百六十一年，秦孝公当上国君。他下令寻找能帮秦国变强的人，也想收回河西。","context"),
      ],
      actions:[
        key(["jin"],"three-jin",cue("春秋时有一个晋国")),
        {type:"territory-context",places:["han"],outline:"jin",beat:"three-jin",...cue("分别建立韩",8260,2450),
          caption:"战国初期 · 虚线为晋国旧图",guidance:"虚线标出原来的晋国。"},
        {type:"territory-context",places:["han","zhao"],outline:"jin",...cue("分别建立韩",8700,2890)},
        {type:"territory-context",places:["han","zhao","wei"],outline:"jin",...cue("分别建立韩",9180,3370),
          guidance:"三种颜色分别是韩、赵、魏。"},
        {type:"territory-context",highlight:["qi","yan","chu"],...cue("再往东是齐",10920),view:overview,
          caption:contextMap.caption,guidance:"齐在东，燕在北，楚在南。"},
        {...key(["qin"],"qin-position",cue("秦在关中",13600)),view:qinWei,guidance:"关中在今天陕西中部，是秦国的腹地。"},
        {...key(["qin","wei"],"qin-position",cue("魏在秦的东面",18000,3970)),guidance:"秦在左，魏在秦的东面。"},
        river(cue("黄河西岸",20500,1560)),
        river(cue("黄河西岸",20950,1900),.38),
        guide("黄色带在黄河西岸。今陕西韩城、大荔一带。",cue("黄河西岸",20950,1900)),
        light(["yueyang"],cue("秦孝公当上国君",25300,1440)),
        focus("yueyang","qin-appeal","letter","秦孝公在栎阳招人","想让秦国变强、收回河西",cue("他下令寻找",27500,3420),"message"),
        guide("秦都栎阳亮起。秦孝公下令招人。",cue("他下令寻找",27500,3420)),
      ],
      sources:[jinHistory,jinOutline,qinAnnals,yueyangSite,stateMap,warringStatesSource,hexiHistory],
    }),
    frame({
      phase:"action",heading:"从魏入秦，卫鞅说了什么",when:"秦孝公即位初年",area:"魏 · 秦都栎阳",
      lead:"卫鞅是卫国人，先在魏国做事。",
      view:[112.4,34.92,1.37],
      stageBeats:[beat("wei-service","名叫卫鞅","事魏相公叔座"),beat("to-qin","向西入秦","景监引见"),beat("qin-choice","孝公用鞅","用变法强秦")],
      spoken:[
        say("这个人当时还叫卫鞅。他是卫国人，曾在魏相公叔座手下做事。"),
        say("听到秦孝公招人，他从魏国向西入秦，由景监引见。"),
        say("《史记》写他几次和孝公见面。说到怎样让秦国强起来，孝公终于听进去了。","resolution"),
      ],
      actions:[
        light(["wey"],cue("他是卫国人",1690,1660)),
        {...key(["wei"],"wei-service",cue("魏相公叔座",3120,2980)),guidance:"卫是故国，魏是他任职的地方。"},
        focus("wei","wei-service","official","卫鞅在魏国做事","在魏相公叔座手下",cue("魏相公叔座",3120,2980)),
        move("wei","yueyang","dispatch","official",2060,cue("他从魏国向西",7020,1510),{beat:"to-qin",arc:true}),
        guide("从魏向西去秦都。虚线只示意来路。",cue("他从魏国向西",7020,1510),corridor),
        light(["yueyang"],cue("由景监引见",8960,3500)),
        focus("yueyang","to-qin","official","在秦都见秦孝公","由秦臣景监引见",cue("由景监引见",8960,3500)),
        focus("yueyang","qin-choice","official","秦孝公听进了变法之策","《史记》记他几次求见",cue("孝公终于",15050,4530)),
        guide("见了几次，孝公终于决定让卫鞅变法。",cue("孝公终于",15050,4530)),
      ],
      sources:[life,qinAnnals,weyHistory],
    }),
    frame({
      phase:"action",heading:"栎阳发新令，先让人相信赏金",when:"秦孝公初年 · 第一次变法",area:"秦都栎阳",view:guanzhong,
      lead:"秦孝公准许变法。新令公布前，先兑现一个承诺。",
      stageBeats:[beat("timber","立木","从南门到北门"),beat("pay","兑现","当场付赏"),beat("first-law","新令下达","耕织、军功、连坐")],
      spoken:[
        say("《史记》说，公布新法以前，卫鞅把木头立在都城南门，许赏搬到北门。"),
        say("赏金加到五十金，才有人搬。他当场付了赏金，然后颁布新法。"),
        say("耕织有功可以免除劳役，战场上立功可以受爵。邻里也被编组，一家犯法，其他人可能受到牵连。"),
      ],
      actions:[
        light(["yueyang"],cue("公布新法以前")),
        focus("yueyang","timber","fort","都城南门立木","招人把木头搬到北门",cue("卫鞅把木头",2260,2040)),
        {type:"local-passage",place:"yueyang",...cue("才有人搬",7850,1510),until:"耕织有功",untilAt:12042},
        guide("搬到北门，就能领赏金。",cue("许赏搬到北门",4120,4000)),
        guide("赏金加到五十金，才有人搬。",cue("赏金加到",6260)),
        focus("yueyang","pay","letter","搬木后，当场兑现赏金","五十金 · 《史记》载",cue("当场付了赏金",8200,3100),"message"),
        focus("yueyang","first-law","grain","耕织有功 · 可免劳役","赏先落到田间",cue("耕织有功",12042)),
        focus("yueyang","first-law","soldier","战场立功 · 可以受爵","军功也有赏",cue("战场上立功",14700,2580)),
        focus("yueyang","first-law","house","邻里编组 · 可能连坐","一家犯法，邻里可能受牵连",cue("邻里也被编组",16960,4820)),
        guide("看新法怎么定赏罚。",cue("耕织有功",12042)),
      ],
      caption:"栎阳约位 · 城门示意",
      sources:[life,qinAnnals,yueyangSite],
    }),
    frame({
      phase:"action",heading:"迁都咸阳，把乡邑并为县",when:"前350年前后 · 迁都",area:"栎阳 · 咸阳 · 重泉",view:guanzhong,
      lead:"秦迁都咸阳，改革从首都推进到县和田亩。",
      stageBeats:[beat("qin-move","迁都咸阳","栎阳 → 咸阳"),beat("counties","设置县","置令、丞"),beat("measure","通用尺度","用同样的量器")],
      spoken:[
        say("前三百五十年左右，秦迁都咸阳。秦把一些小乡邑合成县，设县令和县丞。"),
        say("原来的田界也重新划定，斗、升等量器有了统一的标准。"),
        say("今天还能看到一件秦孝公年间的商鞅方升。器身上刻着一升该有多大，也刻着地名重泉。","memory"),
      ],
      actions:[
        light(["yueyang","xianyang"],cue("秦迁都咸阳")),
        move("yueyang","xianyang","supply","party",1850,cue("秦迁都咸阳",1950,1750),{beat:"qin-move",compact:true}),
        guide("秦都从图右的栎阳西迁到咸阳。",cue("秦迁都咸阳",1950,1750)),
        focus("xianyang","counties","fort","小乡邑合成县","设县令和县丞",cue("秦把一些小乡邑",4040,3880)),
        focus("xianyang","measure","grain","重新划田界","斗、升有了统一尺度",cue("原来的田界",7836)),
        guide("田有新划的界，量器也有统一的尺度。",cue("原来的田界",7836)),
        guide("方升刻下当年定的容量，今藏上海博物馆。",cue("商鞅方升",15760,1840)),
        light(["chongquan"],cue("也刻着地名重泉",21060,7050)),
        focus("chongquan","measure","grain","铭文里的重泉","今陕西蒲城一带",cue("也刻着地名重泉",21060,7050),"memory"),
      ],
      sources:[life,qinAnnals,measure],
    }),
    frame({
      phase:"action",heading:"再向东，卫鞅攻魏后受封",when:"秦孝公二十二年 · 前340年",area:"秦魏相接 · 商於",
      lead:"秦国的行动重新指向东边的魏国。",
      stageBeats:[beat("attack-wei","秦军伐魏","向黄河方向"),beat("shang-title","得封商於","称商君")],
      caption:"进兵走向与封地为区域示意",
      spoken:[
        say("秦孝公二十二年，卫鞅领兵攻魏，俘获魏将公子卬。"),
        say("回秦以后，他得到於和商一带的十五邑，称商君。从此，人们也叫他商鞅。","resolution"),
      ],
      actions:[
        key(["qin","wei"],"attack-wei",cue("秦孝公二十二年")),
        river(cue("卫鞅领兵攻魏",1610,1510)),
        river(cue("卫鞅领兵攻魏",1610,1510),.38),
        move("xianyang","hexi","march","garrison",1740,cue("卫鞅领兵攻魏",1610,1510),
          {beat:"attack-wei",until:"回秦以后",untilAt:4879}),
        guide("沿秦魏争地的方向东进。箭头只示意走向。",cue("卫鞅领兵攻魏",1610,1510)),
        guide("秦军俘获了魏将公子卬。",cue("俘获魏将",3220,3020)),
        light(["shang"],cue("於和商一带",6600,1570)),
        focus("shang","shang-title","house","於、商一带的十五邑","受封以后，卫鞅称商君",cue("於和商一带",6600,1570)),
        guide("现在看秦的东南，卫鞅在於、商受封。",cue("於和商一带",6600,1570)),
      ],
      sources:[life,qinAnnals,measure],
    }),
    frame({
      phase:"action",heading:"孝公一死，商鞅回到封地",when:"前338年 · 秦孝公去世",area:"咸阳 · 秦东境 · 商於",
      lead:"支持变法的孝公去世，商鞅失去庇护。",caption:"出逃走向示意 · 关口与死地未精确标注",
      stageBeats:[beat("shang-flight","秦东境","客舍验凭证"),beat("wei-return","魏不收留","被送回秦"),beat("shang-death","返封地","起兵败亡")],
      spoken:[
        say("前三百三十八年，孝公去世。太子即位，公子虔一方告商鞅谋反。"),
        say("《史记》说，商鞅逃到边关。客舍照他定的规矩，没有凭证，就不给住。"),
        say("他进了魏国。魏人记着公子卬那件事，不肯收留，又把他送回秦国。"),
        say("回到封地后，他发兵抵抗，最后被秦军杀死。","resolution"),
      ],
      actions:[
        light(["xianyang"],cue("孝公去世")),
        focus("xianyang","shang-flight","fort","孝公去世，太子即位","公子虔一方告商鞅谋反",cue("太子即位",2820,2610)),
        move("xianyang","qinEdge","dispatch","official",1900,cue("商鞅逃到边关",6200,700),{beat:"shang-flight",compact:true}),
        guide("他从咸阳往东走。图上大致标出秦的东境。",cue("商鞅逃到边关",7320,700)),
        focus("qinEdge","shang-flight","house","边关客舍不肯收留","须验凭证 · 关口未详",cue("客舍照他定的规矩",8200,2000),"blocked"),
        move("qinEdge","wei","dispatch","official",1500,cue("他进了魏国",13000),{beat:"wei-return",arc:true}),
        focus("wei","wei-return","official","魏国不肯收留","仍记着公子卬被俘一事",cue("不肯收留",16200,2830),"blocked"),
        move("wei","qinEdge","supply","official",1500,cue("又把他送回",17150,3870),{arc:true,lift:-23}),
        guide("去魏的虚线向东，送回秦的虚线折向西。",cue("又把他送回",17150,3870)),
        move("qinEdge","shang","yue","official",1300,cue("回到封地后",19800),{beat:"shang-death",compact:true}),
        guide("从秦东境转向东南，回到封地於、商。",cue("回到封地后",18883)),
        {type:"shade",opacity:.20,...cue("最后被秦军杀死",21700,2480)},
        focus("shang","shang-death","fort","商鞅从封地发兵","事败身亡 · 此点标的是封地",cue("最后被秦军杀死",21700,2480),"blocked"),
      ],
      sources:[life,qinAnnals],
    }),
    frame({
      phase:"aftermath",heading:"商鞅死了，量器上的标准接着用",when:"前344年至前221年 · 方升两道铭文",area:"重泉 · 关中",view:guanzhong,
      lead:"一件量器，留下变法前后的两道铭文。",
      stageBeats:[beat("old-measure","前344年","方升刻容量"),beat("new-inscription","前221年","加刻统一诏书")],
      nextTheme:{id:"emotion-v4-li-mu",label:"接着看李牧守赵地"},
      relatedStories:[{id:"emotion-v4-jingwei",label:"沿时间线继续 · 精卫填海"}],
      spoken:[
        say("商鞅做的变法还留在秦国。看前三百四十四年的那件方升，器身上的旧字，记着当年定下的容量。","memory"),
        say("前二百二十一年，秦统一后，又有人把统一度量衡的诏书刻在方升底部。两道字留在了同一件量器上。","memory"),
        say("镜头再往东北。后面的故事里，赵国边地的百姓，要靠李牧和他们一起守住堡寨。","memory"),
      ],
      actions:[
        light(["chongquan"],cue("看前")),
        focus("chongquan","old-measure","grain","前344年 · 器身刻容量","一升的标准 · 孝公在位时",cue("器身上的旧字",4930,4680),"memory"),
        focus("chongquan","new-inscription","book","前221年 · 器底加刻诏书","秦统一后，沿用这件量器",cue("又有人把",11500,2770),"memory"),
        guide("器身记秦国定量，器底记统一后的诏书。",cue("两道字留在",15180,6650)),
        {...key(["zhao"],null,cue("镜头再往东北",18887)),guidance:"从关中望向东北面的赵国。下一篇看李牧怎样守边。",view:overview},
      ],
      caption:"方升铭文 · 地图沿用战国背景",
      sources:[measure,qinAnnals],
    }),
  ].map((shot,originalOrder)=>({...shot,originalOrder}));
}
