import {arrow,character,episode,link,original,place,say} from "./pre-qin-episode-tools.mjs";

export const jiaYiId="emotion-exp-jia-yi";
export const jiaYiTitle="贾谊与宣室召见";

const history=["《史记·屈原贾生列传》","https://zh.wikisource.org/zh-hans/史記三家注/卷084"];
const han=["《汉书·贾谊传》","https://zh.wikisource.org/zh-hans/漢書/卷048"];
const fiefs=["《史记·梁孝王世家》· 梁怀王与梁国","https://zh.wikisource.org/zh-hans/史記/卷058"];
const palace=["《陕西省志·建设志》· 西汉宫殿建筑与未央宫遗址","https://dfz.shaanxi.gov.cn/zslm/fzzlk/xbsxsz/szdylpdf/201404/P020240923623109161543.pdf#page=108"];
const changsha=["湖南省文史研究馆 · 长沙城建大事记与贾谊任长沙王太傅","https://css.hunan.gov.cn/css/tslm/hxws/wssw_15/201609/t20160905_3253666.html"];
const home=["湖南省人民政府 · 长沙太平街贾太傅祠","https://www.hunan.gov.cn/hnszf/jxxx/hslv/c101474/202108/t20210827_20403812.html"];
const poem=["《义务教育教科书·语文七年级下册》· 李商隐《贾生》","https://v1.ykt.cbern.com.cn/65/document/206240c75072408bb343d0c403696efa/pdf.pdf#page=175"];
const following=["《史记·扁鹊仓公列传》· 缇萦随父至长安","https://zh.wikisource.org/zh-hans/史記/卷105"];

const places={
  changan:place("长安 · 汉朝廷",[108.884,34.312],palace,"汉长安城在今西安西北；前一篇的长乐宫和本篇的未央宫同属汉都。","left"),
  weiyang:place("未央宫 · 宣室所在宫区",[108.857,34.304],palace,"以未央宫遗址标宫区。宣室只作宫殿区域定位，坐席摆放为讲解示意。","right"),
  luoyang:place("洛阳 · 贾谊故乡",[112.65,34.72],history,"按汉魏洛阳故城一带定位，吴公府署与贾谊住处未详。","right"),
  linxiang:place("临湘 · 长沙国都",[112.977,28.199],changsha,"按今湖南长沙旧城一带定位，长沙王宫和贾谊住处不定点。","right"),
  xiang:place("湘江 · 渡点未详",[112.942,28.175],history,"史书记过湘水，这个标记只指湘江在长沙附近的河段。","left"),
  suiyang:place("睢阳 · 梁国一带",[115.65,34.39],fiefs,"以今河南商丘古城一带说明梁国方向，不标梁怀王坠马的地点。","right"),
  shrine:place("长沙太平街 · 贾太傅祠",[112.974,28.194],home,"今太平街的故居纪念地，与西汉住处的具体格局分开看。","right"),
};
const regions={
  court:{name:"汉廷 · 关中",coords:[109.26,34.88],span:[2.7,1.1],color:"#587870"},
  liang:{name:"梁国",coords:[115.44,34.77],span:[1.8,1.12],color:"#9d7e55"},
  changsha:{name:"长沙国",coords:[112.58,27.65],span:[2.25,1.48],color:"#9d7e55"},
};
const references=Object.entries(regions).map(([key,data])=>({
  place:key,...data,idleLabel:data.name,approximate:true,tone:key==="court"?"court":"local",
}));
const common={map:"western-han-founded",segment:0,mapLayout:"jia-yi",eraLabel:"西汉 · 汉文帝时期",
  prioritizeCityLabels:true,contextMap:{replaceTerritories:false,territories:{},references},
  initialTerritories:Object.keys(regions),
  caption:"015 汉初疆域作底 · 封国只标大致方位",
  characterArt:{src:"assets/tour/portraits/han-jia-yi.svg?v=1",cellSize:96,columns:3,
    roles:["jia","emperor","wu","zhou","guan","liang"],caption:"人物为角色示意。行程虚线只示方向，未央宫、长沙古城与梁国按所在区域指认。"},
};
const lens=(id,bounds,start,compactStart)=>({regionalCamera:{id:"jia-yi-"+id,bounds,start,compactStart}});
const north=lens("north",[105.0,30.8,117.9,38.75],[111.32,34.50,1.04],[111.05,34.78,.89]);
const wide=lens("road",[104.7,24.65,119.0,39.7],[111.60,32.04,1.0],[111.55,32.45,.87]);
const south=lens("changsha",[111.96,27.60,113.79,28.96],[112.88,28.22,1.0],[112.89,28.34,.87]);
const close=lens("palace",[108.50,34.04,109.30,34.66],[108.875,34.330,1.02],[108.86,34.35,.90]);
const court=["changan","luoyang","suiyang"];
const road=["changan","linxiang","xiang"];
const pin=(cue,place,label,owner="jia-yi-court")=>({type:"city-control",cue,place,label,owner});
const visual=(cue,state,place,avoidPlaces=court,avoidRoute=[])=>{
  const [start,end]=avoidRoute.map(key=>places[key].coords);
  const routeClearance=start&&end ? [.25,.5,.75].map(t=>start.map((value,i)=>value+(end[i]-value)*t)) : [];
  return {type:"jia-yi-visual",cue,state,place,avoidPlaces,routeClearance,locate:false,panelHeight:163};
};
const cast=(cue,place,name,role,detail,until)=>({...character(cue,place,name,role,detail,until),slot:role,compact:true,cardWidth:120});
const route=(cue,path,direction,tone="jia-yi-road",until)=>({
  ...arrow(cue,path,direction,tone,"direction",until),compact:true,priorityLabel:true,directionOverall:true,
});

export function jiaYiEpisode(quote){
  return episode(places,[
    {
      ...common,...north,phase:"opening",heading:"韩信之后，先看长安怎样管郡县和封国",
      when:"西汉文帝初年 · 洛阳与长安",area:"长安 / 洛阳 / 汉初封国",sites:["changan","luoyang"],
      opening:"底图沿用015汉初轮廓。浅色底提示文帝时期相关封国方位，疆界和都城附近的官署不作复原。",
      spoken:[
        say("韩信死后十多年，汉文帝即位。都城还是长安。汉朝一部分地方由朝廷派官管理，另一部分封给诸侯王。皇帝在长安，诸侯也有自己的官吏和辖地。","context"),
        say("往东看洛阳。贾谊就是洛阳人，十几岁已因读书作文出了名。河南郡的长官吴公看中他，后来吴公入朝，就向汉文帝举荐了他。贾谊向西到了长安，二十来岁当了博士，负责给朝廷议事出主意。"),
      ],
      actions:[
        pin(null,"changan","长安 · 汉朝廷"),
        visual("一部分地方","fiefs","changan"),
        pin("往东看洛阳","luoyang","洛阳 · 今河南洛阳东部","jia-yi-local"),
        cast("贾谊就是洛阳人","luoyang","贾谊","jia","少年以文章知名","长官吴公看中他"),
        cast("长官吴公看中他","luoyang","吴公","wu","河南郡长官 · 举荐贾谊","贾谊向西到了长安"),
        visual("向汉文帝举荐了他","recommend","luoyang"),
        route("贾谊向西到了长安",["luoyang","changan"],"向西 · 洛阳到长安（方向示意）"),
        cast("二十来岁当了博士","changan","贾谊","jia","朝廷博士 · 参与议事"),
        visual("负责给朝廷议事","scholar","changan"),
      ],sources:[history,han,palace],
    },
    {
      ...common,...wide,phase:"action",heading:"从被提拔到外任，为什么离开长安",
      when:"文帝初年 · 朝议与调任",area:"长安 / 长沙国",sites:["changan","linxiang"],
      opening:"长安和临湘是史传可落实的两端，途中驿站与路线未详。",
      spoken:[
        say("贾谊议事有条理，文帝很看重他。一年内，他就升到太中大夫。他建议改一改承袭秦朝的礼制和官制，也提出让列侯回自己的封地。文帝一度考虑让他做更高的官。"),
        say("《史记》记载，周勃、灌婴等老臣反对，说贾谊年纪轻、想揽权。文帝疏远了他，把他派到南方的长沙国。往南看，长沙国的都城临湘就在今天长沙一带。他到那里给长沙王当太傅，负责辅导和规劝这位诸侯王。"),
      ],
      actions:[
        pin(null,"changan","长安 · 朝议"),
        cast(null,"changan","贾谊","jia","从博士到太中大夫","周勃、灌婴等老臣反对"),
        visual("一年内，他就升到太中大夫","rise","changan",road),
        visual("改一改承袭秦朝","reform","changan",road),
        cast("周勃、灌婴等老臣反对","changan","周勃","zhou","老臣 · 反对提拔","把他派到南方"),
        cast("说贾谊年纪轻","changan","灌婴","guan","老臣 · 反对提拔","把他派到南方"),
        visual("周勃、灌婴等老臣反对","opposition","changan",road),
        pin("把他派到南方的长沙国","linxiang","临湘 · 今长沙","jia-yi-local"),
        route("把他派到南方的长沙国",["changan","linxiang"],"往东南 · 从长安赴长沙（方向示意）","jia-yi-transfer"),
        visual("把他派到南方的长沙国","departure","linxiang",road,["changan","linxiang"]),
        cast("给长沙王当太傅","linxiang","贾谊","jia","长沙王太傅"),
        visual("给长沙王当太傅","tutor","linxiang",road),
      ],sources:[history,han,changsha],
    },
    {
      ...common,...south,phase:"action",heading:"过湘水，贾谊把自己的处境写进赋里",
      when:"任长沙王太傅期间 · 湘江与临湘",area:"湘江 / 长沙旧城",sites:["xiang","linxiang"],
      opening:"地图只标湘江与临湘的位置关系。史书未留下这次渡江的具体地点。",
      spoken:[
        say("《史记》说，贾谊赴长沙，过湘水时写了一篇赋来凭吊屈原。他想到从前的楚国大夫屈原，也想到自己因别人进言而离开朝廷。湘水就是今天的湘江，这一回从哪个渡口过江，史书没记。"),
        say("到长沙以后，他任太傅。史书还记下，有一只鵩鸟飞进他的住处。他就借这只鸟写《鵩鸟赋》，问人生怎样面对祸福和去留。这两篇赋，把他离开长安后的处境写了下来。"),
      ],
      actions:[
        pin(null,"linxiang","临湘 · 长沙旧城","jia-yi-local"),
        pin("过湘水时","xiang","湘江 · 渡点未详","jia-yi-river"),
        visual("写了一篇赋来凭吊屈原","xiang","xiang",["xiang","linxiang"]),
        visual("从哪个渡口过江","crossing","xiang",["xiang","linxiang"]),
        cast("到长沙以后","linxiang","贾谊","jia","长沙王太傅"),
        visual("有一只鵩鸟飞进他的住处","owl","linxiang",["xiang","linxiang"]),
        visual("这两篇赋","two-works","linxiang",["xiang","linxiang"]),
      ],sources:[history,han,changsha],
    },
    {
      ...common,...wide,phase:"action",heading:"文帝想起贾谊，召他从长沙回京",
      when:"文帝时期 · 长沙回长安",area:"临湘 / 长安 / 未央宫",sites:["linxiang","changan","weiyang"],
      opening:"返程虚线只表示方向。宣室以未央宫遗址定位，具体室内陈设未详。",
      spoken:[
        say("后来，《汉书》说，文帝想起贾谊，下令召他回来。从临湘往西北，回到长安。史书留下的是这次召命和到京后的见面，返程到底走哪条路，没有记下来。"),
        say("见面的地方是宣室，在长安城里的未央宫。《汉书》的旧注说，那是前殿的正室。文帝刚受过祭祀后的福礼，便问起鬼神之事。"),
      ],
      actions:[
        pin(null,"linxiang","临湘 · 从长沙出发","jia-yi-local"),
        visual("下令召他回来","summons","linxiang",road),
        pin("从临湘往西北","changan","长安 · 回到京师"),
        route("从临湘往西北",["linxiang","changan"],"往西北 · 由长沙还长安（方向示意）","jia-yi-return"),
        cast("回到长安","changan","贾谊","jia","奉召回京"),
        visual("回到长安","return","changan",road,["linxiang","changan"]),
        pin("见面的地方是宣室","weiyang","未央宫 · 宣室所在宫区"),
        visual("那是前殿的正室","hall","weiyang",["linxiang","changan","weiyang"]),
        visual("便问起鬼神之事","ritual","weiyang",["linxiang","weiyang"]),
      ],sources:[han,history,palace],
    },
    {
      ...common,...close,initialTerritories:[],phase:"action",heading:"夜深了，文帝把坐席向前挪",
      when:"召见当夜 · 未央宫宣室",area:"汉长安城 / 未央宫所在区域",sites:["weiyang"],
      opening:"两人席位的移动依据史传“前席”。图中是礼仪示意，未复建室内格局。",
      spoken:[
        say("贾谊顺着这个问题讲下去。谈到半夜，文帝把自己的坐席往前挪，更靠近贾谊。问答结束后，文帝说，原以为这么久没见，自己已经超过他了，现在看来，还是不如他。"),
        say("唐代李商隐后来写《贾生》，说不问苍生问鬼神。这是诗人对这一夜的感慨。史书写了这一夜问什么，也写了贾谊还朝后仍然上疏议政。"),
      ],
      actions:[
        pin(null,"weiyang","未央宫 · 宣室所在宫区"),
        cast(null,"weiyang","贾谊","jia","在宣室回答","文帝把自己的坐席"),
        visual(null,"dialogue","weiyang",["weiyang"]),
        cast("文帝把自己的坐席","weiyang","汉文帝","emperor","在宣室听到深夜","唐代李商隐"),
        visual("文帝把自己的坐席往前挪","seats","weiyang",["weiyang"]),
        visual("现在看来，还是不如他","admission","weiyang",["weiyang"]),
        visual("唐代李商隐后来写","poem","weiyang",["weiyang"]),
        visual("仍然上疏议政","distinction","weiyang",["weiyang"]),
      ],sources:[history,han,palace,poem],
    },
    {
      ...common,...north,phase:"resolution",heading:"他去辅导梁王，也继续劝文帝分小封国",
      when:"文帝中期 · 长安与梁国",area:"长安 / 睢阳一带",sites:["changan","suiyang"],
      opening:"图上用睢阳一带标梁国方位。太傅教学场所、梁怀王坠马地点及贾谊卒地不作确址。",
      spoken:[
        say("宣室召见以后，贾谊受命做梁怀王的太傅。地图从长安向东，看今河南商丘一带的梁国。梁怀王是文帝宠爱的小儿子，爱读书，贾谊去辅导他。"),
        say("贾谊还多次上疏。一个王兼管几个郡，就有大片土地和许多人。贾谊建议把大的诸侯国分成较小的封国，让力量少集中在一个王手中。他在奏疏里这样请文帝听一听。"),
        say(quote.text,"quote"),
        say("文帝没有按这个主张全面分封。后来梁怀王骑马坠亡，史书记贾谊自责没有尽到太傅的责任。一年多以后，贾谊也去世了，年三十三。","resolution"),
      ],
      actions:[
        pin(null,"changan","长安 · 授新职"),
        pin("向东，看今河南商丘","suiyang","睢阳一带 · 梁国","jia-yi-local"),
        route("地图从长安向东",["changan","suiyang"],"向东 · 赴梁国任太傅（方向示意）","jia-yi-road"),
        cast("梁怀王是文帝宠爱的小儿子","suiyang","梁怀王","liang","文帝幼子 · 爱读书","贾谊还多次上疏"),
        visual("去辅导他","liang","suiyang"),
        visual("把大的诸侯国分成较小的封国","divide","changan"),
        original(quote,"文帝没有按这个主张全面分封"),
        visual("后来梁怀王骑马坠亡","end-liang","suiyang"),
        visual("一年多以后，贾谊也去世了","end-jia","suiyang"),
      ],sources:[history,han,fiefs],
    },
    {
      ...common,...wide,phase:"aftermath",heading:"奏疏和辞赋留下，下一位到长安的是缇萦",
      when:"后人读贾谊；下一篇回到前167年",area:"长沙太平街 / 长安",sites:["shrine","changan"],
      opening:"长沙故居标的是今天的纪念地。末尾的虚线是导览回到长安的方向。",
      spoken:[
        say("《汉书》保留了贾谊的奏疏，后人也继续读他在长沙写的两篇赋。今天在长沙太平街，还能去贾太傅祠，看看当地留下的纪念。","memory"),
        say("把时间接回文帝在位时，镜头往西北回到长安。下一篇，有个叫缇萦的女孩也到了这里。她跟着将要受刑的父亲，自己写了一封要送到朝廷的信。","memory"),
      ],
      actions:[
        pin(null,"shrine","长沙太平街 · 贾太傅祠","jia-yi-local"),
        visual("后人也继续读","after","shrine",["shrine","changan"]),
        visual("还能去贾太傅祠","shrine","shrine",["shrine","changan"]),
        route("镜头往西北回到长安",["shrine","changan"],"往西北 · 导览回到长安","jia-yi-return"),
        pin("镜头往西北回到长安","changan","长安 · 下一篇"),
        visual("下一篇，有个叫缇萦的女孩","next","changan",["shrine","changan"],["shrine","changan"]),
      ],sources:[han,home,following],
      relatedStories:[link("emotion-early-tiying-petition","缇萦随父到了长安"),link("emotion-horizon-chao-cuo","晁错与七国之乱")],
    },
  ]);
}
