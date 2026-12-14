import {arrow,character,episode,link,original,place,say} from "./pre-qin-episode-tools.mjs";

export const wuLiandeId="emotion-v3-wu-liande";
export const wuLiandeTitle="伍连德到哈尔滨：一座城怎么一起防疫";

const archive=["国家档案局 · 伍连德与哈尔滨防治鼠疫、霍乱档案文献","https://www.saac.gov.cn/mowcn/cn/6sbs/202512/e293b373c6604aa2b45ce1f33d62875c.shtml"];
const localAid=["中国人民大学清史研究所 · 哈尔滨疫事中的商会、地方救助与防疫","https://iqh.ruc.edu.cn/old/qdzwgxyj/zwgx_yjqy/wh/c536e8e01b374d1fa51c5b1a1a91e2f3.htm"];
const jurisdiction=["杜丽红 · 《清季哈尔滨防疫领导权争执之背景》","https://www.mh.sinica.edu.tw/MHDocument/PublicationDetail/PublicationDetail_1505.pdf"];
const university=["北京大学公共卫生学院 · 伍连德抵达哈尔滨及防疫经历","https://sph.pku.edu.cn/info/1039/4658.htm"];
const school=["哈尔滨医科大学 · 伍连德、林家瑞与滨江医学专门学校","https://www.hrbmu.edu.cn/info/1041/10751.htm"];
const nationalLibrary=["新加坡国家图书馆 · 伍连德馆藏与哈尔滨初次防疫","https://biblioasia.nlb.gov.sg/all-sections/vol-16-issue-2-jul-sep-2020-plague/"];
const newspaper=["《济南大学学报》· 《大公报》所见东北鼠疫防控及梅耶士病故","https://journal.ujn.edu.cn/zh/article/21388707/?viewType=HTML"];
const records=["国立故宫博物院期刊 · 清季《收发电档》所见东三省防疫及伤亡","https://www.npm.gov.tw/NewChineseArtDownload.ashx?bid=3745"];
const conference=["Wellcome Collection · 奉天万国鼠疫研究会报告原刊","https://wellcomecollection.org/works/f5rfkfp4"];
const conferenceDates=["新华网 · 伍连德赴哈尔滨与奉天万国鼠疫研究会","https://www.xinhuanet.com/politics/2015-03/19/c_127595372.htm"];
const society=["上海市医学会 · 伍连德自传中1914年商议筹办医学会的回忆","https://www.shsma.org.cn/web/humanity?news_id=41537&type=people_detail"];
const museum=["哈尔滨医科大学 · 伍连德纪念馆与东三省防疫事务总处旧址","https://www.hrbmu.edu.cn/info/1461/10389.htm"];
const railPhoto=["《哈尔滨傅家甸防疫撮影》· 哈尔滨防疫局旧影","https://commons.wikimedia.org/wiki/File:哈尔滨傅家甸防疫撮影.哈尔滨防疫局.jpg"];
const next=["福州市方志委 · 林觉民生平及福州、香港、广州的往来","https://www.fuzhou.gov.cn/zgfzzt/zjrc/mdfc/mdrj/202204/t20220420_4347563.htm"];

const places={
  fuchiatien:place("傅家甸 · 今哈尔滨道外一带",[126.638,45.779],jurisdiction,"沿用侨批篇末的点位，标旧街区一带，未复原1910年的管辖线。","right"),
  daoli:place("道里 · 中东铁路附属地一带",[126.612,45.763],jurisdiction,"用当时管辖核心区的大致位置对照傅家甸，点位不等于附属地范围。","left"),
  songhua:place("松花江 · 哈尔滨城北江段",[126.614,45.788],jurisdiction,"标城市附近河段，旧城地物用今天河道作参照。","above"),
  manzhouli:place("满洲里 · 边境铁路口岸",[117.431,49.581],records,"标大规模疫情早期记录集中的口岸一带，未判定唯一首发点。","left"),
  hailar:place("海拉尔 · 铁路沿线",[119.741,49.218],university,"标铁路沿线城市区域。","above"),
  changchun:place("长春 · 铁路接续处",[125.324,43.906],records,"标长春当时两段铁路相接一带，未复原车站原址。","right"),
  fengtian:place("奉天 · 今沈阳",[123.431,41.806],conference,"按奉天城区定位，未标大会会场门牌。","right"),
  tianjin:place("天津 · 陆军军医学堂所在城",[117.205,39.129],conferenceDates,"表示伍连德赴哈尔滨前任教的城市，不指认出发车站。","left"),
  museum:place("伍连德纪念馆 · 保障街",[126.645,45.773],museum,"今保障街140号一带，标后来防疫机构旧址，不当作1910年所有活动的地点。","right"),
  shanghai:place("上海 · 1914年医学会筹议",[121.490,31.234],society,"以城市尺度标伍连德在此征询医界意见，未定位会面地址。","right"),
  fuzhou:place("福州 · 林觉民故乡",[119.299,26.084],next,"同林觉民篇的福州坐标。","left"),
};

const base={map:"qing-ending",mapLayout:"wu-liande",prioritizeCityLabels:true,characterArt:{
  src:"assets/tour/portraits/qing-wu-liande.svg",cellSize:96,columns:5,
  roles:["wu","lin","clerk","attendant","doctor"],caption:"身份剪影示意 · 伍连德图标参考1911年肖像",
}};
const local={...base,physical_map:true,contextMap:{replaceTerritories:true,references:[]}};
const lens=(id,bounds,start,compactStart)=>({regionalCamera:{id:"wu-liande-"+id,bounds,start,compactStart}});
const northeast=lens("northeast",[112,38.9,134.5,53.2],[123.8,46.3,1],[122.5,48,.92]);
const approach=lens("approach",[114.2,36.7,130.3,49.3],[122.2,43.2,1],[122.04,44.55,.9]);
const city=lens("old-city",[126.46,45.66,126.79,45.92],[126.622,45.77,1],[126.626,45.83,.87]);
const heritage=lens("institutions",[112.4,27.6,132.2,49.5],[123.9,37.5,1],[122.8,39,.9]);
const coast=lens("return-south",[108.6,21.4,134.2,51.1],[121.7,36,1],[120.8,40.4,.87]);
const pin=(cue,place,label,owner="wu-site")=>({type:"city-control",cue,place,label,owner});
const visual=(cue,state,place,material)=>({type:"wu-liande-visual",cue,state,place,panelHeight:166,locate:false,...(material&&{material})});
const travel=(cue,path,label,tone,until,traveler="direction",travelMs=4000)=>({
  ...arrow(cue,path,label,tone,traveler,until),compact:true,priorityLabel:true,directionOverall:true,travelMs,travelerCount:1,
});
const eastLine=["manzhouli","hailar","fuchiatien"];
const southLine=["fuchiatien","changchun","fengtian"];

export function wuLiandeEpisode(quote){
  return episode(places,[
    {
      ...base,...northeast,phase:"opening",when:"1910年秋冬 · 东北的铁路",area:"满洲里 / 海拉尔 / 哈尔滨 / 长春 / 奉天",
      heading:"先看铁路把哪些地方接在了一起",
      caption:"1910年例底图 · 虚线接沿线城市，不复原轨道全线",
      opening:"接侨批篇末的哈尔滨。先拉远，认清边境口岸、松花江畔的铁路枢纽和关内方向。",
      sites:["manzhouli","hailar","fuchiatien","changchun","fengtian"],
      spoken:[
        say("接着侨批篇末，我们到了哈尔滨。先把地图拉开，往西北，是靠近俄国边境的满洲里。铁路从满洲里经海拉尔向东，到松花江边的哈尔滨。再向南，经长春通到奉天。","context"),
        say("一九一零年秋，满洲里一带已有疫事记录。入冬前后，哈尔滨、长春、奉天等铁路沿线也陆续报告疫情。临近年节，还有旅客和外出做工的人想回乡。"),
      ],
      actions:[
        pin(null,"fuchiatien","哈尔滨 · 接侨批篇"),
        pin("俄国边境的满洲里","manzhouli","满洲里 · 边境口岸"),
        travel("铁路从满洲里经海拉尔向东",eastLine,"中东铁路向东 · 满洲里 → 哈尔滨","wu-rail","再向南","rail"),
        pin("经海拉尔向东","hailar","海拉尔 · 西段铁路沿线"),
        travel("再向南，经长春",southLine,"铁路向南 · 哈尔滨 → 长春 → 奉天","wu-rail","一九一零年秋","rail"),
        pin("经长春通到奉天","changchun","长春 · 南北铁路接续"),
        pin("经长春通到奉天","fengtian","奉天 · 今沈阳"),
        visual("也陆续报告疫情","railReports","fuchiatien"),
      ],sources:[archive,records,university,jurisdiction],
    },
    {
      ...local,...city,phase:"action",when:"1910年11月 · 傅家甸先怎样自救",area:"松花江 / 道里 / 傅家甸",
      heading:"道里和傅家甸挨着，防疫却归不同的人管",
      caption:"旧城区约位 · 不绘制未经复原的管辖线",
      opening:"推近松花江南岸，分清道里与傅家甸。先看看伍连德到来前当地人在做什么。",
      sites:["songhua","daoli","fuchiatien"],
      spoken:[
        say("推近松花江南岸。道里有俄方管理的铁路附属地，东北侧的傅家甸主要由中国地方官管理。同一座城市，疫报和防疫办法却要分头商量。"),
        say("十一月，傅家甸警察局长柳德臣注意到旅客多住客栈。他和商会商量防疫。后来地方官、商会和医士合办卫生局，借商会场地开会，又安排医士、巡警和书记挨户查验。有的病人被送往临时病院。"),
      ],
      actions:[
        pin(null,"songhua","松花江 · 哈尔滨城北"),
        pin("道里有俄方管理","daoli","道里 · 俄方管理的铁路附属地","wu-rail-side"),
        pin("傅家甸主要由","fuchiatien","傅家甸 · 中国地方官辖区"),
        visual("防疫办法却要分头商量","jurisdictions","fuchiatien"),
        visual("傅家甸警察局长柳德臣","close","fuchiatien"),
        character("傅家甸警察局长柳德臣","fuchiatien","柳德臣","clerk","傅家甸警察局长 · 与商会商量","地方官、商会和医士"),
        visual("地方官、商会和医士","chamber","fuchiatien"),
        visual("挨户查验","houseCalls","fuchiatien"),
      ],sources:[localAid,jurisdiction,archive],
    },
    {
      ...base,...approach,phase:"action",when:"1910年12月 · 伍连德和林家瑞北上",area:"天津 / 奉天 / 长春 / 哈尔滨",
      heading:"天津来的医生到了傅家甸，先要弄清病怎样传",
      caption:"铁路方向以主要城市示意 · 未重画车次和停站",
      opening:"从天津沿铁路看他到哪里。到傅家甸后，画面转向当时的病家和防疫人员。",
      sites:["tianjin","fengtian","changchun","fuchiatien"],
      spoken:[
        say("伍连德是槟榔屿出生的华侨医生，在英国学医，后来到天津陆军军医学堂任教。清政府派他去东北，他和学生林家瑞乘火车北上。十二月二十四日到达哈尔滨。"),
        say("当地有人把重点放在灭鼠。伍连德根据病人的情况和检验记录判断，这次流行的是肺鼠疫，人与人之间也能传播。这样一来，客栈里同住的人、送病人的人和医护，都需要及时保护。"),
      ],
      actions:[
        pin(null,"tianjin","天津 · 陆军军医学堂所在城"),
        character("到天津陆军军医学堂任教","tianjin","伍连德","wu","华侨医生 · 在天津任教","乘火车北上"),
        character("学生林家瑞","tianjin","林家瑞","lin","从天津同行的医学生","乘火车北上"),
        travel("乘火车北上",["tianjin","fengtian","changchun","fuchiatien"],"医官北上 · 天津 → 哈尔滨","wu-north","当地有人","rail"),
        pin("十二月二十四日到达哈尔滨","fuchiatien","哈尔滨 · 12月24日抵达"),
        visual("这次流行的是肺鼠疫","judgment","fuchiatien"),
      ],sources:[university,nationalLibrary,school,conferenceDates,jurisdiction],
    },
    {
      ...local,...city,phase:"action",when:"1910年末至1911年初 · 防疫怎样落到街巷",area:"道里 / 傅家甸",
      heading:"有人登记，有人照料，也有人被迫停下行程",
      caption:"照片为同一时期的防疫局 · 画面不复原具体病家的住址",
      opening:"停在傅家甸。看防疫局留下的旧影，并分清照料、登记和铁路查验的岗位。",
      sites:["daoli","fuchiatien"],
      spoken:[
        say("道里和傅家甸之间有了隔离和查验。铁路往来受到限制。临时病院要收治病人，闲置屋舍和一些车厢被用作隔离场所。医护戴口罩照料，巡警和办事人员查验、登记、通报。"),
        say("清末的防疫局照片还在。对病家，出门、照顾亲人和等候消息都比过去难。对医护，接近病人也有风险。来东北支援的法国医生梅耶士在哈尔滨染病去世，当年的《大公报》报过这件事。"),
      ],
      actions:[
        pin(null,"fuchiatien","傅家甸 · 防疫工作集中处"),
        pin("道里和傅家甸之间","daoli","道里 · 与傅家甸分区办理","wu-rail-side"),
        visual("之间有了隔离和查验","checks","fuchiatien"),
        visual("一些车厢被用作隔离场所","carriage","daoli"),
        character("医护戴口罩照料","fuchiatien","防疫医护","attendant","病院照料、登记与通报","清末的防疫局照片"),
        visual("清末的防疫局照片","station","fuchiatien","wu-liande-station"),
        visual("对病家","families","fuchiatien"),
        character("法国医生梅耶士","fuchiatien","梅耶士","doctor","来东北支援的法国医官 · 染病去世"),
        visual("当年的《大公报》","mesny","fuchiatien"),
      ],sources:[archive,jurisdiction,nationalLibrary,railPhoto,newspaper],
    },
    {
      ...local,...city,phase:"resolution",when:"1911年1月至春季 · 疫情逐步缓解",area:"傅家甸 / 哈尔滨",
      heading:"防疫持续了一个冬天，留下的数字有不同口径",
      caption:"按档案记载呈现时间进程 · 不拼接未经对齐的统计数字",
      opening:"把协作、丧葬和逐次上报放回发生的先后。",
      sites:["fuchiatien"],
      spoken:[
        say("防疫不能光靠医官。伍连德要和地方官交涉，地方人员才能继续协调铁路和街区的管理。一月下旬，遇难者的安葬遇到冻土等难处。经清廷批准，傅家甸集中火化部分遗体，也触动了当地的丧葬习俗。"),
        say("到了春天，疫情逐步缓解。各地留下了疫报和死亡统计，有的按辖区上报，有的由后来整理。普通家庭怎样度过这个冬天，很多人在档案里没有留下姓名。","resolution"),
      ],
      actions:[
        pin(null,"fuchiatien","傅家甸 · 疫报与街区防疫"),
        visual("要和地方官交涉","coordination","fuchiatien"),
        visual("一月下旬","burial","fuchiatien"),
        visual("到了春天","spring","fuchiatien"),
        visual("各地留下了疫报","record","fuchiatien"),
      ],sources:[archive,jurisdiction,records,conference,nationalLibrary],
    },
    {
      ...base,...approach,phase:"aftermath",when:"1911年4月 · 奉天万国鼠疫研究会",area:"哈尔滨 / 长春 / 奉天",
      heading:"视线从哈尔滨转到奉天，会议留下了报告",
      caption:"南向虚线提示两地关系 · 旧照摄于1911年奉天会议",
      opening:"视线沿铁路向南。奉天是今天的沈阳，会议原刊把不同地区的记录放到一起。",
      sites:["fuchiatien","changchun","fengtian"],
      spoken:[
        say("把图从哈尔滨拉远，沿铁路往南，经过长春，就是奉天，今天的沈阳。一九一一年四月，各国医生在奉天参加万国鼠疫研究会。伍连德主持会议。"),
        say("会场之外也留下了证据。这张照片是大会与会者的合影。会后出版的报告保留了调查材料和讨论，让后来的人还能对照当时各地怎样应对。"),
      ],
      actions:[
        pin(null,"fuchiatien","哈尔滨 · 从疫区拉远"),
        travel("沿铁路往南",southLine,"视线往南 · 哈尔滨 → 奉天","wu-rail","一九一一年四月"),
        pin("奉天，今天的沈阳","fengtian","奉天 · 万国鼠疫研究会"),
        character("伍连德主持会议","fengtian","伍连德","wu","1911年奉天会议主席"),
        visual("大会与会者的合影","conference","fengtian","wu-liande-conference"),
        visual("会后出版的报告","report","fengtian"),
      ],sources:[conference,conferenceDates,archive],
    },
    {
      ...local,...heritage,map:"today",phase:"aftermath",when:"1912年以后 · 防疫留下了哪些机构",area:"哈尔滨 / 上海",
      heading:"从临时防疫转向常设机构，还要有人接着做",
      caption:"今日寻迹 · 防疫总处旧址和1914年筹议地分开标",
      opening:"先看道外的旧址，再到上海，听伍连德后来怎样回忆医学会的筹议。",
      sites:["museum","shanghai"],
      spoken:[
        say("会后，哈尔滨建立了常设的防疫机构。今天道外的伍连德纪念馆设在后来东三省防疫事务总处的旧址。当年随他北上的林家瑞后来也在防疫机构任职，又和他一起推进滨江医学专门学校的创办。"),
        say("把视线移到上海。一九一四年，伍连德在这里和同行商议办医学会。他后来在自传里这样回忆。"),
        say(quote.text,"quote"),
        say("后来，研究会报告、防疫函电和照片分别进了不同的收藏机构。除了记住一个人的名字，还可以翻到那年在不同岗位上做事的人留下的记录。","memory"),
      ],
      actions:[
        pin(null,"museum","哈尔滨道外 · 伍连德纪念馆"),
        visual("东三省防疫事务总处的旧址","museum","museum"),
        character("北上的林家瑞后来","museum","林家瑞","lin","后来参与推进滨江医学专门学校","把视线移到上海"),
        visual("滨江医学专门学校","school","museum"),
        visual("把视线移到上海","close","museum"),
        travel("把视线移到上海",["museum","shanghai"],"导览视线向南 · 哈尔滨 → 上海","wu-view","伍连德在这里"),
        pin("一九一四年","shanghai","上海 · 1914年筹议医学会"),
        {...original(quote,"后来，研究会报告"),beat:null},
        visual("防疫函电和照片","preserved","museum"),
      ],sources:[archive,museum,school,society,conference],
    },
    {
      ...base,...coast,phase:"aftermath",when:"下一篇 · 回到1911年春",area:"哈尔滨 / 福州",
      heading:"封存防疫记录，把地图往南移到福州",
      caption:"南向虚线为导览转场 · 不代表人物行程",
      opening:"回到奉天会议那年。下一篇从福州一户人家的书信讲起。",
      sites:["fuchiatien","fuzhou"],
      spoken:[
        say("把地图往南移，从哈尔滨一直看到福州。时间回到一九一一年春。北边是奉天开防疫会议的时候，南边的林觉民正准备离开福州。下一篇，再从一封后来留下来的信讲起。","memory"),
      ],
      actions:[
        pin(null,"fuchiatien","哈尔滨 · 留下防疫档案"),
        travel("把地图往南移",["fuchiatien","fuzhou"],"导览视线向南 · 哈尔滨 → 福州","wu-view","时间回到"),
        pin("一直看到福州","fuzhou","福州 · 下一站林觉民"),
      ],sources:[archive,conference,next],relatedStories:[link("emotion-hero-lin-juemin","林觉民与《与妻书》")],
    },
  ],{eraLabel:"晚清 · 东北疫事",shortLabels:true});
}
