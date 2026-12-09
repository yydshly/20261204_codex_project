import {tangPoetArt} from "./character-art.mjs";
import {arrow,callout,character,episode,focus,link,original,place,say} from "./pre-qin-episode-tools.mjs";

export const baiYuanId = "emotion-sent-bai-yuan";
export const baiYuanTitle = "元稹与白居易 · 展卷如见故人";

const history = ["《旧唐书》卷一百六十六 · 元稹、白居易传","https://zh.wikisource.org/wiki/舊唐書/卷166"];
const yuanNine = ["白居易《与元九书》 · 城南旧游与二十六轴","https://zh.wikisource.org/wiki/與元九書"];
const weizhi = ["白居易《与元微之书》 · 病中手札与庐山草堂","https://zh.wikisource.org/wiki/與元微之書"];
const xiang = ["《陕西通志》卷七十三 · 皇子陂地望","https://zh.wikisource.org/zh-hans/陜西通志_(四庫全書本)/卷073"];
const dazhou = ["《大明一统名胜志·达州》 · 唐通州沿革","https://www.shidianguji.com/book/HY0113/chapter/1kec6ih21fhmy"];
const cottage = ["白居易《草堂记》 · 庐山香炉峰下","https://zh.wikisource.org/wiki/草堂記_(白居易)"];
const preface = ["元稹《白氏长庆集序》 · 会稽编集五十卷","https://zh.wikisource.org/wiki/白氏長慶集序"];
const memorial = ["白居易《祭微之文》 · 初交与洛阳话别","https://zh.wikisource.org/wiki/祭微之文"];
const tomb = ["《唐文粹》卷六十八 · 白居易撰元稹墓志","https://zh.wikisource.org/zh-hans/唐文粹_(四庫全書本)/卷068"];
const study = ["胡云薇《千里宦游成底事，每年风景是他乡》 · 元稹出入宦途","https://ejournal.press.ntu.edu.tw/index.php?act=Article%2Fpdf%2F9369#page=15"];
const dream = ["《全唐诗》卷四五八 · 《梦微之》","https://zh.wikisource.org/wiki/全唐詩/卷458#夢微之"];
const farewell = ["《旧唐书》卷一百六十 · 柳宗元、刘禹锡传","https://zh.wikisource.org/wiki/舊唐書/卷160"];

const loc = (name,...args) => ({...place(name,...args),mapName:name.split(" · ",1)[0]});
const places = {
  changan:loc("长安 · 唐都，今西安",[108.94,34.26],history,"两个校书郎初相交的地方。校书郎负责校订典籍。","right"),
  south:loc("皇子陂 · 长安城南约位",[108.975,34.135],xiang,"书信记二人曾从皇子陂骑马回昭国里。两点只示城南和城内的关系。","left"),
  city:loc("昭国里 · 唐长安城内约位",[108.97,34.224],yuanNine,"据《与元九书》标两人返城的这一站。坊址及道路在本图中不作精确复原。","right"),
  tongzhou:loc("通州 · 唐通州，今四川达州",[107.50,31.21],dazhou,"州治通川，今达州一带。与今北京通州、江苏南通有别。","left"),
  jiangzhou:loc("江州 · 唐江州，今江西九江",[115.99,29.71],yuanNine,"州治浔阳。白居易贬江州司马后在此写信。","right"),
  lushan:loc("庐山 · 香炉峰下草堂约位",[115.968,29.565],cottage,"白居易在庐山香炉峰下营建草堂。图标仅示山地所在。","right"),
  hangzhou:loc("杭州 · 白居易此前任所",[120.164,30.258],preface,"《白氏长庆集序》记白居易罢杭州刺史，元稹在会稽编次诗文。","left"),
  yuezhou:loc("越州会稽 · 今浙江绍兴",[120.578,30.002],preface,"会稽县是唐越州治所所在之一，元稹在此编次白居易的诗文。","right"),
  luoyang:loc("洛阳 · 元、白话别地",[112.47,34.66],memorial,"白居易在祭文中追忆二人在洛阳饮酒话别。","right"),
  ezhou:loc("鄂州 · 唐武昌军治，今武汉武昌",[114.305,30.542],tomb,"此处是唐鄂州的州治所在，与今湖北鄂州市有别。元稹在任上病逝。","right"),
  hongdu:loc("洪渎原 · 唐咸阳墓地约位",[108.818,34.455],tomb,"墓志记次年归葬洪渎原。此点按原地所在约示。","left"),
};

const region = [104.2,27.8,123.8,37.5];
const capital = [108.41,33.87,109.50,34.62];
const middle = [105.1,27.5,120.1,34.3];
const lower = [119.1,29.15,121.7,31.24];
const after = [106.1,28.5,116.8,36.3];
const setting = {
  map:"tang-retreat",mapLayout:"yuan-bai-letters",physical_map:true,characterArt:tangPoetArt,prioritizeCityLabels:true,
  caseContext:"贬谪与故人",
  contextMap:{replaceTerritories:true,territories:{},principal:"tang",region,
    locatorOverview:"长安 · 通州 · 江州 · 会稽",
    references:[{place:"tang",name:"唐",coords:[110.85,32.72],shape:{id:"Tang Dynasty",year:800},color:"#bba17d"}]},
  initialTerritories:["tang"],
  factions:[{id:"bai",name:"白居易",color:"#215f70"},{id:"yuan",name:"元稹",color:"#99492f"}],
  caption:"800年例 · 地名按唐代地望标示",
};
const camera = (part,bounds,start) => ({id:baiYuanId+"-"+part,bounds,start});
const pin = (cue,site,owner,label) => ({type:"city-control",cue,place:site,owner,label});
const bai = (cue,site,detail,until) => ({...character(cue,site,"白居易","editor",detail,until),slot:"bai"});
const yuan = (cue,site,detail,until) => ({...character(cue,site,"元稹","governor",detail,until),slot:"yuan"});
const motion = (cue,path,label,tone,traveler,until) =>
  ({...arrow(cue,path,label,tone,traveler,until),compact:true,priorityLabel:true,travelMs:3600});
const look = (cue,view,tip) => ({...callout(cue,tip),view});
const strip = (cue,step,note) => ({type:"story-strip",cue,step,note});
const step = (name,symbol) => ({name,symbol});
const next = "emotion-early-liu-liu-farewell";
const quote = {text:"君埋泉下泥销骨，我寄人间雪满头。",by:"白居易《梦微之》"};

export function baiYuanEpisode() {
  return episode(places,[
    {
      ...setting,phase:"opening",regionalCamera:camera("capital",region,[110.0,34.1,1.06]),
      when:"唐贞元末 · 两个校书郎",area:"长安 · 今陕西西安",
      heading:"从西域回到长安，两个校书郎在这里相识",
      opening:"上篇留在西域。这一篇镜头回到关中，先在唐都长安找到两个人。",
      sites:["changan"],
      spoken:[
        say("上篇讲到安西、北庭，消息一路传回唐廷。现在把地图拉回关中的长安，往后走十来年。安史之乱早已结束，长安仍是唐朝的都城。","context"),
        say("在这里认识两个人。白居易，字乐天。元稹，字微之。唐德宗贞元末年，两人都在秘书省做校书郎，工作是校订典籍。白居易后来回想，两人就是在那几年定下交情的。","resolution"),
      ],
      actions:[
        pin("关中的长安","changan","tang","长安 · 唐都、两人初交"),
        look("在这里认识两个人",[108.94,34.25,1.42],"长安在关中、渭河南面。两人起初都在京中任职。"),
        bai("白居易，字乐天","changan","乐天 · 校书郎"),
        yuan("元稹，字微之","changan","微之 · 校书郎"),
      ],sources:[history,memorial],
    },
    {
      ...setting,phase:"action",regionalCamera:camera("south-of-capital",capital,[108.91,34.2,1.10]),
      when:"815年春 · 皇子陂到昭国里",area:"长安城南 → 城内",
      heading:"从城南骑马回城，两人一路说着对方的诗文",
      opening:"地图只标城南的皇子陂和城内的昭国里，坊址和古道路均作示意。",
      sites:["south","city"],
      spoken:[
        say("八一五年春，元稹和白居易在长安城南游玩。从皇子陂骑马回城里的昭国里，白居易说，这一路有二十多里，两人轮番说起对方写过的诗和文章。","context"),
        say("他们原本想各拿一份旧作，送给对方一起挑选，以便编成集子。白居易在信里说，还没来得及做，两个人就各自离开了长安。","resolution"),
      ],
      actions:[
        pin("长安城南游玩","south","tang","皇子陂 · 长安城南"),
        pin("城里的昭国里","city","tang","昭国里 · 长安城内"),
        motion("从皇子陂骑马回城里",["south","city"],"向北返城 · 城南到昭国里","envoy","rider"),
        focus("各拿一份旧作","city","book","约好互选旧作","书信记下这场约定。离京前未及完成。"),
      ],sources:[yuanNine,xiang],
    },
    {
      ...setting,phase:"action",regionalCamera:camera("two-posts",region,[112.95,32.1,1.08]),
      when:"815年 · 先后被调离京城",area:"长安 → 通州、江州",
      heading:"一人南下到四川通州，一人东南去江西江州",
      opening:"赭色跟元稹，青色跟白居易。虚线只示任所方向。",
      caption:"800年例 · 两条虚线只示任所方向",
      sites:["changan","tongzhou","jiangzhou"],
      spoken:[
        say("元稹先离开长安，被贬做通州司马。这个通州在今天四川达州一带，从长安往南，到秦岭和大巴山以南。","context"),
        say("几个月后，宰相武元衡遇刺。白居易抢先上书请朝廷追查，执政的人说他越了职。白居易也被贬，做江州司马。他去的是长江边的江州，在今天江西九江一带，从长安走向东南。两个人都到了州里当佐官。","resolution"),
      ],
      actions:[
        pin(null,"changan","tang","长安 · 两人各自离京"),
        motion("被贬做通州司马",["changan","tongzhou"],"向南 · 元稹赴通州","mawei-south","party"),
        pin("四川达州一带","tongzhou","yuan","通州 · 元稹任所"),
        yuan("四川达州一带","tongzhou","通州司马"),
        motion("做江州司马",["changan","jiangzhou"],"向东南 · 白居易赴江州","mawei-north","party"),
        pin("长江边的江州","jiangzhou","bai","江州 · 白居易任所"),
        bai("长江边的江州","jiangzhou","江州司马"),
      ],sources:[history,yuanNine,dazhou,study],
    },
    {
      ...setting,phase:"action",regionalCamera:camera("scrolls",middle,[113.15,30.43,1.04]),
      when:"815年冬 · 白居易写《与元九书》",area:"通州 ← 江州",
      heading:"江州拆开二十六轴旧文，通州江馆却有人题诗",
      opening:"文稿早已留在白居易手里。信的箭头只标江州、通州两端。",
      caption:"写信方向 · 不复原邮路",
      sites:["tongzhou","jiangzhou"],
      storyStrip:{kind:"record",title:"旧文和来信",topFirst:true,
        steps:[step("留下二十六轴","book"),step("江州展卷写信","letter"),step("江馆有人题诗","pen")]},
      spoken:[
        say("到江州后，白居易还有一样东西可以翻看。元稹去通州前，把自己的新旧文稿留给了他，一共二十六轴。白居易说，打开这些卷轴，就好像又见到朋友。冬天，他在江州写下《与元九书》，把自己的近况说给通州的元稹听。","context"),
        say("他还提到元稹来信里的一件小事。元稹到通州时，发现江边馆舍的柱子上，有人题了他的诗。是谁把诗写在那里的，信里没有姓名。一个去四川，一个到江西，诗已经先到了旅人歇脚的地方。","resolution"),
      ],
      actions:[
        pin(null,"tongzhou","yuan","通州 · 元稹"),
        pin(null,"jiangzhou","bai","江州 · 白居易"),
        bai("白居易还有一样东西","jiangzhou","在浔阳展卷读旧文"),
        strip("一共二十六轴",0,"元稹赴通州前留下的新旧文。"),
        strip("写下《与元九书》",1,"白居易想起两人同游城南。"),
        motion("写下《与元九书》",["jiangzhou","tongzhou"],"向西 · 江州寄通州","envoy","letter","他还提到"),
        strip("江边馆舍的柱子上",2,"馆舍柱上有诗，题诗者未具名。"),
        focus("江边馆舍的柱子上","tongzhou","book","江馆柱上的诗","馆舍确址、题诗者姓名均未记。"),
      ],sources:[yuanNine,history],
    },
    {
      ...setting,phase:"action",regionalCamera:camera("letters-return",middle,[113.15,30.43,1.04]),
      when:"江州贬居期间 · 熊孺登带来的信",area:"通州 → 江州 · 庐山",
      heading:"熊孺登带到九江的信里，有元稹病中托付的文稿",
      opening:"通信两端与熊孺登在九江出现的地点分别标示。他的行程没有记载。",
      caption:"通信方向 · 熊孺登行程未详",
      sites:["tongzhou","jiangzhou","lushan"],
      spoken:[
        say("白居易在后来一封信里说，他初到九江时，熊孺登到来，带来了元稹病重时写的手札。元稹把自己的几帙文稿封好，嘱咐万一死了，就交给白居易。送信人的姓名写了下来，信里没有他的走法。","context"),
        say("白居易也把自己的日子写给元稹。长兄带着年幼的弟妹到了江州，一家人相聚。他省着花用，还在庐山盖起一座草堂。隔着几重山水，他先报了家人的平安。","resolution"),
      ],
      actions:[
        pin(null,"tongzhou","yuan","通州 · 元稹"),
        pin(null,"jiangzhou","bai","江州 · 白居易"),
        motion("熊孺登到来",["tongzhou","jiangzhou"],"向东 · 通州来信","envoy","letter","送信人的姓名"),
        character("熊孺登到来","jiangzhou","熊孺登","relative","送来病中手札","白居易也把"),
        focus("几帙文稿封好","jiangzhou","letter","病中手札与封存的文稿","《与元微之书》转述元稹的临病嘱托。","envoy"),
        bai("白居易也把","jiangzhou","给元稹报平安"),
        pin("在庐山盖起一座草堂","lushan","bai","庐山 · 草堂所在"),
        look("在庐山盖起一座草堂",[115.92,29.63,1.8],"江州城在北，庐山在南。草堂只标所在山地。"),
      ],sources:[weizhi,cottage],
    },
    {
      ...setting,phase:"action",regionalCamera:camera("two-zhejiang-cities",lower,[120.36,30.13,1.12]),
      when:"824年 · 钱塘江两岸的故友",area:"杭州 · 越州会稽",
      heading:"元稹在会稽，把白居易的诗文编成五十卷",
      opening:"钱塘江两侧标出杭州和越州会稽。《白氏长庆集序》记下编集的地点和卷数。",
      caption:"杭州、越州关系 · 文稿运送经过未详",
      sites:["hangzhou","yuezhou"],
      storyStrip:{kind:"record",title:"《白氏长庆集》怎么留下来",topFirst:true,
        steps:[step("白居易离杭","pass"),step("元稹在会稽编次","book"),step("编成五十卷","pen")]},
      spoken:[
        say("又过了几年，地图转到钱塘江边。八二四年，白居易卸下杭州刺史的职务。元稹在江东南面的越州任职，州治在会稽，就是今天绍兴一带。","context"),
        say("这一回，轮到元稹整理白居易的作品。他在会稽收集、编排，写了一篇序，编成《白氏长庆集》五十卷。长安城南那次，两个朋友没能一起挑选诗文。这一回，元稹在会稽把编集做成了。","resolution"),
      ],
      actions:[
        pin("卸下杭州刺史","hangzhou","bai","杭州 · 白居易此前任所"),
        bai("卸下杭州刺史","hangzhou","罢杭州刺史","州治在会稽"),
        strip("卸下杭州刺史",0,"元稹在序里交代编集时两人的任所。"),
        pin("州治在会稽","yuezhou","yuan","越州会稽 · 元稹在此编集"),
        yuan("越州任职","yuezhou","在任上编集"),
        strip("他在会稽收集、编排",1,"据元稹自序，收集诗文后编次。"),
        strip("《白氏长庆集》五十卷",2,"五十卷见元稹所写文集序。"),
      ],sources:[preface,history,study],
    },
    {
      ...setting,phase:"action",regionalCamera:camera("luoyang-farewell",after,[111.97,32.9,1.08]),
      when:"洛阳话别 · 831年元稹病逝",area:"洛阳 · 鄂州 · 咸阳洪渎原",
      heading:"故人从洛阳分别。后来，白居易替元稹写了墓志",
      opening:"洛阳标祭文回忆的地点，鄂州和洪渎原则标归葬两端。",
      caption:"归葬方向 · 道路无确证",
      sites:["luoyang","ezhou","hongdu"],
      spoken:[
        say("往后他们在洛阳喝过一次酒。分别时，白居易写诗问元稹，怎么知道下次还见不见得到。这一幕，后来被他写进给朋友的祭文。","context"),
        say("元稹后来去武昌军任职。八三一年，他在鄂州病逝。这个鄂州的州治在今天武汉武昌一带。第二年，元稹归葬关中的咸阳洪渎原。写墓志、交代他这一生的人，是白居易。","resolution"),
      ],
      actions:[
        pin("在洛阳喝过一次酒","luoyang","tang","洛阳 · 两人饮酒话别"),
        bai("在洛阳喝过一次酒","luoyang","在洛阳话别","元稹后来"),
        yuan("分别时","luoyang","与白居易话别","元稹后来"),
        pin("在鄂州病逝","ezhou","yuan","鄂州 · 元稹病逝处"),
        yuan("在鄂州病逝","ezhou","武昌军任上病逝","第二年"),
        motion("归葬关中的",["ezhou","hongdu"],"向西北 · 鄂州至咸阳","mawei-south","party"),
        pin("咸阳洪渎原","hongdu","yuan","洪渎原 · 元稹归葬约位"),
        focus("写墓志","hongdu","book","白居易撰元稹墓志","墓志记录了元稹的任职、病逝和归葬。"),
      ],sources:[history,memorial,tomb],
    },
    {
      ...setting,phase:"aftermath",regionalCamera:camera("dream",after,[111.0,34.7,1.13]),
      when:"元稹去世后 · 《梦微之》",area:"洛阳 · 咸阳洪渎原",
      heading:"旧人已经归葬，只剩诗还念得出他的名字",
      opening:"洪渎原取墓志所记约位。《梦微之》写下的是白居易的梦和醒后的牵念。",
      sites:["luoyang","hongdu"],
      spoken:[
        say("给元稹写完祭文、墓志以后，白居易仍然写诗想他。多年后，他在《梦微之》里说，夜里梦到两人牵手说话，早上醒来看着枕巾落泪。诗中算来，故人已埋下八个秋天。","resolution"),
        say(quote.text,"quote"),
        say("元稹留给他的卷轴，让人在纸上见到故友。白居易又用墓志和诗，把元稹留给了后来的人。","memory"),
      ],
      quote,
      actions:[
        pin(null,"hongdu","yuan","洪渎原 · 元稹归葬约位"),
        pin(null,"luoyang","bai","洛阳 · 白居易晚年生活地"),
        bai("白居易仍然写诗想他","luoyang","晚年追忆微之"),
        original(quote,"元稹留给他的卷轴"),
      ],sources:[dream,memorial,tomb,history],
    },
    {
      ...setting,phase:"aftermath",regionalCamera:camera("next-friends",region,[111.42,33.64,1.03]),
      when:"接着回看815年 · 从元白到柳刘",area:"从洛阳回看长安",
      heading:"同在离京那一年，另一对朋友在为一位老母亲打算",
      opening:"画面由洛阳转回长安。下一篇从柳宗元和刘禹锡被重贬讲起。",
      sites:["luoyang","changan"],
      spoken:[
        say("这段故事从长安的公署讲起，走到又一封信、又一本书，最后落在一首悼念旧友的诗上。接下来把时间拨回两人被贬的八一五年。","memory"),
        say("那一年，柳宗元和刘禹锡也从长安远赴外州。柳宗元担心刘禹锡难以带上年迈的母亲，想把自己的任所与他交换。下一站，我们先看他们被派去了哪里。","memory"),
      ],
      actions:[
        pin(null,"luoyang","bai","洛阳 · 前一幕的故友"),
        pin("从长安远赴外州","changan","tang","长安 · 柳宗元与刘禹锡离京"),
        look("从长安远赴外州",[108.95,34.26,1.22],"时间拨回815年，两段交情在同一时代。"),
      ],
      relatedStories:[link(next,"柳宗元惦记刘禹锡的母亲")],sources:[history,farewell,memorial],
    },
  ],{eraLabel:"唐 · 贞元至开成",shortLabels:true});
}
