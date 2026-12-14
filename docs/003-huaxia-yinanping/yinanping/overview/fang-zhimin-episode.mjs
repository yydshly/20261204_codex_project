import {arrow,character,episode,link,original,place,say} from "./pre-qin-episode-tools.mjs";

export const fangZhiminId="emotion-exp-fang-zhimin";
export const fangZhiminTitle="方志敏的手稿怎样走出南昌监狱";

const museum=["中国国家博物馆 · 方志敏《清贫》《可爱的中国》手稿","https://www.chnmuseum.cn/zp/zpml/gmww/202112/t20211207_252708.shtml"];
const qingpin=["方志敏《清贫》· 1935年5月26日，长沙理工大学所载释文","https://www.csust.edu.cn/__local/4/99/C8/6F8FF8227524A8B000243E23C4D_6D2E4AE9_ECBC2.pdf#page=141"];
const archive=["共产党员网 · 两篇手稿的传递与入藏","https://www.12371.cn/2021/12/13/ARTI1639397042575564.shtml"];
const geyuan=["横峰县博物馆 · 闽浙赣苏区旧址史迹展","https://www.jxhfbwg.com/col.jsp?id=131"];
const school=["中央党史和文献研究院 · 苏区学校与识字班","https://www.dswxyjy.org.cn/n1/2019/0228/c423732-30928850.html"];
const anhui=["旌德县人民政府 · 红军北上抗日先遣队在旌德","https://www.ahjd.gov.cn/News/show/649958.html"];
const xun=["宣城市退役军人事务局 · 寻淮洲受伤与茂林墓碑","https://tyjr.xuancheng.gov.cn/Content/show/1220907.html"];
const heritage=["江西省第六批省级文物保护单位名单 · 陇首、怀玉山","https://ncx.nc.gov.cn/ncxrmzf/file/uploadfiles/201803/22/2018032211403424810370.pdf#page=34"];
const arrest=["《方志敏全集》注及被俘日期考辨 · 人民网","https://dangshi.people.com.cn/n/2015/0706/c85037-27258714.html"];
const transfer=["黄埔军校同学会《黄埔》· 1935年2月3日江西《中央日报》报道影印与转录","https://www.huangpu.org.cn/hpzz/202305/P020230530367763486737.pdf#page=51"];
const cheng=["中央纪委网站 · 高家骏、程全昭传递狱中文稿","https://m.ccdi.gov.cn/content/da/d4/10810.html"];
const chengLocal=["《杭州日报》· 临平地方档案中的高家骏和程全昭","https://mdaily.hangzhou.com.cn/hzrb/2025/07/02/article_detail_1_20250702A029.html"];
const accounts=["阎晶明《同怀》书摘 · 冯雪峰对转交过程的回忆","https://www.nationalreading.gov.cn/tshzx/202503/t20250311_887135.html"];
const edition=["《文汇报》· 上海展览所列早期刊本与谢澹如保存的手稿","https://www.whb.cn/zhuzhan/cs/20220802/479083.html"];
const zhao=["新华社 · 东北烈士纪念馆与赵一曼遗书","https://www.xinhuanet.com/politics/20250626/463ac6d58f0844329e793d7e90a35555/c.html"];

const places={
  nanchang:place("南昌 · 当时江西省会",[115.891,28.683],transfer,"接上一篇落点。看守所用南昌城区约位。","left"),
  geyuanSite:place("葛源 · 今上饶横峰县",[117.665,28.601],geyuan,"闽浙赣苏区机关旧址在葛源镇枫林村，图点标镇区一带。","left"),
  central:place("南京 · 国民政府所在地",[118.800,32.050],archive,"用于辨认1930年代国民政府所在地。","right"),
  tan:place("谭家桥 · 今安徽黄山",[118.253,30.102],anhui,"标谭家桥镇一带，行军线只示起讫。","right"),
  maolin:place("茂林 · 今安徽泾县",[118.271,30.500],xun,"按茂林镇约位，寻淮洲负重伤后转移至此。","right"),
  longshou:place("怀玉山陇首一带 · 今玉山县",[118.091,28.866],heritage,"取历史事发的山地约位。馆藏说明记德兴，今列入玉山县名下的文保旧址。","left"),
  yushan:place("玉山县城",[118.244,28.682],arrest,"以县城约位，代表押解经过的地点。","right"),
  shangrao:place("上饶 · 押解中转",[117.966,28.451],transfer,"图点取旧城一带，1935年2月从此押往南昌。","right"),
  hangzhou:place("杭州 · 程全昭出发地",[120.167,30.254],chengLocal,"仅标三座记载过的城市，所乘交通工具和途经站点从略。","right"),
  shanghai:place("上海 · 文稿传递和刊印",[121.473,31.230],edition,"多位经手人在上海活动，按城市显示。","right"),
  beijing:place("北京 · 中国国家博物馆",[116.401,39.905],museum,"标现今馆藏所在地，连线表示去向。","left"),
  zhuhe:place("珠河一带 · 今黑龙江尚志",[127.963,45.214],zhao,"此处用于衔接赵一曼篇。","right"),
};
const lens=(id,bounds,start,compactStart=start)=>({regionalCamera:{id:"fang-zhimin-"+id,bounds,start,compactStart}});
const east=lens("east",[112.6,25.9,122.5,33.7],[117.9,30.11,1.03],[117.6,30.38,.9]);
const mountains=lens("mountains",[116.6,27.75,119.7,31.65],[117.99,29.59,1],[118.1,29.67,.85]);
const jiangxi=lens("jiangxi",[114.45,27.6,119.38,30.08],[117.02,28.68,1.06],[117.08,29.10,.87]);
const city=lens("city",[115.6,28.35,116.15,29.0],[115.88,28.74,1],[115.9,28.84,.91]);
const country=lens("country",[108,25.2,132.6,48.5],[119.3,36.94,1.04],[119.6,38.82,.86]);

const art={src:"assets/tour/portraits/republic-ji-hongchang.svg",cellSize:96,columns:4,
  roles:["officer","clerk","courier","reader"],caption:"人物标识为身份剪影示意"};
const base={map:"wartime-control",segment:0,mapLayout:"fang-zhimin",prioritizeCityLabels:true,characterArt:art,
  physical_map:true,contextMap:{replaceTerritories:true,references:[]}};
const pin=(cue,place,label,owner="fang-site")=>({type:"city-control",cue,place,label,owner});
const actor=(cue,place,name,role,detail,until)=>({...character(cue,place,name,role,detail,until),compact:true});
const route=(cue,points,label,tone,until)=>({
  ...arrow(cue,points,label,tone,tone==="fang-view"?"direction":"party",until),
  compact:true,priorityLabel:true,directionOverall:true,travelMs:3800,travelerCount:1,
});
const card=(cue,state,place,material)=>({type:"fang-zhimin-visual",cue,state,place,locate:false,
  panelHeight:material?148:132,...(material&&{material})});
const quote={text:"除了一只怀表和一支自来水笔之外，一个铜板都没有搜出。",by:"方志敏《清贫》· 据选本释文"};

export function fangZhiminEpisode(){
  return episode(places,[
    {
      ...base,...east,phase:"opening",when:"1934年 · 江西和皖南",area:"南昌 / 南京 / 横峰葛源",
      heading:"先找到南昌，再向东看山区里的根据地",
      caption:"1934年 · 分点标国民政府与苏区机关",
      opening:"南昌是省会。向东是横峰葛源，向东北到南京。地图用地点交代当时两方。",
      sites:["nanchang","geyuanSite","central"],
      spoken:[
        say("吉鸿昌篇末，地图转到了江西南昌。先把时间拨回一九三四年。南京是国民政府所在地，南昌是江西省会。向东走，就到了横峰的葛源。","context"),
        say("闽浙赣苏区曾在葛源设立机关。这片根据地由共产党组织，方志敏是创建者之一，曾任苏维埃政府主席。除军队和机关，附近县里还有学校和识字班。国民党军正在向根据地进攻，双方在这一带交战。"),
      ],
      actions:[pin(null,"nanchang","南昌 · 江西省会"),pin("南京是国民政府","central","南京 · 国民政府","fang-capture"),
        route("向东走",["nanchang","geyuanSite"],"视线向东 → 横峰葛源","fang-view","方志敏是"),
        pin("横峰的葛源","geyuanSite","葛源 · 闽浙赣苏区机关旧址","fang-area"),
        card("在葛源设立机关","positions","geyuanSite"),
        actor("方志敏是","geyuanSite","方志敏","officer","赣东北根据地创建者之一","除军队和机关"),
        card("学校和识字班","schools","geyuanSite"),card("向根据地进攻","pressure","geyuanSite")],
      sources:[geyuan,school,museum,archive],
    },
    {
      ...base,...mountains,phase:"action",when:"1934年11月—1935年1月 · 北上与回撤",area:"横峰 / 皖南谭家桥 / 泾县茂林 / 怀玉山",
      heading:"从赣东北进入皖南，受挫后向怀玉山回撤",
      caption:"虚线连有记载的地点 · 各支队伍走法不一",
      opening:"往北看谭家桥和茂林，再沿返回方向看到赣浙边上的怀玉山区。",
      sites:["geyuanSite","tan","maolin","longshou"],
      spoken:[
        say("一九三四年十一月，方志敏参加率领红军北上抗日先遣队。他任红十军团军政委员会主席。队伍从赣东北向北进入皖南，在谭家桥和国民党军交战，打了败仗。"),
        say("红十九师师长寻淮洲在战斗中受重伤，被转移到泾县茂林后去世。其他部队继续转移，到次年一月，退回到赣浙交界附近的怀玉山区。有人冲出去，也有人没能走出包围。"),
      ],
      actions:[pin(null,"geyuanSite","赣东北 · 葛源","fang-area"),route("向北进入皖南",["geyuanSite","tan"],"由赣东北向北 → 皖南","fang-move","红十九师师长"),
        pin("在谭家桥","tan","谭家桥 · 1934年12月战斗","fang-capture"),card("打了败仗","setback","tan"),
        actor("寻淮洲在战斗中","tan","寻淮洲","officer","红十九师师长 · 在谭家桥负重伤","被转移到"),
        card("寻淮洲在战斗中","xun","tan"),route("被转移到",["tan","maolin"],"伤后转移 → 泾县茂林","fang-move","其他部队继续"),
        pin("泾县茂林","maolin","茂林 · 寻淮洲去世"),route("退回到",["tan","longshou"],"主线方向示意 · 皖南向南 → 怀玉山","fang-capture"),
        pin("怀玉山区","longshou","怀玉山区 · 陇首一带","fang-capture"),card("没能走出包围","retreat","longshou")],
      sources:[archive,anhui,xun,arrest],
    },
    {
      ...base,...jiangxi,phase:"action",when:"1935年1—2月 · 被俘与押解",area:"陇首 / 玉山 / 上饶 / 南昌",
      heading:"两名士兵搜到一只表、一支笔",
      caption:"搜身见于《清贫》 · 图线只连接有记载的押解地",
      opening:"先找怀玉山的陇首一带，再跟着地点经过玉山、上饶，向西到南昌。",
      sites:["longshou","yushan","shangrao","nanchang"],
      spoken:[
        say("一九三五年一月底，方志敏在怀玉山陇首附近被俘。后来的馆藏说明写德兴，今天的被俘旧址在玉山县。先在图上标这一带。"),
        say("他几个月后在《清贫》里回忆，两名国民党军士兵从林中找到他，想搜出钱或首饰。他写道。"),
        say(quote.text,"quote"),
        say("方志敏先被押到玉山县城，又被转到上饶。二月初，人从上饶继续向西，被押到南昌，关在国民党军法处看守所。"),
      ],
      actions:[pin(null,"longshou","陇首 · 今玉山县境内","fang-capture"),card("今天的被俘旧址","longshou","longshou"),
        card("两名国民党军士兵","search","longshou"),card(quote.text,"close","longshou"),
        {...original(quote,"方志敏先被押到"),beat:null},
        route("先被押到",["longshou","yushan","shangrao"],"陇首 → 玉山县城 → 上饶","fang-capture","继续向西"),
        pin("玉山县城","yushan","玉山县城 · 押解经过","fang-capture"),pin("转到上饶","shangrao","上饶 · 转押地","fang-capture"),
        route("继续向西",["shangrao","nanchang"],"从上饶向西 → 南昌","fang-capture"),
        pin("被押到南昌","nanchang","南昌 · 军法处看守所按城区定位","fang-capture"),card("军法处看守所","custody","nanchang")],
      sources:[museum,heritage,arrest,transfer,qingpin],
    },
    {
      ...base,...city,phase:"action",when:"1935年春夏 · 南昌狱中写作",area:"南昌城区",
      heading:"《清贫》里，他把经手的钱和身边的东西写到一起",
      caption:"《清贫》· 中国国家博物馆藏",
      opening:"点开原页，可以看到竖行手迹。原声按长沙理工大学所载释文朗读。",
      sites:["nanchang"],
      spoken:[
        say("关在南昌的时候，方志敏用笔写下自己的经历。《清贫》在五月二十六日写成。他把搜身的事写在文章里，也说明筹集的公款用到了哪里，自己身边又留下了什么。"),
      ],
      actions:[pin(null,"nanchang","南昌 · 狱中手稿写作地","fang-capture"),
        card("用笔写下","writing","nanchang"),card("《清贫》在五月","qingpin","nanchang","fang-qingpin"),
        card("筹集的公款","distinction","nanchang")],
      sources:[museum,qingpin,archive],
    },
    {
      ...base,...city,phase:"action",when:"1935年 · 《可爱的中国》",area:"南昌城区",
      heading:"他另写一篇，想象后来人会过上怎样的日子",
      caption:"《可爱的中国》· 中国国家博物馆藏",
      opening:"这份狱中手稿从写作时的处境落笔，继而写到中国山河和百姓生活。",
      sites:["nanchang"],
      spoken:[
        say("另一篇《可爱的中国》，也写在狱中。他写中国的山河、百姓受的苦，还想象人们有一天能过上怎样的日子。写好的纸留在看守所里，要能让外面的人读到，还得有人接手。"),
      ],
      actions:[pin(null,"nanchang","南昌 · 狱中手稿写作地","fang-capture"),
        card("另一篇《可爱的中国》","lovely","nanchang","fang-lovely-china"),card("怎样的日子","future","nanchang"),
        card("还得有人接手","hands","nanchang")],
      sources:[museum,archive],
    },
    {
      ...base,...east,phase:"resolution",when:"1935年 · 南昌、杭州和上海",area:"南昌 / 杭州 / 上海",
      heading:"文书、女教师和同狱的人，先后接过这些纸",
      caption:"地点线分两批传递 · 具体路线和逐件交接各有说法",
      opening:"看程全昭从杭州到南昌，再去上海。胡逸民受托的另一条线随后出现。",
      sites:["nanchang","hangzhou","shanghai"],
      spoken:[
        say("看守所里有个文书叫高家骏。他请在杭州教小学的程全昭来帮忙。程全昭先从杭州到了南昌，接过一部分信件和文稿，再往东北去上海。","resolution"),
        say("方志敏也把文稿托给同狱的胡逸民。八月六日，方志敏在南昌遇害。胡逸民后来出狱，按展览资料的记载，把受托的文稿带到了上海。"),
        say("这些材料经过多次转递。哪一页先由谁接到，有些细节在后来回忆中说法不同。可以确认的是，有人从狱中把稿件带出，又有人接着保存。"),
      ],
      actions:[pin(null,"nanchang","南昌 · 文稿交托地"),actor("文书叫高家骏","nanchang","高家骏","clerk","看守所文书 · 托程全昭转递","程全昭先从"),
        pin("在杭州教小学","hangzhou","杭州 · 程全昭原在此教书","fang-manuscript"),
        actor("教小学的程全昭","hangzhou","程全昭","courier","小学教员 · 协助递送文稿","先从杭州"),
        route("先从杭州到了南昌",["hangzhou","nanchang"],"程全昭从杭州向西南 → 南昌","fang-view","再往东北"),
        card("接过一部分信件和文稿","handoff","nanchang"),
        route("再往东北",["nanchang","shanghai"],"程全昭向东北 → 上海","fang-paper","同狱的胡逸民"),
        pin("去上海","shanghai","上海 · 接收文稿","fang-manuscript"),
        actor("同狱的胡逸民","nanchang","胡逸民","reader","同狱者 · 另有文稿托付","八月六日"),card("在南昌遇害","death","nanchang"),
        route("把受托的文稿",["nanchang","shanghai"],"胡逸民出狱后 → 上海","fang-paper"),
        card("后来回忆中说法不同","accounts","shanghai")],
      sources:[cheng,chengLocal,archive,museum,accounts],
    },
    {
      ...base,...country,phase:"aftermath",when:"1936年以后 · 上海保存、北京入藏",area:"南昌 / 上海 / 北京 / 黑龙江珠河",
      heading:"写字的人没能离开，写下的纸到了后来人的手上",
      caption:"上海标保存和刊印 · 北京标今藏地 · 珠河接下篇",
      opening:"从上海的手稿传递与刊本说起，最后回到今天的馆藏，再向东北看。",
      sites:["shanghai","beijing","zhuhe"],
      spoken:[
        say("在上海，胡子婴、章秋阳和宋庆龄等人参与了转递。后来，谢澹如把手稿保存下来。一九三九年，他在上海印书，两篇文章在书里一起刊出。","memory"),
        say("展览资料记载，一九五三年，两篇手稿拨交北京收藏。今天可以在中国国家博物馆的藏品记录里看到它们。"),
        say("从上海向北再望远一些，到东北的珠河。约一年后，赵一曼在赴难途中，也留下了写给儿子的信。下一篇从那张纸讲起。"),
      ],
      actions:[pin(null,"shanghai","上海 · 接递、保存、刊印","fang-manuscript"),
        card("胡子婴、章秋阳","safekeeping","shanghai"),
        actor("谢澹如把手稿","shanghai","谢澹如","reader","保存原稿，后来刊印遗著","一九五三年"),
        card("一九三九年","print","shanghai"),
        route("拨交北京收藏",["shanghai","beijing"],"原稿后来由北京入藏","fang-paper","向北再望远"),
        pin("中国国家博物馆","beijing","北京 · 中国国家博物馆","fang-manuscript"),card("藏品记录里","collection","beijing"),
        card("从上海向北","close","beijing"),
        route("向北再望远",["shanghai","zhuhe"],"视线向东北 → 珠河 · 下一篇","fang-view"),
        pin("东北的珠河","zhuhe","珠河 · 今黑龙江尚志 · 接赵一曼")],
      sources:[archive,museum,accounts,edition,zhao],relatedStories:[link("emotion-hero-zhao-yiman","赵一曼留给儿子的信")],
    },
  ],{eraLabel:"民国 · 狱中手稿",shortLabels:true});
}
