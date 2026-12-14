import {arrow,callout,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";

export const zhaoMengfuId="emotion-v4-zhao-mengfu";
export const zhaoMengfuTitle="赵孟頫与《鹊华秋色》 · 给周密的两座山";

const yuan=["《元史》卷一七二 · 赵孟頫传","https://zh.wikisource.org/wiki/元史_(四庫全書本)/卷172"];
const bio=["故宫博物院 · 赵孟頫","https://www.dpm.org.cn/lemmas/240325.html"];
const painting=["台北故宫博物院 · 《鹊华秋色》及本幅题识","https://digitalarchive.npm.gov.tw/Collection/Detail/909?dep=P"];
const paper=["陈韵如《赵子昂〈鹊华秋色〉》","https://www.npm.gov.tw/NewChineseArtDownload.ashx?bid=2516#page=1"];
const collecting=["台北故宫博物院 · 乾隆与《鹊华秋色图》","https://www.npm.gov.tw/NewChineseArtDownload.ashx?bid=2728#page=3"];
const jinan=["中国历史地理信息系统 · 济南路治历城县","https://tgaz.fudan.edu.cn/tgaz/placename/hvd_45022"];
const twoHills=["济南市 · 大明湖风景名胜区规划说明书，鹊华烟雨","https://www.jinan.gov.cn/cms_files/jcms1/web1/site/attach/0/dcf346415ea04656a2c56cade11bc786.pdf?fileName=dcf346415ea04656a2c56cade11bc786.pdf#page=87"];
const qiaoHill=["山东地情档案《天桥区志》· 鹊山","https://shandong-chorography.org/database/c14/section/1/article/30/"];
const textile=["中国非物质文化遗产网 · 乌泥泾手工棉纺织技艺","https://www.ihchina.cn/project_details/14281/"];

const loc=(name,coords,source,description,labelSide="right",precision="city")=>({
  ...place(name,coords,source,description,labelSide),mapName:name.split(" · ")[0],precision,
});
const places={
  wuni:loc("乌泥泾 · 今上海华泾一带",[121.43,31.13],textile,"从黄道婆的故事转场。两位主人公之间没有行程连线。","right","region"),
  wuxing:loc("吴兴 · 今浙江湖州",[120.10,30.87],paper,"赵孟頫为湖州人，周密家族亦迁居吴兴。赠画时相会的具体处所没有据此指认。","left"),
  dadu:loc("元大都 · 今北京",[116.40,39.93],yuan,"赵孟頫受荐后曾在元朝都城任职。标城市约位。","right"),
  jinan:loc("济南路治 · 今济南历下旧城一带",[117.02,36.672],jinan,"历城是元代济南路治，合用作赵孟頫任职与周密祖籍的城市参照。","left"),
  hangzhou:loc("杭州 · 周密入元后居住地",[120.16,30.25],paper,"周密入元后移居杭州，以读书写作终老。图上只标城市范围。","right"),
  que:loc("鹊山 · 济南北郊偏西",[117.001,36.739],qiaoHill,"黄河北面，圆缓的山。取山体约位，与画上位置分开标示。","left","region"),
  hua:loc("华不注山 · 济南北郊偏东",[117.064,36.729],twoHills,"今济南历城区华山，山势陡峭。取山体约位。","right","region"),
  taipei:loc("台北故宫博物院 · 《鹊华秋色》现藏",[121.549,25.102],painting,"仅标今天的馆藏地点，未绘画卷历次转手的路线。","left","site"),
};

const east=[108.5,24.2,129.2,43.2], north=[112.3,33.2,121.6,42.6];
const south=[115.1,27.8,124.8,38.6], hills=[116.935,36.634,117.123,36.784];
const after=[112.5,22.5,125.3,40.6];
const base={map:"dadu",mapLayout:"zhao-mengfu",prioritizeCityLabels:true};
const lens=(id,bounds,start,locatorOverview,physical_map=false,compactStart)=>({
  regionalCamera:{id:zhaoMengfuId+"-"+id,bounds,start,compactStart},physical_map,
  contextMap:{replaceTerritories:physical_map,references:[],locatorOverview},
});
const pin=(cue,place,label,owner="jiangnan")=>({type:"city-control",cue,place,owner,label});
const visual=(cue,place,state)=>({type:"zhao-mengfu-visual",cue,place,state});
const steer=(cue,view,guidance)=>({...callout(cue,guidance),view});
const travel=(cue,path,direction,tone,until)=>({
  ...arrow(cue,path,direction,tone,"party",until),compact:true,priorityLabel:true,travelMs:4100,
});

export function zhaoMengfuEpisode(quote) {
  return episode(places,[
    {
      ...base,...lens("invited",east,[119.1,31.47,1.07],"松江、吴兴与元大都"),
      phase:"opening",when:"1286年 · 宋元易代后的江南",area:"松江 / 吴兴 / 元大都",
      heading:"从松江转到吴兴，认识赵孟頫",
      opening:"吴兴在今浙江湖州。先看元初从江南往北到都城的方向。",
      caption:"1300年疆域年例 · 行程仅示方向",
      sites:["wuni","wuxing","dadu"],
      spoken:[
        say("上一回在松江。往西南转到太湖南边的吴兴，就是今天的浙江湖州。赵孟頫的家在这里。","context"),
        say("他是宋朝皇室的后人。一二八六年，元朝派程钜夫到江南访求人才。赵孟頫受荐去了大都，也就是今天的北京。","action"),
      ],
      actions:[
        pin(null,"wuni","上一站 · 松江乌泥泾"),
        steer("往西南转到",[120.08,31.0,1.23],"从松江往西南看 · 太湖南岸吴兴"),
        pin("太湖南边的吴兴","wuxing","吴兴 · 今浙江湖州"),
        character("赵孟頫的家","wuxing","赵孟頫","宋宗室后裔","字子昂，家在吴兴","元朝派程钜夫"),
        visual("元朝派程钜夫","wuxing","recruit"),
        travel("受荐去了大都",["wuxing","dadu"],"向北赴元大都 · 示意","dispatch"),
        steer("受荐去了大都",[117.16,37.0,1.02],"镜头往北 · 元大都"),
        pin("受荐去了大都","dadu","元大都 · 今北京","yuan"),
      ],
      sources:[yuan,bio,paper,textile],
    },
    {
      ...base,...lens("officer",north,[116.53,38.3,1.04],"元大都到济南路治"),
      phase:"action",when:"1292年起 · 赵孟頫在济南任职",area:"元大都 / 济南历城",
      heading:"他从都城到济南，亲眼看到这里的山水",
      opening:"济南的官署取今历下旧城一带。盐场个案只标审理地。",
      caption:"任职地按史传定位 · 当年所走驿路未复原",
      sites:["dadu","jinan"],
      spoken:[
        say("一二九二年，赵孟頫从大都到济南任职。总管一职空着，那时府里的事由他代管。","context"),
        say("有个在盐场当差的人逃走，同伴被诬告杀了他。赵孟頫觉得案子可疑，没急着定罪。后来，那个逃走的人自己回来了。","action"),
        say("他在济南当过官，也亲眼见过这里的山水。后来，会有人想知道他看见了什么。","resolution"),
      ],
      actions:[
        pin(null,"dadu","元大都 · 上一处任职地","yuan"),
        travel("从大都到济南",["dadu","jinan"],"从大都向南 · 赴济南任职","dispatch","有个在盐场"),
        steer("从大都到济南",[117.06,36.86,1.11],"沿历史地理往南 · 济南历城"),
        pin("到济南任职","jinan","济南路治 · 今济南旧城","yuan"),
        visual("府里的事由他代管","jinan","officer"),
        visual("同伴被诬告","jinan","caseHeld"),
        visual("自己回来了","jinan","workerBack"),
      ],
      sources:[yuan,jinan,paper],
    },
    {
      ...base,...lens("friends",south,[117.9,34.64,1.06],"济南、吴兴和杭州"),
      phase:"action",when:"元贞元年 · 南归江南",area:"济南 / 吴兴 / 杭州",
      heading:"一个人见过济南，一个人只听家人讲过",
      opening:"动线属于赵孟頫。周密的祖籍与居住地用两个标记表示。",
      caption:"南归方向示意 · 祖籍点非周密旅程",
      sites:["jinan","wuxing","hangzhou"],
      spoken:[
        say("元贞元年，赵孟頫已回到江南。他的朋友周密祖籍济南历城。家族早就搬到了吴兴，周密入元后又住在杭州。","context"),
        say("周密写书，也看过许多古画，可他一生没有到过济南。赵孟頫给他讲起那里的山川，又把记得的两座山画在一卷纸上。","action"),
      ],
      actions:[
        pin(null,"jinan","济南 · 赵孟頫曾任职","yuan"),
        travel("回到江南",["jinan","wuxing"],"赵孟頫南归江南 · 示意","return"),
        pin("祖籍济南历城","jinan","济南历城 · 周密祖籍","memory"),
        visual("祖籍济南历城","jinan","ancestral"),
        steer("搬到了吴兴",[120.0,31.2,1.16],"镜头转回江南 · 吴兴与杭州"),
        pin("家族早就搬到了吴兴","wuxing","吴兴 · 周氏家族居地"),
        pin("又住在杭州","hangzhou","杭州 · 周密入元后居地","memory"),
        character("周密写书","hangzhou","周密","字公谨，南宋旧臣、文人","祖籍济南，入元后在杭州著述","没有到过济南"),
        visual("画在一卷纸上","wuxing","gift"),
      ],
      sources:[painting,paper,bio],
    },
    {
      ...base,map:"today",...lens("landscape",hills,[117.026,36.71,1.03],"今济南 · 鹊山与华不注山",true,[117.028,36.743,.76]),
      phase:"action",eraLabel:"元代画卷 · 今地对照",when:"1295年纪年 · 画卷对照今日地形",area:"济南旧城 / 鹊山 / 华不注山",
      heading:"把画卷展开，认出一圆一尖两座山",
      opening:"底图用今天的地形作方向参照。两座山点位跟画中位置同时提示。",
      caption:"地图示今地 · 画卷为原作本幅，河道没有按元代复原",
      sites:["jinan","que","hua"],
      spoken:[
        say("把《鹊华秋色》展开。画面左边那座低缓圆浑的，是鹊山。右边陡然拔起的，是华不注山，也叫华山。","context"),
        say("两座山之间，赵孟頫还画了水岸、树木、屋子和撑船的人。看见的是济南的山形，也是画家安排过的风景。","action"),
      ],
      actions:[
        pin(null,"jinan","济南旧城 · 从这里向北看"),
        {...visual("把《鹊华秋色》展开","jinan","unroll"),material:"zhao-quehua"},
        pin("低缓圆浑","que","鹊山 · 圆缓","que"),
        visual("低缓圆浑","que","quePainting"),
        pin("陡然拔起","hua","华不注山 · 尖峭","hua"),
        visual("陡然拔起","hua","huaPainting"),
        visual("还画了水岸","jinan","peopleOnPaper"),
      ],
      sources:[painting,paper,twoHills,qiaoHill],
    },
    {
      ...base,map:"today",...lens("direction",hills,[117.029,36.714,1.02],"以北为上 · 实地两山",true,[117.028,36.738,.76]),
      phase:"resolution",eraLabel:"元代题识 · 今地对照",when:"画卷题记 · 对照实地方位",area:"济南 / 西鹊山东华山",
      heading:"画里看形，地图上看东和西",
      opening:"题识里的方位和实际地望分栏显示，馆藏图像保留原有排列。",
      caption:"现代地图北朝上 · 题记并读，不复原古河道",
      sites:["que","hua"],quote,
      spoken:[
        say("卷上赵孟頫写，他回乡后给周密说齐地的山川。其中有这样一句。","context"),
        say(quote.text,"quote"),
        say("他随后写鹊山在东。回到今天的地图看，鹊山实际偏西，华不注山偏东。画里能看见两座山是什么样，走到实地，还得看地图。","resolution"),
      ],
      actions:[
        pin(null,"que","鹊山 · 西","que"),
        pin(null,"hua","华不注山 · 东","hua"),
        visual(quote.text,"hua","inscribed"),
        visual("写鹊山在东","que","bearings"),
        visual("鹊山实际偏西","hua","bearings"),
      ],
      sources:[painting,twoHills,paper],
    },
    {
      ...base,map:"today",...lens("after",after,[118.4,33.6,1.0],"济南的两座山 · 台北的画卷",true),
      phase:"aftermath",when:"从清代题跋到今日馆藏",area:"济南 / 台北故宫博物院",
      heading:"有人拿画对照实景，故乡也跟着画留了下来",
      opening:"清人的题跋和今天的馆藏各有出处。地图只标位置，不画作品流转路线。",
      caption:"今日可对照两座山与馆藏图像",
      sites:["jinan","taipei"],
      spoken:[
        say("周密收到画后说了什么，现有材料没有记下来。到了清代，乾隆去济南，特意让人取这卷画来对照两座山，又在卷上题了字。","context"),
        say("今天，画卷收藏在台北故宫博物院。济南还找得到这两座山。那个从未走到济南的朋友，当初看到的，就是这样一卷秋色。","memory"),
      ],
      actions:[
        pin(null,"jinan","济南 · 两山今地","yuan"),
        visual("没有记下来","jinan","replyUnknown"),
        visual("乾隆去济南","jinan","laterOwner"),
        pin("台北故宫博物院","taipei","台北故宫博物院 · 原卷现藏","memory"),
        steer("台北故宫博物院",[120.08,29.5,1.02],"向东南找今日馆藏 · 台北"),
        {...visual("台北故宫博物院","taipei","keptPainting"),material:"zhao-quehua"},
      ],
      relatedStories:[link("emotion-v4-dou-e","关汉卿与《窦娥冤》")],
      sources:[painting,paper,collecting],
    },
  ],{eraLabel:"元代 · 吴兴与济南",shortLabels:true});
}
