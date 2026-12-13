import {arrow,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";

export const canalForestId="emotion-ed-saihanba-hongqi";
export const canalForestTitle="红旗渠和塞罕坝";

const yangNotes=["杨贵《红旗渠建设的回顾》 · 旱情、调查、两省协商与施工","https://news.12371.cn/2015/03/25/ARTI1427247134882332.shtml"];
const canalDates=["《红旗渠大事记》 · 试水、通水典礼、配套与管理","https://news.12371.cn/2015/03/30/ARTI1427706803782285.shtml"];
const canalSurvey=["河海大学 · 红旗渠灌区调查与渠系图","https://sociology.hhu.edu.cn/_upload/article/files/4c/9e/a702ff0046048defaf64da566cc4/d4c57151-650d-4dd9-87fd-6775cf837d51.pdf#page=41"];
const diversion=["河南日报 · 红旗渠渠首、青年洞与分水闸","https://dzb.henandaily.cn/html5/2025-04/03/content_334_1731137.htm"];
const stationMap=["OpenStreetMap · 平顺沿河聚落与林州市乡镇方位","https://www.openstreetmap.org/#map=12/36.28/113.78"];
const pingshun=["长治市商务局 · 石城镇崔家庄与平顺境内的渠线","https://www.changzhi.gov.cn/xxgkml/zfxxgkml/szfgzbm/sswj/czsrmzf/ndjh_3413/202206/t20220622_2578997.shtml"];
const wangVillage=["长治市农业农村局 · 王家庄村与红旗渠施工","https://nyncj.changzhi.gov.cn/lssj/czny/xxny/201809/t20180903_1377650.html"];
const engineers=["新华社 · 吴祖太、李茂德与王家庄隧道","https://www.yrctu.edu.cn/lxyzjyw/info/1007/2483.htm"];
const caveSite=["红旗渠文旅 · 青年洞位置和建设","https://www.cnhqq.com/newsinfo/14"];
const canalKeeper=["人民网河南频道 · 合涧管理所张学义的工作","https://henan.people.com.cn/n2/2025/0327/c351638-41177535.html"];
const canalPolicy=["国际在线 · 张学义回忆日常巡渠、清理与维修闸门","https://news.cri.cn/2025-04-04/50a860c5-311b-3aa0-64a9-a30b1b6aee1b.html"];
const forestCrew=["国家林业和草原局 · 塞罕坝前两次造林、育苗与陈彦娴回忆","https://www.forestry.gov.cn/c/www/sl/571065.jhtml"];
const forestCity=["承德市人民政府 · 塞罕坝建场、造林和职工","https://www.chengde.gov.cn/art/2014/3/14/art_360_67825.html"];
const forestRecords=["人民日报《民生周刊》· 陈彦娴、刘军与王娟的经历","https://paper.people.com.cn/mszk/html/2023-06/26/content_26002762.htm"];
const trialRegion=["围场县政府环境影响报告 · 千层板分场马蹄坑一带坐标","https://www.weichang.gov.cn/module/download/downfile.jsp?classid=0&filename=ac442856118446b38cd374ca80e91966.pdf#page=3"];
const watch=["国家林业和草原局 · 千层板分场月亮山望海楼","https://www.forestry.gov.cn/c/www/sl/587315.jhtml"];
const previous=["新华每日电讯 · 都贵玛和四子王旗接收的儿童","https://www.news.cn/2021-11/12/c_1128056219.htm"];
const next=["中国科学家博物馆 · 于敏早年的研究和1961年的调任","https://mmcs.cast.org.cn/kxjfc/kxjfc/ym/bd/art/2023/art_4b33ec1e4b79443b86c377ca5aed5633.html"];

const places={
  banner:place("内蒙古四子王旗 · 上一篇",[111.55,42.58],previous,"用上一篇的脑木更一带接入，虚线表示导览移动。","left"),
  lin:place("河南林县 · 今林州",[113.82,36.06],canalSurvey,"林县取今林州市区。挑水路和个别村井不作复原。","right"),
  mountains:place("太行山 · 林县西侧",[113.44,36.15],canalSurvey,"分开西侧山地与东侧林县。此处仅为山地方位。","left"),
  zhuozhang:place("浊漳河 · 平顺段",[113.577,36.371],pingshun,"河流用底图的现代水系描线。","left"),
  head:place("山西平顺 · 侯壁断渠首约位",[113.626,36.360],pingshun,"渠首在石城镇崔家庄一带。点为地区约位，曲线仅连通有记载的渠段节点。","left"),
  wang:place("平顺王家庄 · 隧洞约位",[113.690,36.357],wangVillage,"标王家庄村所处一带。杨贵记吴祖太与李茂德进洞查看时遇难。","right"),
  cave:place("青年洞 · 任村一带",[113.755,36.358],caveSite,"在任村卢家拐村西。取青年洞景区附近为地图参照。","right"),
  divider:place("分水岭 · 总干渠末端",[113.809,36.232],diversion,"取分水苑纪念馆一带。第三干渠闸在分水岭附近上游，分支线仅示去向。","right"),
  hejian:place("合涧 · 一干渠方向",[113.737,35.970],canalSurvey,"合涧镇是沿一干渠的代表地点，现代合涧管理所承担巡检和配水。","left"),
  hengshui:place("横水 · 二干渠方向",[113.915,36.054],canalSurvey,"取横水镇一带，只画二干渠的去向。","right"),
  donggang:place("东岗 · 三干渠方向",[113.920,36.258],canalSurvey,"取东岗镇一带，只画三干渠的去向。","right"),
  bend:place("南谷洞一带 · 总干渠南折约位",[113.758,36.263],canalSurvey,"渠线沿南谷洞方向绕行。这里只取总干渠走向。","left"),
  third:place("分水岭附近上游 · 三干渠分出口约位",[113.805,36.236],diversion,"三干渠在分水岭主分水闸上游分出。此点只标出分流的先后关系。","left"),
  chengde:place("河北承德",[117.963,40.954],forestCity,"承德市区作为南边的方位参照，承德二中的六名学生从这里上坝。","right"),
  saihanba:place("河北塞罕坝 · 林场范围约位",[117.2,42.41],forestCity,"林场在承德北面的围场高地。这里表示场区方位。","left"),
  matikeng:place("马蹄坑 · 试验地约位",[117.3716,42.3928],trialRegion,"以围场县公示的千层板马蹄坑地名坐标定位。旧试验地边界未复原。","right"),
  nursery:place("千层板 · 苗圃约域",[117.31,42.30],forestCrew,"林业报道记六名女生分到千层板林场苗圃。此点只标分场范围，苗床无确址。","left"),
  tower:place("月亮山 · 望海楼约域",[117.40,42.32],watch,"位于千层板分场月亮山，仅标方位，未标建筑坐标。","right"),
  beijing:place("北京 · 下一篇",[116.407,39.904],next,"于敏的故事从他从事基础研究的北京接入。","left"),
};
const bounds=(id,extent,start,compactStart)=>({regionalCamera:{id:"canal-forest-"+id,bounds:extent,start,compactStart}});
const bridge=bounds("handoff",[106.9,32.5,121.5,45.6],[113.9,39.0,.98],[113.9,40.3,.85]);
const canal=bounds("canal",[113.29,35.83,114.18,36.60],[113.74,36.23,.91],[113.76,36.34,.78]);
const upper=bounds("upper",[113.42,36.19,113.95,36.51],[113.69,36.35,.92],[113.69,36.43,.78]);
const north=bounds("north",[109.2,34.4,121.5,45.7],[116.10,39.25,1],[116.02,41.20,.84]);
const upland=bounds("upland",[116.62,42.0,117.77,42.73],[117.29,42.39,.92],[117.31,42.54,.72]);
const east=bounds("east",[113.8,38.0,119.4,43.7],[116.72,41.15,.91],[116.63,42.10,.80]);
const common={
  map:"today",segment:0,mapLayout:"canal-forest",physical_map:true,prioritizeCityLabels:true,
  contextMap:{replaceTerritories:true,references:[]},
  characterArt:{src:"assets/tour/portraits/modern-canal-forest.svg?v=2",cellSize:96,columns:4,
    roles:["yang","wu","li","canal-keeper","wang","liu","chen","watch-liu","watch-wang"],
    caption:"头像是角色示意。人物标到有记载的工地或机构一带。"},
};
const waterPart={...common,eraLabel:"当代 · 红旗渠"};
const forestPart={...common,eraLabel:"当代 · 塞罕坝"};
const pin=(cue,place,label,owner="canal-forest-site")=>({type:"city-control",cue,place,label,owner});
const visual=(cue,state,place)=>({type:"canal-forest-visual",cue,state,place,locate:false,panelHeight:159});
const cast=(cue,place,name,role,detail,until)=>({...character(cue,place,name,role,detail,until),compact:true,cardWidth:128});
const guide=(cue,view,compactView,guidance)=>({type:"guidance",cue,view,compactView,guidance});
const move=(cue,path,direction,traveler="direction",extra={})=>({
  ...arrow(cue,path,direction,"canal-forest-travel",traveler),
  compact:true,priorityLabel:true,directionOverall:true,travelerCount:1,...extra,
});
const water=(cue,path,direction,extra={})=>move(cue,path,direction,"water",{
  tone:"pan-canal",water:true,travelMs:4200,...extra,
});
const headPin=cue=>pin(cue,"head","平顺 · 侯壁断渠首约位","canal-forest-water");
const cavePin=cue=>pin(cue,"cave","青年洞 · 任村","canal-forest-water");
const zhangRiver=cue=>({type:"river-feature",cue,place:"zhuozhang",river:"Zhang",bounds:[113.40,36.29,113.92,36.43]});
const dividerPin=cue=>pin(cue,"divider","分水岭 · 总干渠末端","canal-forest-water");
const forestPin=cue=>pin(cue,"saihanba","塞罕坝 · 林场范围约位","canal-forest-green");

export function canalForestEpisode(){
  return episode(places,[
    {
      ...waterPart,...bridge,phase:"opening",heading:"第一段 · 太行山东边的林县，旱年要翻山找水",
      when:"1959年前后 · 河南林县",area:"内蒙古四子王旗 / 太行山 / 河南林县",
      opening:"箭头是导览方向。林县是今天的林州。",sites:["banner","lin","mountains"],
      spoken:[
        say("上一回在四子王旗看一批孩子怎样安家。这一回，沿地图往南，去看六十年代初的河南林县，也就是今天的林州。","context"),
        say("林县在太行山东麓。平时这里也有河、有水库，可一九五九年大旱，几条河断了流，原来的渠没水可引。杨贵后来记得，不少村里的人又得走远路挑水。"),
      ],
      actions:[
        pin(null,"banner","四子王旗 · 上一篇"),
        move("沿地图往南",["banner","lin"],"导览向南 · 到河南林县"),
        guide("河南林县",[113.82,37.82,1],[113.84,38.3,.77],"从四子王旗移到今天的河南林州。"),
        pin("河南林县","lin","河南林县 · 今林州"),
        visual("河南林县","lin-county","lin"),
        pin("太行山东麓","mountains","太行山 · 林县西边"),
        visual("几条河断了流","shortage","lin"),
        visual("走远路挑水","carry-water","lin"),
      ],sources:[previous,yangNotes,canalSurvey],
    },
    {
      ...waterPart,...canal,phase:"action",heading:"向西找水，水从山西的浊漳河来",
      when:"1959—1960年 · 勘察和开工",area:"河南林县 / 山西平顺 / 侯壁断",
      opening:"沿线位置取刊载的渠系图、当地地名和相关工程的约位。虚线路径是走向示意。",sites:["lin","mountains","head"],
      spoken:[
        say("林县县委书记杨贵带人往山西平顺找水。当地的浊漳河，旱季仍有水。技术人员沿河勘测，河南和山西商议后，定在平顺石城镇的侯壁断下引水。"),
        say("一九六零年二月开工。渠首筑坝、修进水闸，拦一部分河水进渠。渠底顺着山腰慢慢降低，水就能沿着坡度向河南流。"),
      ],
      actions:[
        pin(null,"lin","河南林县 · 今林州"),
        pin(null,"mountains","太行山"),
        cast("林县县委书记杨贵","lin","杨贵","yang","林县县委书记","当地的浊漳河"),
        move("往山西平顺找水",["lin","head"],"往西北勘察 · 示意",undefined,{until:"浊漳河，旱季仍有水"}),
        zhangRiver("当地的浊漳河"),
        pin("当地的浊漳河","zhuozhang","浊漳河 · 平顺段","canal-forest-water"),
        headPin("当地的浊漳河"),
        visual("旱季仍有水","water-source","head"),
        visual("河南和山西商议后","agreement","head"),
        visual("拦一部分河水进渠","intake","head"),
        visual("渠底顺着山腰慢慢降低","grade","head"),
      ],sources:[yangNotes,canalDates,diversion,pingshun,canalSurvey,stationMap],
    },
    {
      ...waterPart,...upper,phase:"action",heading:"山腰要开渠，过沟要架槽，岩壁还得凿洞",
      when:"1960年起 · 平顺段与青年洞",area:"侯壁断 / 王家庄 / 青年洞",
      opening:"红褐线标施工走向，地图在通水幕才用蓝线展示渠水。施工卡为工程原理示意。",sites:["head","wang","cave"],
      spoken:[
        say("工人按段上山。有的带着铁锨、抬筐和口粮。平顺沿渠村民也让出土地、帮忙安置工人。遇到山崖，得给渠凿出路，遇到深沟，就架起渡槽，让水以后能从沟上过去。"),
        say("王家庄有一段要从村底下穿过去。隧道开始掉土，民工来报信，水利技术员吴祖太和卫生院院长李茂德进去查看，两人遇上塌方，都没能出来。"),
        say("再往东到任村，三百名青年被抽来凿岩洞。后来贯通的这段隧洞，就叫青年洞。"),
      ],
      actions:[
        headPin(null),
        visual("铁锨、抬筐和口粮","workers","head"),
        visual("平顺沿渠村民","villagers","head"),
        visual("得给渠凿出路","build-ledge","head"),
        visual("架起渡槽","aqueduct","head"),
        pin("王家庄","wang","王家庄 · 隧洞约位"),
        move("王家庄有一段",["head","wang"],"平顺段 · 沿山腰施工","column"),
        cast("水利技术员吴祖太","wang","吴祖太","wu","水利技术员","李茂德"),
        cast("卫生院院长李茂德","wang","李茂德","li","卫生院院长","再往东到任村"),
        visual("两人遇上塌方","loss","wang"),
        cavePin("再往东到任村"),
        move("再往东到任村",["wang","cave"],"向东 · 进任村一带"),
        visual("三百名青年","young-builders","cave"),
      ],sources:[yangNotes,pingshun,wangVillage,engineers,caveSite],
    },
    {
      ...waterPart,...canal,phase:"resolution",heading:"水到分水岭，再分三路往田间去",
      when:"1964—1969年 · 从试放水到渠网配套",area:"侯壁断 / 青年洞 / 分水岭 / 林县灌区",
      caption:"蓝线标引水走向 · 支流按代表乡镇示意",
      opening:"干渠过青年洞后向南绕行，图上简化了实际弯道。三干渠分水口在主分水闸上游。",sites:["head","cave","divider","hejian","hengshui","donggang"],
      spoken:[
        say("一九六四年底，总干渠试放水成功。从山西平顺的渠首出发，水经过青年洞，顺总干渠到分水岭。次年四月五日，这里举行总干渠通水典礼。","resolution"),
        say("之后把三条干渠接上。一路往合涧，一路经横水一带，一路往东岗方向。水还得由支渠、再由较小的斗渠分到田里。到一九六九年，配套工程才告完成。"),
      ],
      actions:[
        zhangRiver(null),headPin(null),cavePin(null),dividerPin(null),
        visual("总干渠试放水成功","test-water","head"),
        water("水经过青年洞",["head","wang","cave","bend","divider"],"渠首 → 青年洞 → 分水岭"),
        visual("通水典礼","open-water","divider"),
        guide("把三条干渠接上",[113.84,36.16,.84],[113.84,36.20,.68],"视线沿分水岭向南，跟水到三条干渠。"),
        visual("把三条干渠接上","three-branches","divider"),
        pin("一路往合涧","hejian","一干渠 · 合涧方向","canal-forest-water"),
        water("一路往合涧",["divider","hejian"],null),
        pin("一路经横水","hengshui","二干渠 · 横水一带","canal-forest-water"),
        water("一路经横水",["divider","hengshui"],null),
        pin("一路往东岗","donggang","三干渠 · 东岗方向","canal-forest-water"),
        water("一路往东岗",["third","donggang"],null),
        visual("斗渠分到田里","field-water","lin"),
        visual("配套工程才告完成","finish-canal","lin"),
      ],sources:[yangNotes,canalDates,canalSurvey,diversion,stationMap],
    },
    {
      ...waterPart,...canal,phase:"resolution",heading:"水来了，还得有人看闸、量水和清渠",
      when:"1965年以后 · 灌区运行",area:"分水岭 / 合涧",
      opening:"用合涧镇定位管理所，画的是巡渠、量水和分水的工作关系。",sites:["divider","hejian","lin"],
      spoken:[
        say("总干渠通水那年，分水岭就成立了管理所。后来灌区管理部门按段巡渠、清淤、修闸，还要按用水时节调配水量。"),
        say("今天的合涧管理所，张学义和同事在春灌时记录水位和流量。田里的水不够，就得查闸门，调配往下游送的水。红旗渠的故事，到这里先停在管水的人手里。"),
      ],
      actions:[
        dividerPin(null),
        pin(null,"lin","林县 · 今林州"),
        visual("分水岭就成立了管理所","canal-office","divider"),
        visual("巡渠、清淤、修闸","canal-care","divider"),
        pin("合涧管理所","hejian","合涧 · 灌区管理","canal-forest-water"),
        cast("张学义和同事","hejian","张学义","canal-keeper","合涧管理所"),
        visual("记录水位和流量","measure","hejian"),
        visual("查闸门","gate","hejian"),
        water("往下游送的水",["divider","hejian"],"灌溉水 · 向下游"),
      ],sources:[canalDates,canalKeeper,canalPolicy,canalSurvey],
    },
    {
      ...forestPart,...north,phase:"action",heading:"第二段 · 往北到围场，塞罕坝先得让树活下来",
      when:"1962年 · 河北塞罕坝建场",area:"河南林县 / 河北承德 / 围场高地",
      opening:"从林县转向河北围场高地是导览换场。林场以范围点表示。",sites:["lin","chengde","saihanba"],
      spoken:[
        say("把时间拨回一九六二年。从林县往东北看，越过承德，河北围场北边有片高地，叫塞罕坝。这一段讲在坝上种树。"),
        say("那年组建了机械林场。王尚海任书记，刘文仕任场长，各地的年轻人陆续上坝。这里风大，天冷，过去很少有人在这样的高地成片种树。"),
      ],
      actions:[
        pin(null,"lin","河南林县 · 上一段"),
        move("往东北看",["lin","chengde","saihanba"],"导览转向东北 · 河北围场"),
        pin("越过承德","chengde","河北承德"),
        forestPin("叫塞罕坝"),
        guide("叫塞罕坝",[117.15,41.18,1.03],[116.94,42.84,.86],"把视野移到承德北面的围场高地。"),
        visual("在坝上种树","upland","saihanba"),
        cast("王尚海任书记","saihanba","王尚海","wang","首任书记","刘文仕任场长"),
        cast("刘文仕任场长","saihanba","刘文仕","liu","首任场长"),
        visual("年轻人陆续上坝","forest-team","saihanba"),
      ],sources:[forestCrew,forestCity,forestRecords],
    },
    {
      ...forestPart,...upland,phase:"action",heading:"头两年，外地运来的苗多数没活",
      when:"1962—1963年 · 两次成活不佳",area:"塞罕坝林场",
      opening:"成活率沿用林草局记录的两次造林上限，苗的图形为示意。",sites:["saihanba"],
      spoken:[
        say("坝上没有现成的树苗，头一年先从外地调苗。苗运得远，途中容易失水，栽下后，又碰上坝上干冷的大风。当地也缺少在高寒地带成片造林的经验。"),
        say("一九六二年那一批，到了秋天，活下来的不到百分之五。第二年再栽，也不到百分之八。林场开始试着在坝上自己育苗，让苗先适应这里的气候。"),
      ],
      actions:[
        forestPin(null),
        visual("头一年先从外地调苗","outside-seedlings","saihanba"),
        visual("途中容易失水","dry-roots","saihanba"),
        visual("干冷的大风","cold-wind","saihanba"),
        visual("不到百分之五","1962-rate","saihanba"),
        visual("不到百分之八","1963-rate","saihanba"),
        visual("坝上自己育苗","local-nursery","saihanba"),
      ],sources:[forestCrew,forestCity,forestRecords],
    },
    {
      ...forestPart,...upland,phase:"action",heading:"马蹄坑先试种，苗圃继续改办法",
      when:"1964年 · 马蹄坑试验",area:"塞罕坝 / 千层板分场马蹄坑",
      opening:"马蹄坑按公开工程报告地名坐标约位。各出处统计的试验面积与成活率略异。",sites:["saihanba","matikeng"],
      spoken:[
        say("一九六四年春，王尚海和刘文仕把队伍带到马蹄坑。那是一块三面环山、坑底比较平的地方，机械能进去干活。工人改进机器和植苗办法，在这里成片种下落叶松。"),
        say("秋天清点，这片试验林的成活率超过九成。林场接着调整坝上的育苗办法，挑根系发达、长得敦实的苗，才有了往后大面积造林的苗木来源。"),
      ],
      actions:[
        forestPin(null),
        pin("带到马蹄坑","matikeng","马蹄坑 · 试验地约位","canal-forest-green"),
        move("把队伍带到马蹄坑",["saihanba","matikeng"],"从场部到试验区 · 示意","column"),
        cast("王尚海和刘文仕","matikeng","王尚海","wang","林场书记","坑底比较平"),
        cast("刘文仕把队伍带到","matikeng","刘文仕","liu","林场场长","坑底比较平"),
        visual("坑底比较平","basin","matikeng"),
        visual("成片种下落叶松","planting","matikeng"),
        visual("成活率超过九成","trial-rate","matikeng"),
        visual("根系发达","better-roots","matikeng"),
      ],sources:[forestCrew,forestCity,forestRecords,trialRegion],
    },
    {
      ...forestPart,...east,phase:"action",heading:"陈彦娴她们到了苗圃，先学怎样盖土、怎样选苗",
      when:"1964年夏起 · 承德二中到千层板苗圃",area:"承德 / 塞罕坝千层板",
      opening:"入场路线只显示承德与苗圃所在分场的关系。苗床画面根据职工回忆示意。",sites:["chengde","nursery"],
      spoken:[
        say("同年夏天，陈彦娴和承德二中的另外五名女生，给场长刘文仕写了信，自己报了名上坝。她们到了千层板苗圃，第一件要学的，是播种后把土盖得匀、压得合适。"),
        say("她们拿着滚桶和刮板练。入秋选苗时，还要防着苗根失水。后来家里想让陈彦娴回承德工作，她选择留下，一直做到退休。"),
      ],
      actions:[
        pin(null,"chengde","承德 · 六人出发一带"),
        cast("陈彦娴和承德二中","chengde","陈彦娴","chen","承德二中学生","上坝"),
        visual("给场长刘文仕写了信","six-students","chengde"),
        move("自己报了名上坝",["chengde","nursery"],"向北上坝 · 去苗圃","party"),
        pin("到了千层板苗圃","nursery","千层板 · 苗圃约域","canal-forest-green"),
        visual("把土盖得匀","seedbed","nursery"),
        visual("滚桶和刮板","roll-bed","nursery"),
        visual("防着苗根失水","lift-seedlings","nursery"),
        cast("她选择留下","nursery","陈彦娴","chen","留在林场工作"),
        visual("一直做到退休","stay-on","nursery"),
      ],sources:[forestCrew,forestCity,forestRecords],
    },
    {
      ...forestPart,...east,phase:"aftermath",heading:"苗长成林，后来的人站上望海楼",
      when:"2008年起 · 月亮山望海楼",area:"塞罕坝月亮山 / 北京",
      opening:"望海楼标月亮山所在的分场约域。最后切向北京。",sites:["tower","saihanba","beijing"],
      spoken:[
        say("树长起来以后，林场职工还得补植、巡视、防火。二零零八年起，第二代务林人刘军和王娟在月亮山望海楼工作。防火期，他们留在山上，用望远镜看林区，把观测到的情况记下、报回林场。","memory"),
        say("林县的渠，留给人接着分水。塞罕坝的林，留给人接着巡护。接下来我们从坝上往南，回到一九六一年于敏做基础研究的北京。"),
      ],
      actions:[
        forestPin(null),
        visual("补植、巡视、防火","forest-care","saihanba"),
        pin("月亮山望海楼","tower","月亮山 · 望海楼约域","canal-forest-green"),
        cast("刘军和王娟","tower","刘军","watch-liu","防火瞭望员"),
        cast("王娟在月亮山","tower","王娟","watch-wang","防火瞭望员"),
        visual("用望远镜看林区","lookout","tower"),
        visual("把观测到的情况记下","lookout-log","tower"),
        visual("留给人接着分水","two-legacies","saihanba"),
        move("从坝上往南",["saihanba","beijing"],"下一篇 · 往南到北京"),
        pin("做基础研究的北京","beijing","北京 · 下一篇"),
        visual("做基础研究的北京","beijing","beijing"),
      ],
      relatedStories:[link("emotion-modern-yu-min","于敏")],
      sources:[forestRecords,watch,canalDates,canalPolicy,next],
    },
  ]);
}
