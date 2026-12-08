import {yuDingId,yuDingTitle} from "./yu-ding-episode.mjs";
import {earlyPolities,highlightCore} from "./early-polities.mjs";

export const zhaoWangId = "emotion-v4-zhou-zhaowang";
export const zhaoWangTitle = "周昭王南征";

const shiji = ["《史记·周本纪》","https://zh.wikisource.org/zh-hans/史記/卷004#周昭王"];
const zuo = ["《左传·僖公四年》","https://zh.wikisource.org/wiki/春秋左氏傳/僖公#僖公四年"];
const gui = ["中国国家博物馆藏西周青铜簋 · 器铭载随王伐荆","https://www.chnmuseum.cn/zp/zpml/csp/202008/t20200826_247363.shtml"];
const zeng = ["北京大学 ·《从叶家山墓地看西周南宫氏与曾国》","https://fh.pku.edu.cn/docs/2018-11/20181110164341861997.pdf#page=1"];
const expeditions = ["清华大学出土文献研究与保护中心 ·《西周早期南征青铜器群及相关史实考察》","https://www.ctwx.tsinghua.edu.cn/__local/1/5F/8A/96542CC96F13E36D836277A9A43_F1E3DF28_E592A.pdf#page=8"];
const bamboo = ["《初学记》所引古本《竹书纪年》 ·《天文学进展》引录","https://shao.cas.cn/twxjz/wzll/200301/200301sp/202307/P020230727515844115182.pdf#page=6"];
const laterAccounts = ["《绎史》卷二十六 · 转引《吕氏春秋·音初》和《帝王世纪》","https://zh.wikisource.org/zh/繹史_(四庫全書本)/卷026"];
const riverSource = ["汉中市地方志办公室 · 汉江流向与入江口","https://hzdqw.hanzhong.gov.cn/hzdfz/zyhj/202508/f98baa5ed1f1493bb77c29e6c4ff3eb4.shtml"];
const meeting = ["中新网 · 召陵故城与齐楚会盟","https://www.chinanews.com/cul/2014/01-14/5735886.shtml"];

const scene = {places:{
  fenghao:{name:"丰镐 · 今西安西南",coords:[108.73,34.23]},
  luoyi:{name:"洛邑 · 今洛阳",coords:[112.45,34.66]},
  lu:{name:"鲁 · 今曲阜一带",coords:[116.99,35.61],precision:"region"},
  yejiashan:{name:"曾国 · 随州叶家山",coords:[113.33,31.71]},
  han:{name:"汉水中游 · 今襄阳一带",coords:[112.147,32.043],precision:"region"},
  hanMouth:{name:"汉水入江口 · 今武汉",coords:[114.29,30.566]},
  zhaoling:{name:"召陵 · 今漯河一带",coords:[114.20,33.58],precision:"region"},
}};

const guides = {
  fenghao:{label:"丰镐",title:"丰镐 · 西周王室中心",description:"丰京、镐京位于今西安西南的沣河两岸。图上以此标王室所在的大方向，未据史料确定南征队伍从哪座城门出发。",source:shiji},
  luoyi:{label:"洛邑",title:"洛邑 · 西周王室的东部支点",description:"西周初年在今洛阳一带营建洛邑。它让王室在关中以东有了据点。",source:shiji},
  lu:{label:"鲁国",title:"鲁国 · 今曲阜一带",description:"西周初年分封诸侯。图上用曲阜大致定位鲁国，色块用于认方位。",source:shiji},
  yejiashan:{label:"曾国",title:"曾国 · 湖北随州叶家山",description:"叶家山出土的西周早期曾侯墓，为认识汉水以东的邦国留下了材料。这里是地理参照，未列为昭王行军的经停点。",source:zeng},
  han:{label:"汉水中游",title:"汉水中游 · 今襄阳一带",description:"汉水今称汉江。襄阳用于识别中游方位。昭王南行未归，文献没有交代可以在图上标出的遇难地点。",source:expeditions},
  hanMouth:{label:"汉水入江口",title:"今武汉 · 汉水汇入长江",description:"本图高亮 015《疆域变迁》底图中的现代汉水河段，用于认路和读地形。",source:riverSource},
  zhaoling:{label:"召陵",title:"召陵 · 今河南漯河一带",description:"春秋时期齐楚交涉后，楚臣屈完与诸侯在召陵会盟。管仲追问昭王旧事，发生在会盟前。",source:zuo},
};

const at = (cue,fallback=0,cueOffset=0) => ({cue,fallback,cueOffset});
const say = (text,kind="narration") => ({text,kind});
const beat = (beat,title,detail) => ({beat,title,detail});
const light = (places,timing={}) => ({type:"light",places,...timing});
const focus = (place,beat,symbol,title,detail,timing={},tone="ink") =>
  ({type:"focus",place,beat,symbol,title,detail,tone,...timing});
const hanRiver = (timing={}) => ({
  type:"river-feature",river:"Han",bounds:[111.70,30.45,114.32,32.54],place:"han",tone:"river",...timing,
});

function shot({phase,heading,when,area,eraLabel="西周早期",sites,opening,spoken,...visual}) {
  return {
    phase,heading,orientation:{when,area,eraLabel},spoken,scene,
    showStoryMarkers:false,roomForEraRail:true,shortSubtitles:true,
    lensPlaces:sites,mapGuide:{opening,places:sites.map(id=>guides[id])},
    narration:spoken.filter(line=>line.kind!=="quote").map(line=>line.text).join(""),
    time:spoken.reduce((duration,line)=>duration+line.text.length*220+380,850),
    ...visual,
    ...earlyPolities(visual.map,{showJingChu:true}),
  };
}

export function zhaoWangEpisode(quote) {
  return [
    shot({
      phase:"opening",heading:"周已经立国，昭王是谁？",when:"成王、康王之后 · 西周早期",area:"丰镐 · 洛邑 · 鲁",
      map:"zhou-west",sites:["fenghao","luoyi","lu"],lensSpan:6.5,mobileLensAnchor:.38,inlinePlayback:true,
      caption:"西周早期 · 王室与封国的核心范围",
      opening:"丰镐是王室所在，洛邑是东部据点。",
      spoken:[
        say("伯夷和叔齐的故事结束在商周交替。再往后看，周王室仍在关中，丰京和镐京是它的都邑。","context"),
        say("往东看，周人在洛邑设了据点。再往东，鲁这样的封国由诸侯治理。王室所在的地方，和诸侯分管的地方，地图上要分开看。","context"),
        say("武王之后，王位先后传给成王、康王。康王去世后，他的儿子姬瑕即位，这就是周昭王。"),
      ],
      stageBeats:[beat("zhao-capital","丰镐","西周王室中心"),beat("zhao-east","东部封国","看洛邑和鲁"),beat("zhao-succession","周昭王","继康王即位")],
      actions:[
        highlightCore(["western-zhou-fenghao"]),
        light(["fenghao"]),
        focus("fenghao","zhao-capital","fort","丰镐 · 西周王室中心","今陕西西安西南"),
        light(["luoyi"],at("在洛邑设了据点",8800)),
        highlightCore(["western-zhou-luoyi"],"在洛邑设了据点",8800),
        light(["lu"],at("鲁这样的封国",11600)),
        highlightCore(["western-zhou-lu"],"鲁这样的封国",11600),
        focus("luoyi","zhao-east","fort","洛邑 · 王室的东部据点","再向东可见鲁国",at("在洛邑设了据点",8800),"geography"),
        focus("fenghao","zhao-succession","official","周昭王 · 姬瑕","康王的儿子，继承王位",at("这就是周昭王",24000)),
      ],sources:[shiji,zeng],
    }),
    shot({
      phase:"action",heading:"离开王室所在，向汉水一带看",when:"昭王在位期间",area:"关中 → 汉水一带",
      map:"zhou-west",sites:["fenghao","han","yejiashan"],lensSpan:6.3,mobileLensAnchor:.35,
      caption:"虚线只示意南征方向 · 逐日军路未详",
      opening:"丰镐在西北，汉水和曾国在东南。",
      spoken:[
        say("从关中的王都往南和东南看，就到了汉水流域。在汉水以东，今天湖北随州的叶家山，已经发现西周早期的曾侯墓。","context"),
        say("一件西周青铜簋上，有人把跟随周王征伐荆地的事铸在器底。博物馆把这段铭文和昭王南征联系起来。"),
        say("南征的队伍里，有这样把经历留在器物上的人。昭王最后一次究竟讨伐哪一方，学者还有不同判断。图上只画南征的大方向。"),
      ],
      stageBeats:[beat("zhao-south","向南","王室至汉水方向"),beat("zhao-zeng","曾国","随州叶家山"),beat("zhao-inscription","青铜簋","器铭有随王伐荆")],
      actions:[
        light(["fenghao"]),
        hanRiver(at("汉水流域",3150)),
        {type:"route",beat:"zhao-south",paths:[["fenghao","han"]],approximate:true,arrow:true,tone:"march",
          direction:"向南 · 大致方向",traveler:"garrison",travelMs:3000,...at("往南和东南看",1600)},
        light(["yejiashan"],at("湖北随州的叶家山",6500)),
        highlightCore(["western-zhou-zeng"],"湖北随州的叶家山",6500),
        focus("yejiashan","zhao-zeng","fort","曾国 · 叶家山","汉水以东的西周邦国",at("西周早期的曾侯墓",9600),"geography"),
        {type:"note",beat:"zhao-inscription",text:"西周青铜簋 · 器铭记随王伐荆",...at("把跟随周王",16000)},
      ],sources:[shiji,zeng,gui,expeditions],
    }),
    shot({
      phase:"action",heading:"汉水在哪里？哪一段与南征有关？",when:"南征所涉区域 · 今地参照",area:"汉水中游 → 长江",
      map:"zhou-west",sites:["han","hanMouth"],lensSpan:4.75,mobileLensAnchor:.28,physical_map:true,
      caption:"蓝线描的是现代汉水河段 · 用作地理参照",
      opening:"从襄阳一带向东南，沿汉水看到武汉入江口。",
      spoken:[
        say("地图上加亮的这一段，是汉水，也就是今天的汉江。先找今湖北襄阳一带，那是汉水中游。","context"),
        say("再沿蓝线往东南走。到了今天武汉，汉水汇进长江。","context"),
        say("史料把昭王的结局和这条河联系在一起。队伍从哪处渡河、哪处出事，今天仍无法确定。"),
      ],
      stageBeats:[beat("zhao-midriver","汉水中游","今襄阳一带"),beat("zhao-mouth","往东南","今武汉入长江"),beat("zhao-no-site","渡口未详","只标河段参照")],
      actions:[
        hanRiver(),
        focus("han","zhao-midriver","water","汉水中游 · 今襄阳一带","这里用来辨认河段"),
        light(["hanMouth"],at("到了今天武汉",9000)),
        focus("hanMouth","zhao-mouth","water","汉水在这里汇入长江","今湖北武汉",at("到了今天武汉",9000),"geography"),
        focus("han","zhao-no-site","water","昭王的渡口和遇难地点未详","汉水中游仅作方位参照",at("从哪处渡河",15500),"geography"),
      ],sources:[riverSource,shiji,expeditions],
    }),
    shot({
      phase:"aftermath",heading:"昭王没回来，随行军队遭到重创",when:"昭王末年 · 确切年份有异说",area:"汉水流域 · 周王室",
      map:"zhou-west",sites:["han","fenghao"],lensSpan:6.1,mobileLensAnchor:.37,
      caption:"昭王未归 · 军队死伤与遇难地点未详",
      opening:"先看文献留下的结局，再回到丰镐看王位怎样接续。",
      spoken:[
        say("《史记》只用很短的一句话交代昭王的结局。他南行没有回来，死在水边。司马迁还说，王室避讳，没有公开告知他的死讯。","resolution"),
        say("古本《竹书纪年》的佚文记作丧六师于汉，说周军在汉水遭到重创。这个说法说的是军队，没留下士卒名册，死伤多少、谁回了家，都无从清点。"),
        say("王位传给昭王的儿子满，也就是周穆王。王位有了接续，随行人的下落却没有随着史书传下来。","resolution"),
      ],
      stageBeats:[beat("zhao-not-return","昭王未归","《史记·周本纪》"),beat("zhao-army-loss","周军重创","人数不详"),beat("zhao-muwang","穆王继位","昭王的儿子满")],
      actions:[
        hanRiver(),
        focus("han","zhao-not-return","water","昭王南行未归","《史记》记他死于江上"),
        {type:"shade",opacity:.22,...at("丧六师于汉",11600)},
        focus("han","zhao-army-loss","soldier","随行周军在汉水遭到重创","士卒名单与死伤人数不详",at("丧六师于汉",11600),"blocked"),
        light(["fenghao"],at("王位传给昭王的儿子满",24800)),
        focus("fenghao","zhao-muwang","official","穆王继位","昭王的儿子，名满",at("周穆王",25400)),
      ],sources:[shiji,bamboo,expeditions],
    }),
    shot({
      phase:"aftermath",heading:"有人说渡河设施坏了，也有人说胶船散了",when:"后出文献 · 两种说法",area:"汉水 · 确切地点未详",
      map:"zhou-west",sites:["han"],lensSpan:4.7,mobileLensAnchor:.36,physical_map:true,
      caption:"后出记载与传说 · 图示汉水方位",
      opening:"两种说法，昭王的死因仍未确定。",
      spoken:[
        say("到了战国末年的《吕氏春秋》，有了更具体的说法。说是在回程渡汉水时出了事故，随行的辛余靡把昭王带到北岸，还回去救另一位同伴。"),
        say("再往后，《帝王世纪》记下另一种说法，说船板以胶黏合，船到河心便散了。"),
        say("一部写渡河设施坏了，一部写胶船散了。它们说法不同，不能据此确定是谁造成的，也不能拿来给地图标一个事故点。","resolution"),
      ],
      stageBeats:[beat("zhao-lushi","《吕氏春秋》","记渡河与救人"),beat("zhao-glue","胶船传说","见《帝王世纪》"),beat("zhao-cause-unknown","死因未定","地点未详")],
      actions:[
        hanRiver(),
        focus("han","zhao-lushi","book","《吕氏春秋》记载渡河事故","随行的辛余靡出手救人",at("随行的辛余靡",8200),"message"),
        focus("han","zhao-glue","boat","《帝王世纪》的胶船传说","后出说法，未能证实",at("另一种说法",17600),"message"),
        focus("han","zhao-cause-unknown","water","死因与事故地点均未确定","地图只标河段",at("它们说法不同",25600),"geography"),
      ],sources:[laterAccounts,expeditions],
    }),
    shot({
      phase:"aftermath",heading:"三百多年后，齐楚又说起这次南征",when:"公元前656年 · 春秋",area:"召陵 · 汉水",eraLabel:"东周 · 春秋",
      map:"zhou",physical_map:true,sites:["zhaoling","han"],lensSpan:5.4,mobileLensAnchor:.38,
      caption:"春秋齐楚核心示意 · 召陵与汉水",
      opening:"召陵在今河南漯河一带。会盟地点和昭王遇难是两件事。",
      spoken:[
        say("到了公元前六百五十六年，齐桓公带诸侯的军队南下。齐国的管仲向楚使又提起昭王。","memory"),
        say(quote.text,"quote"),
        say("楚使只答，请到水边去问。后来楚臣屈完说汉水可作屏障，双方在召陵会盟，也没回答当年发生了什么。","memory"),
        say("留下来的，有管仲问过的话，也有青铜器记下的一次出征。普通将士怎么走完那趟路，史书没有一一写下来。","resolution"),
      ],
      quote,
      relatedStories:[
        {id:yuDingId,label:"接着看 · "+yuDingTitle},
        {id:"emotion-v4-niulang-zhinu",label:"同看西周文献 · 牛郎织女"},
      ],
      stageBeats:[beat("zhao-qi-asked","管仲追问","《左传》所载答辞"),beat("zhao-chu-reply","楚使回答","请到水边去问"),beat("zhao-meeting","召陵会盟","今河南漯河一带")],
      actions:[
        highlightCore(["spring-qi"],"齐桓公带诸侯",3900),
        {type:"float",beat:"zhao-qi-asked",voice:true,cueKind:"quote",fallback:9450},
        hanRiver(at("请到水边去问",13000)),
        highlightCore(["spring-chu"],"楚臣屈完说",15600),
        focus("han","zhao-chu-reply","water","楚使请齐人到水边去问","外交答辞没有说明死因",at("请到水边去问",13000),"message"),
        light(["zhaoling"],at("双方在召陵会盟",20500)),
        focus("zhaoling","zhao-meeting","letter","召陵会盟 · 今漯河一带","齐楚交涉后会盟",at("双方在召陵会盟",20500),"geography"),
      ],sources:[zuo,meeting,gui],
    }),
  ].map((frame,originalOrder)=>({...frame,originalOrder}));
}
