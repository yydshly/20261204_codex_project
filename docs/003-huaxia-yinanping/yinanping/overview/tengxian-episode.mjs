import {arrow,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";

export const tengxianId="emotion-exp-wang-mingzhang";
export const tengxianTitle="王铭章与滕县，三封电报等援军";

const crossing=["江苏省档案馆 · 徐州会战与津浦、陇海两线","https://dajs.gov.cn/art/2015/9/16/art_120_9974.html"];
const rail=["《滕县志》交通 · 铁路及境内各站","https://shandong-chorography.org/database/c46/section/3/article/206/"];
const county=["《滕县志》军事 · 滕县保卫战","https://shandong-chorography.org/database/c46/section/3/article/137/"];
const province=["《山东省志》军事库 · 滕县保卫战，官桥援军","https://shandong-chorography.org/database/a/section/17/article/418/"];
const dispatch=["山东档案信息网 · 二史馆藏王铭章三封电报及武汉迎灵照片","https://www.krzzjn.com/show-3076-150881.html"];
const exhibit=["山东抗日战争纪念馆 · 王铭章的最后三封电报展板","https://www.sdkrzzjng.com/wzdz/jdzy/201505/t20150525_12437421.htm"];
const memoir=["广东省政协 · 蔡永飞记张宣武、守军与战后救人，见第41至44页","https://www.gdszx.gov.cn/attachment/0/0/455/40565.pdf#page=46"];
const relief=["《重庆地方志》· 全面抗战初期影响川军作战的若干因素研究，援滕经过","https://dfz.cq.gov.cn/fzyd/qk/202311/P020221214584817250499.pdf#page=53"];
const civilians=["山东广播电视台 · 东关及南门里遇难者家属访谈，齐鲁网报道","https://news.ifeng.com/c/7fgDIx3mYTn"];
const civilianRecord=["抗日战争纪念网 · 滕县失守后的居民遭遇","https://m.krzzjn.com/show-360-56732.html"];
const grave=["四川音乐学院 · 新都王铭章墓园与祭奠","https://www.sccm.edu.cn/dz_xdxq/show-10.html"];
const diary=["人民日报 · 乌斯浑河畔，周保中的日记与八位女战士","https://paper.people.com.cn/rmrb/pad/content/202507/20/content_30088872.html"];
const todayStations=["今滕州站一带 · 地图定位参照","https://mapcarta.com/N8455171506"];
const bridge=["今官桥镇 · 地图定位参照","https://mapcarta.com/15965256"];
const places={
  teng:place("滕县 · 今山东滕州",[117.166,35.084],county,"沿用上一站的县城约位。东关、西关和城门只在方位图上标示。","right"),
  xuzhou:place("徐州 · 两条铁路交会处",[117.2,34.263],crossing,"南北向的津浦铁路和东西向的陇海铁路在这里交会。","left"),
  yan:place("兖州 · 津浦路北段",[116.837,35.552],county,"1938年1月初日军占领兖州，随后占领邹县。","right"),
  zou:place("邹县 · 今邹城",[116.97,35.401],province,"地图从邹县向南指示大方向，日军从邹县以南的两下店一带发起攻击。","right"),
  jie:place("界河 · 城北的前沿",[117.067,35.205],county,"以今界河镇车站一带指示正面战场，不标具体阵地。","left"),
  bend:place("龙山以东 · 方向示意",[117.225,35.215],province,"仅作迂回方向的绘图折点，不是有确切位置的驻地。"),
  east:place("龙阳店 · 城东北一带",[117.187,35.159],province,"龙阳店、冯河一带的宽泛位置。迂回线只表示从龙山以东绕来。","right"),
  sha:place("北沙河 · 城北一带",[117.111,35.143],memoir,"张宣武接令回城。按距城约十五里的记述标区域，不定位团部。","left"),
  lin:place("临城 · 今枣庄薛城一带",[117.258,34.796],county,"第二十二集团军总司令部设在临城。电文以收发双方标示，不还原实际通信线路。","left"),
  guan:place("官桥 · 滕县以南",[117.210,34.926],province,"第八十五军先头部队到过这一带。图中没有把官桥画成所有援军的最终位置。","right"),
  station:place("西关 · 火车站一带",[117.1474,35.0805],county,"取今滕州站一带，旧城西侧。王铭章打算与在这一带的部队会合。","left"),
  wuhan:place("武汉 · 1938年5月迎灵",[114.29,30.59],dispatch,"档案专题收录迎灵照片。图示城市，不指定哪一座码头。","right"),
  xindu:place("新都 · 今四川成都新都区",[104.16,30.83],grave,"王铭章的故乡。点取新都一带，不作墓穴定位。","left"),
  river:place("乌斯浑河 · 黑龙江林口一带",[129.815,45.832],diary,"林口县刁翎镇三家子村西北的河段约位，同下一篇。","left"),
};

// Connect named stations schematically. No inferred streets, fortification outlines or unit positions.
const line=(part,...points)=>({part,open:true,outline:points.map(p=>typeof p==="string"?places[p].coords:p)});
const mainline=line("jinpu","yan","zou","jie","station","guan","lin",[117.36,34.56],"xuzhou");
const branch=line("longhai",[115.65,34.44],[116.36,34.40],"xuzhou",[117.94,34.31],[118.34,34.38]);
const view=(id,bounds,start,compactStart,cityPlan)=>({
  regionalCamera:{id:"teng-"+id,bounds,start,compactStart:compactStart||start},cityPlan,
});
const xu=view("crossing",[115.42,33.72,118.99,36.09],[116.83,34.94,.95],[117.15,35.2,.88],[mainline,branch]);
const outer=view("north",[116.78,34.89,117.48,35.57],[116.976,35.285,.85],[117.09,35.502,.58],[mainline]);
const town=view("near",[116.95,34.88,117.39,35.31],[117.09,35.09,1],[117.15,35.153,.95],[mainline]);
const south=view("south",[116.82,34.58,117.59,35.36],[117.11,34.974,1],[117.18,35.078,.79],[mainline]);
const west=view("gate",[117.122,35.057,117.192,35.111],[117.156,35.083,1],[117.157,35.09,1]);
const home=view("home",[100.0,24,121,41],[110.8,32.8,1],[110.48,34.4,1]);
const northeast=view("diary",[111,30,137,51],[123,40.9,1],[123.15,43.78,.73]);
const base={map:"wartime-control",segment:0,mapLayout:"tengxian",physical_map:true,prioritizeCityLabels:true,
  contextMap:{replaceTerritories:true,references:[]},characterArt:{
    src:"assets/tour/portraits/republic-tengxian.svg",cellSize:96,columns:6,
    roles:["wang","zhang","sun","resident","clerk","soldier"],caption:"图标区分讲述中的人物身份，不是肖像。"
  }};
const pin=(cue,place,label,owner="place")=>({type:"city-control",cue,place,label,owner:"teng-"+owner});
const person=(cue,site,name,role,detail,until)=>({...character(cue,site,name,role,detail,until),compact:true});
const route=(cue,path,direction,tone,traveler,until,travelMs=3350)=>({
  ...arrow(cue,path,direction,"teng-"+tone,traveler,until),travelMs,
  compact:true,priorityLabel:true,directionOverall:true,travelerCount:traveler==="garrison"?2:1});
const card=(cue,state,place="teng",options={})=>({type:"tengxian-visual",cue,state,place,locate:false,panelHeight:138,...options});

export function tengxianEpisode(quote){
  return episode(places,[
    {
      ...base,...xu,phase:"opening",when:"1938年3月 · 徐州会战",area:"山东滕县 / 江苏徐州",
      heading:"从南京的相册，读到滕县的三封电报",
      caption:"津浦、陇海两线 · 走向示意",
      opening:"找到两条铁路的交点徐州，再沿津浦线往北找滕县。守在那里的王铭章，等的是从南边来的援兵。",
      sites:["teng","xuzhou","yan","zou"],
      spoken:[
        say("上一站，南京的照片留下了证据。这一回，山东滕县留下的是三封电报。发报的人叫王铭章。他在等的援军，究竟走到了哪里？","context"),
        say("先从滕县沿津浦铁路往南看。到了徐州，南北走的津浦线，和东西走的陇海线在这里交会。日军想从南北两面夺取徐州。从山东往南打，滕县就挡在这条铁路上。"),
      ],
      actions:[pin(null,"teng","滕县 · 今滕州","guard"),card("三封电报","intro"),
        person("叫王铭章","teng","王铭章","wang","川军师长","先从滕县"),
        route("往南看",["teng","guan","lin","xuzhou"],"沿铁路向南","look","direction","日军想从"),
        pin("到了徐州","xuzhou","徐州 · 两线交会","wire"),card("到了徐州","cross","xuzhou"),
        card("从山东往南打","gate")],
      sources:[crossing,rail,dispatch,province],
    },
    {
      ...base,...outer,phase:"action",when:"3月14日至15日 · 城北",area:"邹县 / 界河 / 龙阳店",
      heading:"界河还在守，日军已经绕到城东北",
      caption:"红线示日军来向 · 途经点约位",
      opening:"界河是滕县北面的地名。把正面进攻和绕向县城的一路分开看。",
      sites:["yan","zou","jie","east","teng"],
      spoken:[
        say("一月，日军沿铁路先后占了兖州、邹县。三月十四日，日军第十师团的濑谷支队，从邹县以南发起进攻。挡在界河一线的，是川军第四十五军。"),
        say("到了十五日，正面还没打穿，一路日军却从龙山以东绕了过去。傍晚，先头部队到了龙阳店一带。回头看，界河还在打，日军却已逼近滕县城。"),
      ],
      actions:[pin("逼近滕县城","teng","滕县城","guard"),pin("先后占了","yan","兖州","attack"),
        route("占了兖州",["yan","zou"],"日军南下","attack","garrison","三月十四日"),
        pin("邹县","zou","邹县","attack"),card("邹县","south","zou"),
        route("从邹县以南",["zou","jie"],"由北向南","attack","garrison","十五日"),
        pin("挡在界河","jie","界河 · 川军","guard"),card("川军第四十五军","front","jie"),
        {type:"guidance",cue:"十五日",view:[117.08,35.312,.76],compactView:[117.1,35.36,.5],guidance:"从邹县向南看。界河在铁路上，另一路日军从东面逼近县城。"},
        route("从龙山以东",["zou","bend","east"],"绕到城东北","attack","garrison",null,4500),
        pin("到了龙阳店","east","龙阳店一带","attack"),card("到了龙阳店","bypass","east")],
      sources:[county,province,dispatch,rail],
    },
    {
      ...base,...town,phase:"action",when:"3月15日傍晚 · 县城告急",area:"北沙河 / 滕县",
      heading:"王铭章在北门等来一营人",
      caption:"城北回援 · 北沙河一带约位",
      opening:"王铭章要把分散在城外的兵力调回来，也要让县城里的人听同一个指挥。",
      sites:["teng","sha"],
      spoken:[
        say("王铭章是四川新都人，带着川军第一二二师出川抗战。这时他负责前方指挥。主力还在城外，城里几个师部，能抽出来守城的人却不多。"),
        say("王铭章打电话到北沙河，叫团长张宣武带一个营赶回来。黄昏，张宣武赶到北门，王铭章已经在等他了。守城的队伍交给张宣武统一指挥。县长周同也带着警察和保安队参加守城。"),
      ],
      actions:[pin(null,"teng","滕县 · 县城","guard"),person(null,"teng","王铭章","wang","一二二师师长","团长张宣武"),
        card("前方指挥","thin"),pin("北沙河","sha","北沙河一带","guard"),
        person("团长张宣武","sha","张宣武","zhang","奉召回城","赶到北门"),
        route("带一个营",["sha","teng"],"向南回城","guard","garrison","交给张宣武"),
        card("赶到北门","meet"),person("交给张宣武","teng","张宣武","zhang","城防司令","县长周同"),
        person("县长周同","teng","周同","clerk","滕县县长"),card("县长周同","local")],
      sources:[county,memoir,dispatch],
    },
    {
      ...base,...south,phase:"action",when:"3月15日夜至16日 · 城东告急",area:"临城 / 滕县东关",
      heading:"夜里到的是一列车，天亮后缺的是人",
      caption:"列车北上 · 城关方位另图示意",
      opening:"临城在滕县以南。先跟着补给列车走，再看城东的守军怎样轮换。",
      sites:["lin","guan","teng"],
      spoken:[
        say("十五日夜里，从南边的临城开来一列火车，运来了粮食和弹药。城里的人连夜搬运。天一亮，日军就从东北逼向东关。"),
        say("东关在县城东门外。十六日，外面的寨墙被炸开了缺口。守在这里的严翊营伤亡很重，张宣武从城里调人来补。到天黑，突进来的日军被打退了，严翊也受了重伤。"),
      ],
      actions:[pin(null,"teng","滕县城","guard"),pin("临城","lin","临城 · 今薛城","wire"),
        route("开来一列火车",["lin","guan","teng"],"粮弹北运","guard","rail","天一亮",4300),
        card("粮食","supply"),card("天一亮","eastGate"),
        pin("东关在","teng","滕县 · 东关告急","guard"),card("炸开了缺口","breach"),
        person("严翊营","teng","严翊","soldier","守东关"),card("从城里调人","reinforce"),
        card("到天黑","dusk")],
      sources:[county,memoir,rail],
    },
    {
      ...base,...south,phase:"action",when:"3月17日 · 三封电报",area:"滕县 / 临城",
      heading:"「若友军再无消息，则孤城危矣」",
      caption:"王铭章致孙震 · 虚线示电文去向",
      opening:"点开纪念馆展出的合页。从上往下读，三封电报都写给第二十二集团军总司令孙震。",
      sites:["teng","lin"],
      spoken:[
        say("三月十七日，王铭章接连发出三封电报。收报的是第二十二集团军总司令孙震。第一封报的是，东南角的城墙，已经破了好几处。"),
        say("第二封里，王铭章写道，"),say(quote.text,"quote"),
        say("第三封，还是从滕县发出来的。城里从早晨一直挨炸到中午。王铭章写下了死拼的决心。"),
      ],
      actions:[pin(null,"teng","滕县 · 发报","guard"),person(null,"teng","王铭章","wang","发出三电","收报的是"),
        pin("收报的是","lin","临城 · 总司令部","wire"),
        person("总司令孙震","lin","孙震","sun","集团军总司令"),
        card("三封电报","sheet","teng",{material:"teng-telegrams"}),
        ...["第一封报","第二封里","第三封"].flatMap((cue,i)=>[
          route(cue,["teng","lin"],"第"+"一二三"[i]+"封电报","wire","letter",["第二封里","第三封","死拼的决心"][i],1950),
          card(cue,"wire"+(i+1),"teng",i===1?{text:quote.text}:{}),
        ]),
        card("死拼的决心","resolve")],
      sources:[dispatch,exhibit,county],
    },
    {
      ...base,...south,phase:"action",when:"回看3月16日至17日 · 城南",area:"官桥 / 滕县",
      heading:"援军已经到了官桥，为什么还进不了城",
      caption:"官桥是已知到达地 · 不推定交战点",
      opening:"看城南这段路。先头部队到了官桥，不等于八十五军主力已经到城下。不同记述对指挥责任看法不同。",
      sites:["teng","guan","lin"],
      spoken:[
        say("就在王铭章发电报的前一天，汤恩伯部下第八十五军的先头部队，已经到了滕县以南的官桥一带。他们要掩护后面的大队人马集结，也分出人往前赶。"),
        say("可日军一边攻城，另一部还在往南走。增援的部队在滕县东南遇上日军，没能突破。后来有人批评援军行动迟缓。能确定的是，直到王铭章牺牲，城外的援军也没能解围。"),
      ],
      actions:[pin(null,"teng","滕县 · 待援","guard"),pin("第八十五军","guan","官桥 · 先头部队","guard"),
        card("第八十五军","advance","guan"),card("掩护后面","gather","guan"),
        card("另一部还在","blocked","guan"),card("没能突破","held","guan"),
        pin("没能解围","teng","滕县 · 围未解","loss")],
      sources:[province,relief,county,bridge],
    },
    {
      ...base,...west,phase:"resolution",when:"3月17日下午至18日 · 城破",area:"滕县旧城 / 西关车站",
      heading:"王铭章没到车站，北门还有人突围",
      caption:"今站址参照 · 城内只示方位",
      opening:"县志与战后记述对殉难地点的细节有出入。车站是打算会合的地方，图上不画已经抵达的路线。",
      sites:["teng","station"],
      spoken:[
        say("十七日下午，南城墙失守，接着，西门也丢了。王铭章还在城中心的十字街口指挥。他想去西关火车站，跟那里的部队会合。没走到车站，他就在城西一带中弹牺牲。身边多名官兵也一同殉难。","resolution"),
        say("到夜里，东、南、西三面的城墙都丢了。北面还有人守着。一部分守军从北门突围。留在城里的官兵，第二天上午还在街巷里抵抗。三月十八日，滕县失守。","resolution"),
      ],
      actions:[pin(null,"teng","滕县旧城","guard"),card("南城墙失守","southGate"),card("西门也丢了","westGate"),
        person("王铭章还在","teng","王铭章","wang","城中指挥","身边多名"),
        pin("西关火车站","station","车站 · 拟会合处","wire"),card("西关火车站","plan"),
        card("中弹牺牲","fallen"),card("到夜里","threeSides"),card("从北门突围","northGate"),
        pin("滕县失守","teng","18日 · 滕县失守","loss"),card("滕县失守","lost")],
      sources:[county,province,memoir,dispatch,todayStations],
    },
    {
      ...base,...town,phase:"aftermath",when:"城破前后 · 滕县人",area:"东关 / 南门里",
      heading:"城里还有谁活了下来",
      caption:"居民回忆与文史记述 · 不标具体住址",
      opening:"东关和南门里，都是滕县人过日子的地方。把遇难者家属的讲述和战后救人的记载分开读。",
      sites:["teng"],
      spoken:[
        say("日军破城后，搜杀居民。多年后，山东台的记者在滕县采访。说起东关，有人讲到整家人遇难。说起南门里，一位受访者记得，自己的两个哥哥都死在了日军的空袭里。","memory"),
        say("战后的文史记述里，还有一个被救回来的人。滕县天主堂的人去收殓遗体，发现一名受了重伤的副官还有气息。他们把人抬走，藏起来医治。几个月后，这名副官伤愈，回到了武汉。","memory"),
      ],
      actions:[pin(null,"teng","滕县 · 居民遭遇","loss"),card("搜杀居民","homes"),
        person("山东台","teng","遇难者家属","resident","回忆亲人","文史记述"),
        card("南门里","brothers"),person("滕县天主堂","teng","天主堂人员","clerk","救下伤员"),
        card("还有气息","survivor"),card("几个月后","recover")],
      sources:[civilians,civilianRecord,memoir],
    },
    {
      ...base,...home,phase:"aftermath",when:"1938年5月及以后 · 归乡",area:"滕县 / 武汉 / 新都",
      heading:"一个认得王铭章的民夫",
      caption:"迎灵与归葬 · 只连已知地点",
      opening:"从滕县经武汉到四川新都。记录留下了迎灵的照片，也提到最初帮忙的民夫，却没有写下他的姓名。",
      sites:["teng","wuhan","xindu"],
      spoken:[
        say("孙震派旅长王文振回滕县寻找王铭章。按文史资料的记述，当地有个民夫，认得王铭章，已经悄悄把他的遗体藏了起来。王文振赶到，才认出了他。","memory"),
        say("五月九日，武汉各界代表迎接王铭章的灵柩。后来，王文振一路护送，送他回了四川新都。今天，新都还有王铭章的墓园。最先护住他遗体的那位民夫，这份记录里，没有写他的名字。","memory"),
      ],
      actions:[pin(null,"teng","滕县","guard"),person("当地有个民夫","teng","当地民夫","resident","藏护遗体","王文振赶到"),
        card("已经悄悄","porter"),person("王文振赶到","teng","王文振","soldier","辨认遗体","后来，王文振"),
        route("五月九日",["teng","wuhan"],"送往武汉","memory","direction","送他回了",2700),
        pin("武汉各界","wuhan","武汉 · 5月9日","wire"),card("武汉各界","welcome","wuhan"),
        route("一路护送",["wuhan","xindu"],"向西归川","memory","direction","最先护住",3050),
        pin("四川新都","xindu","新都 · 故乡","guard"),card("新都还有","grave","xindu"),card("最先护住","unnamed")],
      sources:[memoir,dispatch,grave],
    },
    {
      ...base,...northeast,phase:"aftermath",when:"1938年春到秋 · 下一站",area:"山东滕县 / 黑龙江林口",
      heading:"从三封电报，到东北的一页日记",
      caption:"向东北转场 · 并非行军路线",
      opening:"滕县的三封电报留在档案里。这一年秋天，乌斯浑河边的另一段经历，也有人记了下来。",
      sites:["teng","river"],
      spoken:[
        say("三月的滕县，留下了王铭章写给孙震的三封电报。这一年十月，往东北看，黑龙江乌斯浑河边，八位女战士的事，写进了抗联将领周保中的日记。","memory"),
        say("下一篇，我们从这几行字出发，去找她们的名字。","transition"),
      ],
      actions:[pin(null,"teng","滕县 · 三月","wire"),card("三封电报","spring"),
        route("往东北看",["teng","river"],"转向东北","look","direction","下一篇",3900),
        pin("乌斯浑河边","river","乌斯浑河 · 十月","guard"),card("八位女战士","diary","river")],
      sources:[dispatch,diary],relatedStories:[link("emotion-fl-eight-women","八位女战士的名字")],
    },
  ],{eraLabel:"民国 · 滕县保卫战",shortLabels:true});
}
