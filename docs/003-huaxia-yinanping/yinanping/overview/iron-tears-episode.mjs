import {arrow,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";
import {eurasiaInset} from "./eurasia-inset.mjs";

export const ironTearsId="emotion-late-qing-iron-tears";
export const ironTearsTitle="一册《铁泪图》怎样募来赈款";

const relief=["Andrea Janku《Sowing Happiness》· 引《申报》河南助赈局来函及义赈账册","https://soas-repository.worktribe.com/OutputFile/419216#page=10"];
const context=["Kathryn Edgerton-Tarpley · 丁戊奇荒与《河南奇荒铁泪图》","https://visualizingcultures.mit.edu/tears_from_iron/tfi_essay01.html"];
const appeals=["Kathryn Edgerton-Tarpley · 江南义赈与劝捐图文","https://visualizingcultures.mit.edu/tears_from_iron/tfi_essay03.html"];
const printmakers=["王一村《王一亭“流民图”论考》· 谢家福与田子琳","https://www.chinesethought.cn/detail.aspx?id=6465&nid=94&pid=106"];
const newspaper=["王林《报纸与灾害信息的传播》· 引1878年《申报》捐数及济源来函","https://epaper.neamco.com/zhdsb/html/content/202611/11/content_30532.html"];
const scanUrl="https://digicoll.lib.berkeley.edu/record/286003/files/991072428959706532_C052258132.pdf";
const edition=["加州大学伯克利分校图书馆藏 · 1878年伦敦译刊本",scanUrl+"#page=3"];
const firstPlate=["《中国饥荒》第一图及译文 · 卖田拆屋",scanUrl+"#page=12"];
const lastPlate=["《中国饥荒》第十二图及译文 · 劝人解囊",scanUrl+"#page=34"];
const supply=["《新疆图志》卷九十三 · 西征军粮奏折","https://www.shidianguji.com/book/CADAL02085164/chapter/1lawyzytchwro"];
const exclusion=["美国国家档案馆 · 1882年《排华法案》","https://www.archives.gov/milestone-documents/chinese-exclusion-act"];

const places={
  suzhouWest:place("肃州 · 今甘肃酒泉",[98.494,39.732],supply,"与西征篇共用肃州位置。往河南的灰线为导览转场。","below"),
  henan:place("河南 · 灾区之一",[113.52,34.73],context,"以河南中部标灾区方位。实际灾情因地区不同。","below"),
  shaanxi:place("陕西 · 灾区之一",[108.97,34.38],context,"取陕西中部，表示有受灾记载的省份，非损失范围。","left"),
  shanxi:place("山西 · 灾区之一",[112.55,37.64],context,"以太原盆地一带标省份。","above"),
  zhili:place("直隶 · 今河北一带",[115.48,38.87],context,"以当时直隶省治保定一带标省份。","above"),
  shandong:place("山东 · 灾区之一",[117.78,36.16],context,"以山东中部标省份。","right"),
  kaifeng:place("开封 · 来函里的汴",[114.354,34.802],newspaper,"以旧城约位。赴豫赈济者在信中写到抵汴、渡黄河。","right"),
  jiyuan:place("济源 · 赈局所在一带",[112.588,35.092],newspaper,"以县城一带标赈局方位，旧署地址未细定。","above"),
  taohuawu:place("苏州桃花坞 · 义赈公所一带",[120.618,31.323],context,"以苏州古城西北的桃花坞区域约位，未细定1878年刻印场所。","below"),
  shanghai:place("上海 · 《申报》出版地",[121.485,31.237],newspaper,"以近代上海旧城与报馆所在城市一带作参照，未细定馆址。","right"),
  london:place("伦敦 · 英译本出版地",[-0.128,51.507],edition,"伦敦刊行《The Famine in China》。中英两地连线表示图册传播方向。"),
};

const base={map:"qing",segment:0,mapLayout:"iron-tears",prioritizeCityLabels:true,
  characterArt:{src:"assets/tour/portraits/qing-zhenjiang.svg",cellSize:96,columns:4,
    roles:["writer","officer","daughter","villager"],caption:"人物为身份示意"}};
const lens=(id,bounds,start,compactStart)=>({regionalCamera:{id:ironTearsId+"-"+id,bounds,start,compactStart}});
const east=lens("east",[92,26,124.9,43.8],[108.65,34.61,1],[109.25,35.1,.90]);
const north=lens("north",[101.8,29.3,122.5,42.8],[112.65,36.3,.98],[112.8,36.5,.89]);
const post=lens("post",[108.2,26.7,124.2,39.4],[116.35,33.38,1],[116.5,34.1,.91]);
const local=lens("local",[118.9,29.88,123,33.36],[120.92,31.5,.98],[121.1,31.55,.90]);
const river=lens("river",[109.9,32.9,117.2,37.65],[113.36,35.15,1],[113.53,35.35,.9]);
const pin=(cue,place,label,owner="reference")=>({type:"city-control",cue,place,label,owner});
const card=(cue,state,place,material)=>({type:"iron-tears-visual",cue,state,place,locate:false,
  panelHeight:material ? 177 : 150,...(material&&{material})});
const close=cue=>({type:"iron-tears-visual",cue,state:"close"});
const route=(cue,path,direction,tone,traveler,until)=>({
  ...arrow(cue,path,direction,tone,traveler,until),compact:true,priorityLabel:true,directionOverall:true,travelMs:3900,travelerCount:1,
});

export function ironTearsEpisode(){
  return episode(places,[
    {
      ...base,...east,phase:"opening",when:"1878年 · 从肃州转向河南",area:"肃州 / 黄河流域 / 河南",
      heading:"从关外的军粮，转到河南人家等的赈粮",
      caption:"清代底图取1820年例 · 灰线指向下一处讲述地点",
      opening:"从河西向东看，过黄河中游到河南。这次沿灾情的消息去江南。",
      sites:["suzhouWest","henan"],
      spoken:[
        say("上一站停在河西肃州，看的粮是往西运的。现在把时间拨回一八七八年，地图转向东边的河南。这一次缺粮的，是田里连着歉收的人家。","context"),
        say("一八七七年和一八七八年，干旱酿成的饥荒格外严重。那两年是丁丑和戊寅，所以后来把这场大饥荒叫作丁戊奇荒。"),
      ],
      actions:[
        pin(null,"suzhouWest","肃州 · 接西征篇","qing"),
        route("转向东边的河南",["suzhouWest","henan"],"镜头向东 · 肃州 → 河南","iron-shift","direction"),
        pin("转向东边的河南","henan","河南 · 饥荒所及","guard"),
        card("叫作丁戊奇荒","years","henan"),
      ],sources:[supply,context,newspaper],
    },
    {
      ...base,...north,phase:"action",when:"1877—1878年 · 黄河流域多省受灾",area:"河南 / 陕西 / 山西 / 直隶 / 山东",
      heading:"粮食越来越贵，能拿去换粮的越来越少",
      caption:"各省名称说明灾荒所及 · 点位不表示受灾边界",
      sites:["henan","shaanxi","shanxi","zhili","shandong"],
      spoken:[
        say("河南只是其中一处。往西看陕西，过黄河向北看山西，再往东是直隶和山东。这几个省，后来都留下饥荒的记载。"),
        say("河南巡抚李庆翱的奏折已经报过，春夏大旱，入冬雨雪仍少，粮价越涨越高。地图往东南转，苏州人也开始收到河南告灾的消息。"),
      ],
      actions:[
        pin(null,"henan","河南 · 连年歉收","guard"),
        pin("往西看陕西","shaanxi","陕西"),
        pin("向北看山西","shanxi","山西"),
        pin("再往东是直隶","zhili","直隶（今河北一带）"),
        pin("和山东","shandong","山东"),
        card("河南巡抚李庆翱的奏折","memorial","henan"),
      ],sources:[context,newspaper],
    },
    {
      ...base,...post,phase:"action",when:"1877年冬至1878年春 · 消息抵达江南",area:"河南开封、济源 / 苏州 / 上海",
      heading:"去河南办赈的人，把见到的灾情写回来",
      caption:"蓝线示告灾消息和赈局来函的方向 · 递送线路不详",
      sites:["kaifeng","jiyuan","taohuawu","shanghai"],
      spoken:[
        say("河南告急后，苏州士绅筹钱，请袁子鹏等人赴河南。去的人先到开封，有人在黄河以北设粥厂，有人到济源查灾。"),
        say("驻在灾区的人接连给后方来信，讲哪里缺粮，催着把赈款快些送去。上海的《申报》摘登了早一批河南助赈局的来函，消息就这样传给了苏沪的筹款人和更多读者。"),
      ],
      actions:[
        pin("苏州士绅筹钱","taohuawu","苏州 · 筹款的一头","qing"),
        character("袁子鹏等人赴河南","kaifeng","袁子鹏","writer","赴豫助赈","给后方来信"),
        pin("先到开封","kaifeng","开封 · 赴豫一站"),
        route("到济源查灾",["kaifeng","jiyuan"],"渡黄河向北 · 济源查灾","iron-relief","party"),
        pin("到济源查灾","jiyuan","济源 · 查察灾情","guard"),
        route("给后方来信",["jiyuan","taohuawu"],"向东南 · 河南来函到江南","iron-mail","letter"),
        route("上海的《申报》",["jiyuan","shanghai"],"来函摘登 · 河南 → 上海《申报》","iron-mail","letter"),
        pin("上海的《申报》","shanghai","上海 · 《申报》摘登来函","qing"),
        card("消息就这样","reports","shanghai"),
      ],sources:[newspaper,relief],
    },
    {
      ...base,...local,phase:"action",when:"1878年春 · 苏州桃花坞",area:"苏州古城西北 / 桃花坞",
      heading:"谢家福在桃花坞把灾情印成一册图",
      caption:"苏州与上海以城市方位标识 · 公所旧址取桃花坞区域约位",
      sites:["taohuawu","shanghai"],
      spoken:[
        say("镜头停在苏州城西北的桃花坞。苏州士绅谢家福主持这一带的义赈公所，和同人编印了《河南奇荒铁泪图》。所谓义赈，就是民间筹捐办救济。编图的人想让铁石心肠的读者也看得落泪，这就是书名的意思。"),
        say("研究者从传世刻本辨认出参与绘图的田子琳，江南的同人也为图写题和诗。图册用木版印了十二幅。刻版和印书的人，现有材料没有一一记下姓名。"),
      ],
      actions:[
        pin(null,"taohuawu","苏州桃花坞 · 印图募赈","qing"),
        character("苏州士绅谢家福","taohuawu","谢家福","writer","主持编印"),
        character("参与绘图的田子琳","taohuawu","田子琳","writer","参与绘图","刻版和印书的人"),
        card("参与绘图的田子琳","workshop","taohuawu"),
        card("用木版印了十二幅","printed","taohuawu"),
      ],sources:[context,appeals,printmakers,edition],
    },
    {
      ...base,...local,phase:"action",when:"1878年图册 · 第一图",area:"桃花坞刊印 / 图中农家未署地名",
      heading:"第一幅画卖田拆屋，旁边写着还能卖什么",
      caption:"1878年伦敦译刊本原版画 · 图中农家无可核对的户名和村名",
      sites:["taohuawu"],
      spoken:[
        say("翻到第一幅。题目说的是卖田和拆屋。旁边的文字把次序写得更清楚。先宰耕牛，再典当农具、衣服，实在撑不住，田和房料也拿去换粮。"),
        say("把房梁拆下来，眼前或许还能换一点吃的。下一季要种地，手里却少了牛和农具。这是图册替灾民说出来的难处。图上没写这一户姓什么、住哪个村。","memory"),
      ],
      actions:[
        pin(null,"taohuawu","苏州 · 图册刊地","qing"),
        card("翻到第一幅","first","taohuawu","iron-tears-first"),
        card("再典当农具","pawn","taohuawu","iron-tears-first"),
        card("田和房料也拿去换粮","house","taohuawu","iron-tears-first"),
        card("图上没写这一户","reading","taohuawu","iron-tears-first"),
      ],sources:[firstPlate,context],
    },
    {
      ...base,...local,phase:"resolution",when:"1878年春 · 图册募捐与登报",area:"苏州桃花坞 / 上海《申报》",
      heading:"图册请人捐钱，公所和报纸写下收了多少",
      caption:"赈捐图说明怎样劝捐 · 报上清单记录经收款项",
      sites:["taohuawu","shanghai"],
      spoken:[
        say("翻到最后一幅，画的是神明给捐款的人赐福。这是当时用积善有福来说服读者。赈捐处把图摆给人看，请有余力的人出钱，也可以拿着图再去劝别人。"),
        say("一八七八年四月二十二日，上海《申报》刊了桃花坞谢绥之所收的一批河南铁泪图捐数。谢绥之就是谢家福。捐数登出来，出钱的人便有一张清单可以查。","resolution"),
      ],
      actions:[
        pin(null,"taohuawu","苏州桃花坞 · 经收捐款","qing"),
        card("翻到最后一幅","appeal","taohuawu","iron-tears-last"),
        card("赈捐处把图摆给人看","collection","taohuawu"),
        close("一八七八年四月二十二日"),
        route("一八七八年四月二十二日",["taohuawu","shanghai"],"往东 · 桃花坞捐数见于《申报》","iron-mail","letter"),
        pin("上海《申报》","shanghai","上海 · 刊登捐款清单","qing"),
        card("一张清单可以查","ledger","shanghai"),
      ],sources:[lastPlate,appeals,printmakers,newspaper],
    },
    {
      ...base,...river,phase:"aftermath",when:"1878年夏 · 回看河南济源",area:"开封 / 黄河 / 济源",
      heading:"回到河南，看账上的钱怎样接到实地办赈",
      caption:"渡河方向按来函示意 · 未细定渡口或赈局旧址",
      sites:["kaifeng","jiyuan"],
      spoken:[
        say("再回到河南。七月二日，《申报》登出张步洲从济源赈局寄来的信。他写自己一行从开封渡黄河，北岸许多地方已经旱得看不见庄稼。"),
        say("另一封信里，凌砺生写济源山里人家分得很散，办赈的人爬一天山，也查不了几家。这些是去办赈的人留下的见闻。图中那一家后来有没有领到粮、能不能回去种地，凭这些材料还对不上。","memory"),
      ],
      actions:[
        pin(null,"kaifeng","开封 · 来函所说的汴"),
        pin("济源赈局","jiyuan","济源 · 赈局来函","qing"),
        character("张步洲从济源赈局","jiyuan","张步洲","writer","写济源来函","另一封信里"),
        route("从开封渡黄河",["kaifeng","jiyuan"],"向西北 · 开封渡黄河 → 济源","iron-relief","party"),
        card("北岸许多地方","witness","jiyuan"),
        character("凌砺生写济源","jiyuan","凌砺生","writer","入山查赈","图中那一家"),
        card("办赈的人爬一天山","mountains","jiyuan"),
        card("图中那一家","limits","jiyuan"),
      ],sources:[newspaper,relief,firstPlate],
    },
    {
      ...base,...local,phase:"aftermath",when:"1878年 · 伦敦译刊",area:"苏州 / 英国伦敦",
      heading:"木刻画传到了伦敦，农家的姓名仍不在书里",
      caption:"小图只示刊本传播方向 · 不复原跨海航线",
      sites:["taohuawu","london"],insetAtlas:eurasiaInset,
      spoken:[
        say("同一年，这套图传到了英国伦敦。理雅各把旁边的说明译成英文，伦敦的中国饥荒救济基金委员会印出译本，保留版画，也列了捐款的去处。"),
        say("今天把图页、来信和捐款清单摆在一起，能看清消息怎么传、赈济怎么动起来。那户拆屋的人，依然只在画里。","memory"),
        say("下一篇，沿海再往外看，去听一群出海谋生的华工。","transition"),
      ],
      actions:[
        pin(null,"taohuawu","苏州 · 中文册刊地","qing"),
        {type:"journey-inset",cue:"传到了英国伦敦",from:"taohuawu",to:"london",title:"苏州 → 伦敦 · 图册传播",
          expanded:true,traveler:"letter",travelerCount:1,travelMs:4100,
          caption:"两地直线仅示传播方向，海路未复原",
          labels:[{place:"taohuawu",name:"苏州",dx:-7,dy:14,anchor:"end"},{place:"london",name:"伦敦",dx:7,dy:13}]},
        {type:"journey-inset-close",cue:"印出译本"},
        card("印出译本","london","taohuawu","iron-tears-london"),
        card("图页、来信和捐款清单","memory","taohuawu"),
      ],relatedStories:[link("emotion-v4-chinese-exclusion","出海做工的华人")],sources:[edition,context,exclusion],
    },
  ],{eraLabel:"晚清 · 丁戊奇荒与江南义赈",shortLabels:true});
}
