import {arrow,character,episode,link,original,place,say} from "./pre-qin-episode-tools.mjs";

export const wangGuoweiId="emotion-v4-wang-guowei";
export const wangGuoweiTitle="王国维留下的书";

const school=["清华大学校史馆 · 王国维执教、课堂和遗书","https://xsg.tsinghua.edu.cn/info/1004/2264.htm"];
const family=["王东明口述《王国维家事》· 家书全文及家人回忆","https://www.tsinghua.edu.cn/info/1661/56182.htm"];
const campus=["清华大学 · 西院故居及王国维纪念碑","https://www.tsinghua.edu.cn/info/1366/81416.htm"];
const graduation=["清华大学艺术博物馆 · 1927年毕业典礼档案","https://www.artmuseum.tsinghua.edu.cn/news/mtbd/201803/t20180312_2995.shtml"];
const situation=["唐启华《北洋时期中国外交》· 南京国民政府成立前后","https://s3.us-west-1.wasabisys.com/p-library/books/04bc5e1231f5c32a59c217774b9a542d.pdf#page=71"];
const chronology=["党史大事记 · 1927年武汉、南京和北京","https://cpc.people.com.cn/GB/64162/64164/4415950.html"];
const bone=["中国国家博物馆 · 祭祀刻辞龟甲与王国维的商史考证","https://www.chnmuseum.cn/zp/zpml/csp/202008/t20200826_247305.shtml"];
const paper=["王国维《殷卜辞中所见先公先王考》·《观堂集林》卷九","https://ctext.org/wiki.pl?chapter=2003160&if=en"];
const debate=["清华大学出土文献中心 · 李零《绝笔春秋》讲座","https://www.ctwx.tsinghua.edu.cn/info/1072/2905.htm"];
const study=["香港新亚学报 · 霍志成《王国维寻死原因三说质疑》","https://ira.lib.polyu.edu.hk/bitstream/10397/4530/1/%E7%BF%9F_%E7%8E%8B%E5%9C%8B%E7%B6%AD_%E5%B0%8B%E6%AD%BB_%E5%8E%9F%E5%9B%A0.pdf#page=5"];
const texts=["清华校友总会 · 赵万里编校、出版王国维遗著","https://www.tsinghua.org.cn/info/1952/16563.htm"];
const memorial=["四川大学中国俗文化研究所 · 彭玉平解读陈寅恪的碑铭及追念文字","https://zgswh.scu.edu.cn/info/1057/2782.htm"];
const museum=["故宫博物院 · 马衡金石研究和故宫院务","https://www.dpm.org.cn/donate/103362.html"];
const moveSouth=["故宫博物院 · 故宫文物南迁史料馆","https://www.dpm.org.cn/show/253326.html"];

const places={
  summerPalace:place("颐和园 · 今北京海淀",[116.270,39.987],school,"沿用沈寿篇末颐和园点。与清华的连线仅表示相对位置或已知起讫。","left"),
  tsinghua:place("清华园 · 国学研究院",[116.319,40.002],school,"取清华历史校区的中心一带，不逐栋复原上课空间。","right"),
  westCourt:place("清华西院 · 王国维旧居",[116.311,40.000],campus,"当时地址为西院16号、18号。用西院一带约位，不定位具体房间。","left"),
  stele:place("王国维纪念碑 · 清华园",[116.318,40.001],campus,"沿用故事寻迹点，取第一教室楼后纪念碑区域。","right"),
  beijing:place("北京 · 北洋政府",[116.402,39.910],chronology,"1927年张作霖控制北京。仅标政权中心。","right"),
  wuhan:place("武汉 · 武汉国民政府",[114.290,30.577],chronology,"标武汉政权中心一带，不画控制区。","left"),
  nanjing:place("南京 · 南京国民政府",[118.800,32.050],situation,"1927年4月，南京国民政府成立。只标城市。","right"),
  yinxu:place("殷墟 · 今河南安阳小屯一带",[114.315,36.126],bone,"表示商代甲骨的重要出土地。连线表示今天的讲解视线，不表示文物或王国维的行程。","left"),
  palace:place("北平故宫 · 今北京",[116.397,39.916],moveSouth,"沿用故宫文物南迁篇坐标。转场箭头表示镜头视线。","right"),
};
const lens=(id,bounds,start,compactStart=start)=>({regionalCamera:{id:"wang-guowei-"+id,bounds,start,compactStart}});
const northSouth=lens("three-centres",[108.4,28.5,122.8,42.5],[115.9,34.8,1.07],[116.1,35.1,.88]);
const beijingArea=lens("beijing",[116.098,39.778,116.57,40.141],[116.31,39.966,1.02],[116.33,39.986,.88]);
const campusArea=lens("campus",[116.224,39.936,116.365,40.05],[116.294,39.996,1.10],[116.298,40.002,.91]);
const evidenceMap=lens("evidence",[111.8,34.8,119.4,41.49],[115.21,38.27,1.03],[115.12,38.48,.88]);
const art={src:"assets/tour/portraits/republic-wang-guowei.svg",cellSize:96,columns:4,
  roles:["scholar","student","caretaker","curator"],caption:"身份剪影示意，人物史实可查出处"};
const base={map:"republic-formed",mapLayout:"wang-guowei",prioritizeCityLabels:true,characterArt:art,
  physical_map:true,contextMap:{replaceTerritories:true,references:[]}};
const pin=(cue,place,label,owner="wang-site")=>({type:"city-control",cue,place,label,owner});
const actor=(cue,place,name,role,detail,until)=>({...character(cue,place,name,role,detail,until),compact:true});
const route=(cue,path,label,tone="wang-lens",until)=>({
  ...arrow(cue,path,label,tone,tone==="wang-lens"?"direction":"party",until),
  compact:true,priorityLabel:true,directionOverall:true,travelMs:4000,travelerCount:1,
});
const card=(cue,state,place,material)=>({type:"wang-guowei-visual",cue,state,place,locate:false,panelHeight:168,...(material&&{material})});
const charge={text:"书籍可托陈、吴二先生处理。",by:"王国维家书 · 据王东明所录文字"};

export function wangGuoweiEpisode(){
  return episode(places,[
    {
      ...base,...northSouth,phase:"opening",when:"1927年春夏 · 北京、武汉与南京",area:"北京 / 武汉 / 南京",
      heading:"从颐和园拉远，认清一九二七年的三座城",
      caption:"1927年格局 · 标政权中心，底图只作地理参照",
      opening:"从上一篇落点回看北京。把武汉和南京同时放进地图，再走回北京西北的清华园。",
      sites:["summerPalace","beijing","wuhan","nanjing"],
      spoken:[
        say("沈寿篇末，地图停在北京的颐和园。我们先拉远，看一九二七年春天。北京仍由张作霖控制，北洋政府还在这里。顺着长江看，武汉有一个国民政府，南京四月又成立了一个国民政府。","context"),
        say("三处政权并立，战事和政治冲突还在继续。清华园在北京城西北。那年初夏，王国维刚送走一届毕业的学生。先回到他的课堂。"),
      ],
      actions:[pin("北京的颐和园","summerPalace","颐和园 · 接沈寿篇"),pin("北京仍由","beijing","北京 · 张作霖控制","wang-beijing"),
        pin("武汉有一个","wuhan","武汉 · 国民政府","wang-wuhan"),pin("南京四月","nanjing","南京 · 1927年4月成立国民政府","wang-nanjing"),
        card("三处政权并立","centres","beijing"),card("清华园在","close","beijing")],
      sources:[chronology,situation,school,graduation],
    },
    {
      ...base,...beijingArea,phase:"action",when:"1925年 · 清华学校国学研究院",area:"颐和园 / 清华园 / 西院",
      heading:"地图从昆明湖往东，回到王国维教书的清华园",
      caption:"虚线只示相对方位 · 清华西院按区域约位",
      opening:"近看北京西北郊。颐和园和清华是两个地点，西院是他的住处。",
      sites:["summerPalace","tsinghua","westCourt"],
      spoken:[
        say("从颐和园往东，是当时的清华学校。王国维是浙江海宁人，早年写过《人间词话》，后来主要研究古史和古文字。"),
        say("一九二五年，吴宓筹办国学研究院，邀请他来做导师。他和家人住在清华西院，学生也常到书房请教。课上读史书，还会把青铜器和甲骨的文字放到一起看。"),
      ],
      actions:[pin(null,"summerPalace","颐和园 · 昆明湖"),route("从颐和园往东",["summerPalace","tsinghua"],"视线向东 → 清华园","wang-lens","王国维是"),
        pin("清华学校","tsinghua","清华学校 · 国学研究院"),actor("王国维是","tsinghua","王国维","scholar","古史与古文字研究者"),
        card("吴宓筹办","teacher","tsinghua"),pin("清华西院","westCourt","清华西院 · 家与书房"),card("学生也常","library","westCourt")],
      sources:[school,campus,graduation],
    },
    {
      ...base,...evidenceMap,phase:"action",when:"1917年研究，后来用于清华讲学",area:"河南安阳殷墟 / 北京清华园",
      heading:"同一个商族祖先，甲骨和古书为什么写成两个名字？",
      caption:"安阳标甲骨的出土地，清华标后来的讲学地",
      opening:"先定位安阳殷墟，再并排看甲骨、传世古书和王国维的判断。",
      sites:["yinxu","tsinghua"],
      spoken:[
        say("先把视线向南移，到河南安阳的殷墟。这里出土的甲骨，是商人占卜留下的龟甲和兽骨。罗振玉在整理甲骨文字时读到了王亥这个名字。"),
        say("王国维把甲骨上的王亥，拿去同古书对照。《山海经》也写王亥，《史记》却写成振。他判断，几种记载说的是同一位商人的祖先。"),
        say("一九一七年，他把考证写成文章。到清华以后，他用这些研究讲《古史新证》。学生能看到，古书里有些名字能得到印证，有些字还要回头订正。"),
      ],
      actions:[route("视线向南移",["tsinghua","yinxu"],"视线南移 → 安阳殷墟","wang-lens","罗振玉在"),pin("河南安阳的殷墟","yinxu","安阳殷墟 · 甲骨出土地"),
        card("商人占卜","bone","yinxu"),card("读到了王亥","oracleName","yinxu"),card("《山海经》也写","compare","yinxu"),
        card("同一位商人的祖先","result","yinxu"),pin("到清华以后","tsinghua","清华园 · 讲《古史新证》"),card("写成文章","work","yinxu")],
      sources:[bone,paper,school],
    },
    {
      ...base,...campusArea,phase:"action",when:"1925—1927年 · 课堂和1927年毕业典礼",area:"清华园 / 西院",
      heading:"学生当时有些话听不懂，后来做研究又想起来",
      caption:"地点按清华园、西院约位 · 师生回忆注明身份",
      opening:"沿清华园到西院。看得到报考、毕业和当晚来访的人，听他们怎样回想老师。",
      sites:["tsinghua","westCourt"],
      spoken:[
        say("学生姜亮夫后来回忆，老师讲的内容很深，等自己毕业去教书、做研究，才体会到那些课的帮助。"),
        say("一九二七年六月一日，清华举行毕业典礼。当天晚上，学生戴家祥和谢国桢又到西院找王国维，讨论古书，也谈到时局。王国维的女儿后来记下，当晚送走学生后，父亲还在批他们的试卷。"),
      ],
      actions:[pin(null,"tsinghua","清华园 · 国学研究院"),actor("学生姜亮夫","tsinghua","姜亮夫","student","清华国学研究院学生 · 后来任教治史","六月一日"),
        card("毕业去教书","student","tsinghua"),card("举行毕业典礼","graduation","tsinghua"),
        pin("又到西院","westCourt","西院 · 戴家祥、谢国桢来访"),card("戴家祥和谢国桢","evening","westCourt"),card("还在批他们的试卷","papers","westCourt")],
      sources:[school,family,graduation],
    },
    {
      ...base,...campusArea,quote:charge,phase:"resolution",when:"1927年6月2日 · 颐和园与留给家人的字",area:"清华园 / 颐和园",
      heading:"去世以后，家人从信里读到几件要办的事",
      caption:"虚线只示清华、颐和园之间的去向 · 遗书文字据家人所录",
      opening:"只标最后所在的地点。遗书中安排的事与后人对死因的推测分别展示。",
      sites:["tsinghua","summerPalace","westCourt"],
      spoken:[
        say("六月二日上午，王国维离开清华，往西到了颐和园，当天去世。家人后来见到一封留下的信，封面写着清华西院十八号，收信人是三儿子王贞明。","resolution"),
        say("信里说，若家人一时回不了南方，可以先在城里住下。至于手头的书，他留下这样一句话。"),
        say(charge.text,"quote"),
        say("陈、吴是陈寅恪与吴宓。遗书提到世变，也交代了住处和书怎么处理。他究竟为什么在那天去世，几种解释至今没有定论。"),
      ],
      actions:[route("往西到了颐和园",["tsinghua","summerPalace"],"清华园向西 → 颐和园","wang-travel","当天去世"),
        pin("到了颐和园","summerPalace","颐和园 · 1927年6月2日"),card("一封留下的信","letter","westCourt","wang-guowei-letter"),
        card("可以先在城里住下","familyWish","westCourt"),card(charge.text,"close","westCourt"),{...original(charge,"陈、吴是"),beat:null},
        card("陈、吴是","books","westCourt"),card("几种解释","unsettled","summerPalace")],
      sources:[school,family,study,debate,memorial],
    },
    {
      ...base,...campusArea,phase:"aftermath",when:"1927年以后 · 家人生活与门生整理",area:"清华西院 / 清华园",
      heading:"家里的饭重新做起来，老师的著作也有人接着整理",
      caption:"日常细节出自女儿王东明后来的口述",
      opening:"从纪念之前的日常说起。家里照应生活的人，与后来编书的人分别出现。",
      sites:["westCourt","tsinghua"],
      spoken:[
        say("王东明回忆，父亲刚去世，母亲顾不上做饭。学校厨房先送了饭来。后来家中做事的钱妈接过家务，附近成府的小店又送来订好的菜，家里才重新开伙。","memory"),
        say("另一边，学生赵万里继续搜集老师的著作。他既编了王国维的年谱，也和别人一起校订遗著。一九四零年，商务印书馆把这批搜集整理的著作出版。"),
      ],
      actions:[pin(null,"westCourt","清华西院 · 家人生活"),card("学校厨房先送","schoolMeals","westCourt"),
        actor("钱妈接过家务","westCourt","钱妈","caretaker","据王东明回忆 · 接过家务","另一边"),card("家里才重新开伙","meals","westCourt"),
        actor("学生赵万里","tsinghua","赵万里","student","王国维的学生和助手 · 后来整理遗著"),card("他既编了","edition","tsinghua"),card("商务印书馆","printed","tsinghua")],
      sources:[family,texts,school],
    },
    {
      ...base,...beijingArea,phase:"aftermath",when:"1929年清华立碑 · 接1933年北平故宫",area:"清华园纪念碑 / 故宫",
      heading:"为老师写碑额的人，后来也接手保护故宫文物",
      caption:"1929年碑址 · 最后一条虚线为篇间转场",
      opening:"先看清华碑址和参与立碑的人，再沿镜头向东南去故宫。",
      sites:["stele","palace"],
      spoken:[
        say("一九二九年，清华师生立了纪念碑。陈寅恪撰碑文，梁思成设计，林志钧写碑文，马衡写碑额，工匠李桂藻把字刻到石上。碑说的是同人怎样记住这位老师。","memory"),
        say("后来，给这块碑写碑额的马衡到了故宫博物院。把地图往东南移，回到城里的故宫。到一九三三年，那里也有人在清点和装箱，准备把一批文物送往南方。"),
      ],
      actions:[pin(null,"stele","1929年 · 王国维纪念碑"),card("陈寅恪撰碑文","monument","stele"),card("马衡写碑额","inscription","stele","wang-guowei-stele"),
        card("到了故宫博物院","close","stele"),route("往东南移",["stele","palace"],"视线向东南 → 北平故宫","wang-lens"),
        pin("城里的故宫","palace","北平故宫 · 下一篇文物南迁"),actor("清点和装箱","palace","马衡","curator","曾写纪念碑碑额，后任故宫博物院院长")],
      sources:[campus,memorial,museum,moveSouth],relatedStories:[link("emotion-horizon-palace-relics","故宫文物南迁")],
    },
  ],{eraLabel:"民国 · 清华园",shortLabels:true});
}
