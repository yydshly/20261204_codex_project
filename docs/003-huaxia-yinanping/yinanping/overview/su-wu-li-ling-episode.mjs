export const suWuLiLingId = "return-li-ling-su-wu";

const biography = ["《汉书》卷五十四 · 李陵、苏武传","https://zh.wikisource.org/zh-hans/漢書/卷054"];
const annals = ["《汉书》卷六 · 武帝纪","https://zh.wikisource.org/wiki/漢書/卷006"];
const zhaoAnnals = ["《汉书》卷七 · 昭帝纪","https://zh.wikisource.org/wiki/漢書/卷007"];
const hexi = ["甘肃地方史志 · 汉河西四郡设置顺序及年代述论","https://www.gsdfszw.org.cn/gssz_64/szxq/201910/P020191011364011343764.pdf#page=7"];
const juyan = ["中国社会科学网 · 居延塞与汉代河西经略","https://www.cssn.cn/lsx/lsx_zgs/202504/t20250407_5867123.shtml"];
const northSea = ["安佳 · 西汉时期苏武牧羊北海地望探赜","https://www.cssn.cn/lsx/lsx_zgs/202310/t20231030_5693553.shtml"];
const junji = ["《读史方舆纪要》卷四十五 · 浚稽山","https://zh.wikisource.org/zh-hans/讀史方輿紀要/卷四十五"];

const scene = {places:{
  changan:{name:"长安",coords:[108.94,34.26]},
  suWuReturn:{name:"苏武 · 前81年归长安",coords:[108.94,34.26],labelSide:"left"},
  liLingEnd:{name:"李陵 · 前74年卒于匈奴",coords:[105.65,46.55],labelSide:"left"},
  han:{name:"西汉",coords:[109.6,29.7]},
  xiongnu:{name:"匈奴",coords:[97.9,49.7],labelSide:"left"},
  wuwei:{name:"武威",coords:[102.64,37.93]},
  zhangye:{name:"张掖",coords:[100.46,38.93]},
  jiuquan:{name:"酒泉",coords:[98.51,39.74]},
  dunhuang:{name:"敦煌",coords:[94.66,40.14],labelSide:"left"},
  juyan:{name:"居延塞",coords:[101.10,41.90],labelSide:"left"},
  court:{precision:"region",name:"匈奴王庭 · 方位示意",coords:[105.65,46.55]},
  northSea:{precision:"region",name:"北海 · 地望有争议",coords:[107.8,52.4],labelSide:"left"},
  junji:{precision:"region",name:"浚稽山一带 · 方位示意",coords:[99.5,46.1],labelSide:"left"},
  hanSide:{precision:"region",name:"汉塞一侧 · 入塞处未详",coords:[97.9,41.5],labelSide:"left"},
  withdrawal:{precision:"region",name:"南退方向 · 入塞处未详",coords:[99.25,43.2],labelSide:"left"},
}};

const bounds = [86,24,124,58];
const wide = [102.8,40.5,1.13];
const corridor = [101.6,38.8,1.47];
const throughSteppe = [105.1,42.4,1.31];
const returnView = [105.5,38.2,1.22];
const north = [106.8,48.1,1.53];
const northwest = [101.2,43.2,1.61];
const corridorStops = ["wuwei","zhangye","jiuquan","dunhuang"];
const primaryStates = ["han","xiongnu"];
const contextMap = {
  replaceTerritories:true,region:[92,31,112,55],locatorOverview:"汉匈交涉与出塞区域",
  caption:"前110年年例 · 汉匈疆域范围示意",
  territories:{},principal:"han",
  references:[
    {place:"han",name:"西汉",idleLabel:"西汉",shape:{id:"Han Dynasty",year:-110},color:"#aa7152",tone:"wu"},
    {place:"xiongnu",name:"匈奴",idleLabel:"匈奴",shape:{id:"Xiongnu",year:-110},color:"#557e88",tone:"yue",labelSide:"left"},
  ],
};
const guide = [
  {label:"河西",title:"河西走廊 · 祁连山以北的通道",description:"从武威到敦煌，经张掖、酒泉。前121年后河西纳入汉的控制，四郡陆续设置。底色是前110年的地图年例，郡名用来辨识地理位置。",source:hexi},
  {label:"居延",title:"居延塞 · 今黑河下游一带",description:"前102年汉在居延泽一带筑塞。李陵从居延出塞，浚稽山和其败降处在图上只标大致方位。",source:juyan},
  {label:"北海",title:"北海 · 水域地望有不同说法",description:"图中以贝加尔湖说示意北方的大致范围。也有其他地望说。王庭、军队转战地点和使团逐站行程均未定位。",source:northSea},
  {label:"两人本传",title:"《汉书》李陵、苏武传",description:"同一卷记录了李陵出塞兵败、苏武出使被扣，也写到常惠让汉使获知苏武仍在人世，以及汉廷后来派人招李陵归来。",source:biography},
];

const say = (text,kind="narration") => ({text,kind});
const at = (cue,fallback=0,cueOffset=0) => ({cue,fallback,cueOffset});
const tab = (beat,title,detail) => ({beat,title,detail});
const light = (places,timing={},symbol) => ({type:"light",places,symbol,...timing});
const focus = (place,beat,symbol,title,detail,timing={},tone="geography") =>
  ({type:"focus",place,beat,symbol,title,detail,tone,...timing});
const hint = (guidance,timing,view) => ({type:"guidance",guidance,view,...timing});
const clear = timing => ({type:"focus-clear",...timing});
const route = (path,tone,traveler,timing,options={}) => ({
  type:"route",paths:[path],tone,traveler,approximate:true,compact:true,arrow:true,travelMs:3200,...timing,...options,
});

function frame({phase,heading,when,where,lead,spoken,view=wide,...visual}) {
  return {
    phase,heading,orientation:{when,area:where,eraLabel:"西汉"},spoken,scene,contextMap,
    map:"hexi",physical_map:true,roomForEraRail:true,showStoryMarkers:false,shortSubtitles:true,speechPacing:"continuous",
    regionalCamera:{id:suWuLiLingId,bounds,start:view},
    mapGuide:{opening:lead,places:guide},caption:contextMap.caption,initialTerritories:primaryStates,
    narration:spoken.map(line=>line.text).join(""),
    time:spoken.reduce((ms,{text})=>ms+[...text].length*227+430,1000),
    ...visual,
  };
}

export function suWuLiLingEpisode({chronological=true}={}) {
  return [
    frame({
      phase:"opening",heading:"长安在南，匈奴在北，往西是河西走廊",
      when:"前121年以后 · 汉匈在西北相接",where:"长安 · 河西走廊 · 居延",inlinePlayback:true,
      lead:"先辨长安、草原和河西，再看两个人从哪里出发。",
      stageBeats:[tab("han-xiongnu","汉与匈奴","长安与北方草原"),tab("hexi","河西走廊","武威通往敦煌"),tab("juyan","居延塞","李陵从这里出塞")],
      spoken:[
        say("先看长安。这里是西汉的都城。往北越过汉边，是匈奴往来的草原。再从长安往西北看，祁连山以北，有一条连向西域的通道。","context"),
        say("这就是河西走廊。前一百二十一年，霍去病出击，匈奴浑邪王降汉。汉朝逐步在河西设郡。从东往西，是武威、张掖、酒泉、敦煌。","context"),
        say("从河西沿黑河往北，还能到居延。前一百零二年，汉朝在这里筑塞。几年后，苏武奉命出使，李陵从居延带兵出塞。两人的行程，史书留下的是不同的线索。","context"),
      ],
      actions:[
        {type:"orientation",places:primaryStates,beat:"han-xiongnu",...at("先看长安",120)},
        light(["changan"]),
        focus("changan","han-xiongnu","fort","长安 · 西汉都城","北方是匈奴，西北通向河西",at("先看长安",120)),
        ...corridorStops.map((place,index)=>light([place],at(["武威","张掖","酒泉","敦煌"][index],12500+index*420))),
        clear(at("从东往西",20599,8740)),
        route(corridorStops,"geography",null,at("从东往西",20599,8740),{beat:"hexi",view:corridor,arrow:false,steady:true}),
        hint("河西走廊 · 沿祁连山北麓向西，郡位用来辨认通道。",at("从东往西",20599,8740)),
        light(["juyan"],at("还能到居延",26960,2080)),
        focus("juyan","juyan","fort","居延塞 · 西汉的边塞","前102年筑塞；李陵由此出塞",at("还能到居延",26960,2080)),
        hint("从河西再往北，才到李陵出塞的居延。",at("还能到居延",26960,2080),wide),
      ],
      sources:[annals,hexi,juyan],
    }),
    frame({
      phase:"action",heading:"苏武是使者，出发时要把匈奴使者送回去",
      when:"前100年 · 汉武帝天汉元年",where:"长安 → 匈奴境内",view:throughSteppe,
      caption:"苏武出使 · 行程仅示意",
      lead:"跟着使者持节北行，再看出使为何变成滞留。",
      stageBeats:[tab("envoy","苏武出使","中郎将，持汉节"),tab("detained","使团被扣","副使张胜受到牵连"),tab("north-sea","北海牧羊","地望未定")],
      spoken:[
        say("前一百年，匈奴新单于先送回此前扣留的汉使。汉武帝派中郎将苏武回访，把留在汉朝的匈奴使者送回去。"),
        say("苏武从长安出使，手里带着汉节，那是汉廷给使者的凭信。副使叫张胜，随行吏员里还有一个人，叫常惠。"),
        say("到了匈奴，张胜私下答应帮人谋杀卫律。事情败露，使团被牵连。卫律劝苏武投降，苏武不肯。"),
        say("苏武被迁到北海牧羊，常惠等人被分开关押。北海究竟在哪里，今人还有不同说法，图上只示意一个广阔的方位。","resolution"),
      ],
      actions:[
        light(["changan"]),
        focus("changan","envoy","staff","苏武 · 汉朝使者","送还留在汉朝的匈奴使者",at("汉武帝派中郎将苏武",4160,4040),"envoy"),
        clear(at("苏武从长安出使",9533)),
        route(["changan","court"],"envoy","staff",at("苏武从长安出使",9533),{beat:"envoy",direction:"向北出使"}),
        light(["court"],at("到了匈奴",19681),"region"),
        focus("court","detained","person","张胜卷入谋杀卫律一案","事情败露，苏武使团被扣",at("张胜私下答应",20781,1100),"army"),
        clear(at("苏武被迁到北海牧羊",29322)),
        light(["northSea"],at("苏武被迁到北海牧羊",29322),"region"),
        route(["court","northSea"],"envoy","staff",at("苏武被迁到北海牧羊",29322),{beat:"north-sea",view:north}),
        focus("northSea","north-sea","staff","苏武 · 被迁北海牧羊","采用贝加尔湖说示意，地望未定",at("北海究竟在哪里",33222,3900),"envoy"),
      ],
      people:[
        {name:"苏武",role:"出使匈奴的中郎将",summary:"持汉节送还匈奴使者。使团被扣后拒降，被迁到北海牧羊。"},
        {name:"张胜",role:"苏武使团的副使",summary:"私下答应参与谋杀卫律一事，事败被扣，后来投降，未随苏武归汉。"},
        {name:"常惠",role:"苏武使团的随行吏员",summary:"与苏武分开关押。后来夜见汉使，告知苏武仍在人世。"},
      ],
      sources:[biography,northSea,annals],
    }),
    frame({
      phase:"action",heading:"第二年，李陵带五千步兵从居延出塞",
      when:"前99年 · 汉武帝天汉二年",where:"居延塞 → 塞北 → 南退方向",view:northwest,
      caption:"李陵出塞 · 行军方位示意",
      lead:"这一次跟的是李陵的队伍，从居延向北看。",
      stageBeats:[tab("march","李陵出居延","自请独领步兵"),tab("siege","北边遭围","向南边打边退"),tab("surrender","兵败投降","部分士卒走到汉塞")],
      spoken:[
        say("第二年，李陵原先奉命给李广利运送军需。他请求单领步兵，牵制匈奴的兵力。汉武帝准了。"),
        say("李陵带着五千步兵，从居延出塞，向北走到浚稽山一带。原先要接应的路博德已被改派，李陵在北边遇上单于的兵马。"),
        say("匈奴军接连围上来。李陵的队伍向南边打边退。部下管敢投降，把汉军没有援兵、箭快用完的情形告诉了匈奴。"),
        say("汉军最后没有突围成功。跟着李陵的军官韩延年战死，李陵投降。《汉书》记载，还有四百多人走到了汉塞。","resolution"),
      ],
      actions:[
        light(["juyan"]),
        focus("juyan","march","soldier","李陵 · 五千步兵","自请领兵，从居延塞向北",at("李陵原先奉命",900,780),"army"),
        clear(at("从居延出塞",10404,1860)),
        route(["juyan","junji"],"army","column",at("从居延出塞",10404,1860),{beat:"march",direction:"从居延向北"}),
        light(["junji"],at("走到浚稽山一带",12064,3520),"region"),
        {type:"route",rings:["junji"],beat:"siege",tone:"army",...at("匈奴军接连围上来",19677)},
        route(["junji","withdrawal"],"army","column",at("向南边打边退",22477,2800),{beat:"siege",direction:"向南撤退",until:"李陵投降",untilAt:34159,untilOffset:4320}),
        hint("李陵向南边战边退，接应没有到。",at("向南边打边退",22477,2800)),
        focus("withdrawal","siege","soldier","管敢 · 投降后透露军情","告知匈奴军中无援，箭也将用尽",at("部下管敢投降",23877,4200),"army"),
        focus("withdrawal","surrender","soldier","李陵兵败投降","败降点未定位 · 韩延年战死",at("李陵投降",34159,4320),"army"),
        light(["hanSide"],at("还有四百多人",36319,6480),"region"),
        route(["withdrawal","hanSide"],"survivors","party",at("还有四百多人",36319,6480),{beat:"surrender"}),
        hint("少数士卒逃到汉塞。虚线只指向汉塞一侧。",at("还有四百多人",36319,6480)),
      ],
      people:[
        {name:"韩延年",role:"李陵军中的军官",summary:"与李陵在最后一夜离营突围，被追兵追上后战死。"},
        {name:"李陵军中逃还的士卒",role:"出居延的步兵",summary:"《汉书》留下四百余人抵塞的数字，未逐一写下姓名和入塞地点。"},
      ],
      sources:[biography,juyan,junji],
    }),
    frame({
      phase:"action",heading:"李陵和苏武见了面，家里的消息已经变了",
      when:"出塞兵败后 · 苏武滞留期间",where:"长安 · 匈奴境内",view:throughSteppe,
      caption:"两人在匈奴相见 · 位置未详",
      lead:"两个人已在匈奴一侧，长安传来的消息各不相同。",
      stageBeats:[tab("family","长安的消息","李陵家人被诛"),tab("answer","李陵申辩","他说练兵的是李绪"),tab("meeting","匈奴境内相见","苏武仍不肯降")],
      spoken:[
        say("李陵投降后，汉廷一度派人迎取，没能把他带回。公孙敖转述俘虏的话，说李陵在替匈奴练兵。汉武帝诛杀了李陵的母亲、弟弟、妻子和儿女。"),
        say("李陵后来对汉使说，替匈奴练兵的是李绪。这是《汉书》留下的李陵自己的申辩。"),
        say("单于后来让李陵去劝苏武。苏武仍不肯降。李陵离开以后，曾让妻子送牛羊给苏武。","resolution"),
      ],
      actions:[
        light(["changan"]),
        focus("changan","family","house","李陵的家人 · 被汉廷诛杀","史书所记地点为汉廷一侧，图以长安指代",at("汉武帝诛杀了",8580,8460),"army"),
        light(["court"],at("李陵后来对汉使说",13158),"region"),
        focus("court","answer","person","李陵向汉使申辩","他说替匈奴练兵的是李绪",at("替匈奴练兵的是李绪",14698,1540),"army"),
        focus("court","meeting","staff","李陵与苏武相见","苏武没有应许投降 · 会面地点未定位",at("让李陵去劝苏武",20450,760),"envoy"),
      ],
      sources:[biography,northSea],
    }),
    frame({
      phase:"action",heading:"常惠夜见汉使，苏武还活着的消息传了出去",
      when:"汉昭帝时 · 汉匈恢复交涉",where:"匈奴境内 · 汉使抵达的一侧",view:throughSteppe,
      caption:"常惠夜见汉使 · 地点未详",
      lead:"先传出去的是一条消息。人能不能走，还要看两边交涉。",
      stageBeats:[tab("claimed","汉使询问","匈奴先说苏武已死"),tab("chang-hui","常惠夜见汉使","把消息告诉汉使"),tab("release","单于同意放归","苏武仍在人世")],
      spoken:[
        say("汉昭帝在位时，汉和匈奴恢复交涉。汉使问起苏武，匈奴先说他已经死了。"),
        say("当初随苏武来的常惠，想办法在夜里见到汉使，把苏武还活着的消息告诉他。"),
        say("常惠教汉使说，汉帝射下一只雁，雁脚的帛书写着苏武还在。史书记下的是汉使的说辞。真实的消息，是常惠亲口带出来的。"),
        say("汉使用这套话去追问，单于承认苏武还活着，同意放他回去。","resolution"),
      ],
      actions:[
        light(["court"],{},"region"),
        focus("court","claimed","person","汉使询问苏武的下落","匈奴先答称苏武已死",at("汉使问起苏武",3760,3640)),
        focus("court","chang-hui","letter","常惠 · 夜见汉使","随行吏员把苏武仍在的消息传出去",at("想办法在夜里见到汉使",9603,1600),"envoy"),
        hint("雁足帛书是交涉说辞；消息由常惠传给汉使。",at("常惠教汉使说",13790)),
        focus("court","release","staff","单于答应放苏武归汉","去长安的路重新接上",at("单于承认苏武还活着",27878,1820),"envoy"),
      ],
      people:[{name:"常惠",role:"传出苏武消息的随行吏员",summary:"夜里见到汉使，让汉使知道苏武未死并出面交涉。他也归汉，获任中郎。"}],
      sources:[biography,zhaoAnnals],
    }),
    frame({
      phase:"action",heading:"苏武到了长安，李陵后来仍留在匈奴",
      when:"前81年苏武归汉 · 前74年李陵病卒",where:"匈奴境内 ↔ 长安",view:returnView,
      caption:"苏武归汉 · 走向示意",
      lead:"看清两条路最后停在哪里。",
      stageBeats:[tab("welcome","苏武向南","前81年回到长安"),tab("recall","汉廷招归","任立政见李陵"),tab("stayed","李陵留下","前74年病卒")],
      spoken:[
        say("苏武临行前，李陵置酒送别。前八十一年，苏武回到长安，离开汉朝已有十九年。《汉书》记随他归来的有九人，常惠也回来了。"),
        say("汉廷后来也派李陵的故人任立政去，说朝廷已经大赦，劝李陵回去。李陵说，回去容易，只怕再受羞辱。"),
        say("李陵最终没有回汉。前七十四年，他病死在匈奴。两个人曾在同一片边地相见，最后一个走到了长安，另一个留在了塞外。","resolution"),
      ],
      actions:[
        light(["court"],{},"region"),
        light(["changan"]),
        route(["court","changan"],"envoy","staff",at("苏武回到长安",3940,3820),{beat:"welcome",view:returnView,direction:"向南回长安"}),
        focus("changan","welcome","staff","苏武 · 前81年归汉","离汉十九年，常惠也回到汉朝",at("离开汉朝已有十九年",5340,5220),"envoy"),
        route(["changan","court"],"survivors","person",at("汉廷后来也派",11938),
          {beat:"recall",arc:true,until:"李陵最终没有回汉",untilAt:22570}),
        focus("court","recall","person","任立政 · 奉命劝李陵回汉","李陵说，他怕再受羞辱",at("劝李陵回去",17298,5360),"army"),
        focus("court","stayed","soldier","李陵 · 前74年病卒于匈奴","汉廷曾招其归来，他最终留下",at("前七十四年",24350,1780),"army"),
      ],
      people:[{name:"任立政",role:"李陵的故人、受命出使的汉使",summary:"昭帝时与另外两人同往匈奴，转达朝廷大赦和招归之意，未能说动李陵。"}],
      sources:[biography,zhaoAnnals],
    }),
    frame({
      phase:"aftermath",heading:"两条归路，一个接上了，一个停在塞外",
      when:chronological?"从前81年回看前99年 · 兵败消息传回长安":"从西汉转到东汉 · 往西域继续走",
      where:"长安 · 汉塞 · 匈奴境内",view:returnView,
      caption:"两人的归宿 · 塞内与塞外",
      lead:chronological?"从两个人的归路回到长安，看李陵兵败的消息怎样牵连司马迁。":"从两个人的归路，接到另一支守军等待援兵的故事。",
      stageBeats:[tab("different","两种结局","归汉与留在匈奴"),tab("next","下一篇",chronological?"司马迁为何获罪":"疏勒守军等接应")],
      spoken:[
        say("把镜头拉远。苏武能回来，是常惠把消息传出来，汉使交涉以后单于放他走。李陵兵败投降，家人被诛。后来汉廷来招，他选择留下。","resolution"),
        say(chronological
          ?"这两条路都留下了旁人的身影。常惠回来了，李陵军中也有少数士卒走回汉塞。下一篇，把时间拨回李陵兵败的时候。消息传到长安，也改变了史官司马迁的命运。"
          :"这两条路都留下了旁人的身影。常惠回来了，李陵军中也有少数士卒走回汉塞。接下来去东汉的西域，看疏勒的守军怎样等来接应。","memory"),
      ],
      actions:[
        light(["suWuReturn"],{tone:"envoy"}),
        light(["liLingEnd"],{tone:"army"},"region"),
        route(["court","changan"],"envoy",null,at("苏武能回来",1500,1380),{beat:"different",steady:true}),

        ...(chronological ? [
          focus("changan","next","letter","兵败消息传回长安","下一篇 · 司马迁为李陵说话",at("消息传到长安",22900,10800),"ink"),
          hint("把时间拨回前99年，跟着兵败消息回到长安。",at("消息传到长安",22900,10800),returnView),
        ] : [
          light(corridorStops,at("接下来去东汉的西域",21048,6920)),
          hint("下一篇，从河西继续向西看疏勒。",{beat:"next",...at("接下来去东汉的西域",21048,6920)},corridor),
        ]),
      ],
      ...(chronological ? {relatedStories:[{id:"sima-qian-shiji",label:"接着看 · 司马迁与《史记》"}]} :
        {nextTheme:{id:"emotion-early-li-shan-care",label:"接着看疏勒守军"}}),
      sources:[biography,juyan],
    }),
  ].map((shot,originalOrder)=>({...shot,originalOrder}));
}
