import {xinfeng} from "./ban-chao-episode.mjs";
import {callout,episode,focus,link,place as storyPlace,point,say} from "./pre-qin-episode-tools.mjs";

export const baoChuId = "emotion-early-bao-chu-family";
export const baoChuTitle = "鲍出一家 · 谁能一起回家";
const wei = ["《三国志》卷十八·裴松之注引鱼豢《魏略》","https://zh.wikisource.org/zh-hans/三國志/卷18#龐淯"];
const annals = ["《后汉书·孝献帝纪》·兴平、建安","https://zh.wikisource.org/zh-hans/後漢書/卷9#興平"];
const lintong = ["《临潼县志》·三辅、新丰和栎阳","https://dfz.shaanxi.gov.cn/zslm/fzzlk/xbsxsxz/xbsxz/xas_16198/201405/P020240923621412068228.pdf#page=58"];
const nanyang = ["湖北省文化和旅游厅·南阳与汉宛城遗址","https://wlt.hubei.gov.cn/bmdt/ztzl/zshb/201912/t20191226_1799409.shtml"];
const guo = ["《三国志》卷十四·郭嘉传","https://zh.wikisource.org/zh-hans/三國志/卷14#郭嘉"];
const place = (name,...details) => ({...storyPlace(name,...details),mapName:name.split(" · ",1)[0]});
export const xuchang = place("许 · 今河南许昌一带",[113.86,34.02],annals,"196年汉献帝到洛阳后迁都许。曹操从这里左右朝廷政事。","right");
const places = {
  xinfeng:{...xinfeng,source:lintong,description:"鲍出原籍取今西安临潼一带，家宅和采食地点没有确址。"},
  changan:place("长安 · 今西安西北",[108.858,34.30],annals,"兴平年间汉献帝在长安。李傕和郭汜在这里争斗。","left"),
  luoyang:place("洛阳 · 长安以东",[112.62,34.73],annals,"东汉原都。汉献帝曾西迁长安，196年再到洛阳，后迁许。","right"),
  fengyi:place("左冯翊 · 渭水以北",[109.29,34.72],lintong,"汉三辅之一，标关中东部渭北一带，非辖境边界。","above"),
  fufeng:place("右扶风 · 长安以西",[108.05,34.40],lintong,"汉三辅之一，此处仅标长安以西的大致方向，非治所或边界。","left"),
  nanyang:place("南阳郡 · 今豫西南一带",[112.53,32.99],nanyang,"《魏略》只写鲍家客居南阳。图点用于指认郡域方向，居处未详。","left"),
  xuchang,
};
const backdrop = {map:"han-breakup",mapLayout:"bao-chu-home"};
const oldMap = "底图取180年例 · 事在兴平";
const camera = (phase,bounds,start) => ({id:baoChuId+"-"+phase,bounds,start});
const narrow = [105.2,30.55,113.1,38.15];
const wide = [105.25,28.2,118.8,39.4];
const village = camera("village",narrow,[109.15,33.63,2.55]);
const view = (cue,guidance,target) => ({...callout(cue,guidance),view:target});
const clear = cue => ({type:"focus-clear",cue});
const chain = (cue,rows,active) => ({type:"person-chain",cue,place:"xinfeng",rows,active});
const clearChain = cue => ({type:"person-chain-clear",cue});
const passage = (cue,until,labels,icons,symbol) =>
  ({type:"local-passage",cue,until,place:"xinfeng",labels,icons,symbol,duration:2400});
const route = (cue,path,direction,tone,traveler,travelMs,until) => ({
  type:"bearing",cue,paths:[path],direction,tone,traveler,travelMs,until,approximate:true,arrow:true,compact:true,
});
const family = [
  {name:"母亲",event:"留在家里",symbol:"house"},
  {name:"初、雅和成",event:"带蓬实回去做饭",symbol:"grain"},
  {name:"鲍出和小弟",event:"留在外面继续采",symbol:"stalk"},
];
const rescue = [
  {name:"鲍出",event:"得知母亲被掳，追上去",symbol:"person"},
  {name:"母亲",event:"先脱身",symbol:"house"},
  {name:"邻家老人",event:"求助后也得以脱身",symbol:"resident"},
];

export function baoChuEpisode() {
  return episode(places,[
    {
      ...backdrop,phase:"opening",regionalCamera:camera("sanf",wide,[110.55,33.8,1.4]),
      heading:"从洛阳往西到新丰，先认汉末的三辅",
      when:"194—195年 · 东汉献帝兴平年间",area:"关中 · 长安与新丰",
      caption:oldMap,sites:["luoyang","changan","xinfeng","fengyi","fufeng"],
      opening:"从班超篇的洛阳转到长安以东的新丰。点开地名可以看三辅各指哪里。",
      spoken:[
        say("上一篇，班超回到洛阳。时间往后推到东汉末年。董卓把汉献帝从洛阳迁到长安。董卓死后，他的部将李傕、郭汜等人控制了朝廷。到了兴平二年，李傕和郭汜在长安打了起来。","context"),
        say("古书说三辅，就是围着长安的京兆尹、左冯翊和右扶风。大致看，京兆尹管长安和东面的新丰，左冯翊在渭水北面，右扶风在长安西面。鲍出一家住在新丰，就是今天西安临潼一带。"),
        say("兴平元年，《后汉书》记三辅大旱，又闹蝗灾，粮价涨得很高。《魏略》提到鲍家时，只说他们饿了，要出门找吃的。母亲年纪大了，留在家里。","question"),
      ],
      actions:[
        point("班超回到洛阳","luoyang"),
        point("汉献帝从洛阳迁到长安","changan"),
        route("汉献帝从洛阳迁到长安",["luoyang","changan"],"朝廷此前西迁","envoy","cart",3600,"古书说三辅"),
        focus("李傕和郭汜在长安打了起来","changan","official","李傕、郭汜 · 在长安相攻","兴平二年，二人争权，汉献帝仍在长安","blocked"),
        clear("古书说三辅"),
        view("古书说三辅","把视线移到渭河两岸。地名标各片区域，不绘三辅的精确边线。",[108.95,33.95,1.6]),
        point("长安和东面的新丰","xinfeng"),
        point("左冯翊在渭水北面","fengyi"),
        point("右扶风在长安西面","fufeng"),
        callout("鲍出一家住在新丰","新丰在长安以东，属京兆尹。今地以西安临潼一带指认。"),
        focus("三辅大旱","xinfeng","stalk","旱灾与粮荒","《后汉书》记三辅大旱、蝗灾和粮价高涨","memory"),
        clear("鲍家时"),
        focus("母亲年纪大了","xinfeng","house","新丰 · 母亲留在家","《魏略》没有写鲍家住处的确址","ink"),
      ],
      sources:[annals,lintong,wei],
    },
    {
      ...backdrop,phase:"action",regionalCamera:village,
      heading:"先把吃的送回去，鲍出和小弟留下再采",
      when:"兴平年间 · 鲍家兄弟外出采食",area:"新丰一带 · 采食与送粮",
      caption:"小图演示兄弟分工 · 野地与家宅确址未详",sites:["xinfeng"],
      opening:"采食地点没有坐标。新丰旁的小图只演示谁先把粮带回家。",
      spoken:[
        say("鲍出和四个兄弟一起到野外采蓬实。蓬实就是蓬草结的籽，《魏略》说他们合起来采到几升。食物来得不容易，几个人没有都留下来等。","context"),
        say("两个哥哥鲍初、鲍雅，和弟弟鲍成，先带着采到的籽回家，准备做给母亲吃。鲍出和最小的弟弟留在后面，想再多采一点。"),
        say("先回家的几个人到了住处，才发现母亲已经被一伙人掳走。带回去的蓬实还没有给她做成饭。","question"),
      ],
      actions:[
        point("鲍出和四个兄弟","xinfeng"),
        chain("鲍出和四个兄弟",family,0),
        chain("一起到野外采蓬实",family,2),
        chain("两个哥哥鲍初",family,1),
        clearChain("先带着采到的籽回家"),
        passage("先带着采到的籽回家","鲍出和最小的弟弟",["采蓬实","回家做饭"],["stalk","house"],"grain"),
        callout("鲍出和最小的弟弟","初、雅、成先回去，鲍出与最小的弟弟继续采。"),
        focus("母亲已经被一伙人掳走","xinfeng","house","回到家 · 母亲不在","后来追到哪里，史文没有留下地名","blocked"),
      ],
      sources:[wei,lintong],
    },
    {
      ...backdrop,phase:"action",regionalCamera:village,
      heading:"母亲先脱身，还有一个邻家老人",
      when:"兴平年间 · 新丰一带",area:"新丰 · 追到何处未详",
      caption:"只演示先后 · 追赶路线未详",sites:["xinfeng"],
      opening:"画面随旁白切换求援与脱身的人。魏晋史传未给出追赶方向，也没有留下两位老人的名字。",
      spoken:[
        say("鲍出随后回来，才知道母亲被掳。兄弟们害怕，对方人多。按《魏略》的记载，鲍出一个人追上去，后来找到了母亲。她和一个邻家老人被绑在一起。","context"),
        say("掳人的人先放了鲍出的母亲。那个邻家老人还没被放开，远远朝鲍出望着求救。鲍出指着她，说她是自己的嫂嫂。那伙人随后也松开了她。"),
        say("《魏略》说她是住在近旁的老人。称她为嫂嫂，是鲍出在那一刻对掳人者说的话。她叫什么，后来去了哪里，书里都没有再写。","resolution"),
      ],
      actions:[
        point("鲍出随后回来","xinfeng"),
        chain("鲍出一个人追上去",rescue,0),
        chain("掳人的人先放了鲍出的母亲",rescue,1),
        chain("远远朝鲍出望着求救",rescue,2),
        callout("那伙人随后也松开了她","母亲先脱身，后来又放开邻家老人。救回的是两人，史书都没有记名。"),
        clearChain("她叫什么"),
        focus("她叫什么","xinfeng","person","邻家老人 · 已脱身","史文没有留下她的姓名和此后去向","memory"),
      ],
      sources:[wei,lintong],
    },
    {
      ...backdrop,phase:"action",regionalCamera:camera("asylum",wide,[110.9,32.9,1.82]),
      heading:"一家离开关中，暂住在南阳",
      when:"兴平年间以后 · 建安五年以前",area:"关中新丰 → 东南方向南阳",
      caption:"虚线只连两地 · 经停地点与客居处未详",sites:["xinfeng","nanyang"],
      opening:"把地图拉开，从关中新丰顺着东南方向到南阳。史书只给了客居的郡名。",
      spoken:[
        say("母亲救回来之后，这一家没有马上安稳下来。史书记他们互相扶持，后来离开关中，寄居南阳。从新丰往东南看，南阳郡在今天河南西南一带。","context"),
        say("究竟在哪一年离开、在哪一县停下，书里没写。山路走哪一条，也只能知道大方向。至少在能回关中之前，他们一直要在外面找落脚的地方。","resolution"),
      ],
      actions:[
        point("母亲救回来之后","xinfeng"),
        route("后来离开关中",["xinfeng","nanyang"],"暂避南阳 · 向东南","withdraw","family",5400),
        point("后来离开关中","nanyang"),
        callout("从新丰往东南看","虚线连新丰与南阳郡，只表示大方向。鲍家的具体寓所没有记载。"),
        focus("在哪一县停下","nanyang","house","客居南阳 · 寓所未详","地图上的点用来认郡域，不能据此断定住在宛城","geography"),
      ],
      sources:[wei,nanyang],
    },
    {
      ...backdrop,phase:"aftermath",regionalCamera:camera("return",wide,[110.7,32.95,1.82]),
      heading:"能回家了，母亲却走不动山路",
      when:"200年 · 东汉建安五年",area:"南阳 → 向西北返回新丰",
      caption:"只标归向 · 过山所经关口未详",sites:["nanyang","xinfeng"],
      opening:"把去时的箭头反过来。归乡路的起点是南阳，终点是新丰一带。",
      spoken:[
        say("公元二百年，《魏略》说关中的路开始通了，鲍家便从南阳北归。这一次，母亲腿脚已经走不动。兄弟们原想合力抬她过山。","context"),
        say("鲍出担心山道险，抬着走反而不稳。他找了一个笼，让母亲坐在里面，自己背着往前走。史书没有画出那条路，只写明他终于把母亲背回了乡里。"),
        say("有人听说这件事，想把他推荐给州郡。郡里来召，他说自己是种田的百姓，不适合做官，就没有去。《魏略》后来还记下，母亲活到了魏明帝青龙年间。","resolution"),
      ],
      actions:[
        point("鲍家便从南阳北归","nanyang"),
        focus("兄弟们原想合力抬她过山","nanyang","pass","过山 · 母亲已走不动","家人本想共同抬着走，具体险道在何处未详","ink"),
        clear("自己背着往前走"),
        route("自己背着往前走",["nanyang","xinfeng"],"背母归乡 · 向西北","survivors","carry-elder",6200),
        point("自己背着往前走","xinfeng"),
        callout("自己背着往前走","这趟从南阳回新丰。看人物沿归向移动，虚线不复原山路。"),
        focus("把母亲背回了乡里","xinfeng","house","一家回到新丰一带","郡里后来征召，鲍出没有出仕","memory"),
        callout("母亲活到了魏明帝青龙年间","《魏略》还记下母亲去世的年号。邻家老人脱身后的生活未见记载。"),
      ],
      sources:[wei,lintong,nanyang],
    },
    {
      ...backdrop,phase:"aftermath",regionalCamera:camera("memory",wide,[111.2,33.6,1.35]),
      heading:"谁把这件家事写下来，再接到曹操身边",
      when:"从200年归乡到207年北征 · 下一篇郭嘉",area:"新丰 → 汉廷所在的许",
      caption:"转场移动视线 · 此处没有鲍家的行程",sites:["xinfeng","xuchang"],
      opening:"先回到记下鲍家经历的书，再向东把视线移到许，接下一篇。",
      spoken:[
        say("这段家事见于鱼豢的《魏略》。后来裴松之给《三国志》作注，把它引了进去。我们才能看到灾年里一家人怎样分着找粮，危急中又怎样把两个老人带出来。","memory"),
        say("鲍家归乡时，东汉朝廷已经从洛阳迁到了许，在今天河南许昌一带。把地图从新丰向东，再看朝廷这边。曹操身边有个出谋划策的人，叫郭嘉。到了二百零七年，他跟着曹操北征。下一篇从这次出征说起。","question"),
      ],
      actions:[
        point("这段家事见于鱼豢的《魏略》","xinfeng"),
        focus("这段家事见于鱼豢的《魏略》","xinfeng","book","鱼豢记述 · 裴松之保存","《三国志》注引《魏略》，记下一家怎样度过饥荒和离乡","memory"),
        clear("把地图从新丰向东"),
        view("把地图从新丰向东","镜头东移到许。196年东汉朝廷已迁到这里，图上不画两地间的鲍家行程。",[112.66,33.3,1.4]),
        point("东汉朝廷已经从洛阳迁到了许","xuchang"),
        focus("叫郭嘉","xuchang","official","下一篇 · 郭嘉随曹操北征","从献帝所在的许辨认曹操的中原根基","ink"),
      ],
      relatedStories:[link("emotion-exp-zhouyu-guojia","郭嘉与周瑜 · 谁接着走")],
      sources:[wei,annals,guo],
    },
  ],{eraLabel:"东汉末",shortLabels:true});
}
