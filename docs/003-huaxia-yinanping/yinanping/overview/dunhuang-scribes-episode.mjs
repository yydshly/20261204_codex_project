import {jianzhenCharacterArt} from "./character-art.mjs";
import {eurasiaInset} from "./eurasia-inset.mjs";
import {arrow,callout,character,episode,focus,link,original,place,say} from "./pre-qin-episode-tools.mjs";

export const dunhuangScribesId = "emotion-folk-dunhuang-scribes";
export const dunhuangScribesTitle = "卷尾有人写下十九岁";

const mogao = ["敦煌研究院 · 莫高窟第61窟、西壁与供养人题记","https://www.dha.ac.cn/info/1425/3588.htm"];
const painting = ["故宫博物院《佛画与功德》 · 供养人、画工和书手的分工","https://www.dpm.org.cn/Uploads/File/pdf/be/d7/8f/bed78f6de054b5a5028b6c812efe6f26.pdf#page=1"];
const painter = ["《故宫学刊》 · 敦煌文书 S.3929 的董保德记载","https://img.dpm.org.cn/Uploads/File/2020/02/19/u5e4ce69783e4f.pdf#page=22"];
const nlc = ["中国国家图书馆 · 《佛名经》卷十三与三件经目","https://www.nlc.cn/nmcb/ztzl/2023sdfxz/dunhuang/20230113_214625.shtml"];
const restore = ["中国国家图书馆《文津流觞》 · BD14129 卷内道真发愿文","https://www.nlc.cn/migrated/www.nlc.cn/newhxjy/wjsy/wjls/wjqcsy/wjd75q/dhwx/202110/P020211019590635378152.pdf#page=5"];
const inventory = ["敦煌研究院数字藏经洞 · 三界寺经目，敦研345","https://cave17.e-dunhuang.com/item/CHN.DHA.Dy@345@WX.Chs.html"];
const catalogues = ["《敦煌三界寺研究》 · 经目整理及方广锠、施萍婷不同的判读","https://ygx.sxu.edu.cn/db/%E5%AD%A6%E4%BD%8D/Y2526813.pdf#page=45"];
const storytelling = ["朱凤玉《论讲唱活动在敦煌佛教寺院的传播》 · 三界寺写本","https://nhuwebfile.nhu.edu.tw/UploadedFiles/2023/3/27c3226d-cab8-41d3-8195-c7a0fe30902a.pdf#page=23"];
const mulian = ["敦煌研究院数字藏经洞 · 《目连缘起》P.2193，法国国家图书馆藏","https://cave17.e-dunhuang.com/item/FRA.BNF.Pel@2193@WX.Chs.html"];
const search = ["中国社会科学网《敦煌藏经洞之谜发覆》 · 三界寺向各寺访经","https://www.cssn.cn/dkzgxp/zgxp_zgshkx/2021nd3q/202208/t20220822_5479770.shtml"];
const discovery = ["中国国家图书馆《敦煌遗书》 · 1900年发现与文献收藏","https://www.nlc.cn/nmcb/gcjpdz/dhys/index.htm"];
const beijingArchive = ["中国国家图书馆《中国古籍保护网》 · 敦煌遗书1910年解京","https://www.nlc.cn/pcab/zx/xw/20200416_191121.shtml"];
const dispersed = ["国际敦煌项目 · 藏经洞遗存的分散与数字化","https://idp.bl.uk/about/history-of-the-idp/"];
const idp = ["国际敦煌项目通讯 · 英藏 S.3624 经目及编号","https://idp.bl.uk/wp-content/uploads/2023/08/IDPNews27.pdf#page=7"];
const cave = ["国际敦煌项目 · 藏经洞封存问题与道真原始写本","https://idp.bl.uk/discover/learning/dunhuang/dunhuang-articles/cave-17-the-library-cave/the-mysteries-of-cave-17/"];
const jianzhou = ["《资治通鉴》卷二八五 · 闽建州的战事","https://zh.wikisource.org/zh-hant/資治通鑒_(胡三省音注)/卷285"];
const quote = {text:"沙门道真修此经，年十九。",by:"中国国家图书馆公布的道真修经题记节录"};
const next = "guard-five-jianzhou-945";

const loc = (name,coords,source,description,labelSide,precision="region") =>
  ({...place(name,coords,source,description,labelSide),mapName:name.split(" · ",1)[0],precision});
const places = {
  shazhou:loc("沙州 · 今甘肃敦煌",[94.66,40.14],mogao,"五代时曹氏归义军所治。地图用敦煌一带标示沙州。","left"),
  mogao:loc("莫高窟 · 第61窟的壁画",[94.803,40.042],mogao,"此处用遗址群坐标，第一幕所说《五台山图》和供养人题记在第61窟。","right","site"),
  sanjie:loc("三界寺 · 莫高窟一带",[94.803,40.042],storytelling,"与莫高窟有关。这里借遗址群标活动范围，不标寺内经房的确切位置。","right"),
  libraryCave:loc("莫高窟第17窟 · 藏经洞",[94.803,40.042],discovery,"与第61窟分别编号。1900年重新发现的藏经洞是第17窟。","right","site"),
  dunhuang:loc("敦煌 · 敦煌研究院",[94.81,40.05],inventory,"现藏敦研345《三界寺藏内经论目录》。这里以敦煌莫高窟所在地区标示收藏机构。","right"),
  beijing:loc("北京 · 中国国家图书馆",[116.32,39.94],nlc,"现藏《佛名经》卷十三和《见一切入藏目录》。","left","site"),
  london:loc("伦敦 · 英国国家图书馆",[-.128,51.53],idp,"现藏 S.3624《三界寺见一切入藏目录》。","left","site"),
  paris:loc("巴黎 · 法国国家图书馆",[2.35,48.86],mulian,"现藏 P.2193《目连缘起》，图点取巴黎城市位置。","left"),
  jianzhou:loc("建州 · 今福建建瓯一带",[118.30,27.02],jianzhou,"下一篇的事件地点。945年闽王王延政守建州。","left"),
};

const local = [94.40,39.83,95.00,40.39];
const china = [84,28,123,47];
const nextStory = [89,22,123,44];
const base = {
  map:"five-dynasties",mapLayout:"dunhuang-scribes",caseContext:"敦煌 · 从落款到目录",
  physical_map:true,prioritizeCityLabels:true,characterArt:jianzhenCharacterArt,
};
const current = {...base,map:"today"};
const camera = (part,bounds,start,locatorOverview) => ({
  regionalCamera:{id:dunhuangScribesId+"-"+part,bounds,start},
  contextMap:{replaceTerritories:true,territories:{},region:bounds,references:[],locatorOverview},
});
const pin = (cue,site,label,owner="scribe") => ({type:"city-control",cue,place:site,owner,label});
const person = (cue,site,name,role,detail,until) =>
  ({...character(cue,site,name,role,detail,until),slot:name});
const step = (name,symbol) => ({name,symbol});
const strip = (cue,step,note) => ({type:"story-strip",cue,step,note});
const card = (title,steps) => ({kind:"record",title,steps,topFirst:true,minWidth:196});
const atlas = (cue,to,title) => ({type:"journey-inset",cue,from:"dunhuang",to,title,
  caption:"收藏地示意 · 底图 Natural Earth",connect:false});

export function dunhuangScribesEpisode() {
  return episode(places,[
    {
      ...base,...camera("from-the-wall",local,[94.696,40.113,1],"沙州 · 敦煌莫高窟"),
      phase:"opening",when:"五代 · 沙州归义军",area:"敦煌 · 莫高窟",
      heading:"《五台山图》留在墙上，谁把图画出来、把名字写上去",
      opening:"承接曹氏在莫高窟造窟。近景用遗址群定位，再循题记辨人。",caption:"敦煌 · 莫高窟遗址群",
      sites:["shazhou","mogao"],
      storyStrip:card("造窟作画，谁做什么",[step("供养人","person"),step("画工","brush"),step("书手","pen")]),
      spoken:[
        say("上一站，我们在莫高窟第六十一窟看了《五台山图》。地图留在河西走廊西端的沙州，也就是敦煌。墙上画着山路和寺院，窟里还写下了一些供养人的名字。","context"),
        say("供养人出资造窟或作画。画工负责画，书手把发愿的话和名号写上去。同一幅画可能经过几双手。从题记能读出他们的分工，具体画手的名字却常常找不到。","resolution"),
      ],
      actions:[
        pin(null,"shazhou","沙州 · 敦煌"),
        pin("莫高窟第六十一窟","mogao","莫高窟 · 第61窟"),
        strip("供养人出资",0,"出资、供养，留下名号。"),
        strip("画工负责画",1,"画工绘制图像。"),
        strip("书手把发愿的话",2,"书手写下发愿文。"),
      ],sources:[mogao,painting,painter],
    },
    {
      ...base,...camera("the-hands",local,[94.744,40.093,1],"沙州 · 莫高窟一带"),
      phase:"action",when:"五代 · 画工、学郎与写本",area:"沙州敦煌 · 三界寺一带",
      heading:"敦煌文书里，画工和抄书的学生也偶尔有名字",
      opening:"两位人物来自不同的文书。位置用于辨认活动区域。",caption:"文书所见人物 · 地点标一带",
      sites:["shazhou","sanjie"],
      spoken:[
        say("曹氏时期的一份敦煌文书提到董保德，称他为知画行都料，也就是领着画工做事的人。文书记他等人建造佛寺的事。第六十一窟的壁画是谁画的，不能从这份文书推出。","context"),
        say("再看三界寺。抄本上有学生张富盈的名字，他抄过《舜子变》等讲唱用的本子。谁抄过哪一卷，有时就靠卷末这几行字记下来。接着看一卷破了又修过的经。","resolution"),
      ],
      actions:[
        pin(null,"shazhou","沙州 · 画工活动区域"),
        person("提到董保德","shazhou","董保德","teacher","曹氏文书所见画工领头人","再看三界寺"),
        pin("再看三界寺","sanjie","三界寺 · 莫高窟一带"),
        person("学生张富盈","sanjie","张富盈","student","三界寺学郎 · 抄写《舜子变》"),
      ],sources:[painter,storytelling,painting],
    },
    {
      ...base,...camera("the-end-of-the-scroll",local,[94.76,40.08,1],"敦煌 · 三界寺一带"),
      phase:"action",when:"五代 · 道真题记未记修经年份",area:"敦煌 · 三界寺",
      heading:"旧书上写修书人的年纪，只有十九岁",
      opening:"先辨唐代正文，再看五代修经人的落款。原卷今藏北京。",caption:"经文是唐写本 · 年龄见卷末",
      sites:["sanjie"],quote,
      storyStrip:card("《佛名经》卷十三",[step("唐写本","book"),step("卷尾题记","letter"),step("道真修补","patch")]),
      spoken:[
        say("这是《佛名经》第十三卷。正文是唐代留下的抄本，到了五代，三界寺的僧人道真修了它。他在卷末留下这一句。","context"),
        say(quote.text,"quote"),
        say("题记还写他俗姓张，没写这一卷是哪一年修的。能从纸上读到的，是年轻的修书人把自己的名字和岁数留了下来。这卷如今在北京的中国国家图书馆。","resolution"),
      ],
      actions:[
        pin(null,"sanjie","三界寺 · 莫高窟一带"),
        strip("《佛名经》第十三卷",0,"正文为唐代写本。"),
        person("僧人道真","sanjie","道真","disciple","三界寺僧 · 卷末有署名","题记还写他俗姓张"),
        strip("在卷末留下",1,"卷末有道真的名字和年岁。"),
        original(quote,"题记还写他俗姓张"),
        strip("题记还写他俗姓张",2,"题记仅记年龄，没记修补年份。"),
      ],sources:[nlc,inventory,restore],
    },
    {
      ...base,...camera("seek-and-mend",local,[94.75,40.09,1],"敦煌 · 各寺访经"),
      phase:"action",when:"934年 · 道真发愿访经修补",area:"敦煌各寺 · 三界寺",
      heading:"经藏缺卷，道真去找别人手里的旧卷和残卷",
      opening:"以发愿文为依据，动画依次标明访经、收入寺中和修补。",caption:"934年记发愿 · 出入各寺路线未详",
      sites:["shazhou","sanjie"],
      storyStrip:card("三界寺怎样补经",[step("发现缺卷","book"),step("向各家寻访","letter"),step("修补头尾","patch")]),
      spoken:[
        say("另一份有年份的记载，是九三四年的发愿文。道真说，翻看寺里的藏经，他发觉经和论有些缺卷。要补齐，就得去各家的书藏里找用旧了或已经残缺的经文。","context"),
        say("找到的残卷收入三界寺，再修补头尾。现存写本和经目里能看到别的寺院留下的痕迹。每一卷是谁拿来的、在哪一天补好，发愿文没有逐一写下。","resolution"),
      ],
      actions:[
        pin(null,"sanjie","三界寺 · 经藏整理"),
        strip("发觉经和论有些缺卷",0,"先看到原有经藏的缺处。"),
        pin("各家的书藏","shazhou","敦煌地区 · 访求残卷"),
        strip("各家的书藏",1,"访求旧经和残卷。"),
        {...arrow("找到的残卷收入三界寺",["shazhou","sanjie"],"残卷收入三界寺","envoy","letter"),
          compact:true,priorityLabel:true,travelMs:3250},
        strip("再修补头尾",2,"收入寺中，修补卷首和卷尾。"),
      ],sources:[restore,inventory,search],
    },
    {
      ...base,...camera("mulian-copy",local,[94.756,40.09,1.07],"敦煌 · 三界寺"),
      phase:"action",when:"五代 · 道真的讲唱写本",area:"敦煌 · 三界寺",
      heading:"一卷《目连缘起》，留下道真拿来讲唱的线索",
      opening:"点开书影看另一件写本。目前可见这一卷藏在法国国家图书馆。",caption:"P.2193 · 书影可点开",
      sites:["sanjie"],
      spoken:[
        say("再翻一卷《目连缘起》。它讲目连寻母、救母，读起来有叙述，也有韵文。卷尾说这是三界寺道真的本子。研究者据此认为，这是他抄来讲唱用的。","context"),
        say("这卷和刚才那部《佛名经》是两件东西。同一个人留下的线索，一件让我们看见他怎么修书，另一件让我们知道他会拿着怎样的本子给听众讲故事。至于那天来听的人是谁，写本上没有名单。","resolution"),
      ],
      actions:[
        pin(null,"sanjie","三界寺 · 讲唱写本"),
        {...focus("再翻一卷《目连缘起》","sanjie","book","《目连缘起》 · P.2193","点开看现存写本的一段。"),beat:"dunhuang-mulian-scroll"},
        {type:"focus-clear",cue:"卷尾说这是"},
        person("卷尾说这是三界寺道真的本子","sanjie","道真","disciple","三界寺僧 · 写本有卷尾题记"),
      ],sources:[storytelling,mulian,nlc],
    },
    {
      ...base,...camera("three-inventories",local,[94.75,40.095,.89],"敦煌 · 三界寺"),
      phase:"action",when:"五代 · 寻访前后的藏经目录",area:"三界寺 · 三件存世经目",
      heading:"补了哪些经，要在几份目录里逐项查",
      opening:"三份目录按国图展览的判读排列。研究者对个别经目的先后有不同判读。",caption:"经目对读 · 依国家图书馆展览",
      sites:["sanjie"],
      storyStrip:card("国图展览怎样读三份经目",[step("敦研345","book"),step("BD14129","letter"),step("S.3624","book")]),
      spoken:[
        say("残卷收入寺里，还要清点。经叫什么，存有多少卷，汇成经目才能再找得到。按中国国家图书馆的展览说明，敦研三四五是早先寺里的藏经目录。北京所藏的《见一切入藏目录》是寻访修补后的草稿。伦敦所藏的同类目录是定稿。","context"),
        say("翻回北京这份目录，《佛本行集经》一项除了写全书六十卷，还记了欠三卷。缺了多少，就这样留在账上。有学者对各份目录的先后有不同判读，现在仍能拿分藏各处的写本对读。","resolution"),
      ],
      actions:[
        pin(null,"sanjie","三界寺 · 经目编成地"),
        strip("敦研三四五",0,"先读敦煌研究院藏经目。"),
        strip("北京所藏的《见一切入藏目录》",1,"再读北京藏 BD14129。"),
        strip("伦敦所藏的同类目录",2,"再读伦敦藏 S.3624。"),
        strip("《佛本行集经》一项",1,"《佛本行集经》六十卷，欠三卷。"),
      ],sources:[nlc,inventory,restore,catalogues,idp,search],
    },
    {
      ...current,...camera("the-library-cave",china,[108.1,37.65,.99],"敦煌莫高窟 · 北京"),
      phase:"aftermath",when:"1900—1910年 · 重开藏经洞",area:"敦煌莫高窟第17窟 → 北京",
      heading:"藏经洞重开后，一批写本出境，一批解送北京",
      opening:"从第61窟的壁画切到第17窟的写本。北京箭头表示解京的一批遗书。",caption:"1900年重新发现 · 只示去向",
      sites:["libraryCave","beijing"],
      spoken:[
        say("时间往后推到一九〇〇年。道士王圆箓在莫高窟发现一间封过的洞窟，就是第十七窟，今天叫藏经洞。三界寺的经卷和经目，随大批纸本、绢画一起再被人看见。至于它们怎么全部汇到这间洞里，研究还有不同解释。","context"),
        say("此后，斯坦因、伯希和等人先后取走大批文献。到一九一〇年，清朝学部把洞中余存的一批遗书解送北京，后来入藏京师图书馆。这是遗书分散收藏的来由，单件写本所走的路要各自查档。","memory"),
      ],
      actions:[
        pin("第十七窟","libraryCave","莫高窟 · 第17窟藏经洞"),
        focus("道士王圆箓","libraryCave","person","王圆箓 · 藏经洞发现者","藏经洞内保存了大批写本与图像。"),
        {type:"focus-clear",cue:"此后，斯坦因"},
        pin("解送北京","beijing","北京 · 京师图书馆"),
        {...arrow("遗书解送北京",["libraryCave","beijing"],"向东 · 一批遗书解京","envoy","letter"),
          compact:true,priorityLabel:true,travelMs:3850},
      ],sources:[discovery,cave,beijingArchive,dispersed],
    },
    {
      ...current,...camera("present-collections",china,[108.1,38,1],"敦煌 · 北京 · 伦敦 · 巴黎"),
      insetAtlas:eurasiaInset,
      phase:"aftermath",when:"今日 · 四处馆藏",area:"敦煌、北京 · 伦敦、巴黎",
      heading:"经目和经卷散藏，今天可以循馆藏号重读",
      opening:"敦煌、北京在主图。说到伦敦和巴黎时，分别弹出小图。",caption:"敦煌遗书 · 现藏地",
      sites:["dunhuang","beijing","london","paris"],
      spoken:[
        say("现在按馆藏找。敦煌研究院留有三界寺的一份经目。北京的中国国家图书馆藏《佛名经》第十三卷，也藏有一份经目。再往西，英国国家图书馆在伦敦保存另一份经目。道真的《目连缘起》现藏在巴黎的法国国家图书馆。","context"),
        say("想看十九岁的道真，先找北京这卷经的末尾。想看整座寺院有哪些书，就得把几份经目摆到一起读。它们如今还在不同的馆里，写本上的笔迹可以对着看。","memory"),
      ],
      actions:[
        pin("敦煌研究院留有","dunhuang","敦煌 · 三界寺经目"),
        pin("北京的中国国家图书馆","beijing","北京 · 国图馆藏"),
        atlas("伦敦保存另一份经目","london","伦敦 · 三界寺经目 S.3624"),
        atlas("巴黎的法国国家图书馆","paris","巴黎 · 《目连缘起》P.2193"),
      ],sources:[nlc,idp,mulian,dispersed],
    },
    {
      ...base,...camera("back-to-five-dynasties",nextStory,[102.3,34,1],"敦煌 · 福建建州"),
      phase:"aftermath",when:"945年 · 下一站闽地建州",area:"敦煌 → 福建建州",
      heading:"回到五代，下一站看闽地的建州居民",
      opening:"把地图视线从西北移到东南，推进到下一篇的事件地点。",caption:"镜头向东南 · 945年建州",
      sites:["shazhou","jianzhou"],
      spoken:[
        say("最后把时间拨回五代。离开敦煌，沿地图向东南看福建的建州，在今天的建瓯一带。下一篇是九四五年，南唐军来到城外。我们去看那里的居民为什么先帮来军开路，后来又遇到了什么。","memory"),
      ],
      actions:[
        pin(null,"shazhou","敦煌 · 这一站"),
        {...callout("向东南看福建的建州","视线向东南，下一站是建州。"),view:[116.8,28.9,2.25]},
        pin("今天的建瓯一带","jianzhou","建州 · 今福建建瓯"),
      ],relatedStories:[link(next,"建州居民先开路迎兵")],sources:[jianzhou,nlc],
    },
  ],{eraLabel:"五代 · 曹氏归义军",shortLabels:true});
}
