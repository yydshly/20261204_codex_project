import {arrow,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";

import {jianzhenCharacterArt} from "./character-art.mjs";

export const wuXunId="emotion-folk-wu-xun";
export const wuXunTitle="武训和义学";

const draft=["《清史稿》卷四九九 · 武训传","https://zh.wikisource.org/zh-hans/清史稿/卷499#武訓"];
const lives=["《聊城地区教育志》· 武训、了证、王丕显传","https://shandong-chorography.org/database/liaocheng-education/section/16/article/79/"];
const schools=["《聊城地区教育志》· 三处义塾及其入学、经费和续办记录","https://shandong-chorography.org/database/liaocheng-education/section/7/article/38/"];
const gazette=["《聊城地区志》· 书院、私塾、义学","https://shandong-chorography.org/database/liaocheng-prefecture/section/18/article/325/"];
const archive=["《中国档案报》· 清廷为武训请奖立传的档案","https://www.cngsda.net/shjj/44175.jhtml"];
const memory=["《京杭运河聊城卷》· 武训墓、祠与纪念馆","https://shandong-chorography.org/database/f063/section/37/article/38/"];
const village=["《临清市志》· 自然村，路庄乡所列杨二庄","https://shandong-chorography.org/database/cf2/section/1/article/23/"];
const yuanmingSource=["北京市政府 · 圆明园遗址公园","https://www.beijing.gov.cn/renwen/rwzyd/qxdw/myhdlzqzh/ymyyzhgy/202309/t20230921_3263781.html"];

const sites={
  yangzhou:place("扬州 · 接魏源篇",[119.444,32.393],["魏源《海国图志》原叙","https://zh.wikisource.org/zh-hans/海國圖志/原敘"],"魏源作原叙和两次刊印的城市。","right"),
  tangyi:place("堂邑县城 · 今聊城堂邑镇一带",[115.779,36.488],gazette,"以今堂邑镇标旧县城一带，柳林当时也在堂邑县境，两者分开定位。","below"),
  wuzhuang:place("武庄 · 武七长大的村子",[115.652,36.669],lives,"武庄村约位，今属冠县柳林镇。","left"),
  liulin:place("柳林 · 崇贤义塾",[115.684,36.661],memory,"以武训纪念馆标柳林旧义塾一带，今属山东冠县。","right"),
  yangerzhuang:place("杨二庄 · 育英堂",[115.559,36.708],schools,"村级约位。清代属馆陶县，今属临清八岔路镇。村点不定位原校舍。","left"),
  linqing:place("临清 · 御史巷义塾",[115.712,36.836],gazette,"以地方志所记实验小学一带标御史巷义塾所在区域。","right"),
  beijing:place("北京西北郊 · 圆明园一带",[116.305,40.009],yuanmingSource,"下一篇位置。标圆明园遗址一带。","right"),
};

const base={map:"qing",segment:0,mapLayout:"wu-xun",prioritizeCityLabels:true,
  characterArt:{src:"assets/tour/portraits/qing-zhenjiang.svg",cellSize:96,columns:4,
    roles:["writer","officer","daughter","villager"],caption:"人物按身份示意"}};
const lens=(id,bounds,start,compactStart)=>({regionalCamera:{id:wuXunId+"-"+id,bounds,start,compactStart}});
const canal=lens("canal",[111.5,28.7,122.4,39.3],[117.53,34.15,1],[117.60,34.45,.91]);
const home=lens("home",[115.37,36.38,115.96,36.95],[115.680,36.653,1.02],[115.69,36.676,.92]);
const nearby=lens("schools",[115.37,36.51,115.96,36.98],[115.649,36.725,1.02],[115.66,36.75,.92]);
const north=lens("north",[112.4,34.5,119.8,41.8],[116.12,38.45,.97],[116.24,38.54,.88]);
const mark=(cue,place,label,owner="reference")=>({type:"city-control",cue,place,label,owner});
const panel=(cue,state,place="liulin")=>({type:"wu-xun-visual",cue,state,place,locate:false,panelHeight:153});
const path=(cue,sites,direction,traveler,travelMs,until)=>({...arrow(cue,sites,direction,"envoy",traveler,until),
  travelMs,travelerCount:1,compact:true,priorityLabel:true,directionOverall:true});
const regionsNote="清代底图取1820年例 · 地名按州县旧称及今地标注";

export function wuXunEpisode(quote){
  return episode(sites,[
    {
      ...base,...canal,phase:"opening",when:"清末 · 从扬州到山东堂邑",area:"扬州 / 堂邑 / 柳林",
      heading:"书印成了，谁有机会读书",
      caption:"地图从长江北岸向北推进 · 虚线为导览转场",
      opening:"接魏源篇的扬州，认堂邑县城与柳林镇的方位。",
      sites:["yangzhou","tangyi","liulin","wuzhuang"],
      spoken:[
        say("上一站在扬州，一叠译稿编成了《海国图志》。这次把地图往北拉，到清代山东的堂邑县。堂邑县城在这里。由县城往西北，是当时归堂邑管的柳林镇，现在归山东冠县。","context"),
        say("柳林附近有个武庄。那里有个孩子，家里排行第七，大家叫他武七。他小时候家穷，父亲去世后还跟着母亲讨过饭。当地的教育志记载，他也想跟别家孩子一样进私塾，家里无力送他读书。"),
      ],
      actions:[
        mark(null,"yangzhou","扬州 · 上一篇"),
        path("这次把地图往北拉",["yangzhou","tangyi"],"扬州向北 → 堂邑 · 导览转场","book",4800,"由县城往西北"),
        mark("堂邑县城在这里","tangyi","堂邑县城"),
        mark("是当时归堂邑管的柳林镇","liulin","柳林 · 今山东冠县","qing"),
        mark("柳林附近有个武庄","wuzhuang","武庄 · 武七故里"),
        panel("家里排行第七","family","wuzhuang"),
        panel("家里无力送他读书","tuition","wuzhuang"),
      ],sources:[draft,lives,gazette],
    },
    {
      ...base,...home,phase:"action",when:"咸丰年间起 · 逐年筹资",area:"堂邑县武庄 / 柳林",
      heading:"做短工、讨饭、夜里纺织，把钱攒起来",
      caption:regionsNote+" · 募化所到村镇未逐一定位",
      opening:"从武庄一带看武七怎样筹钱，再看钱怎样变成学田。",
      sites:["wuzhuang","liulin"],
      spoken:[
        say("武七大一些，就在乡里给人干活。《聊城地区教育志》说，有人拿账本说工钱早已经领过。他自己不识字，无法从账上查清这笔钱。《清史稿》说得简短，只记他为不识字苦恼，下决心攒钱办一处义学。"),
        say("他给人做短工，也在白天讨饭募钱、夜里纺织。有钱就托当地人代存，让存下的钱生息。钱积得多一点，再买田。田地租出去，收来的租金，可以一年一年用来给学校发工钱、请老师。"),
      ],
      actions:[
        mark(null,"wuzhuang","武庄 · 武七故里"),
        character("武七大一些","wuzhuang","武七（武训）","villager","幼年失学，长大在乡里做工","《聊城地区教育志》说"),
        panel("有人拿账本说","account","wuzhuang"),
        panel("下决心攒钱办一处义学","aim","wuzhuang"),
        panel("给人做短工","work","wuzhuang"),
        panel("让存下的钱生息","savings","wuzhuang"),
        panel("田地租出去","rent","liulin"),
      ],sources:[draft,lives,schools],
    },
    {
      ...base,...home,phase:"action",when:"1887—1888年 · 柳林建塾",area:"武庄 / 柳林东门外",
      heading:"武七出资，杨树坊和乡邻把学屋盖起来",
      caption:"柳林以旧义塾一带定位 · 地方志载建于东门外",
      opening:"分清学田、建校的宅地和日常管理分别由谁出力。",
      sites:["wuzhuang","liulin"],
      spoken:[
        say("一八八七年秋，柳林镇东门外开始建学屋。武七请当地乡绅杨树坊经手。柳林居民郭芬和穆云捐出建学校的宅地，武七拿出积蓄，附近乡亲也出了钱。第二年春，崇贤义塾建成。"),
        say("杨树坊和娄峻岭主持塾务，请人教书，也要管每年的开销。武七捐出的学田收租，作为这所义塾的常年经费。有不够用的时候，他还从行乞所得里补上。"),
      ],
      actions:[
        mark("柳林镇东门外","liulin","柳林 · 崇贤义塾","qing"),
        character("武七请当地乡绅","liulin","杨树坊","writer","柳林乡绅，受托筹建和主持塾务","柳林居民郭芬"),
        panel("郭芬和穆云","land"),
        panel("第二年春，崇贤义塾建成","built"),
        panel("杨树坊和娄峻岭","managers"),
        panel("武七捐出的学田收租","rent"),
        panel("从行乞所得里补上","topUp"),
      ],sources:[schools,gazette,lives],
    },
    {
      ...base,...home,phase:"action",when:"1888年 · 崇贤义塾开课",area:"柳林 / 附近村庄",
      heading:"附近穷孩子进了蒙班，两个班都免费",
      caption:"各班人数为地方志约数 · 村落从略",
      opening:"蒙班学识字，经班要读经书，有经班学生在家写功课。",
      sites:["liulin"],
      spoken:[
        say("柳林开学后，地方志记有两班，学认字的蒙班有三十多人，多是柳林和附近村里的贫家孩子。读经书的经班有二十多人。经班有些学生在家做功课，按期交给老师批阅。两个班的学生都不收学费。"),
        say("关于开塾那天，《清史稿》写，武七先拜老师，又拜学生。吃饭时，他在门外等大家散席，才去吃剩下的饭菜。传记记下了他当时说的一句话。"),
        say(quote.text,"quote"),
      ],
      actions:[
        mark(null,"liulin","柳林 · 崇贤义塾","qing"),
        panel("学认字的蒙班","introClass"),
        panel("读经书的经班","advancedClass"),
        panel("有些学生在家做功课","homework"),
        panel("都不收学费","free"),
        panel("武七先拜老师","openingDay"),
        {...panel(quote.text,"wordsAtDoor"),cueKind:"quote",text:quote.text},
      ],sources:[draft,schools,gazette],
    },
    {
      ...base,...nearby,characterArt:{...jianzhenCharacterArt,caption:"僧人形象示意"},phase:"action",when:"1889—1890年记载 · 杨二庄义塾",area:"柳林 / 旧馆陶县杨二庄",
      heading:"了证已在筹学，武训拿积蓄接上缺口",
      caption:"杨二庄为村级约位 · 虚线标两处义学之间的方位",
      opening:"从柳林往西北，到旧馆陶县的杨二庄，今属临清八岔路镇。",
      sites:["liulin","yangerzhuang"],
      spoken:[
        say("从柳林往西北，是当时馆陶县的杨二庄，现在归临清八岔路镇。馆陶庄科村有位千佛寺住持，法号了证。他早已有办学的打算，积下钱，置了田，只是开办的钱还没凑齐。"),
        say("武训知道后，拿出平日的积蓄相助，两人合办了育英堂义塾。地方志记建于一八八九年，档案材料的介绍记为次年。这里开的是蒙学。按地方志，附近村里有不少穷人家的孩子来念书，入读不收费。"),
      ],
      actions:[
        mark(null,"liulin","柳林 · 崇贤义塾"),
        path("从柳林往西北",["liulin","yangerzhuang"],"柳林向西北 → 杨二庄 · 方位示意","resident",4300,"馆陶庄科村"),
        mark("是当时馆陶县的杨二庄","yangerzhuang","杨二庄 · 今临清八岔路","qing"),
        character("法号了证","yangerzhuang","了证","teacher","千佛寺住持，先筹资置田","武训知道后"),
        panel("开办的钱还没凑齐","liaozheng","yangerzhuang"),
        panel("两人合办了育英堂义塾","joint","yangerzhuang"),
        panel("地方志记建于","yangDate","yangerzhuang"),
        panel("有不少穷人家的孩子","yangClass","yangerzhuang"),
      ],sources:[draft,gazette,archive,schools,village,lives],
    },
    {
      ...base,...nearby,phase:"resolution",when:"1896年 · 临清御史巷开课",area:"杨二庄 / 临清旧城",
      heading:"第三处塾门打开，武训病逝在临清",
      caption:"御史巷标在临清旧城一带 · 虚线为地点关系",
      opening:"从杨二庄往东北认临清城，听御史巷里读的是什么书。",
      sites:["yangerzhuang","linqing"],
      spoken:[
        say("接着看杨二庄东北面的临清旧城。一八九六年，城里的御史巷义塾开课。按地方教育志，刚开课时，一个班有三四十个孩子。初学读《百家姓》《三字经》，还要练习写字。"),
        say("同一年，武训在这所义塾里病逝。《清史稿》记，他病到最后，听见学生诵书，还睁开眼笑。临清本地的塾师王丕显在这里教过书，武训去世后，他接着照管塾务。","resolution"),
      ],
      actions:[
        mark(null,"yangerzhuang","杨二庄 · 育英堂"),
        path("杨二庄东北面的临清旧城",["yangerzhuang","linqing"],"杨二庄向东北 → 临清 · 方位示意","book",4700,"城里的御史巷义塾开课"),
        mark("御史巷义塾开课","linqing","临清 · 御史巷","qing"),
        panel("一个班有三四十个孩子","linqingClass","linqing"),
        panel("初学读《百家姓》","primer","linqing"),
        panel("听见学生诵书","lastReading","linqing"),
        character("临清本地的塾师王丕显","linqing","王丕显","writer","御史巷塾师，继续照管义塾","他接着照管塾务"),
      ],sources:[draft,schools,gazette,lives,archive],
    },
    {
      ...base,...nearby,phase:"aftermath",when:"武训身后 · 三处义塾",area:"柳林 / 杨二庄 / 临清",
      heading:"一个人去世后，办学还有人管",
      caption:"三点定位原义塾所在区域 · 今日寻迹以柳林纪念馆为参照",
      opening:"把地方志留下的三处校址与后继者放回原来的地图。",
      sites:["liulin","yangerzhuang","linqing"],
      spoken:[
        say("武训葬在柳林第一所义塾旁。杨树坊去世后，他的儿子杨然狄接着管理柳林义塾，后来又主持改成的小学堂。杨二庄的学校后来迁到附近的艾寨。临清御史巷也几次改了校名，继续办学。","memory"),
        say("地图上的三处义塾，留下了学田、管塾的人，还有孩子读过的书。"),
      ],
      actions:[
        mark("武训葬在柳林","liulin","柳林 · 初办义塾","qing"),
        character("他的儿子杨然狄","liulin","杨然狄","writer","继任义塾管理，后任小学堂堂长","杨二庄的学校"),
        mark("杨二庄的学校后来","yangerzhuang","杨二庄 · 后迁艾寨","qing"),
        mark("临清御史巷也几次","linqing","临清 · 续办小学","qing"),
        panel("地图上的三处义塾","three"),
      ],sources:[schools,memory,archive],
    },
    {
      ...base,...north,phase:"aftermath",when:"下一篇 · 拨回1860年",area:"山东柳林 / 北京西北郊",
      heading:"从柳林的学屋，把时间拨回圆明园",
      caption:"虚线为跨篇导览方向",
      opening:"由鲁西转向北京西北郊，接圆明园篇。",
      sites:["liulin","beijing"],
      spoken:[
        say("今天走到冠县柳林，还能从武训纪念馆回看第一间学屋建在什么地方。","memory"),
        say("这三处义塾的后事讲完了。下一篇，把时间拨回一八六零年，从鲁西往北看北京。圆明园在京城西北郊。那一年，那里留下的是另一种书和屋子的故事。","transition"),
      ],
      actions:[
        mark(null,"liulin","柳林 · 武训纪念馆"),
        panel("武训纪念馆","memorial"),
        panel("从鲁西往北看北京","close"),
        path("从鲁西往北看北京",["liulin","beijing"],"柳林向北 → 北京西北郊 · 导览转场","direction",4200),
        mark("圆明园在京城西北郊","beijing","圆明园 · 下一篇","guard"),
      ],sources:[memory,yuanmingSource],
      relatedStories:[link("emotion-v4-yuanmingyuan","园子烧了以后")],
    },
  ],{eraLabel:"清 · 咸丰至光绪",shortLabels:true});
}
