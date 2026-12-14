import {callout,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";

export const douEId="emotion-v4-dou-e";
export const douETitle="关汉卿与《窦娥冤》 · 供状上的名字";

const play=["关汉卿《感天动地窦娥冤》·《元曲选》系统通行本","https://www.gushiwen.cn/shiwenv_8c0bdd4aacb9.aspx"];
const museum=["中国国家博物馆 · 《窦娥冤》","https://www.chnmuseum.cn/zp/zpml/gjwxbt/202203/t20220301_254058.shtml"];
const form=["故宫博物院 · 杂剧体例","https://www.dpm.org.cn/ancient/text/158477.html"];
const versions=["淮安政协文史 · 《窦娥冤》的版本与地望","https://zx.huaian.gov.cn/col/14069_277241/art/17828352/1783649319463DALQez4l.html"];
const geography=["《元史》卷五九 · 地理志淮安路、扬州路","https://zh.wikisource.org/wiki/元史/卷059"];
const adaptation=["广州大学广府文化研究中心 · 粤剧《六月雪》改编","https://gzgfwh.gzhu.edu.cn/info/1038/2010.htm"];
const letter=["故宫博物院 · 邓文原《家书帖》","https://www.dpm.org.cn/collection/handwriting/228960.html"];

const places={
  jinan:place("济南 · 上一篇的画中山水",[117.02,36.67],["台北故宫博物院 · 《鹊华秋色》","https://digitalarchive.npm.gov.tw/Collection/Detail/909?dep=P"],"从赵孟頫篇回到元代，地图以济南为上一站。","left"),
  dadu:place("元大都 · 今北京",[116.40,39.93],museum,"国博藏品说明记关汉卿为大都人，这里按城市约位。","right"),
  chuzhou:place("楚州 · 今江苏淮安区一带",[119.147,33.507],versions,"楚州、山阳是剧本里的地名，对应今淮安区一带。元代地理志在此记淮安路。标地望，剧中蔡家、衙门和法场的具体位置无从指认。","above"),
  yangzhou:place("扬州 · 早期刊本所写复审地",[119.42,32.39],versions,"《古名家杂剧》本第四折写扬州；《元曲选》本写楚州。这里标示两种版本各自提到的城市。","right"),
  yanshan:place("铅山一带 · 邓文原家书所记行程",[117.71,28.31],letter,"原信提到铅山、信州等地，信的确切落笔地点未详。","left"),
};

const base={map:"dadu", mapLayout:"dou-e", prioritizeCityLabels:true};
const north=[110,31,125,43], lowerHuai=[115.9,31,122.8,36.2], south=[113.9,26.8,123.2,35.9];
const lens=(id,bounds,start,locatorOverview,compactStart)=>({
  regionalCamera:{id:douEId+"-"+id,bounds,start,compactStart},
  contextMap:{references:[],locatorOverview},
});
const local=lens("chuzhou",lowerHuai,[119.04,33.48,1.13],"淮安旧地 · 剧情舞台",[119.0,33.65,.94]);
const fiction={...base,...local,eraLabel:"戏曲情节 · 楚州地望",evidenceLabel:"戏曲情节 · 以楚州标地望",
  caption:"《元曲选》本剧情 · 场内地点示意",sites:["chuzhou"]};
const pin=(cue,place,label,owner="dou-context")=>({type:"city-control",cue,place,owner,label});
const drama=(cue,place,state)=>({type:"dou-e-visual",cue,place,state});
const inPlay=()=>pin(null,"chuzhou","楚州 · 剧情地望","dou-fiction");
const steer=(cue,view,guidance)=>({...callout(cue,guidance),view});

export function douEEpisode(quote) {
  return episode(places,[
    {
      ...base,...lens("capital",north,[117.2,37.15,1.04],"济南、元大都与淮安一带"),
      phase:"opening",eraLabel:"元代 · 作家与杂剧",when:"元代 · 大都与淮安",area:"济南 / 元大都 / 淮安",
      heading:"先认识关汉卿，再去戏里的楚州",
      opening:"济南是上一站。顺着地图先看大都，再回淮安。两次移动表示镜头方向。",
      caption:"1300年元代疆域示例 · 约年用于作品排序",
      sites:["jinan","dadu","chuzhou"],
      spoken:[
        say("上一回在济南，赵孟頫把两座山画进一卷纸。现在把地图往北移，看元朝的都城大都，也就是今天的北京。","context"),
        say("关汉卿是元代写杂剧的人。杂剧的演员有唱、有说，也有按剧本做的动作。《窦娥冤》里，主要唱曲的就是窦娥。","context"),
        say("再向南看江苏淮安一带。戏里用楚州、山阳这些名字。查元代的地理记载，这里是淮安路。地名有来历，下面这桩案子，是戏里演的。","action"),
      ],
      actions:[
        pin(null,"jinan","济南 · 上一篇的两座山"),
        steer("往北移",[116.65,38.9,1.12],"从济南往北看 · 元大都"),
        pin("都城大都","dadu","元大都 · 今北京"),
        character("关汉卿是","dadu","关汉卿","元杂剧作家","国博藏品说明记为大都人","杂剧的演员"),
        drama("杂剧的演员","dadu","form"),
        steer("向南看江苏淮安",[119.02,34.51,1.05],"镜头向南 · 淮安旧地"),
        pin("向南看江苏淮安","chuzhou","淮安 · 戏里的楚州","dou-fiction"),
        drama("是淮安路","chuzhou","names"),
      ],
      sources:[museum,form,play,geography,versions],
    },
    {
      ...fiction,phase:"action",when:"楔子、第一折 · 戏曲情节",area:"楚州 / 蔡家",
      heading:"从欠债到守寡，蔡家只剩婆媳相伴",
      opening:"舞台上的蔡家取剧意示意，地图仍停在楚州地望。",
      spoken:[
        say("开场时，窦天章欠蔡婆婆银子，要上京应试，就把七岁的女儿端云留在蔡家做儿媳。她后来改名叫窦娥。","context"),
        say("成亲后，丈夫去世了，窦娥和蔡婆婆一起过日子。蔡婆婆出门讨债遇险，被张驴儿父子救下。父子俩借着这件事，逼她把他们领进家里。","action"),
      ],
      actions:[inPlay(),drama("欠蔡婆婆银子","chuzhou","debt"),drama("七岁的女儿端云","chuzhou","family"),
        drama("一起过日子","chuzhou","twoWomen"),drama("被张驴儿父子救下","chuzhou","intrusion")],
      sources:[play,versions,museum],
    },
    {
      ...fiction,phase:"action",when:"第二折 · 蔡家和衙门",area:"楚州 / 蔡家 / 衙门",quote,
      heading:"一碗汤换了人，罪名却落到窦娥身上",
      opening:"先看谁下药、谁误喝，再看供状是怎么来的。",
      spoken:[
        say("蔡婆婆病了，想喝羊肚汤。张驴儿想逼窦娥成亲，就在给蔡婆婆的汤里下毒。蔡婆婆没喝，把汤让给他父亲。老张喝了，死了。","context"),
        say("张驴儿反过来告窦娥。窦娥不认，州官桃杌便要打蔡婆婆。窦娥怕老人受不住，先拦了下来。","action"),
        say(quote.text,"quote"),
        say("官府让她在供状上画押，把这句话当成了定罪的依据。她最后被判处死刑。","resolution"),
      ],
      actions:[inPlay(),drama("想喝羊肚汤","chuzhou","soup"),drama("把汤让给他父亲","chuzhou","wrongBowl"),
        drama("反过来告窦娥","chuzhou","accused"),drama("便要打蔡婆婆","chuzhou","protect"),
        drama(quote.text,"chuzhou","confession"),drama("在供状上画押","chuzhou","verdict")],
      sources:[play,museum],
    },
    {
      ...fiction,phase:"action",when:"第三折 · 法场上的三桩誓愿",area:"楚州 / 法场 · 舞台示意",
      heading:"怕婆婆看见，她求走后街",
      opening:"后街只在戏台上表示。三样道具随旁白依次出现。",
      spoken:[
        say("去法场时，窦娥求走后街，怕蔡婆婆看到她戴枷。两人还是见了面。她托婆婆到年节，给自己留半碗祭饭。","context"),
        say("这之后，窦娥发下三桩誓愿。第一，血只飞上白练。第二，三伏天降雪。第三，楚州大旱三年。","action"),
        say("戏写窦娥死去，白练染血，暑天落雪。大旱要到三年后，才由来查案的人亲口说出来。","resolution"),
      ],
      actions:[inPlay(),drama("求走后街","chuzhou","backStreet"),drama("半碗祭饭","chuzhou","farewell"),
        drama("血只飞上白练","chuzhou","silk"),drama("三伏天降雪","chuzhou","snow"),
        drama("楚州大旱三年","chuzhou","drought"),drama("白练染血","chuzhou","fulfilled")],
      sources:[play,museum],
    },
    {
      ...fiction,phase:"resolution",when:"第四折 · 三年后重新问案",area:"楚州 / 复审 · 舞台示意",
      heading:"灯下翻回来的，是那份已经判完的案卷",
      opening:"看窦天章怎样从旧供状问到汤和毒药，也看蔡婆婆的下落。",
      spoken:[
        say("三年后，窦天章已做了负责查狱案的官。他来到淮南，听说楚州三年没下雨。台上，窦娥的魂把灯弄暗，又把压在底下的案卷翻上来。","context"),
        say("父女相认后，窦天章重新叫人来问。赛卢医说毒药给了张驴儿。蔡婆婆也说明，收留张家父子，是因为他们救过她。","action"),
        say("张驴儿获罪，原审的官吏也受罚。窦娥的罪名改了。她临走还惦记蔡婆婆，托父亲接老人回家照料。","resolution"),
      ],
      actions:[inPlay(),drama("负责查狱案","chuzhou","inspector"),drama("案卷翻上来","chuzhou","reopened"),
        drama("赛卢医说毒药","chuzhou","doctor"),drama("蔡婆婆也说明","chuzhou","witness"),
        drama("窦娥的罪名改了","chuzhou","cleared"),drama("接老人回家照料","chuzhou","care")],
      sources:[play,museum,versions],
    },
    {
      ...base,...lens("versions",south,[119.1,32.35,1.06],"楚州与扬州 · 版本对照",[119.01,32.65,.98]),
      phase:"aftermath",eraLabel:"后世刊本与舞台改编",when:"传世刊本 · 从楚州再往南",area:"楚州 / 扬州 / 铅山",
      heading:"戏能改结尾，原剧里的窦娥已经回不了家",
      opening:"两种刊本各标所写地名。篇末另回到可以直接核读的元人家书。",
      caption:"楚州、扬州为版本地名 · 铅山为家书所记行经地",
      sites:["chuzhou","yangzhou","yanshan"],
      spoken:[
        say("后世刊本对翻案地点有不同安排。我们刚才听的《元曲选》本写楚州，较早的一个刊本写扬州。地图上这两个点，标的是剧本的两种写法。","context"),
        say("后来，唐涤生把它改成粤剧《六月雪》，让窦娥获救。原剧里，能被改过来的只有案卷上的罪名。","memory"),
        say("从戏台下来，地图再往南到铅山一带。下一篇读的是一封留存下来的元代家书，写信的人叫邓文原。","memory"),
      ],
      actions:[
        pin(null,"chuzhou","《元曲选》本 · 楚州","dou-fiction"),
        pin("一个刊本写扬州","yangzhou","较早刊本 · 扬州","dou-fiction"),
        drama("一个刊本写扬州","yangzhou","versions"),
        drama("唐涤生把它改成","chuzhou","adapted"),
        steer("往南到铅山",[117.95,29.8,1.03],"镜头向南 · 元人家书的行经地"),
        pin("到铅山一带","yanshan","铅山一带 · 家书所记行经地"),
        drama("写信的人叫邓文原","yanshan","letterHandoff"),
      ],
      relatedStories:[link("emotion-middle-deng-letter","邓文原的家书")],
      sources:[versions,adaptation,letter],
    },
  ],{shortLabels:true});
}
