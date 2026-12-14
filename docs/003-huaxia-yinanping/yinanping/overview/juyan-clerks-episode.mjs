import {callout,episode,focus,link,original,place as storyPlace,point,say} from "./pre-qin-episode-tools.mjs";

export const juyanClerksId = "emotion-sent-juyan-clerks";
export const juyanClerksTitle = "去敦煌屯戍前 · 元托友人买鞋";

const frontier = ["杨芳《居延塞与汉代河西经略》","https://www.cssn.cn/lsx/lsx_zgs/202504/t20250407_5867123.shtml"];
const survey = ["《居延汉代烽燧、城邑遗址等调查记》· A8破城子","https://yohey.w.waseda.jp/wp-content/uploads/2024/04/shizhao2007033.pdf#page=15"];
const ration = ["史语所历史文物陈列馆 · 第廿三部卒十二月廪名","https://museum.sinica.edu.tw/collection/20/item/1029/"];
const registration = ["史语所历史文物陈列馆 · 戍卒资料登记簿","https://museum.sinica.edu.tw/collection/20/item/1003/"];
const clothing = ["史语所历史文物陈列馆 · 戍卒庆贤衣装封检","https://museum.sinica.edu.tw/collection/20/item/35/"];
const sickness = ["金仕起《出土古代医疗相关文本的书写与编次》","https://history.nccu.edu.tw/upload/24/publication_file/393/55學報檔金仕起出土古代醫療相關文本的書寫與編次.pdf#page=59"];
const huaiyang = ["周口市人民政府 ·《探寻汉朝远征边塞的淮阳戍卒》","https://www.zhoukou.gov.cn/page_pc/zjzk/zkyx/zkwh/articlec774d170223c48f1aefc275c629d6c03.html"];
const station = ["清华大学出土文献研究与保护中心 ·《悬泉汉简（肆）》","https://www.ctwx.tsinghua.edu.cn/info/1011/3184.htm"];
const expenses = ["甘肃文旅 ·《悬泉置：驿站小人物与历史大事件》","https://www.gswbj.gov.cn/a/2019/11/01/3487.html"];
const silk = ["甘肃简牍博物馆 ·《元致子方书》及释文","https://www.gswbj.gov.cn/a/2022/04/08/13205.html"];
const collection = ["甘肃省社会科学界联合会 · 甘肃简牍博物馆","https://www.gsskl.gov.cn/show/id/3340.html"];
const han = ["《汉书·傅常郑甘陈段传》","https://zh.wikisource.org/wiki/漢書/卷070"];

const place = (name,...detail) => ({...storyPlace(name,...detail),mapName:name.split(" · ",1)[0]});
const places = {
  changan:place("长安 · 今西安一带",[108.88,34.34],han,"西汉都城。此处是上篇司马迁的朝廷背景，也是下篇评议陈汤出兵的地点。"),
  zhangye:place("张掖 · 今张掖一带",[100.46,38.93],frontier,"以今张掖一带认河西走廊。黑河从河西走廊向北进入额济纳河下游。"),
  juyan:place("居延 · 今额济纳河下游",[101.10,41.90],frontier,"居延是一带边防区域，木简出土于多处汉代遗址。这里给地域定位，具体文书另标出土地。"),
  fort:{...place("破城子 · 甲渠候官遗址",[100.949,41.793],survey,"实测坐标取A8破城子遗址。二十二人领粮名册和庆贤衣装木签都出土于此。"),precision:"site"},
  dunhuang:place("敦煌 · 今敦煌一带",[94.66,40.14],station,"帛信说元快到敦煌屯戍，未记具体戍所。点位按敦煌地域示意。","left"),
  xuanquan:{...place("悬泉置 · 敦煌以东的汉代驿站",[95.329,40.265],station,"考古发掘出的驿站遗址，是接待账簿和《元致子方书》的出土地，写信地点未详。"),precision:"site"},
  huaiyang:place("淮阳 · 今河南周口淮阳一带",[114.89,33.73],huaiyang,"衣装木签记庆贤籍贯为淮阳。地图标籍贯的大致位置，未指认他家或从这里起行。","left"),
  lanzhou:place("兰州 · 甘肃简牍博物馆所在城市",[103.76,36.074],collection,"甘肃简牍博物馆位于兰州七里河，收藏《元致子方书》。地图用城区方位表示馆方所在。"),
  west:place("西域深处 · 陈汤篇方向",[81.6,43.7],han,"只示西域以西的大方向。箭头不把此点当作康居国都、战场或报信起点。","left"),
};

const backdrop = {map:"hexi",mapLayout:"juyan-documents"};
const caption = "疆域参照前50年 · 西汉与北方";
const hexi = [90.8,33.5,109.7,46.8];
const juyan = [96.25,38.7,104.5,45.3];
const dunhuang = [92.8,37.25,101.1,44.2];
const camera = (id,bounds,start) => ({id:juyanClerksId+"-"+id,bounds,start});
const view = (cue,guidance,target) => ({...callout(cue,guidance),view:target});
const bearing = (cue,from,to,label,tone="geography",traveler,until) => ({
  type:"bearing",cue,paths:[[from,to]],direction:label,tone,traveler,until,
  approximate:true,arrow:true,compact:true,travelMs:3800,
});
const documentMark = (cue,place,symbol,label,until) => ({type:"evidence",cue,place,symbol,label,until,pin:"below"});
const clear = cue => ({type:"focus-clear",cue});
const letterRows = [
  {name:"元",event:"写信请朋友代买",symbol:"letter"},
  {name:"子方",event:"收信人 · 被托买鞋",symbol:"shoe"},
  {name:"吏员",event:"拟托先到者捎带",symbol:"person"},
];

export function juyanClerksEpisode(quote) {
  return episode(places,[
    {
      ...backdrop,phase:"opening",regionalCamera:camera("places",[89.5,29.3,116.7,50.5],[102.85,38.75,1]),
      heading:"居延在河西北面，悬泉置在敦煌东面",
      when:"西汉前1世纪 · 两处边地文书",area:"长安 → 河西走廊 → 居延与悬泉置",
      caption,sites:["changan","zhangye","juyan","xuanquan","dunhuang"],
      opening:"从长安向西进入河西走廊，再分清居延的边防遗址和敦煌东边的驿站。",
      spoken:[
        say("上一站，我们跟着司马迁从长安读《史记》。现在把地图向西移，沿着河西走廊，去看那些没有单独写进史书的戍卒。","context"),
        say("这一幅用前五十年的疆域作参照。西汉沿河西往西设郡，北边还有匈奴。从张掖沿黑河向北，到了今天额济纳河下游，就是汉代的居延一带。这里留下了边防营垒和士卒的簿册。"),
        say("再往西看到敦煌。敦煌东边的悬泉置，是汉代接待过路人员的驿站。居延留下领粮名册，悬泉置留下托买鞋的私信。两件事要分开看。","question"),
      ],
      actions:[
        point("从长安读《史记》","changan"),
        view("把地图向西移","从长安向西北看西汉经营的河西走廊，匈奴在北面。",[103.0,38.6,1.05]),
        point("从张掖沿黑河向北","zhangye"),
        bearing("从张掖沿黑河向北","zhangye","juyan","沿黑河向北 · 居延","envoy"),
        point("汉代的居延一带","juyan"),
        focus("汉代的居延一带","juyan","fort","居延 · 今额济纳河下游","西汉在这里设塞，底图疆界为区域示意","geography"),
        callout("汉代的居延一带","从张掖沿黑河下游向北，到西汉设置居延塞的地方。底图疆界仅供分辨大势。"),
        clear("再往西看到敦煌"),
        view("再往西看到敦煌","视线转向走廊西端。悬泉置在敦煌东边。",[99.35,40.2,1.09]),
        point("再往西看到敦煌","dunhuang"),
        point("敦煌东边的悬泉置","xuanquan"),
        focus("汉代接待过路人员的驿站","xuanquan","house","悬泉置 · 敦煌以东","河西走廊上的驿站，与居延边防遗址是两处地方","geography"),
        callout("居延留下领粮名册","居延　戍卒口粮名册\n悬泉置　军吏元的私信"),
      ],
      sources:[frontier,ration,station,silk],
    },
    {
      ...backdrop,phase:"action",regionalCamera:camera("ration",juyan,[100.9,41.16,1.05]),
      heading:"第廿三部，十二月有二十二个名字",
      when:"汉代 · 居延戍卒口粮名册",area:"居延边防 → 破城子出土地",
      caption:"西汉边防遗址 · 破城子",sites:["fort","juyan"],
      opening:"放大居延的破城子遗址。这里出土的木简让我们看见，一份口粮账怎样写到每个人。",
      spoken:[
        say("先回居延。破城子是这里一处汉代边防遗址。一支木简在这里出土，是第二十三部十二月申领口粮的名册。","context"),
        say("册上写的是哪个烽燧、什么身份、叫什么名字。烽燧是看守和传递警讯的地方。这份册子里，一共列了二十二名戍卒。每个光点对应册上的一个名字。"),
        say("同一遗址还出土了另一组登记簿，写名字、籍贯和年纪。一份册子让经办的人知道口粮该发给谁。另一份还能让我们读到他们从哪里来。","resolution"),
      ],
      actions:[
        point("破城子是这里一处","fort"),
        documentMark("申领口粮的名册","fort","tablet","出土木简 · 口粮名册","一共列了二十二名戍卒"),
        focus("册上写的是哪个烽燧","fort","fort","申请口粮时怎么记","先写烽燧，再写身份和姓名","ink"),
        clear("一共列了二十二名戍卒"),
        {type:"tally",cue:"一共列了二十二名戍卒",place:"fort",total:22,count:22,label:"十二月 · 口粮名册"},
        callout("一共列了二十二名戍卒","破城子出土的一份十二月口粮名册，列了22名戍卒。"),
        {type:"tally-clear",cue:"另一组登记簿"},
        focus("写名字、籍贯和年纪","fort","book","另一份簿册 · 登记戍卒资料","姓名、籍贯和年龄，与口粮名册是两件文书","memory"),
        callout("另一份还能让我们读到","两份文书分别记录口粮申领和人员资料。"),
      ],
      sources:[ration,registration,survey],
    },
    {
      ...backdrop,phase:"action",regionalCamera:camera("clothes",[94.9,29,119.9,46.8],[102.3,40.3,1.05]),
      heading:"有人从淮阳来，有人病了还没有好",
      when:"汉代 · 衣装木签与病情记录",area:"淮阳籍贯 → 居延出土地",
      caption:"破城子为西汉边防遗址 · 行路未详",sites:["huaiyang","fort","juyan"],
      opening:"从一块封衣物的木签认出庆贤，再用另一件木简读一位病卒的名字。",
      spoken:[
        say("再读破城子的一块木签。这块签封在袋口，记着一个叫庆贤的戍卒。他的籍贯是淮阳，在今天河南周口一带。地图两端是籍贯和木签出土地，沿途怎么走没有留下记录。","context"),
        say("袋子里有什么？写在木签上：有庆贤私人的衣物，也有公家发给他的。衣服装进袋，用绳和封泥封住，袋口的木签还留着他的名字。"),
        say("居延的病情记录里，又能认出一个叫尚武的戍卒。木简记他头痛，又有寒热，落笔时还没好。至于庆贤后来去了哪里、尚武什么时候病好，现有这几件文书都没有交代。","resolution"),
      ],
      actions:[
        point("破城子的一块木签","fort"),
        focus("叫庆贤的戍卒","fort","garment","庆贤 · 衣物封签上的戍卒","木签出土于破城子，馆藏号8.2","memory"),
        point("他的籍贯是淮阳","huaiyang"),
        view("他的籍贯是淮阳","从居延出土地向东南看，庆贤的籍贯是淮阳。",[112.9,33.9,1.02]),
        focus("他的籍贯是淮阳","huaiyang","person","庆贤的籍贯 · 淮阳","今河南周口淮阳一带，行路未详","memory"),
        callout("地图两端是籍贯和木签出土地","庆贤　籍贯淮阳。木签出土于居延破城子，行路未详。"),
        view("袋子里有什么","回到木签出土地，看庆贤私人的衣物和公家发的衣物。",[101.25,40.95,1.06]),
        documentMark("有庆贤私人的衣物","fort","garment","衣装木签 · 私衣与公发衣物","叫尚武的戍卒"),
        callout("袋口的木签还留着他的名字","袋里有两类衣物。封签留下了戍卒庆贤的名字。"),
        focus("叫尚武的戍卒","juyan","medical","尚武 · 居延病情记录上的戍卒","另一件文书。写到头痛、寒热，记载时未痊愈","blocked"),
        callout("落笔时还没好","病情记录　尚武头痛、寒热，记载时尚未痊愈。"),
      ],
      sources:[clothing,sickness,huaiyang,survey,frontier],
    },
    {
      ...backdrop,phase:"action",regionalCamera:camera("post",hexi,[98.5,39.65,1.05]),
      heading:"常惠的部属经过驿站，有人记下这顿饭",
      when:"前61年 · 悬泉置接待账簿明确纪年",area:"河西走廊西段 → 敦煌以东的悬泉置",
      caption:"前61年有纪年的是接待账簿",sites:["zhangye","xuanquan","dunhuang"],
      opening:"从居延转向河西走廊上的驿站。前61年，悬泉置的经办人接待了长罗侯常惠的部属。",
      spoken:[
        say("把图转回河西走廊。敦煌东边的悬泉置，管着过路人员的接待。前六十一年，也就是木简写的元康五年，有一行人沿河西往西，经过这里。","context"),
        say("他们是长罗侯常惠的部属。常惠就是先前随苏武出使、夜里去见汉使的那个人。驿站的管事叫弘，安排接待。米、粟、肉和酒用了多少，驿站把这些开销一笔笔写在木简上。"),
        say("这本公家的账簿写了年份。后来要看的那封买鞋信，同样出土在悬泉置，写在哪一年却还不能确定。","resolution"),
      ],
      actions:[
        point("敦煌东边的悬泉置","xuanquan"),
        bearing("有一行人沿河西往西，经过这里","zhangye","xuanquan","沿河西走廊 · 向西","envoy","party","驿站的管事叫弘"),
        view("有一行人沿河西往西，经过这里","沿走廊向西，把视线落到悬泉置。虚线仅示向西经过的方向。",[97.1,39.8,1.06]),
        focus("长罗侯常惠的部属","xuanquan","staff","常惠 · 汉使，封长罗侯","他曾与苏武同被扣留，返汉后再次出使","envoy"),
        focus("驿站的管事叫弘","xuanquan","official","弘 · 悬泉置的管事","负责安排接待，账簿留下了开销","ink"),
        documentMark("米、粟、肉和酒","xuanquan","bowl","开支入册 · 米、粟、肉、酒","这本公家的账簿写了年份"),
        callout("这本公家的账簿写了年份","前61年　是常惠部属经过驿站的记账年份。买鞋信未定年。"),
      ],
      sources:[expenses,station,han,silk],
    },
    {
      ...backdrop,phase:"action",regionalCamera:camera("shoes",dunhuang,[95.55,39.99,1.12]),
      heading:"写信的人叫元，鞋要厚，得能走远路",
      when:"西汉晚期可能性较大 · 帛信确切年代未详",area:"悬泉置出土地／元要去的敦煌",
      caption:"帛信出土地可定位 · 投递路线未详",sites:["xuanquan","dunhuang"],
      opening:"元托子方买鞋。地图只标帛信出土地和信中写明的屯戍去向。",
      spoken:[
        say("换一件出土物。军吏元把信写在绢帛上，写给朋友子方。信里说，他就要去敦煌屯戍，可手头没有合适的鞋。","context"),
        say("他要子方帮忙买一双皮鞋，长一尺二寸，鞋要厚实，能走远路。要是买到，就托先到敦煌的吏员捎来。钱也可以找机会捎过去。"),
        say("信里不光托办事，他还叮嘱朋友，天热了，要照顾衣食和身体。"),
        say(quote.text,"quote"),
        say("这样一封认真叮嘱的信，今天还能读到。两个人当时各在哪里，鞋有没有送到，帛信里没有答案。","resolution"),
      ],
      actions:[
        point("军吏元把信写在绢帛上","xuanquan"),
        focus("军吏元把信写在绢帛上","xuanquan","letter","《元致子方书》 · 写信人是军吏元","地标只表示帛信出土地，写信处未详","memory"),
        point("他就要去敦煌屯戍","dunhuang"),
        callout("他就要去敦煌屯戍","敦煌　信中写明的屯戍去向。悬泉置　帛信后来出土地。"),
        focus("买一双皮鞋","xuanquan","shoe","元托子方买一双鞋","一尺二寸、厚实、可以步行 · 图标仅示意","ink"),
        clear("托先到敦煌的吏员捎来"),
        callout("托先到敦煌的吏员捎来","元写信托子方买鞋，再请先到敦煌的吏员捎带。"),
        original(quote,"这样一封认真叮嘱的信"),
        callout("鞋有没有送到","信里留下了托付。写信处、收信处和送没送到，都未留下确切记录。"),
      ],
      sources:[silk,station],
    },
    {
      ...backdrop,phase:"aftermath",regionalCamera:camera("letter",dunhuang,[95.65,39.99,1.18]),
      heading:"谁替谁跑一趟，谁盼着一封回信",
      when:"西汉晚期可能性较大 · 同一封帛信",area:"悬泉置出土地 · 书信涉及的人",
      caption:"人物关系示意 · 不按推测落点",sites:["xuanquan","dunhuang"],
      opening:"从买鞋再读两行。除了军吏，还有替朋友联络的人。",
      spoken:[
        say("写信的人叫元。元想托朋友子方买鞋。要把东西捎到敦煌，还得看有没有先到的吏员顺路。信里写出了他想怎样把事办成。","context"),
        say("他还托子方去找一个叫次孺的人，请他回信。要是次孺不在，就见他的妻子容君，请她转来回音。"),
        say("鞋送到了吗？朋友后来有没有回信？现有这张帛书，只留下元托人照应这些事的话。至于后来过得怎样，我们还不知道。","resolution"),
      ],
      actions:[
        point("写信的人叫元","xuanquan"),
        {type:"person-chain",cue:"写信的人叫元",place:"xuanquan",rows:letterRows,active:0},
        {type:"person-chain",cue:"元想托朋友子方买鞋",place:"xuanquan",rows:letterRows,active:1},
        {type:"person-chain",cue:"有没有先到的吏员顺路",place:"xuanquan",rows:letterRows,active:2},
        callout("有没有先到的吏员顺路","元请子方买鞋，再托先到敦煌的吏员捎来。地图只标帛信出土地。"),
        focus("找一个叫次孺的人","xuanquan","letter","另一件托付 · 请次孺回信","次孺和子方的所在均未定，图示只指帛信出土地","ink"),
        focus("他的妻子容君","xuanquan","resident","容君 · 次孺的妻子","次孺不在，元便托请她帮忙传回音","memory"),
        callout("鞋送到了吗","元的托付留在信里。鞋是否送到、后来是否收到回信，现有记录未载。"),
      ],
      sources:[silk,station],
    },
    {
      map:"today",mapLayout:"juyan-documents",phase:"aftermath",regionalCamera:camera("legacy",[78.3,28.1,115.2,49.7],[98.5,38.9,1.02]),
      next_map:"hexi",cutCue:"把时间放回前三十六年",afterCaption:"前50年疆域参照 · 下篇前36年",
      heading:"木简留在边塞，帛书后来进了博物馆",
      when:"今天的出土地与馆藏 → 下篇前36年",area:"居延、敦煌、兰州 → 西域与长安",
      caption:"今日寻迹 · 文书出土地与馆藏地",sites:["fort","xuanquan","lanzhou","changan"],
      opening:"先分清两处出土地和帛书的今日馆藏地。下一篇再看一份从西域送往长安的战报。",
      spoken:[
        say("今天回到地图上，居延的木简是在额济纳河流域的边防遗址陆续发现的。买鞋的帛书在一九九零年从敦煌悬泉置出土，如今由兰州的甘肃简牍博物馆收藏。","memory"),
        say("这些木简和帛书里，有守边人申领的口粮，有生病时留下的记载，也有托朋友办的小事。把时间放回前三十六年。下一篇讲陈汤、甘延寿从西域出兵，战报后来送回长安，朝廷又怎样评议。","question"),
      ],
      actions:[
        point("额济纳河流域的边防遗址","fort"),
        point("从敦煌悬泉置出土","xuanquan"),
        point("兰州的甘肃简牍博物馆","lanzhou"),
        focus("兰州的甘肃简牍博物馆","lanzhou","book","甘肃简牍博物馆 · 收藏《元致子方书》","这里标现今馆藏地，出土地在敦煌悬泉置","memory"),
        callout("兰州的甘肃简牍博物馆","两个出土地　居延边防遗址、敦煌悬泉置。帛信现藏兰州。"),
        clear("把时间放回前三十六年"),
        view("把时间放回前三十六年","从河西把视线向西拉远。下一篇再从西域战报回看长安。",[97.0,39.4,1]),
        point("战报后来送回长安","changan"),
        bearing("战报后来送回长安","west","changan","西域战报 · 向东送抵长安","dispatch","letter"),
        callout("朝廷又怎样评议","下一篇　陈汤出兵之后，长安朝廷怎样评议他的功劳。"),
      ],
      relatedStories:[link("emotion-hero-chen-tang","陈汤 · 战报送到了长安")],
      sources:[frontier,station,silk,collection,han],
    },
  ],{eraLabel:"西汉",shortLabels:true});
}
