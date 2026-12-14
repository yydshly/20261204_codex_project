import {arrow,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";

export const jingyuId="emotion-hero-yang-jingyu";
export const jingyuTitle="杨靖宇在濛江";

const shHistory=["上海党史网 · 何伟志《杨靖宇与东北抗联》· 直属部队北移与两名警卫员的记名","https://www.ccphistory.org.cn/shds/dsxx/content/5a24ffa7-3820-47ae-9ada-0b0224c62664.html"];
const memorial=["南方日报 · 畹町守碑人叶晓东","https://epaper.nfnews.com/m/ipaper/nfrb/html/202508/15/content_10144959.html"];
const county=["白山市人民政府 · 靖宇县","https://www.cbs.gov.cn/sq/xzqh/jyx/201805/t20180519_323825.html"];
const occupied=["吉林省地方志 · 东北沦陷时期的吉林","https://dfz.jl.gov.cn/jgdg/201701/t20170106_5218987.html"];
const army=["吉林省地方志 · 东北抗日联军","https://dfz.jl.gov.cn/dbkl/201603/t20160305_5217603.html"];
const bio=["吉林省纪委监委 · 杨靖宇，白山黑水间的抗日英雄","https://ccdijl.gov.cn/ztjc/ljwh/by/202504/t20250402_9140626.html"];
const village=["中国吉林网 · 密林深处战旗飘","https://culture.cnjiwang.com/ccws/202103/3328414.html"];
const campaign=["抗日战争纪念网 · 抗日战争全面爆发后的东北抗联","https://www.krzzjn.com/show-908-136515.html"];
const winter=["中国旅游报 · 辉发河沿岸，蒿子湖至那尔轰","https://www.ctnews.com.cn/paper/content/202010/21/content_67138.html"];
const siege=["国家档案局 · 杨靖宇与第一路军的百日战斗","https://www.saac.gov.cn/daj/c100190/202009/bcbf64b312314b30982c603f438a8925.shtml"];
const reports=["国家档案局 · 马架子密营及两份日伪《讨伐旬报》","https://www.saac.gov.cn/daj/c100187/202507/c39696db19254c8cb4fab9bf2585640c.shtml"];
const memoir=["黄生发《杨靖宇同志在重围中》· 解放军报","https://www.mod.gov.cn/gfbw/gfjy_index/js_214151/4870275.html"];
const wounded=["中华英烈网 · 负伤战士转移及两名警卫员外出","https://www.chinamartyrs.gov.cn/x_xwzx/zhzx/202102/t20210223_45226.html"];
const mountains=["人民日报 · 濛江与辉南之间的分兵和最后五天","https://paper.people.com.cn/rmrb/pad/content/202508/30/content_30101161.html"];
const notice=["黑龙江省档案馆 · 1940年3月16日绥阳国境警察队通报","https://www.hlj.gov.cn/hlj/c107856/202508/c00_31868817.shtml"];
const cover=["新华社 · 他再也没有回家，却以另一个名字活在山河之间","https://www.xinhuanet.com/20250806/9ad1733e249844579b0963732e711cd5/c.html"];
const notes=["央视新闻 · 通化市档案馆公布笔记本日文译档","https://military.cctv.cn/2025/07/03/ARTILjmFtUf2XXJWh4LZmVlS250703.shtml"];
const song=["新华社 · 一首军歌、同款口琴及今天的靖宇县小学生","https://www.xinhuanet.com/20250814/b7ceda41b36140c2a2f502c6fac1c240/c.html"];
const rename=["新华社 · 以抗日烈士命名的县级地名概览，取濛江县改名时间","https://www.xinhuanet.com/politics/2015-10/08/c_128296502.htm"];
const letter=["人民日报 · 张自忠将军渡襄河前的亲笔信","https://paper.people.com.cn/rmrb/pc/attachement/202506/18/873af366-cb87-44b8-88f8-a004e7bf7b01.pdf#page=1"];

const places={
  wanting:place("畹町 · 今云南瑞丽",[98.072,24.08],memorial,"接上南侨机工纪念碑。两地之间是视线转换。","left"),
  mengjiang:place("濛江 · 今吉林靖宇县",[126.811,42.386],county,"吉林东南，长白山西侧。以县城标示周边山林，个人回忆不定位到某条山沟。","right"),
  shenyang:place("沈阳 · 九一八事变",[123.43,41.81],occupied,"1931年9月18日，日本关东军在这里发动事变。","left"),
  changchun:place("长春 · 伪满洲国都城",[125.323,43.896],occupied,"日军占领后，伪满洲国定都于此，改称新京。","left"),
  huanren:place("桓仁 · 辽宁东部",[125.36,41.27],campaign,"1938年初，杨靖宇率第一军军部从这一带进入吉林。","left"),
  jian:place("辑安 · 今吉林集安",[126.15,41.13],village,"以县域指老岭山区。长岗村的联络站仅据记述说明，未标民宅原址。","right"),
  huadian:place("桦甸 · 濛江以北",[126.74,42.97],winter,"以桦甸一带标示密营所在区域。北去的箭头表示转移方向。","left"),
  naerhong:place("那尔轰 · 濛江县东北",[127.01,42.67],winter,"标会合地区的大致方位。战报提到的山地没有逐一定位。","right"),
  huinan:place("辉南 · 濛江以西",[126.04,42.68],mountains,"与濛江之间的山林是第一路军转战区域。","left"),
  dadonggou:place("大东沟屯 · 县城东南",[126.862,42.348],shHistory,"据何伟志文，以濛江县城东南约六公里为方位参照，不标两名警卫员遇敌的具体地点。","right"),
  southwest:place("三道崴子 · 县城西南",[126.77,42.354],notice,"今靖宇县境。按通报所记县城西南约五公里作方位示意，不指牺牲处精确坐标。","left"),
  tonghua:place("通化 · 档案保存地",[125.94,41.73],notes,"通化市档案馆藏笔记本日文译档。","left"),
  yicheng:place("宜城 · 湖北襄河畔",[112.252,31.713],letter,"下篇转向张自忠渡河前的信。","left"),
};
const lens=(id,bounds,start,compactStart)=>({regionalCamera:{id:"jingyu-"+id,bounds,start,compactStart}});
const handoff=lens("north",[90,16,135,50],[112.4,33.4,.93],[112.4,41,.6]);
const northeast=lens("northeast",[119,39,131,47],[125,42.4,1.02],[125,44.4,.77]);
const ridge=lens("ridge",[124.61,40.54,127.32,41.82],[125.81,41.14,.9],[125.81,41.42,.73]);
const forest=lens("forest",[125.46,42,127.68,43.36],[126.51,42.63,.91],[126.51,43.05,.61]);
const lastDays=lens("separate",[126.7,42.3,126.93,42.46],[126.816,42.36,.93],[126.816,42.414,.73]);
const local=lens("county",[126.69,42.32,126.93,42.46],[126.81,42.36,.88],[126.81,42.414,.67]);
const archive=lens("archive",[124.89,41.08,127.94,43.08],[126.39,42,.92],[126.39,42.51,.65]);
const base={map:"wartime-control",segment:0,mapLayout:"jingyu",physical_map:true,prioritizeCityLabels:true,
  contextMap:{replaceTerritories:true,references:[]},
  characterArt:{src:"assets/tour/portraits/republic-jingyu.svg",cellSize:96,columns:8,
    roles:["commander","guard","villager","orderly","worker","wounded","successor","child"],
    caption:"人物图标只区分身份。路线取县域间的大致方向，山中相遇不标具体地点。"}};
const pin=(cue,place,label,owner="place")=>({type:"city-control",cue,place,label,owner:"jingyu-"+owner});
const actor=(cue,place,name,role,detail,until)=>({...character(cue,place,name,role,detail,until),compact:true,cardWidth:Math.max(126,56+detail.length*11,56+name.length*14)});
const route=(cue,path,direction,tone,travelMs,until,via)=>({
  ...arrow(cue,path,direction,"jingyu-"+tone,"direction",until),
  travelMs,via,compact:true,priorityLabel:true,directionOverall:true,travelerCount:1,channelClearance:8});
const panel=(cue,state,place,material)=>({type:"jingyu-visual",cue,state,place,locate:false,panelHeight:144,...(material?{material}:{})});
const mountain={...base,...forest,phase:"action",when:"1940年2月",area:"吉林濛江 / 山林中",sites:["mengjiang"],caption:"黄生发回忆 · 山中相遇只标濛江一带"};
const town=()=>pin(null,"mengjiang","濛江 · 今靖宇县","hub");

export function jingyuEpisode(quote){
  return episode(places,[
    {
      ...base,...handoff,phase:"opening",when:"1940年2月 · 回望",area:"畹町 / 吉林濛江",
      heading:"从畹町的一张合影，到濛江的一本笔记",caption:"接上南侨机工 · 两地转场",sites:["wanting","mengjiang"],
      opening:"在畹町，叶晓东从一张合影里认出了父亲。东北的山林里，另一个人的随身笔记里，记着队伍的伤病和衣粮。",
      spoken:[
        say("上一回，在云南畹町，叶晓东从一张合影里找到了父亲。这一回，往东北走，看吉林的濛江县。","context"),
        say("一九四〇年二月，杨靖宇牺牲时，身边有一本笔记。里面记着队伍里有多少伤病员。可到了最后，怎么只剩下他一个人？"),
      ],
      actions:[pin(null,"wanting","畹町 · 上一篇"),panel("畹町","album","wanting"),
        pin("吉林的濛江","mengjiang","濛江 · 今靖宇县","hub"),panel("吉林的濛江","county","mengjiang"),
        actor("杨靖宇","mengjiang","杨靖宇","commander","第一路军总司令"),panel("一本笔记","book","mengjiang")],
      sources:[memorial,county,notice,notes],
    },
    {
      ...base,...northeast,physical_map:false,contextMap:undefined,phase:"action",when:"1931—1936年",area:"沈阳 / 长春 / 东北南部",
      heading:"日军占住了城，抗联在山里怎么坚持",caption:"底色取1936年东北占领格局 · 抗联分散活动",sites:["shenyang","changchun","mengjiang"],
      opening:"先认沈阳和长春，再看长春东南的长白山区。城镇沦陷后，东北各地仍有人组织起来抗日。",
      spoken:[
        say("先看沈阳。一九三一年，日本关东军发动九一八事变，很快占了长春。后来，日军扶植的伪满洲国把长春当作都城。","context"),
        say("在沦陷区里，共产党领导的抗日队伍仍在打游击，后来陆续编成东北抗日联军，简称抗联。"),
        say("河南确山人马尚德，到东北南部领导抗日，改用杨靖宇这个名字。一九三六年，他当上了抗联第一路军总司令兼政治委员。濛江一带的山林，就是他们活动的地方。"),
      ],
      actions:[pin(null,"shenyang","沈阳 · 九一八","cut"),panel("沈阳","invasion","shenyang"),
        pin("占了长春","changchun","长春 · 沦陷","cut"),panel("伪满洲国","puppet","changchun"),
        panel("打游击","resist","mengjiang"),actor("马尚德","mengjiang","杨靖宇","commander","原名马尚德"),
        panel("一九三六年","command","mengjiang"),pin("濛江一带","mengjiang","濛江 · 长白山区","hub")],
      sources:[occupied,army,bio,county],
    },
    {
      ...base,...ridge,phase:"action",when:"1938年",area:"桓仁 / 辑安 / 濛江",
      heading:"山里办医院，村里有个能落脚的家",caption:"先向东进山，再分批北移 · 连线示意",sites:["huanren","jian","mengjiang"],
      opening:"兵在山里，也要吃饭、养伤、传消息。到今天的集安一带看看，当时山上和山下怎么连在一起。",
      spoken:[
        say("一九三八年初，杨靖宇带着第一军军部，从辽宁桓仁往东，进了吉林辑安的老岭山区。辑安就是今天的集安。"),
        say("山里建起了隐蔽的营地，还有临时医院。山边种上了粮食和菜，收了粮食，还分一些给穷苦人家。"),
        say("杨靖宇让警卫员王传圣，到长岗村认了一位老大娘做干妈。以后，大娘家就成了联络站，来往的战士在这里落脚。"),
        say("这一年秋天，日伪军大举围攻。为了保存力量，杨靖宇决定让总部直属的队伍撤出老岭，分批北上。濛江就是他们转移的地方之一。"),
      ],
      actions:[pin(null,"huanren","桓仁 · 辽宁"),actor("杨靖宇","huanren","杨靖宇","commander","率第一军军部","山里建起"),
        route("从辽宁桓仁",["huanren","jian"],"向东进山","move",3200,"山里建起",{jian:"吉林辑安"}),pin("吉林辑安","jian","辑安 · 今集安","hub"),
        panel("老岭山区","base","jian"),panel("粮食和菜","crop","jian"),actor("王传圣","jian","王传圣","guard","杨靖宇的警卫员","以后"),
        panel("长岗村","village","jian"),actor("大娘家","jian","长岗村大娘","villager","家是联络站","这一年秋天"),panel("联络站","contact","jian"),
        {type:"guidance",cue:"这一年秋天",view:[126.37,41.73,.57],compactView:[126.37,42.43,.39],guidance:"只标北上去向之一。"},
        panel("这一年秋天","withdraw","jian"),route("撤出老岭",["jian","mengjiang"],"分批北上","split",2400,null,{mengjiang:"濛江就是"}),pin("濛江就是","mengjiang","濛江","hub")],
      sources:[campaign,village,shHistory],
    },
    {
      ...mountain,when:"1939年冬",area:"桦甸 / 濛江东北",sites:["huadian","naerhong","mengjiang"],
      heading:"人被赶进大屯，山里断了接济",caption:"从桦甸一带南返 · 只示会合方向",
      opening:"从前散在山边的人家，能帮战士传话、接济粮食。入冬以后，顺着老路下山，还能找到人吗？",
      spoken:[
        say("一九三九年十月起，日军调来几万人，集中围攻第一路军。警卫员黄生发后来回忆，小村子被烧了，百姓被赶进大屯，集中看管。"),
        say("杨靖宇把队伍分成小股，分散到山林里，跟敌人周旋。可战士们连找个买粮的地方都难。再看濛江北边的桦甸。杨靖宇和战友魏拯民决定离开山里的营地，往南回到濛江东北的那尔轰一带，去跟几支队伍会合。"),
      ],
      actions:[town(),panel("一九三九年","siege","mengjiang"),actor("黄生发","mengjiang","黄生发","guard","警卫员的回忆","再看"),
        panel("小村子","hamlet","mengjiang"),panel("分成小股","scatter","mengjiang"),panel("买粮","supply","mengjiang"),pin("桦甸","huadian","桦甸","hub"),
        actor("杨靖宇","huadian","杨靖宇、魏拯民","commander","准备和各部会合","那尔轰"),
        route("往南回到",["huadian","naerhong"],"往南会合","move",2450,null,{naerhong:"那尔轰"}),
        pin("那尔轰","naerhong","那尔轰","hub"),panel("那尔轰","meet","naerhong")],
      sources:[siege,memoir,winter],
    },
    {
      ...mountain,when:"1940年初",area:"桦甸 / 濛江 / 辉南",sites:["mengjiang","huadian","huinan"],
      heading:"大队往北走，他带着少数人留在山里",caption:"北上为部队转移方向 · 三次人数均为日伪估计",
      opening:"日伪军警发现了队伍的行踪。地图上的北向箭头，跟着转移出去的警卫旅主力走。再回到濛江，看留下的人。",
      spoken:[
        say("到了濛江山区，日伪军警发现了他们。追兵紧跟着不放，队伍只得分开。警卫旅主力往北，转向桦甸，去跟别的部队会合。"),
        say("杨靖宇带着少数人留下，在濛江和西边的辉南之间，边打边转移。"),
        say("有两份日伪报告，记下了三次交战时的估计。一月二十一日，杨靖宇身边约两百人。二月一日，约一百人。二月七日，约四十人。队伍也在分散，不能把少掉的人都算成牺牲了。"),
      ],
      actions:[town(),panel("追兵","divide","mengjiang"),pin("主力往北","huadian","桦甸方向"),
        route("主力往北",["mengjiang","huadian"],"主力北移","split",2600,"有两份",{huadian:"转向桦甸"}),
        actor("杨靖宇带着","mengjiang","杨靖宇","commander","留在濛江一带"),pin("西边的辉南","huinan","辉南 · 西"),
        panel("杨靖宇带着","stay","mengjiang"),panel("两份日伪","report","mengjiang"),
        panel("一月二十一","count1","mengjiang"),panel("二月一日","count2","mengjiang"),panel("二月七日","count3","mengjiang"),
        panel("不能把","estimate","mengjiang")],
      sources:[campaign,mountains,reports],
    },
    {
      ...mountain,heading:"一块干粮，十几个人怎么分",opening:"黄生发记住了一顿饭。那时他想把最后一块苞米干粮留给杨靖宇，杨靖宇却让他去找一口锅。",
      spoken:[
        say("黄生发回忆，二月里，杨靖宇想带他们穿过濛江以东的林子，去联络部队。半路上，就被围住了。"),
        say("黄生发身上只剩一块苞米干粮，想留给司令吃。杨靖宇叫他掰碎了，煮一锅汤。"),
        say("拿什么煮呢？黄生发找来一片破铁锅，擦掉铁锈，化了雪，把碎干粮放进去。"),
        say("十几个人，轮着用一把小铜勺。杨靖宇只喝了两勺，就把勺子递给了受伤的交通员，就是给队伍送消息的战士。"),
        say("伤员实在走不动了。杨靖宇让人在隐蔽处搭了个小棚，把他安顿下来。"),
      ],
      actions:[town(),actor("黄生发","mengjiang","黄生发","guard","带着苞米干粮","杨靖宇只喝"),
        panel("穿过濛江","intended","mengjiang"),panel("半路上","blocked","mengjiang"),panel("身上只剩","ration","mengjiang"),panel("破铁锅","pan","mengjiang"),panel("化了雪","soup","mengjiang"),
        panel("小铜勺","spoon","mengjiang"),actor("杨靖宇只喝","mengjiang","杨靖宇","commander","只喝了两勺","受伤的交通员"),
        actor("受伤的交通员","mengjiang","交通员","orderly","负伤的送信战士"),panel("递给了","pass","mengjiang"),panel("搭了个小棚","shelter","mengjiang")],
      sources:[memoir,mountains],
    },
    {
      ...mountain,heading:"伐木工人把自己的羊皮袄脱了下来",
      opening:"有一次，黄生发和朱文范下山找粮。山下的人也被盘查，他们怎样帮这一小队人？",
      spoken:[
        say("黄生发还记得，他跟战友朱文范下山，向伐木工人买吃的。有人拿出苞米干粮，有人拿出高粱饼，凑了几十斤。"),
        say("一个工人担心，少了件衣裳，回去要受盘问。可他还是脱下身上的旧羊皮袄，交给了他们。黄生发硬塞给他十来块钱。"),
        say("回到山里，杨靖宇要先给伤员穿。黄生发趁他一转脸，把袄披到了他肩上。"),
      ],
      actions:[town(),actor("黄生发","mengjiang","黄生发、朱文范","guard","一起下山买粮","一个工人"),
        panel("朱文范","descent","mengjiang"),panel("有人拿出","grain","mengjiang"),
        actor("一个工人","mengjiang","伐木工人","worker","担心回去受盘问","回到山里"),
        panel("少了件衣裳","coat","mengjiang"),panel("硬塞","payment","mengjiang"),
        actor("回到山里","mengjiang","杨靖宇","commander","想把袄让给伤员"),panel("把袄披到","warm","mengjiang")],
      sources:[memoir,wounded],
    },
    {
      ...mountain,...lastDays,sites:["mengjiang","dadonggou","southwest"],when:"1940年2月中旬至22日",heading:"这一次，下山的人没能回来",caption:"两地以县城为参照 · 不推定山路",
      opening:"上一次，黄生发带回了粮和一件袄。到二月中旬，他自己也负了伤。杨靖宇身边的人，分了两次离开。",
      spoken:[
        say("二月中旬，黄生发也负了伤。杨靖宇让他和另外三名伤员先转移，身边只留了两名警卫员。"),
        say("二月十八日，这两个人到濛江县城东南的大东沟屯附近找吃的，遇敌牺牲。上海党史网刊载的文章，记下了他们的名字。一个是朱文范，另一个叫聂东华。"),
        say("杨靖宇再也没有等到他们。最后五天，是他独自走的。按吉林的记载，他翻过赤柏松岗。二月二十二日，走到了县城西南的三道崴子。"),
      ],
      actions:[pin(null,"mengjiang","濛江县城"),panel("二月中旬","small","mengjiang"),actor("黄生发","mengjiang","黄生发等四人","wounded","负伤后奉命转移","只留了"),
        panel("先转移","injured","mengjiang"),actor("只留了","mengjiang","两名警卫员","guard","留在司令身边","县城东南"),
        panel("二月十八日","forage","mengjiang"),pin("县城东南","dadonggou","大东沟屯","cut"),
        panel("遇敌牺牲","loss","dadonggou"),panel("他们的名字","guards","dadonggou"),
        actor("一个是朱文范","dadonggou","朱文范","guard","警卫员","另一个叫"),actor("另一个叫","dadonggou","聂东华","guard","警卫员","再也没有"),
        panel("最后五天","alone","mengjiang"),panel("赤柏松岗","ridge","mengjiang"),
        pin("县城西南","southwest","三道崴子","hub"),actor("县城西南","southwest","杨靖宇","commander","独自坚持"),panel("县城西南","arrival","southwest")],
      sources:[wounded,bio,mountains,shHistory],
    },
    {
      ...base,...local,phase:"resolution",when:"1940年2月23日",area:"濛江县城西南 / 三道崴子",
      heading:"县城西南五公里，下午四点半",caption:"按日伪通报标相对方位 · 不推测最后的行走路线",sites:["mengjiang","southwest"],
      opening:"把濛江县城留在右上方，往西南看。关于最后这几个小时，留下了一份日伪军警发出的通报。",
      spoken:[
        say("二月二十三日。按后来发现的日伪通报，当天下午三点左右，有人向伪警署告密。日伪军警循着消息追来，一直追到三道濛江河。","resolution"),
        say("从濛江县城往西南看，约五公里，到了三道崴子一带。杨靖宇已经断了粮，又在生病。他拒绝投降，独自和追兵战斗。下午四点半，杨靖宇牺牲。","resolution"),
      ],
      actions:[pin(null,"mengjiang","濛江县城"),panel("二月二十三日","date","mengjiang"),panel("三点左右","notice","mengjiang"),
        panel("三道濛江河","river","southwest"),pin("往西南看","southwest","三道崴子一带","hub"),
        panel("五公里","distance","southwest"),actor("杨靖宇已经","southwest","杨靖宇","commander","拒绝投降","下午四点半"),
        panel("拒绝投降","refuse","southwest"),panel("下午四点半","end","southwest")],
      sources:[notice,bio,cover],
    },
    {
      ...base,...archive,phase:"aftermath",when:"1940年3月 / 2025年7月",area:"吉林濛江 / 通化",
      heading:"工资表和请假条里，藏着十二页译文",caption:"通化市档案馆藏 · 日文译档封面",sites:["mengjiang","tonghua"],
      opening:"第一路军还有人接着带。那本随身笔记落到日伪军警手里，今天怎么还能知道里面写了什么？",
      spoken:[
        say("杨靖宇牺牲后，魏拯民带着第一路军继续抗日。再看开头那本笔记。日伪军警拿走它，把内容翻成日文，发给下面各县。","memory"),
        say("有一份译文，混在柳河县伪警察的工资表、请假条里，保存了下来。二〇二五年，通化市档案馆把它公布了。","memory"),
        say("眼前是这份日文译档的封面。十二页译文里，有各支队伍什么时候、在哪里碰头，也有战士的伤病、衣裳和口粮。","memory"),
      ],
      actions:[town(),actor("魏拯民","mengjiang","魏拯民","successor","带第一路军抗日","有一份译文"),
        panel("魏拯民","continue","mengjiang"),panel("拿走它","translate","mengjiang"),panel("工资表","files","tonghua"),
        pin("通化市","tonghua","通化 · 档案馆","hub"),panel("通化市","diary","tonghua","jingyu-diary"),
        panel("十二页","pages","tonghua","jingyu-diary")],
      sources:[campaign,cover,notes],
    },
    {
      ...base,...archive,phase:"aftermath",when:"第一路军的歌",area:"通化 / 东北抗日联军纪念馆",
      heading:"有的拿筷子，有的敲茶缸",caption:"展柜中为同款口琴 · 军歌按传本节录朗读",sites:["tonghua"],
      opening:"同一支队伍，档案里记下了伤病和衣粮。还能听见他们在一起的时候，怎样唱歌吗？",
      spoken:[
        say("在通化，东北抗日联军纪念馆里还摆着一只口琴。那是杨靖宇用过的同款，他自己的那只，至今下落不明。","memory"),
        say("有一回，杨靖宇指挥口琴队演奏，战士们有的拿着筷子，有的敲着茶缸，跟着唱了起来。第一路军有一首军歌，词是他写的。听听开头这两句。","memory"),
        say(quote.text,"quote"),
      ],
      actions:[pin(null,"tonghua","通化 · 纪念馆","hub"),panel("在通化","harmonica","tonghua","jingyu-harmonica"),
        actor("有一回","tonghua","杨靖宇","commander","曾指挥口琴队","第一路军有"),
        panel("有一回","music","tonghua"),panel("茶缸","cup","tonghua"),panel("军歌","lyrics","tonghua"),
        {...panel(quote.text,"song","tonghua"),text:quote.text}],
      sources:[song,cover],
    },
    {
      ...base,...handoff,phase:"aftermath",when:"1946年 / 2025年",area:"吉林靖宇 / 湖北宜城",
      heading:"今天，濛江有了另一个名字",caption:"从靖宇县转看湖北宜城 · 两篇之间的转场",sites:["mengjiang","yicheng"],
      opening:"回到开头那个县。今天的地图上，怎样找到当年的濛江？",
      spoken:[
        say("回到濛江。一九四六年二月，这个县改名叫靖宇县。二〇二五年七月，在县里的杨靖宇小学，四年级二班的孩子们，还在一起唱这首军歌。","memory"),
        say("下一篇，往南看湖北宜城。把时间拨回一九四〇年五月，张自忠渡过襄河之前，给部下写了一封信。","transition"),
      ],
      actions:[pin(null,"mengjiang","濛江","hub"),
        {type:"guidance",cue:"回到濛江",view:[126.81,42.39,3],compactView:[126.81,46,2],guidance:"濛江县后来改名为靖宇县。"},
        panel("回到濛江","oldname","mengjiang"),pin("改名叫","mengjiang","靖宇县","hub"),panel("改名叫","newname","mengjiang"),
        actor("四年级","mengjiang","四年级二班","child","杨靖宇小学","下一篇"),panel("四年级","classroom","mengjiang"),
        {type:"guidance",cue:"下一篇",view:[119.3,36.4,1.52],compactView:[119.3,42.5,.98],guidance:"从吉林转看湖北。"},
        panel("下一篇","letter","yicheng"),pin("湖北宜城","yicheng","宜城 · 张自忠","hub")],
      sources:[rename,song,letter],relatedStories:[link("emotion-v4-zhang-zizhong","张自忠")],
    },
  ],{eraLabel:"民国 · 东北抗联",shortLabels:true});
}
