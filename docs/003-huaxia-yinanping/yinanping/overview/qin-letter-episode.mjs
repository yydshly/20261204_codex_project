export const qinLetterId = "civilian-qin-family-letter";

const museum = ["中国文物报 · 千年云梦，简牍留痕","https://wlt.hubei.gov.cn/bmdt/mtjj/202411/t20241108_5405730.shtml"];
const analysis = ["湖北省民宗委 · 云梦秦简牍、淮阳前线与古安陆","https://mzw.hubei.gov.cn/ztzl/jcfy/jcxm/202412/t20241218_5465727.shtml"];
const letter = ["中央纪委国家监委网站 · 睡虎地家书释读","https://www.bjsjw.gov.cn/n174/20220408/i63549.html"];
const transcription = ["睡虎地四号墓 11 号木牍 · 释文","https://zh.wikisource.org/wiki/睡虎地秦簡/11號木牘"];
const provenance = ["武汉市政府 · 湖北省博物馆藏黑夫木牍","https://3g.wuhan.gov.cn/zjwh/whrw/202511/t20251114_2678391.shtml"];
const capitals = ["尹弘兵《楚都纪南城探析》· 陈郢与寿郢","https://www.lsdlyj.com.cn/CN/PDF/47117"];
const annals = ["《史记·秦始皇本纪》","https://zh.wikisource.org/zh-hans/史記/卷006"];
const hanAnnals = ["《史记·高祖本纪》","https://zh.wikisource.org/zh-hans/史記/卷008"];

const scene = {places:{
  qin:{name:"咸阳 · 秦",coords:[108.87,34.38],labelSide:"left"},
  chu:{name:"寿春 · 楚",coords:[116.787,32.574]},
  huaiyang:{name:"淮阳 · 今河南周口",coords:[114.89,33.73]},
  anlu:{name:"古安陆 · 今湖北云梦一带",coords:[113.77,31.045],labelSide:"left"},
  yunmeng:{name:"云梦睡虎地",coords:[113.753,31.020]},
  museum:{name:"湖北省博物馆 · 武汉",coords:[114.365,30.561]},
  changan:{name:"长安",coords:[108.88,34.34],labelSide:"left"},
}};
const bounds = [102.3,24.9,123.8,40.7];
const wide = [112.25,33.35,1.10];
const mail = [114.55,31.21,2.1];
const home = [114.1,31.22,2.5];
const modern = [114.19,30.04,3.8];

const contextMap = {
  replaceTerritories:true,region:[106,29,119,37.5],locatorOverview:"家书所涉区域",
  caption:"战国末 · 秦楚方位示意，家书约前223年",
  territories:{},principal:"qin",
  references:[
    {place:"qin",name:"秦 · 关中",idleLabel:"秦 · 关中",color:"#a66341",tone:"wu",labelSide:"left"},
    {place:"chu",name:"楚 · 寿春",idleLabel:"楚 · 寿春",color:"#508276",tone:"yue"},
  ],
};
const guide = [
  {label:"淮阳",title:"淮阳 · 今河南周口",description:"秦军在楚国旧都陈郢一带作战。两封木牍没有记下年份，研究者通常据战事推定写于秦灭楚前后。",source:analysis},
  {label:"古安陆",title:"秦安陆县 · 今湖北云梦一带",description:"古安陆县是收信的家乡。云梦出土的陶器上也有「安陆市亭」印记。图上的线只表示寄信方向。",source:analysis},
  {label:"木牍原文",title:"睡虎地四号墓 · 两件木牍",description:"开头问候兄长和母亲。关于夏衣，黑夫请家里先看安陆的布价，再决定做衣还是寄钱。",source:transcription},
  {label:"今天的馆藏",title:"云梦出土 · 湖北省博物馆收藏",description:"1975年云梦睡虎地开始发掘，两件家书出自四号墓。今天可查湖北省博物馆的馆藏信息。",source:provenance},
];
const contextStates = ["qin","chu"];
const say = (text,kind="narration") => ({text,kind});
const at = (cue,fallback=0,cueOffset=0) => ({cue,fallback,cueOffset});
const tab = (beat,title,detail) => ({beat,title,detail});
const light = (places,timing={}) => ({type:"light",places,...timing});
const focus = (place,beat,symbol,title,detail,timing={},tone="ink") =>
  ({type:"focus",place,beat,symbol,title,detail,tone,...timing});
const hint = (guidance,timing,view) => ({type:"guidance",guidance,view,...timing});
const layout = (state,beat,timing) => ({type:"letter-plan",state,place:"anlu",beat,...timing});
const send = timing => ({type:"route",paths:[["huaiyang","anlu"]],approximate:true,
  compact:true,arrow:true,direction:"家书向南 · 古安陆",traveler:"tablet",travelMs:2700,tone:"dispatch",...timing});

function frame({phase,heading,when,where,lead,spoken,view=mail,...visual}) {
  return {
    phase,heading,orientation:{when,area:where,eraLabel:"秦汉"},spoken,scene,contextMap,
    map:"qin-before",physical_map:true,roomForEraRail:true,showStoryMarkers:false,speechPacing:"continuous",
    regionalCamera:{id:qinLetterId,bounds,start:view},
    mapGuide:{opening:lead,places:guide},caption:contextMap.caption,initialTerritories:contextStates,
    narration:spoken.filter(line=>line.kind!=="quote").map(line=>line.text).join(""),
    time:spoken.reduce((ms,{text})=>ms+[...text].length*225+400,1000),
    ...visual,
  };
}

export function qinLetterEpisode({chronological=true}={}) {
  return [
    frame({
      phase:"opening",heading:"秦楚交战的最后几年，家乡和前线隔着两处地方",
      when:"战国末 · 约前223年",where:"关中 · 淮阳 · 古安陆",view:wide,inlinePlayback:true,
      lead:"先认秦与楚，再找前线和家乡。",
      stageBeats:[tab("qin-chu","当时天下","秦楚交战"),tab("huaiyang","淮阳","秦军前线"),tab("anlu","古安陆","士卒家乡")],
      spoken:[
        say("邯郸失守以后，秦继续向东、向南用兵。故事来到秦灭楚前后，两封家书大约写于这时候。","context"),
        say("从关中的秦往东南看，楚的末代都城在寿春。再把视线移到它以西的淮阳，也就是今天河南周口一带。","context"),
        say("黑夫和惊是秦军里的两名士卒，在淮阳一带作战。家人住在更南边的古安陆，也就是今天湖北云梦一带。","context"),
      ],
      actions:[
        {type:"orientation",places:contextStates,beat:"qin-chu",...at("邯郸失守以后",150)},
        light(["huaiyang"],at("它以西的淮阳",10100,4680)),
        focus("huaiyang","huaiyang","fort","淮阳 · 秦楚战事","今河南周口淮阳一带",at("它以西的淮阳",10100,4680),"geography"),
        light(["anlu"],at("家人住在更南边",17500,5080)),
        focus("anlu","anlu","house","古安陆 · 兄弟的家乡","家书的收信地 · 今云梦一带",at("家人住在更南边",17500,5080),"geography"),
        hint("淮阳在前线，古安陆是家乡。",at("家人住在更南边",17500,5080),mail),
      ],
      sources:[analysis,capitals,museum,annals],
    }),
    frame({
      phase:"action",heading:"木牍从前线出发，开头先问母亲安好",
      when:"约前223年 · 两地之间的家书",where:"淮阳 → 古安陆",
      lead:"木牍向南，从淮阳寄到古安陆。",
      caption:"家书走向示意 · 实际所经道路未详",
      stageBeats:[tab("write","淮阳前线","黑夫与惊"),tab("send","木牍向南","写给兄长衷"),tab("greeting","给家里","母亲可好")],
      spoken:[
        say("两人在淮阳一带从军。信上只记了他们当时的处境。攻城已有些日子，谁会受伤还说不准。"),
        say("信写在木牍上，托人从前线带回家乡。收信人叫衷，是他们的哥哥。"),
        say("开头有这么一句。"),
        say("母毋恙也？","quote"),
        say("白话就是，母亲身体还好吗？他们接着说，黑夫和惊都平安。","resolution"),
      ],
      actions:[
        light(["huaiyang","anlu"]),
        focus("huaiyang","write","tablet","黑夫、惊 · 秦军士卒","身在淮阳前线，一起向家人报平安",at("两人在淮阳",160)),
        {type:"focus-clear",...at("托人从前线带回家乡",8900,1670)},
        send({...at("托人从前线带回家乡",8900,1670),beat:"send"}),
        focus("anlu","send","house","衷 · 收信的兄长","木牍从前线带回古安陆",at("收信人叫衷",11700,3890),"message"),
        {type:"float",text:"「母毋恙也？」",attribution:"睡虎地木牍家书释文",cueKind:"quote",fallback:14200,beat:"greeting",until:"白话就是",untilAt:15400},
        hint("两人先问母亲安好，再报自己的平安。",at("白话就是",15400)),
      ],
      people:[
        {name:"黑夫和惊",role:"在淮阳一带作战的秦卒",summary:"寄木牍先问家安，再报平安。现存书信保存了两人的名字。"},
        {name:"衷",role:"在家乡的兄长",summary:"木牍写给他，请他照看家人、传达嘱咐。现存木牍没有附上回信。"},
      ],
      sources:[museum,analysis,letter],
    }),
    frame({
      phase:"action",heading:"夏衣怎么来，黑夫请家里先看布价",
      when:"家书中的两种办法",where:"古安陆 · 家里怎么置办",view:home,
      lead:"信里写了两种办法，实际结果未知。",
      caption:"夏衣与钱 · 木牍所写的两个选择",
      stageBeats:[tab("compare","先看布价","古安陆"),tab("cloth","布价合算","做夏衣寄来"),tab("money","布价太贵","寄钱到前线")],
      spoken:[
        say("前线需要夏天穿的衣服。黑夫请母亲先看看家乡安陆的布价。"),
        say("如果布价合算，就请家里做成夏衣，和钱一起捎来。"),
        say("如果布料太贵，就只寄钱，他在前线当地置办。两种办法都写进信里。","resolution"),
      ],
      actions:[
        light(["huaiyang","anlu"]),
        layout("compare","compare",at("先看看家乡安陆",150,3370)),
        layout("cloth","cloth",at("如果布价合算",5800)),
        layout("money","money",at("如果布料太贵",11100)),
        hint("合算就做衣。太贵就寄钱。",at("两种办法",13250,3850)),
      ],
      people:[{name:"母亲",role:"留在古安陆的家人",summary:"黑夫把比较布价和置办夏衣托给她。木牍里没有留下她的姓名。"}],
      sources:[letter,transcription],
    }),
    frame({
      phase:"action",heading:"惊又写了一封。前线的人还在等消息",
      when:"同批出土的另一件木牍",where:"淮阳 · 古安陆",
      lead:"回信和归途没有接续记录。",
      caption:"两件家书存世 · 回信与两人结局未详",
      stageBeats:[tab("second","另一封信","惊再次问家安"),tab("helper","曾托益带话","具体送信人未详"),tab("waiting","没有后文","夏衣与归途")],
      spoken:[
        say("惊另外写了一封，又托兄长问母亲是否安好，也惦记家里的人。"),
        say("合写的信里还出现了一个名字，叫益。黑夫此前托益捎过信。我们只从这几行字里认识他。"),
        say("兄弟还关心家里有没有收到授爵的文书。至于夏衣和钱有没有送到，两个人后来有没有回来，现存木牍都没交代。","resolution"),
      ],
      actions:[
        light(["huaiyang","anlu"]),
        focus("huaiyang","second","tablet","惊 · 又写了一封","再问家人是否平安",at("惊另外写了一封",120)),
        focus("huaiyang","helper","person","益 · 曾受托捎信","黑夫在合写的信里提到他",at("叫益",5400,2170),"message"),
        focus("anlu","waiting","book","只留下来信，没有回书","夏衣、爵书与归家结果均未详",at("现存木牍都没交代",14200,8000),"blocked"),
        hint("木牍留了下来，回信和归途未详。",at("现存木牍都没交代",14200,8000)),
      ],
      people:[
        {name:"益",role:"信里提到的捎信人",summary:"黑夫此前曾托益带信回家。这两件出土木牍具体由谁送达，已难确认。"},
      ],
      sources:[letter,transcription,museum],
    }),
    frame({
      phase:"action",heading:"人后来怎样已无从追查，家书在云梦出土",
      when:"1975年冬 · 云梦考古发掘",where:"云梦睡虎地 · 今湖北武汉",view:modern,
      map:"today",contextMap:null,caption:"现代地形 · 出土地与现藏地",
      lead:"出土在云梦，现藏在武汉。",
      stageBeats:[tab("unearthed","云梦睡虎地","两件木牍出土"),tab("museum","今天在武汉","湖北省博物馆")],
      spoken:[
        say("一九七五年冬，考古人员在湖北云梦睡虎地开始发掘秦墓。两件木牍从四号墓出土。","memory"),
        say("它们如今由湖北省博物馆收藏。地图上这一处是云梦出土地，另一处是今天武汉的收藏地。","memory"),
        say("家书让人知道两个士卒挂念过谁，也让人看见黑夫怎么替家里算这一笔衣钱。","memory"),
      ],
      actions:[
        light(["yunmeng"],at("考古人员在湖北云梦",170)),
        focus("yunmeng","unearthed","tablet","云梦睡虎地 · 四号墓","1975年冬发掘，两件家书出土",at("两件木牍从四号墓",2800,4700),"memory"),
        light(["museum"],at("湖北省博物馆收藏",6810)),
        focus("museum","museum","house","湖北省博物馆","今天的馆藏地 · 武汉",at("湖北省博物馆收藏",6810),"memory"),
      ],
      sources:[museum,provenance],
    }),
    chronological ? frame({
      phase:"aftermath",heading:"从士卒的家书，走到秦统一后的一座县城",
      when:"约前223年至前221年",where:"淮阳 → 咸阳",view:wide,
      map:"qin",segment:1,contextMap:null,physical_map:false,speechPacing:"even",
      caption:"前221年 · 六国旧地归秦",
      lead:"回到家书写成的年代，看打完这一仗的秦后来怎样。",
      stageBeats:[tab("letter","淮阳","寄出家书"),tab("unification","前221年","秦并六国"),tab("next","下一篇","里耶秦简")],
      spoken:[
        say("木牍替黑夫和惊留住了从前线寄回家的一问。他们后来有没有回家，我们还不知道。","memory"),
        say("家书写成后不久，秦统一六国，咸阳成了秦朝的都城。接下来往南看，湘西有一座县城。那里出土的木简，让我们看见统一后的秦怎样办事。","resolution"),
      ],
      actions:[
        light(["huaiyang"],at("从前线寄回家",120)),
        focus("huaiyang","letter","tablet","淮阳 · 秦军前线","黑夫和惊寄信问家安",at("从前线寄回家",120),"memory"),
        light(["qin"],at("咸阳成了秦朝的都城",9300)),
        focus("qin","unification","fort","前221年 · 秦统一","六国旧地归秦，咸阳为都",at("咸阳成了秦朝的都城",9300),"geography"),
        hint("下一篇 · 到湘西迁陵，看一座秦县怎样办事。",{beat:"next",...at("接下来往南看",16000)}),
      ],
      relatedStories:[{id:"tour-qin-liye",label:"接着看 · 里耶秦简"}],
      sources:[analysis,annals],
    }) : frame({
      phase:"aftermath",heading:"从统一后的秦地图，接到汉人远行的边塞",
      when:"前221年秦统一；前202年汉建立",where:"咸阳 → 长安 · 河西方向",view:wide,
      map:"qin",segment:1,contextMap:null,physical_map:false,
      caption:"前221年 · 015 六国旧地归秦图",
      next_map:"western-han-founded",cutCue:"前二百零二年刘邦建立汉朝",cutOffset:2800,cutAfter:6500,
      afterCaption:"前202年 · 西汉建立，政治中心最终定在长安",
      lead:"从咸阳到长安，政治中心仍在关中。",
      stageBeats:[tab("unification","前221年","秦并六国"),tab("early-han","前202年","刘邦建立汉朝"),tab("west","下一站","河西与边塞")],
      spoken:[
        say("家书写成后不久，秦在前二百二十一年完成对六国的兼并。画面上，原来分立的国境连成了秦的郡县。","resolution"),
        say("秦很快灭亡。楚汉相争之后，前二百零二年刘邦建立汉朝，政治中心最终定在长安。","resolution"),
        say("黑夫和惊留下的是从前线寄回的一问。接下来，从长安往西看，汉代的使者和士卒又要走到哪里。","memory"),
      ],
      actions:[
        light(["qin"]),
        focus("qin","unification","fort","前221年 · 秦统一","以咸阳为统治中心",at("完成对六国",1000,3500),"geography"),
        light(["changan"],at("政治中心最终定在长安",8200,4880)),
        focus("changan","early-han","fort","西汉 · 长安","政治中心最终回到关中",at("政治中心最终定在长安",8200,4880),"geography"),
        hint("接下来，从长安沿河西向西。",{beat:"west",...at("从长安往西看",14300,3500)}),
      ],
      nextTheme:{id:"civilian-han-ganfu",label:"接着看河西与边塞"},
      relatedStories:[{id:"tour-qin-liye",label:"接着看 · 里耶秦简"}],
      sources:[annals,hanAnnals],
    }),
  ].map((shot,originalOrder)=>({...shot,originalOrder}));
}
