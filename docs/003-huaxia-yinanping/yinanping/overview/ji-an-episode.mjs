import {arrow,callout,episode,focus,link,original,place,point,say} from "./pre-qin-episode-tools.mjs";

export const jiAnId = "emotion-ed-ji-an";
export const jiAnTitle = "汲黯开仓 · 粮先发，谁来担责";

const records = ["《史记·汲郑列传》","https://zh.wikisource.org/wiki/史記/卷120#汲黯"];
const han = ["《汉书·汲黯传》","https://zh.wikisource.org/wiki/漢書/卷050#汲黯"];
const geography = ["《汉书·地理志》","https://zh.wikisource.org/wiki/漢書/卷028上"];
const luoyang = ["《读史方舆纪要·河南府》","https://zh.wikisource.org/wiki/讀史方輿紀要/卷四十八#河南府"];
const huaixian = ["《读史方舆纪要·武陟县》","https://zh.wikisource.org/wiki/讀史方輿紀要/卷四十九#武陟縣"];
const memory = ["周口市人民政府 · 小镇上的名臣墓","https://www.zhoukou.gov.cn/page_pc/zjzk/zkyx/zkwh/articled313d9b1c02e4973b70cab8ae90ede10.html"];
const north = ["《史记·卫将军骠骑列传》","https://zh.wikisource.org/wiki/史記/卷111#衞青"];

const places = {
  changan:place("长安 · 今西安西北",[108.88,34.34],records,"西汉都城。传记记汲黯受命出巡，后回朝复命。"),
  luoyang:place("雒阳 · 今洛阳以东一带",[112.65,34.72],luoyang,"西汉河南郡治所，用来定位郡域。灾户、官仓的实际位置未详。","left"),
  henei:place("河内郡 · 黄河以北",[113.40,35.29],geography,"以今焦作、武陟周边示意河内郡。两书都记这里失火，《汉书》也把赈灾记在河内。"),
  henan:place("河南郡 · 雒阳、荥阳一带",[113.11,34.63],records,"以黄河以南的雒阳和荥阳一带示意，不标受灾村落或仓址。","left"),
  huang:place("黄河 · 今河道参照",[112.99,34.85],geography,"图中蓝线使用现有黄河地理数据，帮助读者辨认两郡的相对方位。"),
  xingyang:place("汉荥阳 · 今郑州古荥一带",[113.51,34.91],geography,"《地理志》列作河南郡属县。此点示汉代旧城一带。"),
  donghai:place("东海郡 · 今鲁南苏北一带",[118.33,34.61],geography,"用郯县一带定位西汉东海郡，与今天的东海县范围不同。"),
  huaiyang:place("淮阳 · 今河南周口淮阳",[114.89,33.73],records,"《史记》记汲黯晚年出任淮阳太守，任上去世。"),
  jizhong:place("汲冢镇 · 今河南郸城西南",[115.10,33.58],memory,"这里有传统称为汲黯墓的土冢和碑。图点为镇域约位。"),
  hetao:place("河套 · 鄂尔多斯一带",[108.96,39.26],north,"下一篇的战事发生在西北。史书所称河套的河南地，和中原的河南郡是两处。","left"),
};

const backdrop = {map:"western-han-founded",mapLayout:"early-hexi"};
const wide = [104,28.9,121.5,43.2];
const central = [109.15,32.85,116.3,37.4];
const offices = [107.7,29.7,121.1,38.4];
const camera = (id,bounds,start) => ({id:jiAnId+"-"+id,bounds,start});
const view = (cue,guidance,target) => ({...callout(cue,guidance),view:target});
const tag = (cue,site,symbol,title,detail,tone,stageLabel,stageDetail) =>
  ({...focus(cue,site,symbol,title,detail,tone),stageLabel,stageDetail});
const route = (cue,path,direction,tone="envoy",traveler="person",extra={}) =>
  ({...arrow(cue,path,direction,tone,traveler),compact:true,...extra});
const river = cue => ({
  type:"river-feature",cue,river:"Huang",bounds:[111.5,34.59,114.6,35.15],place:"huang",tone:"river",
});
const counties = {
  contextMap:{replaceTerritories:false,territories:{},references:[
    {place:"henei",name:"河内郡",idleLabel:"河内郡",approximate:true,coords:[113.23,35.33],span:[2.12,.32],color:"#89705d"},
    {place:"henan",name:"河南郡",idleLabel:"河南郡",approximate:true,coords:[113.02,34.57],span:[1.97,.34],color:"#ad734b"},
  ]},
  initialTerritories:["henei","henan"],
};
const highlight = (cue,places) => ({type:"territory-context",cue,places:["henei","henan"],highlight:places});
const relief = [
  {name:"汲黯",event:"奉命查火，持节",symbol:"staff"},
  {name:"官仓",event:"开仓发放粟米",symbol:"grain"},
  {name:"百姓",event:"发粮救济贫民",symbol:"bowl"},
];
const choice = (cue,at,rows,active) => ({type:"person-chain",place:at,cue,rows,active});

export function jiAnEpisode(quote) {
  return episode(places,[
    {
      ...backdrop,phase:"opening",...counties,regionalCamera:camera("summons",wide,[111.0,35.76,1.04]),
      heading:"甘父在路上找粮，汲黯有一趟查火的差事",
      when:"西汉 · 汉武帝初年",area:"长安向东 · 河内郡与河南郡",sites:["changan","henei","luoyang","henan"],
      opening:"先从长安向东看，再沿黄河分辨河内与河南。两个郡都在西汉境内。",
      caption:"沿用汉初疆域作参照 · 两郡色带只示位置",
      spoken:[
        say("上一回，甘父用弓箭给同行的人找吃的。现在把时间拨回汉武帝初年。西行的使团尚未归来，从长安往东，另有一家家人等着粮食。","context"),
        say("汲黯是濮阳人。景帝在位时，他在太子身边任职。太子刘彻即位，成了汉武帝，汲黯改任谒者，奉朝廷的命令出去办事。"),
        say("这次是河内郡失火。史书记，民居挨在一起，火烧过千余家。河内在黄河北边，先认今焦作、武陟一带。再看河的南面，雒阳和荥阳属于河南郡。武帝让汲黯去查看火情。","question"),
      ],
      actions:[
        point("从长安往东","changan"),
        tag("汲黯改任谒者","changan","official","长安 · 汲黯奉朝廷差遣","谒者在这里负责外出办理朝廷交代的差事","ink","汲黯","武帝的使者"),
        tag("河内郡失火","henei","house","河内郡 · 河以北的火情","两部史书同记烧到千余家，村镇地点未详","blocked","河内失火","千余家被烧"),
        route("河内郡失火",["changan","henei"],"奉命东出 · 前往河内方向","envoy","person",{travelMs:3800}),
        view("河内在黄河北边","先认黄河北边的河内。虚线交代从都城出差的方向。",[112.8,35.38,1.31]),
        highlight("河内在黄河北边",["henei"]),
        river("河内在黄河北边"),
        point("雒阳和荥阳属于河南郡","luoyang"),
        highlight("雒阳和荥阳属于河南郡",["henei","henan"]),
      ],
      sources:[records,han,geography,huaixian,luoyang],
    },
    {
      ...backdrop,...counties,phase:"action",regionalCamera:camera("two-counties",central,[112.97,34.96,1.05]),
      heading:"火情报得出，缺粮的人能等到回京吗",
      when:"同次出巡 · 《史记》与《汉书》的两种地名",area:"黄河两侧 · 河内郡、河南郡",sites:["henei","huang","luoyang","henan"],
      opening:"两部史书都记出巡时发现饥民。开仓地的南北差别，用郡域标识表示。",
      caption:"以今黄河辨方位 · 失火、受灾和仓址均无确点",
      spoken:[
        say("回朝时，汲黯说河内是民宅起火，房屋相连才烧开了。他紧接着说起水旱。按他的奏报，受灾的穷苦人家有一万多户，缺粮已经到了极难撑下去的地步。","context"),
        say("开仓在哪里？司马迁的《史记》写的是河南郡。班固《汉书》这一段却写作河内郡。河南在图的南边，河内在北边。两个记法摆在图上，仓廪所在的村镇都没有写下。"),
        say("汲黯原来只领了查火的命令。眼前还有更急的事。要是先回长安请示，再等命令送来，缺粮的人还得等。他决定就地动用官仓的粮。","resolution"),
      ],
      actions:[
        river(),
        point("民宅起火","henei"),
        highlight("民宅起火",["henei"]),
        tag("一万多户","huang","resident","出巡奏报 · 万余户受水旱","这是奏报里的受灾户数","blocked","受灾万余户","史书记奏报"),
        highlight("《史记》写的是河南郡",["henan"]),
        tag("《史记》写的是河南郡","henan","book","《史记》所记 · 河南开仓","黄河以南的河南郡","geography","《史记》","河南郡"),
        highlight("却写作河内郡",["henei"]),
        tag("却写作河内郡","henei","book","《汉书》所记 · 河内开仓","黄河以北的河内郡","geography","《汉书》","河内郡"),
        highlight("两个记法摆在图上",["henei","henan"]),
        {type:"focus-clear",cue:"两个记法摆在图上"},
        callout("两个记法摆在图上","黄河北边是河内郡，南边是河南郡。光点指郡域，仓址未详。"),
      ],
      sources:[records,han,geography],
    },
    {
      ...backdrop,...counties,phase:"action",regionalCamera:camera("grain",central,[112.96,34.95,1.15]),
      heading:"官仓的粟米，怎样到了等粮的人面前",
      when:"同次出巡 · 持节出粟",area:"黄河两侧 · 官仓位置未详",sites:["henei","henan"],
      opening:"依次看使者、官仓、饥民三方。图示说明发粮这件事，实际地点与过程细节未详。",
      caption:"发粮示意 · 挂图说明次序和作用",
      spoken:[
        say("张骞远行时一直带着的汉节，在这里又出现了。汲黯是持节的使者，符节能证明他奉朝廷差遣。这回交给他的差事是查火，开仓发粮超出了那道差遣。","context"),
        say("他凭着使者身份，下令开仓。储在官仓里的粟米，先发给急需粮食的贫民。史书留下的是这个决定，没有列出粮食发了多少，也没有留下领粮人家的姓名。"),
        say("粮已经发下去了。汲黯回长安，要说清楚两件事：火怎么烧起来的，还有谁作主开了仓。","resolution"),
      ],
      actions:[
        river(),
        choice("汲黯是持节的使者","huang",relief,0),
        choice("下令开仓","huang",relief,1),
        choice("先发给急需粮食的贫民","huang",relief,2),
        callout("没有列出粮食发了多少","两部史书记开仓救济，领粮的人家姓名、具体粮数与发放方式无载。"),
        view("汲黯回长安","把视线转向西面的长安，接下来在那里交代开仓。",[111.08,34.96,1.05]),
      ],
      sources:[records,han,geography],
    },
    {
      ...backdrop,phase:"action",regionalCamera:camera("return",wide,[111.9,34.99,1.26]),
      heading:"回到长安，他把符节和责任一起交回去",
      when:"赈粮后 · 返回朝廷复命",area:"中原巡察区域 → 长安",sites:["huang","changan"],
      opening:"由黄河两侧的出巡区域回望长安。原声读奏报的最后一句。",
      caption:"返京线只示方向 · 原声取《史记》",
      spoken:[
        say("汲黯向西回到长安。他把放粮的经过说出来，主动请求交回符节，请朝廷追究自己擅用皇命的责任。《史记》留下了他奏报末尾的一句话。","context"),
        say(quote.text,"quote"),
        say("矫制在这里，就是说超出了朝廷交代的权限，用了使者的身份办这件事。武帝听完，认为汲黯做得对，没有治他的罪。后来把他调去做荥阳的县令。","resolution"),
      ],
      actions:[
        route("向西回到长安",["huang","changan"],"出巡之后 · 向西回长安","dispatch","person",{travelMs:3350}),
        view("向西回到长安","沿返京方向向西，箭头通向西汉都城。",[109.52,34.65,1.32]),
        point("向西回到长安","changan"),
        tag("主动请求交回符节","changan","staff","长安 · 汲黯请交回符节","放粮由他作主，也由他主动回报","ink","交节请罪","汲黯自陈"),
        original(quote,"矫制在这里"),
        tag("没有治他的罪","changan","official","武帝的处置 · 认可并免罪","传记接下来写调任荥阳令","memory","朝廷免罪","随后调往荥阳"),
      ],
      sources:[records,han,geography],
    },
    {
      ...backdrop,phase:"aftermath",regionalCamera:camera("offices",offices,[113.45,34.59,1.21]),
      heading:"从荥阳到东海和淮阳，后来怎样",
      when:"后来 · 东海郡与淮阳",area:"荥阳 → 东海郡 → 淮阳",sites:["xingyang","donghai","huaiyang"],
      opening:"三个落点交代先后任职地。中间还有数次调任，连线省略了中间经历。",
      caption:"按任职先后布点 · 虚线只表示方向",
      spoken:[
        say("荥阳就在河南郡。汲黯对做县令不情愿，称病归乡，后来又被朝廷召回。几次调任后，他做了东海太守。这个东海郡，大致在今天山东南部到江苏北部一带。","context"),
        say("在东海，汲黯挑选属官，让他们去做具体事务，自己管大事。史书说过了一年多，东海治得好，朝廷也听到了。"),
        say("再后来，他年老多病，又被任为淮阳太守。他起初推辞，后来还是赴任。《史记》说，淮阳治理得清明，最后他死在任上。","resolution"),
      ],
      actions:[
        point("荥阳就在河南郡","xingyang"),
        tag("荥阳就在河南郡","xingyang","official","荥阳 · 奉命调任县令","汲黯后来称病离开","ink","荥阳令","随后称病归乡"),
        route("做了东海太守",["xingyang","donghai"],"由中原向东 · 看后来的任职地","planned","direction",{travelMs:2800}),
        view("今天山东南部到江苏北部","沿任职方向看鲁南、苏北。黄海西侧标出东海郡的大致位置。",[116.4,34.69,1.12]),
        point("做了东海太守","donghai"),
        tag("挑选属官","donghai","person","东海 · 具体政务交给属官","传记未列这些属官的姓名","memory","任用属官","朝廷听到治绩"),
        route("又被任为淮阳太守",["donghai","huaiyang"],"由东海回看中原 · 任职方向","planned","direction",{travelMs:2800}),
        view("淮阳太守","转到今天河南周口。箭头表示任所方向，省略中间调任。",[114.9,34.07,1.19]),
        point("淮阳太守","huaiyang"),
        tag("最后他死在任上","huaiyang","official","淮阳 · 晚年任职","《史记》记汲黯卒于淮阳任上","memory","淮阳太守","任上去世"),
      ],
      sources:[records,han,geography],
    },
    {
      phase:"aftermath",map:"today",regionalCamera:camera("memory",[103.7,30.0,119.4,43.1],[114.3,34.36,1.12]),
      heading:"淮阳东边还有一座冢，接下来再往西北看",
      when:"今日寻迹 · 从中原转到河套",area:"河南周口 → 河套一带",sites:["huaiyang","jizhong","hetao"],
      opening:"汲冢镇用作后世地方记忆，再从今河南转向下一篇所在的河套。",
      caption:"汲冢镇为乡镇约位 · 河套是下一篇地图线索",
      spoken:[
        say("司马迁和班固留下了开仓与请罪。今天在河南周口，淮阳东边的郸城有个汲冢镇。地方志把镇上的土冢记为汲黯墓，旧碑损坏以后，当地又立了遗址碑。","memory"),
        say("故事里等粮的人家没有留下姓名。后人顺着史书去看那一趟出巡，还能看到汲黯先让官仓发粮，再回长安交代是谁作的主。","resolution"),
        say("下一篇要去河套。卫青打到的河南地，是黄河大弯里面的地方，和这篇雒阳附近的河南郡相隔很远。地图从中原往西北转，去看边塞怎样变了。","question"),
      ],
      actions:[
        point("淮阳东边的郸城","huaiyang"),
        point("有个汲冢镇","jizhong"),
        tag("又立了遗址碑","jizhong","stele","郸城汲冢镇 · 地方记忆","传统指认的汲黯墓与遗址碑","memory","今日汲冢镇","地方志与遗址碑"),
        point("下一篇要去河套","hetao"),
        view("地图从中原往西北转","从中原的河南郡往西北辨认河套。两个“河南”所指不同。",[109.72,38.05,1.07]),
        tag("河南地","hetao","survey","河套 · 下一篇的河南地","黄河大弯一带，和中原的河南郡相距很远","geography","转向河套","接到卫青篇"),
      ],
      relatedStories:[link("guard-ancient-wei-qing","卫青 · 取河套之后")],
      sources:[records,han,memory,north],
    },
  ],{eraLabel:"西汉 · 汉武帝时期",shortLabels:true});
}
