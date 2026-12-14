import {arrow,character,episode,link,original,place,say} from "./pre-qin-episode-tools.mjs";

export const zhangJianId="emotion-sent-zhang-jian";
export const zhangJianTitle="张謇与大生纱厂：从纱锭到学堂";

const archive=["江苏省档案馆 · 大生纱厂创办初期档案","https://www.dajs.gov.cn/art/2021/10/8/art_123_9651.html"];
const factory=["中国机械工程数字博物馆 · 大生纱厂的设备与工场","https://museum.cmes.org/machinery/mechanism/detail/76639a4310314829b5b2bd158ad0dbf1"];
const ledger=["南通市档案馆 · 大生档案中的集股、开工与《厂约》","https://www.jssjw.gov.cn/art/2023/1/6/art_437_33393.html"];
const shanghai=["甘肃档案信息网 · 大生上海公所及其业务","https://www.cngsda.net/shjj/39865.jhtml"];
const tianSheng=["甘肃档案信息网 · 《申报》所载运机与天生港接驳","https://www.cngsda.net/mrda/44176.jhtml"];
const machine=["中国国家博物馆 · 纺织梳棉机","https://www.chnmuseum.cn/zp/zpml/csp/202008/t20200826_247332.shtml"];
const finance=["香港中文大学《二十一世纪》· 通州师范筹建及经费研究","https://www.cuhk.edu.hk/ics/21c/media/online/0208032.pdf#page=6"];
const school=["南通大学 · 张謇办学与南通师范、农科沿革","https://alumni.ntu.edu.cn/xyh/xyh/detail/?ele=detail&id=5788B343E4AA9CE2"];
const openingSchool=["《人民日报海外版》· 通州师范学校创办与开学","https://paper.people.com.cn/rmrbhwb/html/2013-09/20/content_1301052.htm"];
const collection=["江苏省档案馆 · 南通博物苑沿革","https://dajs.gov.cn/art/2016/10/10/art_120_9987.html"];
const nomination=["国家档案局 · 大生纱厂档案申报书及图录","https://www.saac.gov.cn/mowcn/cn/c100513/202312/675c5b62936747ef915feb460abf7e9a/files/49bb1f17fed340a48b78fd59297df769.pdf#page=18"];
const debt=["《中山大学学报》· 张謇与涩泽荣一：企业债务比较","https://xuebaosk.sysu.edu.cn/rc-pub/front/front-article/download/60061002/lowqualitypdf/Zhang%20Jian%20and%20Shibusawa%20Eiichi%EF%BC%9A%20%20Comparison%20of%20Early%20Industrial%20Entrepreneurs%20in%20China%20and%20Japan.pdf#page=4"];
const takeover=["《郑州航空工业管理学院学报》· 大生金融体系与银团接管","https://tsjyb.jsbc.edu.cn/_upload/article/files/75/69/7346c62b453cbd4126bdc45fd5a0/49a728ba-bf2e-4280-80b1-78e8b8c5456e.pdf#page=3"];
const after=["南通市档案馆 · 整理南通第一棉纺织厂档案","https://www.dajs.gov.cn/art/2024/12/26/art_40_43282.html"];
const treaty=["《马关条约》原文 · 赔款及通商口岸制造条款","https://zh.wikisource.org/zh-hans/马关条约"];
const biography=["新华社 · 张謇生平、唐闸办厂与南通兴学","https://www.xinhuanet.com/politics/2018-10/26/c_1123615101.htm"];
const baguaSource=["彰化县政府 · 八卦山纪念地","https://tourism.chcg.gov.tw/AttractionsContent.aspx?chk=4b8098ec-afe5-41e2-a13a-556d753118a3&id=139&l=TW"];
const liugongSource=["山东地方志 · 《威海市志》所载刘公岛失守","https://shandong-chorography.org/database/ba/section/2/article/466/"];
const passport=["1898年江海关运煤护照影像 · 公版","https://commons.wikimedia.org/wiki/File:Passport_of_coal_transportation_for_Dasheng_Cotton_Mill_in_1898.jpg"];
const facade=["1915年唐闸大生纱厂旧影 · 公版","https://commons.wikimedia.org/wiki/File:Facade_of_Dasheng_Cotton_Mill_in_1915.jpg"];

const places={
  bagua:place("彰化八卦山 · 接乙未战事",[120.554,24.075],baguaSource,"沿用上一篇的彰化定位。","left"),
  nantong:place("通州 · 今江苏南通",[120.857,32.016],archive,"沿用上一篇的通州点。旧城在长江北岸。","right"),
  tangzha:place("唐家闸 · 大生纱厂",[120.807,32.067],factory,"取今唐闸大生纱厂旧址一带。","above"),
  shanghai:place("上海 · 大生上海公所",[121.500,31.228],shanghai,"以上海旧城及沿黄浦江一带为区域参照，筹办初期机构地址曾变动。","right"),
  wusong:place("吴淞口 · 黄浦江入长江",[121.493,31.398],tianSheng,"说明上行水路的入口，弯折线为江路方向示意。","right"),
  estuary:place("长江下游 · 航段辅助点",[121.084,31.654],tianSheng,"只用来示意沿江上行，不是停靠点。","left"),
  tiansheng:place("天生港 · 转小轮进内河",[120.771,32.023],tianSheng,"取长江北岸旧港区约位，不细标1897年泊位。","left"),
  cotton:place("通州乡间 · 地方棉花和土布",[120.929,32.102],factory,"标近厂产棉地区的大致位置，不指定某村贡献原料。","right"),
  school:place("通州师范 · 千佛寺旧址一带",[120.865,32.007],finance,"取旧城东南三元桥一带，标早期校址而非现校区。","left"),
  museum:place("南通博物苑 · 濠河边",[120.871,32.010],collection,"今崇川区濠南路，取博物苑范围作定位。","right"),
  archive:place("南通市档案馆 · 厂务档案",[120.898,31.982],after,"以今南通市档案馆附近定位。","right"),
  liugong:place("威海湾 · 刘公岛",[122.185,37.507],liugongSource,"与前述黄海海战篇沿用同一坐标。灰线表示导览转场。","right"),
};

const art={src:"assets/tour/portraits/qing-dasheng.svg",cellSize:96,columns:4,
  roles:["founder","official","worker","student"],caption:"人物按身份绘制示意"};
const base={map:"taiwan",segment:0,mapLayout:"dasheng",prioritizeCityLabels:true,characterArt:art};
const lens=(id,bounds,start,compactStart=start)=>({regionalCamera:{id:"dasheng-"+id,bounds,start,compactStart}});
const coast=lens("coast",[114.7,21.65,126.24,34.3],[120.8,28,1],[120.7,27.75,.89]);
const river=lens("river",[120.38,30.97,121.92,32.37],[121.10,31.65,1],[121.12,31.72,.85]);
const works=lens("works",[120.53,31.85,121.08,32.27],[120.831,32.095,1],[120.83,32.105,.9]);
const city=lens("city",[120.73,31.90,120.98,32.14],[120.837,32.038,1],[120.851,32.047,.88]);
const north=lens("north",[116.45,29.75,125.11,39.33],[121.17,34.55,1],[121.17,34.63,.92]);
const industrial={...base,physical_map:true,contextMap:{replaceTerritories:true,references:[]}};
const pin=(cue,place,label,owner="reference")=>({type:"city-control",cue,place,label,owner});
const travel=(cue,path,direction,tone,until,traveler="boat")=>({
  ...arrow(cue,path,direction,tone,traveler,until),water:traveler==="boat",compact:true,priorityLabel:true,
  directionOverall:true,travelMs:3920,travelerCount:1,
});
const card=(cue,state,place,material)=>({type:"dasheng-visual",cue,state,place,locate:false,panelHeight:158,
  ...(material&&{material}),
});

export function zhangJianEpisode(quote){
  return episode(places,[
    {
      ...base,...coast,phase:"opening",when:"1895年 · 从彰化到长江口",area:"彰化 / 长江入海口 / 通州",
      heading:"从彰化沿海往北，长江口有个状元回乡办厂",
      caption:"1900年例底图参照战后格局 · 灰线是导览北移",
      opening:"上一站在台湾。这一站越过东海，落到长江北岸的通州。",
      sites:["bagua","nantong"],
      spoken:[
        say("上一站是彰化。沿海往北，到长江入海的地方。北岸的通州，就是今天的江苏南通。甲午战败后，清廷要赔款，条约还准许日本人在中国的通商口岸设厂。","context"),
        say("张謇是甲午年考中的状元。战败之后，两江总督张之洞请他筹办纱厂。他想用自己办的工厂带动本地生计。通州出棉，有很多织布的农家。就地收棉、就地纺纱，再把纱卖给织户，这里有做这门生意的条件。"),
      ],
      actions:[
        pin(null,"bagua","彰化 · 接乙未战事"),
        travel("沿海往北",["bagua","nantong"],"导览北移 · 彰化 → 长江口","dasheng-shift","甲午战败后","direction"),
        pin("北岸的通州","nantong","通州 · 今江苏南通","industry"),
        character("张謇是","nantong","张謇","founder","甲午科状元 · 回乡筹办纱厂","通州出棉"),
        card("就地收棉","local","nantong"),
      ],sources:[baguaSource,treaty,biography,archive,factory,ledger],
    },
    {
      ...industrial,...river,phase:"action",when:"1895—1897年 · 张罗机器和股本",area:"通州唐闸 / 上海",
      heading:"厂设在唐闸，筹款和机器还要靠上海",
      caption:"以长江口为参照 · 唐闸与上海公所分开标注",
      opening:"唐闸是将来纺纱的地方。江口另一边的上海，有机器、商人和办理汇款的人。",
      sites:["nantong","tangzha","shanghai"],
      spoken:[
        say("厂址选在通州城西北的唐家闸。那里靠内河，货能转到长江。张謇请人出钱认股，可是答应掏钱的人不多。大生在上海设公所，收付银钱，也经手机器、物料和纱的买卖。"),
        say("最后凑的是两样东西。官府原先买下的一批纺纱机器，有一部分分给通州厂，折价算作官股。商人和地方出资者交的银钱，记成商股，拿来付建厂和开工要用的开支。"),
      ],
      actions:[
        pin(null,"nantong","通州旧城 · 今南通"),
        pin("唐家闸","tangzha","唐家闸 · 拟建厂址","industry"),
        character("张謇请人出钱","tangzha","张謇","founder","募集股本","大生在上海"),
        pin("在上海设公所","shanghai","上海公所 · 汇款、购料、销纱","trade"),
        card("答应掏钱的人不多","raise","tangzha"),
        card("折价算作官股","official","shanghai"),
        card("记成商股","shares","tangzha"),
      ],sources:[archive,factory,ledger,shanghai,tianSheng],
    },
    {
      ...industrial,...river,phase:"action",when:"1897—1899年 · 机器到达唐闸",area:"上海 / 吴淞口 / 天生港 / 唐闸",
      heading:"机器由江船运到天生港，再换小轮进唐闸",
      caption:"蓝线按史料所见起讫和接驳点示意 · 非航迹复原",
      opening:"把地图放到江口，跟着机器从黄浦江出发，沿长江上行。",
      sites:["shanghai","wusong","tiansheng","tangzha"],
      spoken:[
        say("一八九七年底，上海的机器装船，从黄浦江进长江，往上游运到天生港。到了长江北岸，再换小轮，顺内河转到唐家闸。大船跑外江，小船接内河。"),
        say("除了机器，厂还得有煤来烧锅炉。江海关发下的运煤护照今天还在。它记的是给纱厂运煤的人要办的手续。等厂房和设备都到了位，一八九九年五月二十三日，大生纱厂正式开机。"),
      ],
      actions:[
        pin(null,"shanghai","上海 · 官机装船","trade"),
        travel("装船，从黄浦江",["shanghai","wusong","estuary","tiansheng"],"上行 · 上海 → 天生港","dasheng-ship","再换小轮"),
        pin("从黄浦江进长江","wusong","吴淞口 · 黄浦江入长江","water"),
        pin("运到天生港","tiansheng","天生港 · 大船卸机转小轮","water"),
        travel("再换小轮",["tiansheng","tangzha"],"内河接驳 · 天生港 → 唐家闸","dasheng-ship","除了机器"),
        pin("转到唐家闸","tangzha","唐家闸 · 机器进厂","industry"),
        card("江海关发下的运煤护照","passport","shanghai","dasheng-coal-pass"),
        card("正式开机","launch","tangzha"),
      ],sources:[tianSheng,shanghai,factory,ledger,passport],
    },
    {
      ...industrial,...works,phase:"action",when:"1899年开工后 · 从棉花到棉纱",area:"唐闸大生纱厂",
      heading:"棉絮怎么变成纱，跟着工序看一遍",
      caption:"依据馆藏梳棉机及纺纱设备绘制工序 · 厂房和机器布置为示意",
      opening:"地图停在唐闸。跟着棉花在机器之间走，看纱线最后怎样卷到纱管上。",
      sites:["tangzha","cotton"],
      spoken:[
        say("收来的棉花先分掉籽，清去杂物。梳棉机的滚筒把结团的纤维梳理开，再把纤维聚成松粗的棉条。看这里，出来的棉条还不是能织布的纱。"),
        say("几根棉条并成一根，拉得更匀。粗纱机先把它拉细、稍微加捻。最后，细纱机再拉细、拧紧，卷到纱管上。厂里的人守着设备，把机器纺出的纱整理成捆，备着出厂。"),
      ],
      actions:[
        pin(null,"cotton","通州乡间 · 供棉地区","trade"),
        pin("收来的棉花","tangzha","大生纱厂 · 由棉到纱","industry"),
        card("先分掉籽","clean","tangzha"),
        card("梳棉机的滚筒","carding","tangzha"),
        card("几根棉条并成一根","drawing","tangzha"),
        card("粗纱机先","roving","tangzha"),
        card("细纱机再","spinning","tangzha"),
        character("厂里的人守着设备","tangzha","大生纱厂工人","worker","整理棉纱，装包出厂"),
        card("整理成捆","pack","tangzha"),
      ],sources:[machine,factory,archive],
    },
    {
      ...industrial,...river,phase:"resolution",when:"1899年后 · 买棉、卖纱与用工",area:"唐闸 / 通州 / 上海",
      heading:"纱卖出去，账上才有下一批棉花的钱",
      caption:"棕线表示纱的销路，厂务往来不等于唯一销路",
      opening:"唐闸是生产端。乡里的织户和上海市场，都是机器纱找买主的地方。",
      sites:["tangzha","nantong","shanghai"],
      spoken:[
        say("大生用本地棉花，纺成的纱可以供应织户，也经上海的公所出售。买棉、付工钱、卖纱收款，都得记上账。等棉纱卖得出去，厂里渐渐有了利润，地方人也多了一条进厂谋生的路。","resolution"),
        say("把后来的旧照片放在唐闸看。这是一九一五年拍的大生厂房，比开机晚了十多年。照片留下厂房，账册则记得银钱是怎样收支的。","memory"),
      ],
      actions:[
        pin(null,"tangzha","唐闸 · 纱厂","industry"),
        pin("可以供应织户","nantong","通州一带 · 本地织户","trade"),
        travel("经上海的公所出售",["tangzha","tiansheng","estuary","wusong","shanghai"],"下行 · 唐闸所产棉纱经上海出售","dasheng-market","买棉、付工钱"),
        pin("经上海的公所出售","shanghai","上海公所 · 帮办销纱","trade"),
        card("都得记上账","ledger","tangzha"),
        card("后来的旧照片","facade","tangzha","dasheng-mill-photo"),
      ],sources:[archive,factory,shanghai,ledger,facade],
    },
    {
      ...industrial,...city,phase:"aftermath",when:"1902—1903年 · 从唐闸工厂到通州师范",area:"唐闸 / 通州城东南",
      heading:"从纱厂的余利里拨一份，给通州师范用",
      caption:"绿色虚线表示经费来源 · 不同于前面的水运路线",
      opening:"唐闸的账册与通州旧城东南的教室之间，有一笔明确写下的经费。",
      sites:["tangzha","school"],
      spoken:[
        say("张謇想办小学，得先有教书的人。一九〇二年，他筹办通州师范，拿自己在大生积下的薪俸，亲友也帮忙。第二年，师范学校开学。"),
        say("为了让学校接着办，他还说服纱厂股东，从可分派的余利中拨出十四分之一，补助学校。这笔补助有年限，学校也有其他收入。办厂的盈余，就这样有一部分进了师范的账。","memory"),
      ],
      actions:[
        pin(null,"tangzha","唐闸 · 大生纱厂","industry"),
        pin("筹办通州师范","school","通州师范 · 旧城东南","school"),
        character("他筹办通州师范","school","张謇","founder","筹建师范，培养小学师资","第二年"),
        card("拿自己在大生积下的薪俸","startupSchool","school"),
        character("师范学校开学","school","师范生","student","在通州学做教师","为了让学校接着办"),
        travel("拨出十四分之一",["tangzha","school"],"经费流向 · 纱厂余利拨给师范","dasheng-fund",null,"letter"),
        card("拨出十四分之一","shareSchool","school"),
      ],sources:[finance,openingSchool,school,ledger],
    },
    {
      ...industrial,...city,phase:"aftermath",when:"1905年起 · 濠河边与唐闸旁",area:"通州师范 / 南通博物苑 / 唐闸",
      heading:"工厂旁边有了学技术的人，濠河边有了博物苑",
      caption:"按学校、博物苑所在地标示 · 纺织教育以唐闸一带定位",
      opening:"从师范的教室再往外看，机器也能进课堂，收藏也能开放给公众。",
      sites:["school","museum","tangzha"],
      quote,
      spoken:[
        say("一九〇五年，张謇在濠河边办起南通博物苑，人们可以来看本地的动植物和征集到的历史文物。后来，大生又筹办纺织教育，培训熟悉机器和工序的人。","memory"),
        say("他把办学和办实业连在一起，常用几个字说这层关系。"),
        ...(quote?[say(quote.text,"quote")]:[]),
      ],
      actions:[
        pin(null,"school","通州师范 · 早期校址","school"),
        pin("濠河边办起南通博物苑","museum","濠河 · 南通博物苑","school"),
        card("本地的动植物","museum","museum"),
        pin("大生又筹办纺织教育","tangzha","唐闸 · 工厂与纺织教育","industry"),
        card("培训熟悉机器","training","tangzha"),
        ...(quote?[original(quote)]:[]),
      ],sources:[collection,school,factory,nomination],
    },
    {
      ...industrial,...city,map:"today",eraLabel:"民国 · 大生接管与后世寻迹",phase:"aftermath",when:"1925—1926年及以后 · 大生的账本",area:"唐闸 / 南通市档案馆",
      heading:"银团接管了纱厂，早年的兴学经费也留下了记录",
      caption:"当代底图用来定位寻迹点 · 事件年份见旁白",
      opening:"片尾回到两份记录，一份是企业的债务和账册，一份是后来保下来的工业记忆。",
      sites:["tangzha","school","archive"],
      spoken:[
        say("后来大生添厂、扩大经营，借的款也越来越多。周转困难以后，一九二五年，债权银行组成的银团接管大生各纺织厂。第二年，张謇去世。"),
        say("机器早年挣的钱，确实帮了师范办学。兴学要年年开支，厂里也有难以周转的时候。今天在唐闸还能看厂址，在档案馆还能从收支、股东会和后来的厂务材料里，看到这两件事是怎么连在一起的。","memory"),
      ],
      actions:[
        pin(null,"tangzha","唐闸 · 大生纱厂","industry"),
        card("一九二五年","taken","tangzha"),
        pin("确实帮了师范办学","school","通州师范 · 经费曾获大生补助","school"),
        pin("在档案馆还能","archive","南通市档案馆 · 大生档案","school"),
        card("从收支、股东会","archives","archive"),
      ],sources:[debt,takeover,archive,after,finance],
    },
    {
      ...base,...north,phase:"aftermath",when:"回到1895年 · 南通至威海",area:"南通 / 黄海 / 刘公岛",
      heading:"从南通的厂房，转回甲午战事收尾前的刘公岛",
      caption:"时间回拨至1895年初 · 灰线表示导览方向",
      opening:"从长江口沿海往北，下一站在山东半岛东面的威海湾。",
      sites:["tangzha","liugong"],
      spoken:[
        say("张謇从棉花和纱线做起，想让工厂带起地方的学校。南通还留下了厂房、学堂和博物苑。","memory"),
        say("现在把时间拨回一八九五年初，从长江口沿海向北，到山东的威海湾。条约尚未签订，北洋舰队已经困在刘公岛附近。下一篇去看威海卫最后怎样失守。","transition"),
      ],
      actions:[
        pin(null,"tangzha","南通唐闸 · 大生纱厂"),
        travel("从长江口沿海向北",["tangzha","liugong"],"导览北移 · 长江口 → 威海湾","dasheng-shift",null,"direction"),
        pin("到山东的威海湾","liugong","威海湾 · 接刘公岛"),
      ],relatedStories:[link("guard-mq-liugongdao","威海卫失守前后")],sources:[archive,collection,liugongSource],
    },
  ],{eraLabel:"晚清 · 大生纱厂与南通兴学",shortLabels:true});
}
