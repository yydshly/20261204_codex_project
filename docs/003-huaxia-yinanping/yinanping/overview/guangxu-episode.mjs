import {arrow,character,episode,link,original,place,say} from "./pre-qin-episode-tools.mjs";

export const guangxuId="emotion-sent-guangxu";
export const guangxuTitle="光绪与京师大学堂：瀛台之外，一所学校开了门";

const palace=["故宫博物院 · 光绪皇帝生平","https://www.dpm.org.cn/court/lineage/226254.html"];
const yingtaiSource=["故宫博物院 · 瀛台所在及光绪被幽禁","https://www.dpm.org.cn/collection/paint/233811.html"];
const coup=["茅海建 · 戊戌政变的时间、过程与原委","https://www.aisixiang.com/data/137429.html"];
const six=["新华社 · 戊戌政变与六君子遇害","https://cpc.people.com.cn/n1/2018/1109/c421684-30391598.html"];
const edict=["《明定国是诏》· 1898年6月11日","https://zh.wikisource.org/zh-hans/明定國是詔"];
const reversal=["梁启超《戊戌政变记》· 推翻新政","https://upload.wikimedia.org/wikipedia/commons/3/3a/NCL-000007163_%E9%A3%B2%E5%86%B0%E5%AE%A4%E5%90%88%E9%9B%86_v.17.pdf#page=187"];
const university=["北京大学 · 京师大学堂与北京大学的校史","https://www.pku.edu.cn/detail/902.html"];
const retained=["北京大学政府管理学院 · 据《京师大学堂档案汇编》录9月26日谕旨","https://www.sg.pku.edu.cn/xygk/yqzl/1201900zfglxyx1317962.htm"];
const sun=["北京大学校史馆 · 孙家鼐与大学堂筹办","https://www.xsg.pku.edu.cn/details/1574.html"];
const site=["北京市文物局《北京文博文丛》· 四公主府与京师大学堂旧址","https://wwj.beijing.gov.cn/bjww/resource/cms/article/bjww_362762/743728617/2025081116370297647.pdf#page=120"];
const zhang=["北京大学校史馆 · 张百熙复办京师大学堂","https://www.xsg.pku.edu.cn/details/1564.html"];
const rename=["北京大学校史馆 · 1912年更名及严复任职","https://www.xsg.pku.edu.cn/details/1562.html"];
const campus=["北京大学校史馆 · 从沙滩校区迁到燕园","https://www.xsg.pku.edu.cn/details/1580.html"];
const lab=["《清史研究》2008年第4期 · 清光绪帝死因研究工作报告","https://www.aisixiang.com/data/22689.html?page=1"];
const death=["故宫讲坛 · 光绪帝死因研究及不同说法","https://www.dpm.org.cn/classify_detail/180655.html"];
const conjectures=["中国新闻网 · 死因报告与各家猜测","https://news.cctv.com/science/20081101/103393.shtml"];
const tombMap=["OpenStreetMap 地望 · 清西陵崇陵","https://www.openstreetmap.org/way/549782321"];
const oldCity=["北京市政府 · 北京中轴线保护管理规划","https://www.beijing.gov.cn/zhengce/zhengcefagui/202301/W020230130329977849629.pdf#page=141"];
const railway=["北京市重点站区管理委员会 · 京张铁路与西直门车站","https://zdzqgw.beijing.gov.cn/zqfw/bjbzdq/bjbzzqjs/202008/t20200821_1988520.html"];

const places={
  caishikou:place("菜市口 · 接谭嗣同篇",[116.368,39.888],six,"沿用上一站的北京菜市口旧街区约位。","left"),
  yingtai:place("瀛台 · 中南海南端",[116.380,39.903],yingtaiSource,"在紫禁城西南，沿用谭嗣同篇的瀛台点。","left"),
  court:place("紫禁城 · 宫城",[116.391,39.916],palace,"标宫城一带，诏书颁行和朝廷权力用此作方位参照。","right"),
  school:place("京师大学堂 · 景山东的四公主府",[116.3952,39.9252],site,"今沙滩后街55号、59号一带。府内各时期的教室未逐一定位。","right"),
  red:place("北大红楼 · 1918年落成",[116.3955,39.9228],campus,"与四公主府旧址相邻。红楼晚于大学堂始建。","right"),
  yanyuan:place("燕园 · 北大校区",[116.3045,39.991],campus,"用今北大燕园校区范围作定位。","left"),
  chongling:place("河北易县 · 清西陵崇陵",[115.378,39.395],tombMap,"光绪陵寝。地图标研究样本的出处，不标检测实验室或送样路径。","left"),
  xizhimen:place("西直门 · 京张铁路车站",[116.350,39.948],railway,"今北京北站一带，旧城西北侧。","above"),
};

const art={src:"assets/tour/portraits/qing-guangxu.svg",cellSize:96,columns:4,
  roles:["emperor","empress","founder","editor","successor","rector"],caption:"人物按时代和身份绘制示意"};
const base={map:"taiwan",segment:0,mapLayout:"guangxu",prioritizeCityLabels:true,characterArt:art};
const local={...base,physical_map:true,contextMap:{replaceTerritories:true,references:[]}};
const lens=(id,bounds,start,compactStart=start)=>({regionalCamera:{id:"guangxu-"+id,bounds,start,compactStart}});
const capital={
  ...lens("capital",[116.331,39.86,116.45,39.952],[116.387,39.907,1],[116.386,39.908,.92]),
  localRelief:{file:"assets/tour/sources/tan-sitong-beijing.svg",bounds:[116.330,39.855,116.450,39.955]},
  mapAttribution:["《北京中轴线保护管理规划》· 老城示意",oldCity[1]],
};
const schoolView={
  ...capital,
  ...lens("school",[116.333,39.875,116.453,39.966],[116.390,39.924,1],[116.386,39.933,.92]),
};
const railView={
  ...capital,
  ...lens("rail",[116.320,39.895,116.430,39.985],[116.365,39.944,1],[116.360,39.954,.94]),
};
const outskirts=lens("west",[114.91,38.99,116.88,40.44],[115.91,39.68,1],[115.86,39.72,.89]);
const citywide=lens("campuses",[116.25,39.853,116.46,40.035],[116.348,39.94,1],[116.352,39.948,.91]);
const pin=(cue,place,label,owner="reference")=>({type:"city-control",cue,place,label,owner});
const card=(cue,state,place,material)=>({type:"guangxu-visual",cue,state,place,panelHeight:164,locate:false,
  ...(material&&{material}),
});
const route=(cue,path,label,tone,until,traveler="direction")=>({
  ...arrow(cue,path,label,tone,traveler,until),compact:true,priorityLabel:true,directionOverall:true,travelMs:3950,
});

export function guangxuEpisode(quote){
  return episode(places,[
    {
      ...local,...capital,phase:"opening",when:"1898年9月 · 戊戌政变前后",area:"菜市口 / 中南海瀛台",
      heading:"从菜市口往北，光绪失去了什么",
      caption:"灰箭头表示导览移向瀛台 · 两处地点按北京旧城定位",
      opening:"菜市口在外城，瀛台在内城的中南海。沿用谭嗣同篇的两个地点。",
      sites:["caishikou","yingtai","court"],
      spoken:[
        say("菜市口在北京城南。谭嗣同等人遇害以后，把视线往北移，回到中南海最南边的瀛台。","context"),
        say("六君子遇害前的九月二十一日，慈禧已经宣布重新训政，朝政由她掌握。光绪仍然是皇帝，可是再也不能按自己的意思推行新政。"),
        say("档案显示，光绪在政变前已经移居瀛台，严密监禁是后来收紧的。瀛台三面临水，有桥相通。它原是宫里的居处。到了十月，内务府记下在桥南搭板棚、把两侧楼梯和各门封堵的活计。光绪能走动的地方，就这样被一点点收窄。"),
      ],
      actions:[
        pin(null,"caishikou","菜市口 · 上一篇"),
        route("把视线往北移",["caishikou","yingtai"],"导览向北 · 菜市口 → 瀛台","guangxu-return","六君子遇害前"),
        pin("最南边的瀛台","yingtai","瀛台 · 中南海南端","guangxu"),
        character("慈禧已经宣布","court","慈禧","empress","重新训政 · 掌握朝政","档案显示"),
        character("光绪仍然是皇帝","yingtai","光绪","emperor","名义在位 · 失去实权"),
        card("慈禧已经宣布","regency","court"),
        card("有桥相通","island","yingtai"),
        card("把两侧楼梯","sealed","yingtai"),
      ],sources:[six,coup,palace,yingtaiSource,oldCity],
    },
    {
      ...local,...capital,phase:"action",when:"回看1898年6—7月 · 诏书与章程",area:"紫禁城 / 景山东的大学堂旧址",
      heading:"诏书为什么先提到京师大学堂",
      caption:"由瀛台回看政变前 · 原声读《明定国是诏》节录",
      opening:"时间回到六月和七月。先看宫城发出的诏书，再看大学堂章程。",
      sites:["yingtai","court","school"],
      spoken:[
        say("要知道后来保住了什么，得先回到那年六月十一日。光绪下《明定国是诏》，说要在京师先办一所大学堂，给各省办学做个样子。读书还要学能用来办事的西学。"),
        say(quote.text,"quote"),
        say("七月，光绪批准大学堂章程。梁启超起草的章程要中西并学，也让大学堂统辖各省学堂。光绪把筹办交给孙家鼐。章程定了，校舍和教习还得找。"),
      ],
      actions:[
        pin(null,"yingtai","瀛台 · 回看政变前"),
        pin("光绪下","court","紫禁城 · 颁行新政"),
        character("光绪下","court","光绪","emperor","6月11日颁《明定国是诏》"),
        card("光绪下","edict","court"),
        card(quote.text,"close","court"),
        {...original(quote,"七月"),beat:null},
        character("梁启超起草","court","梁启超","editor","起草第一份大学堂章程","交给孙家鼐"),
        character("交给孙家鼐","court","孙家鼐","founder","受命管理大学堂事务"),
        card("批准大学堂章程","charter","court"),
      ],sources:[edict,university,sun,site,oldCity],
    },
    {
      ...local,...capital,phase:"action",when:"1898年9—10月 · 废止与保留",area:"紫禁城 / 瀛台 / 京师大学堂",
      heading:"旧规被恢复，大学堂凭什么还能办",
      caption:"对读政变后的谕旨和变法参与者的记载",
      opening:"两份文书分开看。先看哪些措施被撤，再看保留办学的理由。",
      sites:["court","yingtai","school"],
      spoken:[
        say("政变以后，詹事府等已裁撤的旧衙门恢复。允许士民上书的办法被收回，科举也恢复用八股文。原先各地一体兴办学校的要求松了下来。"),
        say("九月二十六日的谕旨把京师和各省会已在办的学校留下。至于府州县拟办的小学堂，由地方看情形。大学堂保留的理由写在谕旨里，要为国家培养人才。于是宫里的新政停了，城里还有一所学堂可以接着筹办。"),
      ],
      actions:[
        pin(null,"yingtai","瀛台 · 光绪失去实权"),
        pin("旧衙门恢复","court","紫禁城 · 朝廷改令"),
        card("旧衙门恢复","restored","court"),
        card("科举也恢复","exam","court"),
        pin("把京师和各省会","school","京师大学堂 · 准许续办","school"),
        card("各省会已在办","retain","school"),
        card("要为国家培养人才","reason","school"),
      ],sources:[coup,reversal,retained,university,oldCity],
    },
    {
      ...local,...schoolView,phase:"action",when:"1898年12月31日 · 大学堂开学",area:"景山东 / 马神庙 / 四公主府",
      heading:"孙家鼐把章程变成一间间能上课的屋子",
      caption:"校址在今沙滩后街 · 录取人数据北大校史",
      opening:"把视线移到紫禁城北面。校舍就在景山东边的马神庙一带。",
      sites:["court","school"],
      spoken:[
        say("景山东边，马神庙附近的四公主府，被拨给了大学堂。孙家鼐原是光绪的老师，受命后督办校务。旧府要修成教室，还得聘教习、组织报名考试。"),
        say("十二月三十一日，学堂开学。最早拟招五百人，实际录取一百六十多人。先办的是招已有功名者的仕学院。到第二年，除了经史，教学里还有算学、格致、化学和外语。"),
      ],
      actions:[
        pin(null,"court","紫禁城 · 宫城"),
        route("景山东边",["court","school"],"向北看 · 紫禁城 → 四公主府","guangxu-return","被拨给了"),
        pin("四公主府","school","京师大学堂 · 四公主府","school"),
        character("孙家鼐原是","school","孙家鼐","founder","筹校舍、教习和招生","最早拟招"),
        card("旧府要修成","work","school"),
        card("实际录取","admissions","school"),
        card("教学里还有","subjects","school"),
      ],sources:[site,sun,university,retained,oldCity],
    },
    {
      ...local,...schoolView,phase:"action",when:"1900—1902年 · 停办与复课",area:"京师大学堂旧址 / 北京",
      heading:"校舍被占，张百熙重新把学生招回来",
      caption:"时间按校史推进 · 同一校址由开学转为停办、再复办",
      opening:"留在原校址看这几年。办学并没有一路顺利。",
      sites:["school"],
      spoken:[
        say("一九零零年，八国联军侵入北京。俄军和德军先后占据大学堂，学校被迫停办。就在这场战乱里，光绪也随慈禧离开了北京。"),
        say("两年后，清廷命张百熙恢复大学堂。他重订学校章程。到那年十二月，师范馆和仕学馆开学，一边培养教员，一边培养办理政务的人。学生又能到学堂上课。同年，大学堂也办起了藏书楼。"),
      ],
      actions:[
        pin(null,"school","京师大学堂 · 马神庙","school"),
        pin("先后占据大学堂","school","京师大学堂 · 1900年停办","interrupted"),
        card("被迫停办","closure","school"),
        character("命张百熙","school","张百熙","successor","受命复办 · 主持新章程","师范馆和仕学馆开学"),
        card("他重订学校章程","resumed","school"),
        pin("师范馆和仕学馆开学","school","京师大学堂 · 1902年复课","school"),
        card("师范馆和仕学馆开学","halls","school"),
      ],sources:[university,zhang,palace,site,oldCity],
    },
    {
      ...local,...capital,phase:"resolution",when:"1908年11月14—15日 · 瀛台",area:"中南海 / 瀛台涵元殿",
      heading:"光绪死于瀛台，第二天慈禧也去世",
      caption:"只标涵元殿所在的瀛台区域",
      opening:"从复课的大学堂回到中南海。光绪的结局在瀛台。",
      sites:["school","yingtai"],
      spoken:[
        say("学堂复办了。光绪回到北京后仍受慈禧控制。看回瀛台。一九零八年十一月十四日，光绪在瀛台涵元殿去世。次日，慈禧也去世。","resolution"),
        say("两人去世的日期从宫廷资料里可以确定。至于光绪因为什么去世，等到一百年后，研究人员才用检验材料给出一个新的答案。"),
      ],
      actions:[
        pin(null,"school","京师大学堂 · 已复课","school"),
        route("看回瀛台",["school","yingtai"],"导览向西南 · 大学堂 → 瀛台","guangxu-return","在瀛台涵元殿"),
        pin("在瀛台涵元殿","yingtai","瀛台 · 涵元殿","guangxu"),
        character("光绪回到北京","yingtai","光绪","emperor","返京后仍受控制","在瀛台涵元殿"),
        card("次日","dates","yingtai"),
      ],sources:[palace,yingtaiSource,death,lab,oldCity],
    },
    {
      ...local,...outskirts,phase:"aftermath",when:"2008年 · 光绪死因研究",area:"北京瀛台 / 河北易县清西陵",
      heading:"检测回答了死因，留下谁下令的问题",
      caption:"地图标死亡地与样本出处 · 灰箭头为视线转移",
      opening:"瀛台在北京，光绪的陵寝在西南方河北易县。检测材料来自清西陵。",
      sites:["yingtai","chongling"],
      spoken:[
        say("从北京向西南，到河北易县的清西陵。光绪葬在这里的崇陵。研究者用保存下来的头发、遗骨和衣物作检测，也比对了棺内外的环境样品。"),
        say("二零零八年发表的报告认为，光绪是砒霜中毒死亡。这样的检测能解释死因。至于谁给的、谁下令，有说法猜是慈禧授意，也有回忆把事情归到袁世凯身上。检验材料不能在这些猜测之间作出判断。"),
      ],
      actions:[
        pin(null,"yingtai","北京瀛台 · 死亡地","guangxu"),
        route("从北京向西南",["yingtai","chongling"],"视线西南移 · 北京 → 易县清西陵","guangxu-return","光绪葬在"),
        pin("这里的崇陵","chongling","崇陵 · 样本所出陵寝"),
        card("头发、遗骨和衣物","samples","chongling"),
        card("砒霜中毒死亡","findings","chongling"),
        card("谁给的、谁下令","limits","chongling"),
      ],sources:[lab,death,conjectures,tombMap,palace],
    },
    {
      ...local,...schoolView,map:"republic-formed",phase:"aftermath",when:"回到1912年 · 大学堂改名",area:"北京 / 沙滩校区",
      heading:"清朝结束后，学生仍然在原来的校舍上学",
      caption:"把时间拨回民国初年 · 仍看景山东侧的校舍",
      opening:"回北京，接上光绪去世后大学堂的时间线。",
      sites:["school","red"],
      spoken:[
        say("再把视线带回北京的学堂。清朝结束后，一九一二年五月，京师大学堂更名为北京大学校。最后一任大学堂总监督严复，成为改名后的第一任校长。"),
        say("改名后，教学仍从景山东边的校舍接着办。后来学校扩建。到一九一八年，大学堂旧址南面的红楼也落成了。老校舍和红楼相邻，各自留下了北大的一段历史。"),
      ],
      actions:[
        pin(null,"school","大学堂旧址 · 沙滩后街","school"),
        character("总监督严复","school","严复","rector","由总监督成为首任校长","学校扩建"),
        card("更名为北京大学校","rename","school"),
        pin("红楼也落成了","red","北大红楼 · 1918年落成","school"),
        card("红楼也落成了","red","red"),
      ],sources:[university,rename,site,campus,oldCity],
    },
    {
      ...local,...citywide,map:"today",phase:"aftermath",when:"1952年至今 · 校址变迁",area:"沙滩后街 / 北大燕园",
      heading:"旧校舍在城里，新校区在西北",
      caption:"蓝线只对照两个校区位置 · 现场照为现存建筑",
      opening:"拉开北京城的视野，从沙滩沿西北方向找到燕园。",
      sites:["school","yanyuan"],
      spoken:[
        say("一九五二年，北大由沙滩一带迁到西北面的燕园。沙滩后街还留着京师大学堂的建筑。那份诏书里要办的学校，最后是靠找校舍、教书和读书的人，一代代接下来的。","memory"),
      ],
      actions:[
        pin(null,"school","沙滩后街 · 大学堂旧址","school"),
        route("迁到西北面的",["school","yanyuan"],"向西北看 · 沙滩旧址 → 燕园","guangxu-school","沙滩后街还留"),
        pin("燕园","yanyuan","燕园 · 北京大学校区","school"),
        card("沙滩后街还留","site","school","guangxu-university-site"),
      ],sources:[university,site,campus],
    },
    {
      ...local,...railView,phase:"aftermath",when:"预告 · 回到1905年的北京",area:"京师大学堂 / 西直门",
      heading:"下一程，沿京张铁路出北京",
      caption:"导览转场 · 下一篇再讲工程与沿线地形",
      opening:"从城中的学堂转到西直门。下一篇看京张铁路。",
      sites:["school","xizhimen"],
      spoken:[
        say("还记得景山东的那所学堂。最后，把地图稍往西北挪，找到西直门。","memory"),
        say("把年代拨回一九零五年。西直门外，有一座京张铁路的车站要开工。下一篇，看詹天佑怎么把铁路修过山。","transition"),
      ],
      actions:[
        pin(null,"school","京师大学堂 · 景山东"),
        route("稍往西北挪",["school","xizhimen"],"视线西北移 · 景山东 → 西直门","guangxu-return","把年代拨回"),
        pin("找到西直门","xizhimen","西直门 · 京张铁路车站"),
        card("要开工","rail","xizhimen"),
      ],sources:[site,railway,oldCity],
      relatedStories:[link("emotion-ed-zhan-tianyou","詹天佑与京张铁路")],
    },
  ],{eraLabel:"晚清 · 光绪与京师大学堂",shortLabels:true});
}
