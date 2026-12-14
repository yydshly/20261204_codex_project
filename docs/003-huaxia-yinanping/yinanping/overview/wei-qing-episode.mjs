import {arrow,callout,episode,focus,link,place,point,say} from "./pre-qin-episode-tools.mjs";

export const weiQingId = "guard-ancient-wei-qing";
export const weiQingTitle = "卫青取河套 · 打下来以后，谁留下";

const campaign = ["《史记·卫将军骠骑列传》","https://zh.wikisource.org/wiki/史記/卷111#衞青"];
const annals = ["《汉书·武帝纪》","https://zh.wikisource.org/wiki/漢書/卷006"];
const frontier = ["《史记·匈奴列传》","https://zh.wikisource.org/wiki/史記/卷110"];
const economy = ["《史记·平准书》","https://zh.wikisource.org/wiki/史記/卷030"];
const han = ["《汉书·卫青霍去病传》","https://zh.wikisource.org/wiki/漢書/卷055"];
const geography = ["《汉书·地理志》","https://zh.wikisource.org/wiki/漢書/卷028上"];
const ordos = ["内蒙古党史方志网 · 鄂尔多斯建置沿革","https://nmgqq.com.cn/quqinggailan/jianzhiyange/eedss/2020-04-13/18656.html"];
const helinger = ["内蒙古党史方志网 · 和林格尔县建置沿革","https://nmgqq.com.cn/quqinggailan/jianzhiyange/huhehaote/2021-03-23/21485.html"];
const gaoque = ["苗润博 · 内蒙古长城地带考察日志","https://www.whb.cn/zhuzhan/xueren/20190524/265234.html"];
const archaeology = ["内蒙古自治区文物考古研究院 · 从朔方郡看汉代民族交流","https://news.cctv.cn/2024/01/21/ARTINXt75nklOPGJHxhYrOkz240121.shtml"];
const maoling = ["茂陵博物馆卫青墓园 · 中博网转引文物陕西","https://exhibition.museum.cn/guide/article?index=3&item=item_mxcpvhty7jx6pio&section=world&uuid=b83d9b2302d745e497a2eeb88e73c804"];

const places = {
  henan:place("河南郡 · 汲黯篇的中原河南",[112.72,34.68],geography,"用雒阳一带对照两篇里的河南。卫青的战事发生在它的西北方。","left"),
  changan:place("长安 · 西汉都城",[108.88,34.34],annals,"西汉都城。沙盘大字给出汉与匈奴相对方位。"),
  hetao:place("河南地 · 河套大弯以内",[108.75,39.32],ordos,"以鄂尔多斯一带定位历史上的河套河南地，色带不作为精确边界。"),
  yellow:place("黄河大弯 · 今河道",[106.95,40.15],archaeology,"用今天的黄河辨方向。朔方西部等局部河道曾改变，不能据今河道还原汉时边塞。","left"),
  grass:place("匈奴 · 北方草原",[108.7,43.40],frontier,"北方草原用作政权方位参照，也不指定任何一部的营地。"),
  hanSide:place("西汉 · 边郡以南",[110.2,36.75],annals,"范围着色用于说明故事发生的位置，非精确边界。"),
  shanggu:place("上谷 · 今张家口东南一带",[115.47,40.35],annals,"上谷与渔阳等地遭到袭扰。《武帝纪》记吏民遭杀掠，这里标郡域方向。"),
  yunzhong:place("云中郡 · 今托克托一带",[111.16,40.27],ordos,"托克托县古城村一带是云中郡的定位依据。史书以云中为卫青进军的起点。"),
  gaoque:place("高阙 · 阴山西段一带",[107.19,41.14],gaoque,"高阙地望有达巴图沟、石兰计山口等说。本图用阴山西段约位。","left"),
  shuofang:place("朔方郡 · 河套西北一带",[107.45,40.36],ordos,"辖境以河套西部示意。郡治沿革和城址有不同考证，图点不定作苏建所筑的城址。","left"),
  wuyuan:place("五原郡 · 河套东部一带",[109.68,40.58],ordos,"用今包头与相邻一带示意五原郡。古五原郡不等同今五原县。"),
  interior:place("内地方向 · 迁民原籍未详",[110.36,35.41],annals,"北迁线只指从内地往北的方向。文献未列出每一户的原籍和途中站点。"),
  supplies:place("关山以东 · 转运方向",[113.63,37.12],economy,"《平准书》记路远且山东受其劳。地图用指向箭头表示物资流动，未指定发仓或道路。"),
  dingxiang:place("定襄 · 今和林格尔附近",[111.95,40.37],helinger,"这里标前123年出塞的大致起点，苏建一军遇敌的确址未详。"),
  dengkou:place("今磴口 · 汉城和墓群一带",[106.58,40.54],archaeology,"以今磴口县域指向当地汉代古城与墓群，并非首批移户某一家墓的坐标。","left"),
  maoling:place("茂陵 · 卫青陪葬墓一带",[108.574,34.339],maoling,"卫青墓为茂陵陪葬墓之一。图点为遗址区约位。"),
  hexi:place("河西走廊 · 祁连山北侧",[100.55,38.97],frontier,"下一篇的战事移往河西，图点在张掖一带，只取走廊方向。","left"),
};

const wide = [97.8,29.9,119.4,47.5];
const north = [102.4,34.1,117.2,45.3];
const bend = [104.1,36.6,113.9,44.1];
const camera = (id,bounds,start) => ({id:weiQingId+"-"+id,bounds,start});
const backdrop = {map:"hexi-before",mapLayout:"early-hexi"};
function region(place,name,coords,span,color,tone) {
  return {place,name,idleLabel:name,coords,span,color,tone,approximate:true};
}
const contextMap = {
  replaceTerritories:true,territories:{},region:[103,35,115,44],locatorOverview:"河套与北部边郡",
  references:[
    region("grass","匈奴",[108.3,43.31],[10.5,2.1],"#779197","yue"),
    region("hanSide","西汉",[109.9,36.48],[9.8,2.26],"#ac7e62","wu"),
    region("hetao","匈奴活动的河南地",[108.48,39.18],[5.45,1.79],"#779197","yue"),
    region("after","汉经营河套",[108.48,39.18],[5.45,1.79],"#c47652","wu"),
    region("shuofang","朔方郡",[107.15,40.48],[2.04,.95],"#af6546","wu"),
    region("wuyuan","五原郡",[109.55,40.75],[2.13,.85],"#b68a55","wu"),
  ],
};
const before = ["grass","hanSide","hetao"];
const after = ["grass","hanSide","after","shuofang","wuyuan"];
const local = {...backdrop,physical_map:true,contextMap,initialTerritories:before};
const governed = {...local,initialTerritories:after};
const view = (cue,guidance,target) => ({...callout(cue,guidance),view:target});
const tag = (cue,site,symbol,title,detail,tone,stageLabel,stageDetail) =>
  ({...focus(cue,site,symbol,title,detail,tone),stageLabel,stageDetail});
const route = (cue,path,direction,tone,traveler,travelMs,until) =>
  ({...arrow(cue,path,direction,tone,traveler,until),compact:true,travelMs});
const bearing = (cue,path,direction,tone) =>
  ({type:"bearing",cue,paths:[path],direction,approximate:true,compact:true,arrow:true,tone});
const river = cue => ({
  type:"river-feature",cue,river:"Huang",bounds:[105.6,36.6,112.0,41.28],place:"yellow",tone:"river",
});
const lands = (cue,places,highlight) => ({type:"territory-context",cue,places,highlight});
const work = [
  {name:"苏建",event:"奉命筑朔方城",symbol:"fort"},
  {name:"迁户",event:"朝廷募民迁朔方",symbol:"house"},
  {name:"运粮者",event:"从远处向边地送粮",symbol:"grain"},
];
const roles = [
  {name:"守军",event:"朔方仍受袭扰",symbol:"shield"},
  {name:"苏建",event:"出塞后独身脱回",symbol:"soldier"},
  {name:"赵信",event:"带着余部降匈奴",symbol:"rider"},
];
const chain = (cue,site,rows,active) => ({type:"person-chain",cue,place:site,rows,active});

export function weiQingEpisode() {
  return episode(places,[
    {
      ...backdrop,phase:"opening",regionalCamera:camera("overview",wide,[111.16,35.53,1.08]),
      heading:"同样叫河南，这一次要往西北走",
      when:"公元前127年 · 汉武帝时",area:"中原河南郡 → 黄河河套",sites:["henan","changan","hetao","yellow"],
      opening:"从雒阳一带向西北，看黄河折向北方再转向东面。卫青篇的河南地在大弯内。",
      caption:"015 汉初年例 · 用来对照西汉、匈奴的相对位置",
      spoken:[
        say("汲黯开仓篇里的河南郡，在雒阳、荥阳这一带。现在从中原往西北看，越过长安以北的山地，来到黄河的大弯。卫青所到的河南地，就在这道大弯里面。","context"),
        say("站在西汉朝廷的地图上，长安在南面，匈奴部众长期在北边的草原和河套活动，白羊王、楼烦王统领的部众就在这一带。"),
        say("卫青年轻时在平阳侯家做过骑从。姐姐卫子夫入宫以后，他逐渐被朝廷任用。前一百二十七年，武帝再度派兵，这一回，卫青的军队向河套走。","question"),
      ],
      actions:[
        point("在雒阳、荥阳这一带","henan"),
        tag("河南郡","henan","survey","中原 · 汲黯篇的河南郡","以雒阳方向辨认上一篇所在的区域","geography","中原河南郡","雒阳、荥阳一带"),
        point("越过长安","changan"),
        view("现在从中原往西北看","地图由中原向西北移。黄河大弯内的河南地与河南郡相隔很远。",[108.12,38.29,1.19]),
        river("来到黄河的大弯"),
        point("就在这道大弯里面","hetao"),
        tag("就在这道大弯里面","hetao","survey","河套 · 史书所称河南地","地图蓝线用今黄河。史书中的河道与今天局部不同","geography","河套河南地","黄河大弯以内"),
        tag("白羊王、楼烦王","hetao","person","白羊王与楼烦王 · 匈奴部众","他们在河南地活动，营地和家户所在未详","ink","两部在河套","各部营地未详"),
      ],
      sources:[campaign,annals,frontier,ordos,archaeology],
    },
    {
      ...local,phase:"action",regionalCamera:camera("campaign",north,[111.25,40.9,1.03]),
      heading:"卫青从云中向西，到了高阙一带",
      when:"公元前127年 · 进兵河套",area:"上谷方向 · 云中 → 高阙 → 河南地",sites:["shanggu","yunzhong","gaoque","hetao"],
      opening:"先看东段边郡受袭，再跟西向箭头看云中、高阙和河套。连线表示方向。",
      caption:"西行只示方向 · 高阙具体山口有不同考证",
      spoken:[
        say("《汉书》先记匈奴进入上谷和渔阳，有官吏和百姓遭到杀掠。今天先认图上的上谷，它在河套以东。随后汉廷派卫青等人出兵。","context"),
        say("按《史记》的记法，卫青这一路从云中出发，就是今天托克托一带。骑兵向西到了高阙，再进入河南地。高阙在阴山西段，究竟是哪一个山口，今天还有不同考证。"),
        say("汉军击走了白羊王和楼烦王，俘获人员，也夺走了大批牲畜。原先在这里放牧的人，谁随两王离开，被俘的人后来怎样，史书没能一户户告诉我们。","resolution"),
      ],
      actions:[
        river(),
        point("进入上谷和渔阳","shanggu"),
        tag("遭到杀掠","shanggu","resident","东段上谷、渔阳 · 边地军民受害","《武帝纪》记吏民遭杀掠，未留个人姓名","blocked","东段边郡","上谷、渔阳受袭"),
        route("从云中出发",["yunzhong","gaoque"],"卫青所部 · 自云中往西","advance","rider",3250),
        point("从云中出发","yunzhong"),
        view("骑兵向西到了高阙","云中在东，往西看高阙一带。虚线表示进兵方向。",[108.5,40.42,1.24]),
        point("骑兵向西到了高阙","gaoque"),
        tag("究竟是哪一个山口","gaoque","pass","高阙 · 阴山西段的塞口","达巴图沟、石兰计山口等说法并存","geography","高阙约位","不定具体山口"),
        route("再进入河南地",["gaoque","hetao"],"由高阙一带指向河套河南地","advance","rider",2800),
        point("击走了白羊王和楼烦王","hetao"),
        tag("击走了白羊王和楼烦王","hetao","resident","河套 · 两王退离，有人被俘","俘获人员、夺取牲畜见史书，去向未逐户记录","blocked","两王退离","牧户去向未详"),
      ],
      sources:[annals,campaign,frontier,ordos,gaoque],
    },
    {
      ...local,phase:"action",regionalCamera:camera("annexation",bend,[108.94,40.0,1.29]),
      heading:"换了管辖以后，要有人筑城、修塞",
      when:"前127年置郡 · 次年《武帝纪》记筑城",area:"河套西北 · 朔方郡与五原郡",sites:["yellow","shuofang","wuyuan","gaoque"],
      opening:"河套同一片地由冷色过渡到暖色，标出置郡。郡域和城墙都是示意。",
      caption:"河套换色表示管辖变动 · 郡辖范围约示",
      spoken:[
        say("卫青因这次战功封为长平侯。现在来看同一片河套：前一百二十七年，汉廷在这里设置朔方、五原两郡。朔方在河套西边，五原大致在今包头一带。","context"),
        say("筑朔方城的任务交给苏建。他原是卫青手下的校尉，这次也因军功受封。《汉书》把置郡和筑朔方城分记在两年，前后还有修旧塞、凭河守边的工程。"),
        say("将领离开战场，工事还得靠人做。城筑起来以后，需要留下守军，也需要有人把粮一趟趟运到这里。","resolution"),
      ],
      actions:[
        river(),
        lands("设置朔方、五原两郡",after,["after","shuofang","wuyuan"]),
        tag("设置朔方、五原两郡","shuofang","letter","河套 · 朝廷设朔方、五原","色带表示管辖变动，两郡范围约示","geography","设置两郡","朔方、五原"),
        point("五原大致在今包头一带","wuyuan"),
        view("筑朔方城的任务交给苏建","向西移到朔方郡一带。图示说明筑城，具体城址尚有不同考证。",[107.63,40.02,1.31]),
        {type:"focus-clear",cue:"筑朔方城的任务交给苏建"},
        {type:"stronghold",cue:"筑朔方城的任务交给苏建",place:"shuofang",layout:"walled-city",commander:true,caption:"苏建奉命筑城 · 城形示意"},
        tag("修旧塞、凭河守边","gaoque","fort","旧塞 · 修缮已有边防设施","史书说修补旧塞、利用黄河守边","ink","修旧塞","沿黄河守边"),
      ],
      sources:[campaign,annals,frontier,economy,ordos],
    },
    {
      ...governed,phase:"action",regionalCamera:camera("settlement",north,[110.34,38.51,1.11]),
      heading:"有人搬家，有人运粮，边郡不是设好就能住",
      when:"置郡后 · 筑城、招募迁居与补给",area:"内地 → 朔方 · 关山以东供给方向",sites:["interior","supplies","shuofang","yellow"],
      opening:"北上的家庭与运粮者用不同图标，两条虚线是方向示意。",
      caption:"迁户、运粮线均只示方向 · 原籍、仓站与具体经过未详",
      spoken:[
        say("先看筑城的人。《史记·平准书》记，朔方筑城守边动用了十余万人。再看往北迁的住户。《汉书》记汉廷招募百姓迁到朔方，规模是十万人，按人来数。","context"),
        say("这两条记载，一条讲筑城守边用人，一条讲迁居规模。哪些人参与了两件事，史书没有名单。搬来的家庭打算怎么谋生，头一年过得怎样，也没留下逐户的记录。"),
        say("再看给边地运粮的人。《平准书》说，粮食转运很远，关山以东也承担了劳役和费用。粮靠人运来，边郡才接得住一批批去筑城、守边和安家的人。","resolution"),
      ],
      actions:[
        river(),
        chain("先看筑城的人","shuofang",work,0),
        route("往北迁的住户",["interior","shuofang"],"内地向北 · 招募迁户","civilian","family",3500),
        chain("汉廷招募百姓迁到朔方","shuofang",work,1),
        view("汉廷招募百姓迁到朔方","往北走的是迁户。筑城守边和招募安家是史书里的两项记载。",[108.22,38.82,1.10]),
        route("给边地运粮的人",["supplies","shuofang"],"关山以东向边郡 · 运粮方向","dispatch","supply",3600),
        chain("粮食转运很远","shuofang",work,2),
        callout("关山以东也承担了劳役和费用","运粮线表示补给方向，史书未写全每一仓、每一站。"),
      ],
      sources:[annals,economy,campaign,archaeology],
    },
    {
      ...governed,phase:"aftermath",regionalCamera:camera("border",bend,[109.25,40.64,1.05]),
      heading:"朔方仍受袭扰，筑城人苏建后来怎样",
      when:"置郡之后 · 前123年再出定襄",area:"朔方与定襄 · 塞外地点未详",sites:["shuofang","gaoque","dingxiang","grass"],
      opening:"先看朔方遭袭，再把视线移到定襄出塞。只显示可证方向和苏建、赵信的分歧结果。",
      caption:"两次战事分开看 · 塞外遭遇处不落确点",
      spoken:[
        say("朔方有了城，附近的战事还在继续。《匈奴列传》记，匈奴右贤王后来多次袭扰朔方，边地的官吏和百姓又有人被杀或掳走。几年后，卫青再带军出塞。","context"),
        say("这回再看从定襄出发的苏建。前一百二十三年，苏建与赵信合兵，三千多骑在塞外遇到匈奴单于的军队。赵信原是投汉的匈奴小王，这次战事不利，又带着余部投向匈奴。"),
        say("苏建最后独自脱身，回到卫青营中。卫青把他交给朝廷处置，他获准赎罪，成了平民。许多和他一起出塞的士卒，只留下了史书里的总数。","memory"),
      ],
      actions:[
        river(),
        bearing("右贤王后来多次袭扰朔方",["grass","shuofang"],"朔方受袭 · 来源大致方向","enemy"),
        chain("边地的官吏和百姓","shuofang",roles,0),
        point("从定襄出发的苏建","dingxiang"),
        view("从定襄出发的苏建","镜头转向河套以东的定襄。箭头只示出塞方向。",[110.37,40.81,1.14]),
        bearing("在塞外遇到匈奴单于",["dingxiang","grass"],"由定襄出塞 · 遭遇位置未详","planned"),
        chain("又带着余部投向匈奴","shuofang",roles,2),
        chain("独自脱身","shuofang",roles,1),
        tag("交给朝廷处置","dingxiang","official","苏建归营 · 朝廷作出处置","据《汉书》，赎罪后成为平民","memory","苏建归营","赎为平民"),
      ],
      sources:[campaign,annals,frontier,han,ordos],
    },
    {
      phase:"aftermath",map:"today",regionalCamera:camera("remains",[93.5,29.9,115.1,45.8],[107.23,37.7,1.03]),
      heading:"茂陵记将领，磴口的汉墓让人看见边郡日常",
      when:"汉代遗址与今日寻迹 · 篇末回到前121年",area:"陕西茂陵 · 内蒙古磴口 → 河西走廊",sites:["maoling","dengkou","hexi"],
      opening:"今天可以从茂陵的陪葬墓和磴口的汉代遗存看两类记忆，再沿河套向西接河西。",
      caption:"今日遗址区域约位 · 河西是下一篇线索",
      spoken:[
        say("今天去陕西茂陵，还能见到卫青的陪葬墓。再把地图往北移，内蒙古磴口一带还有汉代古城和墓群。考古人员在这里发掘过不同年代的汉墓，从陶器等随葬品里，看后来住在边郡的人怎样生活。","memory"),
        say("史书容易留下将领的名字。迁来安家的人、运粮的人和原先就在河套生活的牧户，许多没有单独留下姓名。城址和墓群，让我们还能看见他们生活过的地方。","resolution"),
        say("地图接着向西。河套往西南，是祁连山北边的河西走廊。前一百二十一年，霍去病到了那里。下一篇，沿河西看看朝廷如何接手那条路，原先的部众又去了哪里。","question"),
      ],
      actions:[
        point("今天去陕西茂陵","maoling"),
        tag("见到卫青的陪葬墓","maoling","stele","陕西茂陵 · 卫青陪葬墓","陵墓记下了汉廷对将领的纪念","memory","茂陵","卫青陪葬墓"),
        view("再把地图往北移","从陕西茂陵往北，转到黄河西侧的磴口一带。",[106.42,39.56,1.11]),
        point("内蒙古磴口一带","dengkou"),
        tag("从陶器等随葬品里","dengkou","jug","内蒙古磴口 · 汉城、墓群与陶器","不同年代的遗存记录边郡生活的线索，不能指认首批移户","memory","磴口汉墓","边郡生活的线索"),
        point("河西走廊","hexi"),
        view("地图接着向西","从河套转向祁连山以北，接下一篇霍去病与河西。",[101.24,38.9,1.07]),
        tag("霍去病到了那里","hexi","pass","祁连山以北 · 河西走廊","前121年河西战事，下一篇接着讲","geography","转向河西","接到霍去病篇"),
      ],
      relatedStories:[link("guard-ancient-huo-qu-bing","霍去病 · 河西变了，谁离开谁留下")],
      sources:[campaign,frontier,archaeology,maoling],
    },
  ],{eraLabel:"西汉 · 汉武帝时期",shortLabels:true});
}
