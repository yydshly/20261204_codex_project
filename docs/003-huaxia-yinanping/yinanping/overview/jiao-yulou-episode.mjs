import {arrow,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";

export const jiaoYulouId="emotion-exp-jiao-yulou";
export const jiaoYulouTitle="焦裕禄 · 兰考的沙丘、沟渠与麦穗";

const account=["《人民日报》1966年通讯 · 车站、查灾与病中托付","https://paper.people.com.cn/rmzk/html/2022-09/05/content_25939557.htm"];
const county=["兰考县人民政府 · 焦裕禄传","https://www.lankao.gov.cn/kfslkxwz/c00360/pc/content/content_1976560526651985920.html"];
const appointment=["广州市纪委监委转载 · 焦裕禄兰考上任记","https://www.gzjjjc.gov.cn/ljgzw/ljjy/qlkm/content/post_133431.html"];
const oldRiver=["中国地方志网 · 黄河故道的走向与遗存","https://zhongguodiqing.cn/dqwh/dqwh_dqyj/201910/t20191017_5016212.shtml"];
const riverBend=["《河南日报》· 东坝头、铜瓦厢与旧河槽","https://dzb.henandaily.cn/html5/2024-11/26/content_16_1705531.htm"];
const museum=["河南博物院 · 魏铎彬与治沙、排涝和改土","https://www.chnmus.net/sitesources/hnsbwy/page_pc/clzl/zlhg/rmhhjyl/jsdfb/article479b3889926b4bd2a30c794f4b477ed7.html"];
const survey=["人民网党史频道 · 一百二十人的三害调查队","https://dangshi.people.com.cn/n1/2021/0820/c436975-32200717.html"];
const villagers=["新华社 · 张庄村民游文超、姬万的回忆","https://www.xinhuanet.com/politics/2018-07/15/c_1123127924.htm"];
const zhangPlace=["北京大学 · 东坝头镇和张庄村田野调研","https://rbhrc.pku.edu.cn/info/1051/1075.htm"];
const qin=["人民网转载大河网 · 秦家安回忆1963年翻土治碱","https://www.people.com.cn/24hour/n/2014/0317/c25408-24658493.html"];
const zhaoPlace=["河南政务服务网 · 葡萄架乡赵垛楼村","https://www.hnzwfw.gov.cn/410225208202/?region=410225208202"];
const burial=["《光明日报》· 1964年病逝与1966年迁葬","https://epaper.neamco.com/gmrb/html/2020-04/03/nw.D110000gmrb_20200403_1-13.htm"];
const reporter=["榆林市横山区纪委监委转载 · 刘俊生、新华社记者走访与见报","https://hengshan.qinfeng.gov.cn/info/1084/1917.htm"];
const priorStory=["中国科学院 · 于敏院士生平","https://www.cas.cn/zt/rwzt/qmj2020/ym/sp/202004/t20200402_4739648.shtml"];

const places={
  beijing:place("北京 · 上一篇",[116.407,39.904],priorStory,"从于敏篇所在的北京转场。","left"),
  lankao:place("河南兰考",[114.820,34.822],appointment,"取县城一带。县委办公地点与风雪夜站台未复原。","left"),
  bend:place("铜瓦厢 · 东坝头一带",[114.787,34.929],riverBend,"依据东坝头邻近铜瓦厢决口段定位，标河段约位。","left"),
  current:place("黄河今道 · 向东北",[114.91,35.07],riverBend,"沿今天的河道走向作参照，未画1962年的堤线。","right"),
  minquan:place("民权一带 · 故道沿线",[115.16,34.71],oldRiver,"明清故道经过民权县。","right"),
  oldEast:place("商丘以北 · 故道方向",[115.65,34.55],oldRiver,"黄河改道前从兰考向东南经商丘以北。","right"),
  zhangzhuang:place("张庄 · 东坝头镇约域",[114.789,34.927],zhangPlace,"以东坝头镇一带定位张庄，未定位当年的风口与沙丘。","left"),
  qinzhai:place("秦寨 · 堌阳镇约域",[114.9566,34.9592],qin,"兰考北部堌阳镇的秦寨。村中试种田地不详，取镇域方位。","right"),
  zhaoduo:place("赵垛楼 · 葡萄架乡约域",[115.031,34.875],zhaoPlace,"以葡萄架乡一带标村庄方位。排水沟断面为原理示意。","right"),
  zhengzhou:place("河南郑州",[113.652,34.752],burial,"病危期间在郑州住院。只标城市，不复原住院行程或旧院区。","left"),
};
const bounds=(id,extent,start,compactStart)=>({regionalCamera:{id:"jiao-yulou-"+id,bounds:extent,start,compactStart}});
const north=bounds("north",[110.5,31.7,120.2,42.7],[115.18,37.40,.99],[115.25,38,.89]);
const river=bounds("river",[114.35,34.37,116.18,35.26],[115.22,34.82,.92],[115.15,34.94,.75]);
const countyMap=bounds("county",[114.64,34.67,115.24,35.12],[114.93,34.88,.95],[114.92,34.96,.79]);
const hospital=bounds("hospital",[112.95,34.18,115.55,35.52],[114.30,34.82,.94],[114.27,35.02,.81]);
const common={
  map:"today",segment:0,mapLayout:"jiao-yulou",physical_map:true,prioritizeCityLabels:true,
  eraLabel:"当代 · 焦裕禄",
  contextMap:{replaceTerritories:true,references:[]},
  characterArt:{src:"assets/tour/portraits/modern-jiao-yulou.svg?v=1",cellSize:96,columns:4,
    roles:["jiao","wei","qin","zhang","liu","ji","you"],
    caption:"角色图为示意。历史田块、沟渠和住院地点均未复原。"},
};
const pin=(cue,place,label,owner="jiao-earth")=>({type:"city-control",cue,place,label,owner});
const visual=(cue,state,place,avoidPlaces)=>({type:"jiao-yulou-visual",cue,state,place,locate:false,panelHeight:159,avoidPlaces});
const cast=(cue,place,name,role,detail,until)=>({...character(cue,place,name,role,detail,until),compact:true,cardWidth:124});
const travel=(cue,path,direction,traveler="direction",extra={})=>({
  ...arrow(cue,path,direction,"jiao-travel",traveler),compact:true,priorityLabel:true,directionOverall:true,travelerCount:1,...extra,
});
const lankao=cue=>pin(cue,"lankao","兰考 · 县城");
const zhang=cue=>pin(cue,"zhangzhuang","张庄 · 东坝头约域","jiao-green");
const zhao=cue=>pin(cue,"zhaoduo","赵垛楼 · 葡萄架乡约域","jiao-water");
const qinPin=cue=>pin(cue,"qinzhai","秦寨 · 堌阳镇约域");
const chiriver=cue=>({type:"river-feature",cue,place:"current",river:"Huang",bounds:[114.42,34.83,115.15,35.25],label:false});

export function jiaoYulouEpisode(){
  return episode(places,[
    {
      ...common,...north,phase:"opening",heading:"从北京往南，到一九六二年冬天的兰考",
      when:"1962年12月 · 河南兰考",area:"北京 / 豫东兰考",
      opening:"虚线是本导览从北京到兰考的转场。",sites:["beijing","lankao"],
      spoken:[
        say("上一个故事停在北京。顺着地图往南，时间拨回一九六二年十二月。焦裕禄从尉氏调到兰考，主持县委工作。进县城前后，他看到田地受灾，也看到有人等车离乡。"),
        say("后来一个风雪夜，他带县里的干部到火车站，看看还有多少人要走。看过车站，再回去商量县里的事：先怎么救急，往后又靠什么种粮。"),
      ],
      actions:[
        pin(null,"beijing","北京 · 上一篇"),
        travel("顺着地图往南",["beijing","lankao"],"往南到兰考 · 导览转场"),
        lankao("调到兰考"),
        cast("焦裕禄从尉氏调到兰考","lankao","焦裕禄","jiao","主持兰考县委工作","后来一个风雪夜"),
        visual("有人等车离乡","station","lankao",["lankao","beijing"]),
        visual("先怎么救急","relief","lankao",["lankao","beijing"]),
      ],sources:[priorStory,appointment,county,account],
    },
    {
      ...common,...river,phase:"opening",heading:"看清两条河线，再看兰考田里的三种灾害",
      when:"1855年改道 / 1962年田地受灾",area:"东坝头 / 兰考 / 民权与商丘以北",
      opening:"蓝色标底图的现代黄河，赭色虚线只示明清故道的大方向。",sites:["bend","lankao","current","minquan","oldEast"],
      spoken:[
        say("兰考在豫东平原上。县城北边的铜瓦厢靠近今天的东坝头。一八五五年，黄河在这里决口。往东北绕的是后来的主河道。旧河原来从兰考一带去往民权、商丘以北。"),
        say("河走了，沙还留着。风一大，松沙会被吹进田里。碰到连日下雨，低地积水排不走，就成了内涝。还有些田容易积盐，晴天土表泛白，庄稼不容易出苗。这就是兰考人说的三害。"),
      ],
      actions:[
        lankao(null),
        pin("铜瓦厢靠近今天的东坝头","bend","铜瓦厢 · 1855年决口约位","jiao-water"),
        chiriver("往东北绕"),
        pin("后来的主河道","current","黄河今道 · 向东北","jiao-water"),
        travel("旧河原来从兰考",["bend","lankao","minquan","oldEast"],"明清黄河故道 · 向东南示意","direction",{tone:"jiao-old-river"}),
        pin("去往民权","minquan","民权 · 故道沿线"),
        pin("商丘以北","oldEast","商丘以北 · 故道方向"),
        {type:"note",cue:"旧河原来从兰考",text:"蓝线 · 黄河今道　赭色虚线 · 明清故道示意"},
        visual("松沙会被吹进田里","wind","lankao",["lankao","bend"]),
        visual("低地积水排不走","pond","lankao",["lankao","bend"]),
        visual("晴天土表泛白","salt","lankao",["lankao","bend"]),
      ],sources:[oldRiver,riverBend,county,museum],
    },
    {
      ...common,...countyMap,phase:"action",heading:"查灾的人迎着风走，等雨下来再看水往哪儿流",
      when:"1963年 · 全县查灾",area:"兰考各村",
      opening:"走访箭头只标县城到调查案例所在的乡域，调查原图未复原。",sites:["lankao","zhangzhuang","zhaoduo"],
      spoken:[
        say("县里抽调干部、老农和技术人员，组成一百二十人的调查队。刮大风，队员就去看沙从哪个风口吹下来。到下大雨时，再去看积水从哪里来，又在哪段河沟被挡住。"),
        say("低洼的田、淤住的河沟、挡水的路基，都得分别记下来。焦裕禄和调查队把这些地方画到纸上。村里的人也把自己已经试过的办法告诉他们。"),
      ],
      actions:[
        lankao(null),
        cast("一百二十人的调查队","lankao","焦裕禄","jiao","和干部、老农、技术员一道查灾","到下大雨时"),
        visual("一百二十人的调查队","field-team","lankao",["lankao"]),
        travel("去看沙从哪个风口",["lankao","zhangzhuang"],"县城向北 · 查风口方向","party"),
        zhang("风口吹下来"),
        visual("沙从哪个风口吹下来","trace-sand","zhangzhuang",["lankao","zhangzhuang"]),
        travel("再去看积水",["lankao","zhaoduo"],"县城往东 · 查水情方向","party"),
        zhao("哪段河沟被挡住"),
        visual("挡水的路基","trace-water","zhaoduo",["lankao","zhaoduo"]),
        visual("把这些地方画到纸上","survey-map","lankao",["lankao","zhaoduo","zhangzhuang"]),
      ],sources:[survey,account,museum,zhangPlace,zhaoPlace],
    },
    {
      ...common,...countyMap,phase:"action",heading:"张庄的魏铎彬知道，沙下面还有黏土",
      when:"1963年夏 · 东坝头张庄",area:"东坝头 / 张庄风口",
      opening:"沙丘与植树为原理示意。张庄取东坝头镇约域。",sites:["zhangzhuang"],
      spoken:[
        say("北面的张庄是个大风口。焦裕禄在那里向村民魏铎彬请教，发现沙子下面有黏土。魏铎彬试过把黏土翻到沙面上，压住容易被吹走的沙。"),
        say("焦裕禄把这办法记下来，还和乡亲试着在封住的沙丘上栽树。泥先压住沙，树长起来，根再把地抓住。张庄后来也这样盖泥、种树。"),
      ],
      actions:[
        zhang(null),
        cast("向村民魏铎彬请教","zhangzhuang","魏铎彬","wei","当地村民，试过翻泥压沙","焦裕禄把这办法"),
        visual("沙子下面有黏土","sand-cut","zhangzhuang",["zhangzhuang"]),
        visual("把黏土翻到沙面上","clay-cover","zhangzhuang",["zhangzhuang"]),
        cast("焦裕禄把这办法记下来","zhangzhuang","焦裕禄","jiao","追问办法，把经验记下来","泥先压住沙"),
        visual("在封住的沙丘上栽树","trees","zhangzhuang",["zhangzhuang"]),
        visual("根再把地抓住","windbreak","zhangzhuang",["zhangzhuang"]),
      ],sources:[museum,villagers,zhangPlace],
    },
    {
      ...common,...countyMap,phase:"action",heading:"从积水的洼地挖沟，把水接到能排走的河渠",
      when:"1963年 · 赵垛楼 / 兰考排涝",area:"兰考县城以东 / 葡萄架乡",
      opening:"以赵垛楼的记载展示排涝。动画中的沟渠为示意。",sites:["lankao","zhaoduo"],
      spoken:[
        say("从县城往东，赵垛楼的村民碰上暴雨。他们挖河渠，也挖通田边的排水沟。低洼田里积的水，先从小沟往外流，再汇进能排走水的河渠。"),
        say("这样的沟只挖一截不够。县里要看上下游，把淤住的河道疏开，免得水只从一个村移到下一个村。那年秋天，通讯记下赵垛楼在连日暴雨后仍有了收成。"),
      ],
      actions:[
        lankao(null),
        travel("从县城往东",["lankao","zhaoduo"],"往东至赵垛楼 · 地点关系"),
        zhao("赵垛楼的村民"),
        visual("村民碰上暴雨","low-field","zhaoduo",["lankao","zhaoduo"]),
        visual("挖通田边的排水沟","cut-ditch","zhaoduo",["zhaoduo"]),
        visual("再汇进能排走水的河渠","drain","zhaoduo",["zhaoduo"]),
        visual("把淤住的河道疏开","downstream","zhaoduo",["zhaoduo"]),
        visual("仍有了收成","crop","zhaoduo",["zhaoduo"]),
      ],sources:[account,museum,zhaoPlace],
    },
    {
      ...common,...countyMap,phase:"action",heading:"秦家安和乡亲翻出好土，试着在盐碱地上种粮",
      when:"1963年夏 · 秦寨试种",area:"兰考县城以北 / 堌阳镇秦寨",
      opening:"秦寨以堌阳镇定位。分层图据秦家安的回忆绘制。",sites:["lankao","qinzhai"],
      spoken:[
        say("再往北看堌阳镇的秦寨。秦家安是村里的支书。他后来回忆，那年夏天，他和乡亲先刮开地表的盐碱土，再往下挖出好土。"),
        say("翻出来的好土盖到上面，盐碱土埋到下面，再试着种庄稼。焦裕禄到村里看他们翻地。来年住院时，他还在惦记秦寨地里长出来的麦子。"),
      ],
      actions:[
        lankao(null),
        travel("再往北看堌阳镇",["lankao","qinzhai"],"往北看秦寨 · 地点关系"),
        qinPin("堌阳镇的秦寨"),
        cast("秦家安是村里的支书","qinzhai","秦家安","qin","秦寨大队支书","焦裕禄到村里"),
        visual("刮开地表的盐碱土","scrape","qinzhai",["qinzhai"]),
        visual("往下挖出好土","lift-soil","qinzhai",["qinzhai"]),
        visual("好土盖到上面","cover-soil","qinzhai",["qinzhai"]),
        cast("焦裕禄到村里看","qinzhai","焦裕禄","jiao","进村查看翻地试种","来年住院时"),
        visual("长出来的麦子","wheat","qinzhai",["qinzhai"]),
      ],sources:[qin,account,museum],
    },
    {
      ...common,...hospital,phase:"resolution",heading:"到了郑州病房，他还托人带来一把麦穗",
      when:"1964年春 · 兰考到郑州",area:"兰考 / 郑州",
      opening:"地图标兰考与郑州两地。通讯记下了他托人带麦穗的话。",sites:["lankao","zhengzhou"],
      spoken:[
        say("一九六四年春，焦裕禄病重，后来在郑州住院。他托回县里的人带话，请同事接着写没写完的文章，再从秦寨带一把麦穗来。他想知道盐碱地种得怎么样了。"),
        say("县委副书记张钦礼到郑州探望，他又问，豫东下了大雨，县里淹了没有。听到排涝工程起了作用，他仍嘱咐同事把事接着做。五月十四日，焦裕禄在郑州病逝。","resolution"),
      ],
      actions:[
        lankao(null),
        travel("后来在郑州住院",["lankao","zhengzhou"],"往西到郑州 · 就医方向","direction",{until:"张钦礼到郑州探望"}),
        pin("在郑州住院","zhengzhou","郑州 · 住院所在城市","jiao-water"),
        visual("托回县里的人带话","message","zhengzhou",["zhengzhou","lankao"]),
        visual("再从秦寨带一把麦穗来","wheat-request","zhengzhou",["zhengzhou","lankao"]),
        cast("县委副书记张钦礼","zhengzhou","张钦礼","zhang","到郑州探望，告知排涝情况","五月十四日"),
        visual("排涝工程起了作用","flood-news","zhengzhou",["zhengzhou","lankao"]),
        visual("焦裕禄在郑州病逝","hospital","zhengzhou",["zhengzhou","lankao"]),
      ],sources:[account,qin,burial],
    },
    {
      ...common,...countyMap,phase:"aftermath",heading:"谁接着压沙、种树，又是谁把事情写下来",
      when:"1964年以后 · 兰考继续治理",area:"兰考县城 / 张庄",
      opening:"村民经历据新华社采访。刘俊生后来向记者讲述县里的工作。",sites:["lankao","zhangzhuang"],
      spoken:[
        say("焦裕禄去世后，兰考的干部和各村乡亲接着治沙、排水。张庄组织女队员上工，队长叫姬素花。游文超还在上学，放学摘下书包，就去跟大人翻泥压沙。"),
        say("到一九六五年，张庄的风沙已基本压住，村里迎来了一个丰收年。县里负责报道的刘俊生，也接着写治灾的事。后来穆青、冯健、周原到兰考采访，把干部和乡亲的经历写进了一九六六年的通讯。","memory"),
      ],
      actions:[
        lankao(null),
        visual("各村乡亲接着治沙、排水","continue","lankao",["lankao","zhangzhuang"]),
        zhang("张庄组织女队员上工"),
        cast("队长叫姬素花","zhangzhuang","姬素花","ji","张庄治沙女队员的队长","游文超还在上学"),
        visual("队长叫姬素花","women","zhangzhuang",["zhangzhuang"]),
        cast("游文超还在上学","zhangzhuang","游文超","you","放学参加翻泥压沙","到一九六五年"),
        visual("放学摘下书包","school","zhangzhuang",["zhangzhuang"]),
        visual("迎来了一个丰收年","harvest","zhangzhuang",["zhangzhuang"]),
        cast("负责报道的刘俊生","lankao","刘俊生","liu","记录兰考治灾工作","后来穆青"),
        visual("写进了一九六六年的通讯","news","lankao",["lankao","zhangzhuang"]),
      ],sources:[villagers,county,reporter,account],
    },
    {
      ...common,...hospital,phase:"aftermath",heading:"从郑州回兰考，身后留下什么",
      when:"1966年2月 · 迁葬兰考",area:"郑州 / 兰考",
      opening:"按迁葬记述标两座城市，未复原车队沿途街道。",sites:["zhengzhou","lankao"],
      spoken:[
        say("一九六六年二月，焦裕禄从郑州迁葬回兰考。县城北边，过去的黄河大堤一带，后来成了今天的纪念园。","memory"),
        say("他托人去带的那把麦穗，通讯没记他是否见到。能看见的是，乡亲继续把沟挖通、把树种下，收成留在了田里。"),
      ],
      actions:[
        pin(null,"zhengzhou","郑州 · 最初安葬所在城市","jiao-water"),
        travel("从郑州迁葬回兰考",["zhengzhou","lankao"],"往东回兰考 · 迁葬方向","direction"),
        pin("迁葬回兰考","lankao","兰考 · 纪念园所在县城"),
        visual("过去的黄河大堤一带","burial","lankao",["zhengzhou","lankao"]),
        visual("没记他是否见到","wheat-request","lankao",["lankao"]),
        visual("收成留在了田里","harvest","lankao",["lankao"]),
      ],
      relatedStories:[link("emotion-v4-yu-you-ren","于右任与《望大陆》")],
      sources:[burial,riverBend,account,villagers],
    },
  ]);
}
