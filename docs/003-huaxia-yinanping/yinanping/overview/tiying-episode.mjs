import {arrow,character,episode,link,original,place,say} from "./pre-qin-episode-tools.mjs";

export const tiyingId="emotion-early-tiying-petition";
export const tiyingTitle="缇萦随父到了长安";

const biography=["《史记·扁鹊仓公列传》· 淳于意、缇萦与医案","https://zh.wikisource.org/zh-hans/史記/卷105"];
const imperial=["《史记·孝文本纪》· 文帝十三年上书与诏令","https://zh.wikisource.org/zh-hans/史記/卷010"];
const rules=["《汉书·刑法志》· 缇萦上书、文帝改刑和景帝两次减笞","https://zh.wikisource.org/zh-hans/漢書/卷023"];
const annals=["《汉书·文帝纪》· 文帝十三年除肉刑","https://zh.wikisource.org/zh-hans/漢書/卷004"];
const study=["张传玺《西汉淳于意狱案发覆》·《法学研究》2025年第4期","https://faxueyanjiu.ajcass.com/Admin/UploadFile/20250912/e6cac32b-577c-4d26-b80e-169d204f4ddf.pdf#page=2"];
const qi=["山东省民政厅《山东古镇古村》· 齐都镇与临淄故城","https://mzt.shandong.gov.cn/art/2017/1/13/art_92441_7204780.html"];
const palace=["《陕西省志·建设志》· 汉长安城遗址","https://dfz.shaanxi.gov.cn/zslm/fzzlk/xbsxsz/szdylpdf/201404/P020240923623109161543.pdf#page=108"];
const previous=["《汉书·贾谊传》· 宣室召见与诸侯之策","https://zh.wikisource.org/zh-hans/漢書/卷048"];
const next=["《汉书·爰盎晁错传》· 景帝时的封国与削藩","https://zh.wikisource.org/zh-hans/漢書/卷049"];

const petition={text:"妾愿没入为官婢，以赎父刑罪，使得自新。",by:"《汉书·刑法志》所载缇萦上书"};
const places={
  changan:place("长安 · 汉朝廷",[108.884,34.312],palace,"按今西安西北的汉长安城定位。没有据此标出囚所、递书处或宫室。","left"),
  linzi:place("临淄 · 今山东淄博一带",[118.35,36.85],qi,"淳于意为临淄人，按齐国故城一带定位，逮捕和启程的确址未详。","right"),
};
const regions=[
  {place:"court",name:"汉廷 · 关中",coords:[109.2,34.65],span:[2.55,1.15],color:"#587870",tone:"court",approximate:true},
  {place:"qi",name:"齐国 · 临淄一带",coords:[118.15,37.26],span:[1.95,1.08],color:"#9b7753",tone:"local",approximate:true},
].map(region=>({...region,idleLabel:region.name}));
const common={map:"western-han-founded",segment:0,mapLayout:"tiying",eraLabel:"西汉 · 文帝与景帝",
  prioritizeCityLabels:true,contextMap:{replaceTerritories:false,territories:{},references:regions},
  initialTerritories:regions.map(region=>region.place),
  caption:"015 汉初疆域作底 · 齐国仅标方位",
  characterArt:{src:"assets/tour/portraits/han-tiying.svg?v=1",cellSize:96,columns:3,
    roles:["tiying","chunyu","wen","zhang","feng","jing"],caption:"人物和简册为讲解示意。临淄是齐地参照，押送路线、递书处和刑狱旧址未复原。"},
};
const lens=(id,bounds,start,compactStart)=>({regionalCamera:{id:"tiying-"+id,bounds,start,compactStart}});
const broad=lens("east-west",[104.3,29.35,123.9,42.1],[113.65,35.70,1.0],[113.72,35.94,.87]);
const east=lens("qi",[113.8,33,122.6,40.9],[118.04,36.70,1.02],[118.04,37.1,.86]);
const court=lens("changan",[106.75,32.8,111.8,36.55],[109.3,34.64,1.04],[109.07,34.73,.9]);
const cities=["changan","linzi"];
const pin=(cue,place,label,owner="tiying-court")=>({type:"city-control",cue,place,label,owner});
const cast=(cue,place,name,role,detail,until)=>({...character(cue,place,name,role,detail,until),slot:role,compact:true,cardWidth:124});
const visual=(cue,state,place,{preserveRoute=false}={})=>{
  const {coords:from}=places.linzi, {coords:to}=places.changan;
  const routeClearance=preserveRoute?[.25,.5,.75].map(t=>from.map((value,i)=>value+(to[i]-value)*t)):[];
  return {type:"tiying-visual",cue,state,place,avoidPlaces:cities,routeClearance,locate:false,panelHeight:166};
};
const route=(cue,path,label,tone,until)=>({
  ...arrow(cue,path,label,tone,"direction",until),compact:true,priorityLabel:true,directionOverall:true,
});

export function tiyingEpisode(){
  return episode(places,[
    {
      ...common,...broad,phase:"opening",heading:"留在文帝时，把地图向东转到齐地",
      when:"约前167年 · 文帝十三年",area:"长安 / 齐国临淄",sites:cities,
      opening:"《史记》本传写文帝四年，《史记》本纪及《汉书》系于十三年。沿用项目的前167年时间锚。",
      spoken:[
        say("上一站，我们跟着贾谊回到长安。还是汉文帝在位，把地图往东移。长安是汉都，东边的齐是汉朝的一个诸侯国。临淄在今天山东淄博一带。","context"),
        say("淳于意是临淄人，做过齐国的太仓官，也就是管理官仓的官吏。他还学医，跟齐地的公乘阳庆学过诊病。后来写他做官、行医和受审的《史记》，称他为仓公。"),
      ],
      actions:[
        pin(null,"changan","长安 · 上一站"),
        visual("东边的齐是汉朝的一个诸侯国","two-places","linzi"),
        pin("临淄在今天山东淄博一带","linzi","齐地临淄 · 今山东淄博","tiying-qi"),
        cast("淳于意是临淄人","linzi","淳于意","chunyu","齐地太仓官、医者"),
        visual("管理官仓的官吏","granary","linzi"),
        visual("跟齐地的公乘阳庆学过诊病","medical","linzi"),
      ],sources:[previous,qi,biography,rules],
    },
    {
      ...common,...east,phase:"action",heading:"有人告了淳于意，案子要送到京师",
      when:"文帝在位时 · 齐地获罪",area:"齐地临淄一带",sites:["linzi"],
      opening:"传记记录有人上书控告。具体罪名、原拟哪种肉刑和拘押地点均未详。",
      spoken:[
        say("后来有人上书告淳于意。《史记》说他因获罪要被押往西边的长安。《汉书》说，他被牵入朝廷下令办理的案件，要送到长安关押。史书交代了为什么要押往京师，却没写明告的是哪一条罪、他究竟会受哪一种肉刑。"),
        say("淳于意有五个女儿。临走前，他埋怨没有儿子，遇到急事没人能帮忙。史书说，最小的女儿缇萦听了很难过，决定跟着父亲往西走。"),
      ],
      actions:[
        pin(null,"linzi","临淄 · 齐地范围","tiying-qi"),
        cast("有人上书告淳于意","linzi","淳于意","chunyu","被告后将送往长安","最小的女儿缇萦"),
        visual("有人上书告淳于意","accusation","linzi"),
        visual("朝廷下令办理的案件","custody","linzi"),
        visual("却没写明告的是哪一条罪","gaps","linzi"),
        visual("淳于意有五个女儿","daughters","linzi"),
        cast("最小的女儿缇萦","linzi","缇萦","tiying","淳于意的幼女"),
        visual("决定跟着父亲往西走","decision","linzi"),
      ],sources:[biography,rules,study],
    },
    {
      ...common,...broad,phase:"action",heading:"父亲被押向西，缇萦跟到长安",
      when:"前167年 · 据本纪与《刑法志》",area:"齐地 / 汉长安城",sites:cities,
      opening:"临淄是父亲籍贯及齐地参照。虚线只连接齐地与长安，路上走过哪些地方、哪天抵京，史书记载不详。",
      spoken:[
        say("按《汉书》和《史记》本纪的纪年，这件事放在公元前一百六十七年。《史记》的淳于意本传另记文帝四年。两种写法都留下了一件事，父亲被押向西，缇萦跟到了长安。"),
        say("从图上的齐地往西看，尽头是今天西安西北的汉长安城。途中经过哪些驿站，缇萦怎样走完这段路，史书没说。到了长安，她做的是给天子上书。"),
      ],
      actions:[
        pin(null,"linzi","齐地临淄 · 出发方向","tiying-qi"),
        visual("本传另记文帝四年","dates","linzi"),
        cast("父亲被押向西","linzi","淳于意","chunyu","押送入京","缇萦跟到了长安"),
        route("父亲被押向西",["linzi","changan"],"向西 · 齐地到长安（只示方向）","tiying-route"),
        pin("缇萦跟到了长安","changan","长安 · 押送与上书"),
        visual("缇萦跟到了长安","journey","changan",{preserveRoute:true}),
        cast("缇萦跟到了长安","changan","缇萦","tiying","随父到了长安"),
        visual("途中经过哪些驿站","road-unknown","changan",{preserveRoute:true}),
        visual("给天子上书","arrived","changan",{preserveRoute:true}),
      ],sources:[biography,imperial,annals,rules,qi,palace],
    },
    {
      ...common,...court,initialTerritories:[],phase:"action",heading:"她写信救父，也问受过刑的人怎么改过",
      when:"文帝十三年 · 缇萦上书",area:"汉长安城一带",sites:["changan"],
      opening:"文字据《汉书·刑法志》排印。上书的原件、送递过程和是否当面陈情均无确证。",
      quote:petition,
      spoken:[
        say("缇萦在上书里说，父亲做官时，齐地的人称他廉洁公正。她接着写，人死了不能再活，身体受刑毁伤也恢复不了。即使后来想改过，也没有回头的路。"),
        say("她请求让自己进官府做婢女，用自己的自由替父亲赎刑。下面这句，来自《汉书》保存的上书原文。"),
        say(petition.text,"quote"),
        say("上书送到了皇帝那里。史书没有交代她把书交给了谁，也没有说她见到文帝。"),
      ],
      actions:[
        pin(null,"changan","长安 · 上书所在城市"),
        cast(null,"changan","缇萦","tiying","替父亲上书"),
        visual(null,"petition","changan"),
        visual("父亲做官时","character","changan"),
        visual("身体受刑毁伤也恢复不了","argument","changan"),
        visual("用自己的自由替父亲赎刑","redemption","changan"),
        original(petition,"上书送到了皇帝那里"),
        visual("上书送到了皇帝那里","submitted","changan"),
      ],sources:[rules,biography,imperial],
    },
    {
      ...common,...court,initialTerritories:[],phase:"resolution",heading:"文帝下诏，张苍和冯敬拟了替代办法",
      when:"文帝十三年 · 诏令与拟订新律",area:"长安 · 汉朝廷",sites:["changan"],
      opening:"史志依次记录缇萦上书、文帝诏令和张苍、冯敬奏议。用文书列刑名，不作施刑画面。",
      spoken:[
        say("《汉书》说，文帝读到上书，怜悯她的心意。他在诏令里说，有些人犯错还来不及教导，已经受了终身难以恢复的刑罚。他下令除去几种肉刑，另定替代办法，也让一些服役的人按罪轻重，有期满释放的机会。","resolution"),
        say("丞相张苍和御史大夫冯敬拟定条文，文帝同意了。例如，原先该在脸上刺字的，改作带刑具服劳役。原先割鼻和截左足的两类，改成两种轻重不同的笞刑。原先该截右足的一类，却改判死刑。"),
      ],
      actions:[
        pin(null,"changan","长安 · 汉朝廷"),
        cast("文帝读到上书","changan","汉文帝","wen","下诏改刑","丞相张苍"),
        visual("他在诏令里说","decree","changan"),
        visual("下令除去几种肉刑","replacement","changan"),
        visual("有期满释放的机会","term","changan"),
        cast("丞相张苍","changan","张苍","zhang","丞相 · 拟订法令","文帝同意了"),
        cast("御史大夫冯敬","changan","冯敬","feng","御史大夫 · 与张苍奏请","文帝同意了"),
        visual("拟定条文","officials","changan"),
        visual("原先该在脸上刺字的","reform-labor","changan"),
        visual("原先割鼻和截左足的两类","reform-cane","changan"),
        visual("却改判死刑","reform-capital","changan"),
      ],sources:[rules,imperial,annals,study],
    },
    {
      ...common,...court,initialTerritories:[],phase:"aftermath",heading:"笞刑仍有人死，到了景帝又改了两次",
      when:"前156年与前144年 · 景帝两次减笞",area:"长安 · 西汉朝廷",sites:["changan"],
      opening:"数字来自《汉书·刑法志》。两行从文帝定下的两档笞数开始，分别对照景帝两次降低。",
      spoken:[
        say("改用笞刑后，《汉书》仍记下有不少人死于重笞。景帝即位头一年，把原先五百降到三百，原先三百降到二百。","memory"),
        say("之后又改了一次，把这两档由三百减到二百，由二百减到一百，还另定施刑的限制。文帝当年改了刑名，景帝在意的是，照新条文执行，人能不能活下来。","memory"),
      ],
      actions:[
        pin(null,"changan","长安 · 景帝时期"),
        visual("有不少人死于重笞","consequence","changan"),
        cast("景帝即位头一年","changan","汉景帝","jing","继续调整后的笞刑"),
        visual("把原先五百降到三百","first-reduction","changan"),
        visual("之后又改了一次","second-reduction","changan"),
        visual("还另定施刑的限制","limits","changan"),
      ],sources:[rules,annals],
    },
    {
      ...common,...broad,phase:"aftermath",heading:"史书记下了她的请求，家里的后续只剩几点",
      when:"上书之后；下一篇至前154年",area:"齐地 / 长安",sites:cities,
      opening:"同时区分史书所记的淳于意后续、缇萦没有详载的个人结局，以及接下来的七国之乱。",
      spoken:[
        say("缇萦后来是不是入官、又怎样生活，这两部书没有记下来。《史记》在这一段之后记淳于意居家，又被朝廷问起诊治过哪些人。至于案子的最终判词，史书没有留下。","memory"),
        say("缇萦原本要救父亲，呈上去的书让我们也看见其他受刑的人。接下来仍留在长安，时间走到景帝时。下一篇，晁错讨论的，是朝廷该怎么对待那些大封国。","memory"),
      ],
      actions:[
        pin(null,"changan","长安 · 上书留下"),
        cast("缇萦后来是不是入官","changan","缇萦","tiying","上书之后的行迹未详","记淳于意居家"),
        visual("缇萦后来是不是入官","fate","changan"),
        visual("被朝廷问起诊治过哪些人","records","changan"),
        visual("也看见其他受刑的人","legacy","changan"),
        visual("下一篇，晁错讨论的","next","changan"),
      ],sources:[biography,rules,study,next],
      relatedStories:[link("emotion-horizon-chao-cuo","晁错与七国之乱")],
    },
  ]);
}
