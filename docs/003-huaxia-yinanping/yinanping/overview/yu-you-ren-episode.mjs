import {arrow,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";

export const yuYouRenId="emotion-v4-yu-you-ren";
export const yuYouRenTitle="于右任和《望大陆》";

const prior=["兰考县人民政府 · 焦裕禄传","https://www.lankao.gov.cn/kfslkxwz/c00360/pc/content/content_1976560526651985920.html"];
const home=["陕西师范大学转《三原文物》· 于右任故居","https://lishiwenhua.snnu.edu.cn/info/1370/5192.htm"];
const bio=["国立公共资讯图书馆 · 于右任生平与报刊","https://edata.nlpi.edu.tw/CNH/Personage/personage.aspx?ID=0000054"];
const taiwan=["国家文化记忆库 · 于右任之丧与赴台生平","https://tcmb.culture.tw/zh-tw/detail?id=702852&indexCode=Culture_Media"];
const travelHistory=["中研院《台湾史研究》· 黄美娥核对1949年往返记录","https://www.ith.sinica.edu.tw/quarterly_download.php?filename=145129106612.pdf&name=04+%E9%BB%83%E7%BE%8E%E5%A8%A53%E6%A0%A1%E7%A8%BF1123.pdf#page=4"];
const family=["澳门理工大学《澳门》· 张东宝记高仲林母女留在大陆","https://www.mpu.edu.mo/cntfiles/upload/docs/research/common/1country_2systems/2011_10/177.pdf#page=3"];
const diary=["《典藏》· 2014年展出的于右任1962年钢笔日记","https://artouch.com/gumeishu/gumeishu_report/content-225110.html"];
const poem=["监察院《监察档案展特辑》· 《望大陆》传本","https://www.cy.gov.tw/AP_Home/Op_Upload/eDoc/%E5%87%BA%E7%89%88%E5%93%81/100/100000013%E4%B8%AD%E8%8F%AF%E6%B0%91%E5%9C%8B%E7%B2%BE%E5%BD%A9100%E7%9B%A3%E5%AF%9F%E6%AA%94%E6%A1%88%E5%B1%95%E7%89%B9%E8%BC%AF.pdf#page=187"];
const grave=["国家文化记忆库 · 于右任墓地与登记坐标","https://tcmb.culture.tw/zh-tw/detail?id=20120424000001&indexCode=BOCH_CountryCulture_11"];
const park=["阳明山国家公园 · 大屯连峰于右任墓园","https://www.ymsnp.gov.tw/ch/listicle/faq/194"];
const books=["国史馆 · 1978年联合出版《于右任先生诗集》","https://www.drnh.gov.tw/p/404-1003-13142.php?Lang=zh-tw"];
const exhibit=["西安交通大学博物馆 · 2014年《望大陆》日记原迹展","https://news.xjtu.edu.cn/info/1014/113303.htm"];
const visits=["档案支援教学网 · 1987年开放探亲档案","https://art.archives.gov.tw/tw/art/1493.html"];

const places={
  lankao:place("河南兰考 · 上一篇",[114.820,34.822],prior,"从焦裕禄篇的兰考县城接入。","left"),
  sanyuan:place("陕西三原 · 故乡",[108.94,34.62],home,"以三原县城标故乡，故居在城关西关斗口巷。","left"),
  shanghai:place("上海 · 办报",[121.474,31.231],bio,"于右任曾在上海办《民立报》等。用市区定位。","right"),
  chongqing:place("重庆 · 1949年往返节点",[106.552,29.563],travelHistory,"于右任1949年有多次往返记录。仅标晚秋由重庆赴台这一段。","left"),
  taipei:place("台北 · 晚年生活",[121.565,25.038],taiwan,"曾住青田街官邸。台北点为市区位置，诗的具体书写地点未见确载。","right"),
  strait:place("台湾海峡",[119.5,24.65],visits,"置于两岸之间。探亲受限由当时的对峙和往来管制解释。","left"),
  yushan:place("玉山 · 日记所记愿望",[120.957,23.470],diary,"1962年1月12日的日记提到玉山或阿里山。这里仅标地名。","right"),
  alishan:place("阿里山 · 日记所记愿望",[120.804,23.511],diary,"图上取阿里山约位，未指定拟葬点。","left"),
  datun:{...place("大屯山一带 · 于右任墓园",[121.515064,25.183581],grave,"取文化资产登记坐标。墓园位于阳明山国家公园内、新北市大屯连峰一带。","left"),precision:"site"},
  northwest:place("墓园朝西北 · 方向参照",[121.388,25.285],grave,"只标朝向，无事件地点。","left"),
  xian:place("西安 · 日记展出",[108.983,34.247],exhibit,"以西安交通大学博物馆所在校园为地图参照。","left"),
};
const bounds=(id,extent,start,compactStart)=>({regionalCamera:{id:"yu-you-ren-"+id,bounds:extent,start,compactStart}});
const linkMap=bounds("link",[103.6,20.9,126.3,37.9],[115.11,29.01,.93],[115.22,30.01,.86]);
const early=bounds("early",[103.8,25.3,126.0,39.1],[115.12,32.98,.92],[115.15,33.75,.85]);
const departure=bounds("departure",[102.4,20.6,125.5,36.0],[114.12,27.64,.96],[114.15,28.29,.86]);
const taiwanMap=bounds("island",[116.9,21.8,124.1,26.9],[120.26,24.15,1],[120.27,24.47,.84]);
const local=bounds("local",[121.16,24.84,121.97,25.44],[121.55,25.11,.97],[121.55,25.21,.81]);
const common={
  map:"today",segment:0,mapLayout:"yu-you-ren",physical_map:true,prioritizeCityLabels:true,
  eraLabel:"当代 · 于右任",
  contextMap:{replaceTerritories:true,references:[]},
  characterArt:{src:"assets/tour/portraits/modern-yu-you-ren.svg?v=1",cellSize:96,columns:3,
    roles:["young","yu"],caption:"人物为示意。台北采用市区定位，墓园用文化资产登记坐标。"},
};
const history={...common,map:"strait",segment:1,physical_map:false,contextMap:undefined,
  caption:"1950年初底图 · 衔接1949年迁台"};
const separation={...history,map:"postwar-islands-ports",segment:2,caption:"1955年例 · 两岸格局参照"};
const pin=(cue,place,label,owner="yu-home")=>({type:"city-control",cue,place,label,owner});
const visual=(cue,state,place,avoidPlaces)=>({type:"yu-you-ren-visual",cue,state,place,locate:false,panelHeight:159,avoidPlaces});
const cast=(cue,place,name,role,detail,until)=>({...character(cue,place,name,role,detail,until),compact:true,cardWidth:124});
const travel=(cue,path,direction,traveler="direction",extra={})=>({
  ...arrow(cue,path,direction,"yu-travel",traveler),compact:true,priorityLabel:true,directionOverall:true,travelerCount:1,...extra,
});
const bearing=(cue,from,to,direction,extra={})=>({
  ...travel(cue,[from,to],direction,null,extra),type:"bearing",tone:"yu-bearing",
});
const taipei=cue=>pin(cue,"taipei","台北 · 晚年生活","yu-taipei");
const sanyuan=cue=>pin(cue,"sanyuan","陕西三原 · 故乡");
const tomb=cue=>pin(cue,"datun","大屯山一带 · 于右任墓园","yu-taipei");
const wish=cue=>bearing(cue,"taipei","sanyuan","向西北望三原 · 方向示意");
const verse=[
  "葬我于高山之上兮，望我故乡。",
  "故乡不可见兮，永不能忘。",
];

export function yuYouRenEpisode(){
  return episode(places,[
    {
      ...common,...linkMap,phase:"opening",heading:"从兰考到台北，先在图上找一找三原",
      when:"1962年 · 河南 / 陕西 / 台湾",area:"兰考 / 三原 / 台北",
      opening:"本幕先从兰考跨海到台北，再指出于右任的故乡三原。",sites:["lankao","taipei","sanyuan"],
      spoken:[
        say("上一程停在河南兰考。现在把视线转向东南，越过台湾海峡，来到一九六二年的台北。于右任晚年就住在这里。"),
        say("他的故乡在陕西三原。地图上，从台北往西北看，先隔着海，再隔着大片陆地。于右任写诗时还在台北，这条线指的是他一直想着的方向。"),
      ],
      actions:[
        pin(null,"lankao","河南兰考 · 上一篇"),
        travel("现在把视线转向东南",["lankao","taipei"],"东南到台北 · 导览转场","direction",{until:"他的故乡在陕西三原"}),
        taipei("来到一九六二年的台北"),
        cast("于右任晚年就住在这里","taipei","于右任","yu","晚年住台北","他的故乡在陕西三原"),
        sanyuan("他的故乡在陕西三原"),
        wish("从台北往西北看"),
        visual("先隔着海","two-places","taipei",["taipei","sanyuan"]),
      ],sources:[prior,home,taiwan,diary],
    },
    {
      ...common,...early,phase:"opening",heading:"于右任从三原走出去，在上海办过报",
      when:"清末至1931年 · 三原与上海",area:"陕西三原 / 上海",
      opening:"两地分别标出生长和办报。虚线只指方向。",sites:["sanyuan","shanghai"],
      spoken:[
        say("于右任生在三原，少年也在这里读书。清末，他因诗文议论时政遭到追缉，离开陕西去了上海。后来，他在上海办《民立报》，借报纸鼓吹革命。"),
        say("民国建立以后，他从办报转到公职。一九三一年起，他任监察院院长。等到了内战末年，这个职务也随政府机构搬到了台湾。"),
      ],
      actions:[
        sanyuan(null),
        cast("于右任生在三原","sanyuan","于右任","young","在三原长大","后来，他在上海"),
        visual("少年也在这里读书","courtyard","sanyuan",["sanyuan"]),
        travel("离开陕西去了上海",["sanyuan","shanghai"],"从三原向东到上海 · 方向示意","party"),
        pin("他在上海办","shanghai","上海 · 《民立报》"),
        visual("借报纸鼓吹革命","newspaper","shanghai",["sanyuan","shanghai"]),
        visual("一九三一年起","office","shanghai",["sanyuan","shanghai"]),
      ],sources:[home,bio,taiwan],
    },
    {
      ...history,...departure,phase:"action",heading:"一九四九年，他从重庆再飞台北",
      when:"1949年末 · 重庆到台北",area:"重庆 / 台北",
      opening:"浅底沿用015的1950年初分镜。虚线表示赴台方向，只标本段有据的两地。",sites:["chongqing","taipei"],
      spoken:[
        say("一九四九年，国共内战接近尾声，中华民国政府的中央机构相继迁到台湾。于右任那年曾去过台湾，也回过重庆办事。"),
        say("到了十一月底，重庆告急，他又乘飞机到了台北。各份记载对几次飞行的叙述不尽相同，地图只连重庆和台北。此后他留在台湾，仍任监察院长。"),
      ],
      actions:[
        pin(null,"chongqing","重庆 · 1949年往返节点"),
        visual("中央机构相继迁到台湾","move-government","chongqing",["chongqing","taipei"]),
        taipei("于右任那年曾去过台湾"),
        travel("乘飞机到了台北",["chongqing","taipei"],"重庆向东南到台北 · 航向示意","plane"),
        visual("地图只连重庆和台北","flight","taipei",["chongqing","taipei"]),
        cast("此后他留在台湾","taipei","于右任","yu","留居台北，仍任监察院长"),
      ],sources:[travelHistory,taiwan,bio],
    },
    {
      ...separation,...linkMap,phase:"action",heading:"他留在台北，妻子和长女留在大陆",
      when:"1949年后 · 海峡分隔",area:"陕西三原 / 台湾海峡 / 台北",
      opening:"陕西点指于右任的故乡，不标家属的具体住址。望乡线只表示方向。",sites:["sanyuan","strait","taipei"],
      spoken:[
        say("他的妻子高仲林和长女留在大陆。一家人隔着台湾海峡。两岸长期军事对峙，民众没有公开办理赴大陆探亲的途径。"),
        say("于右任在台北，心里记挂的却是留在另一边的人和三原的故乡。直到去世，他也没能再回乡。"),
      ],
      actions:[
        taipei(null),
        sanyuan("妻子高仲林"),
        visual("长女留在大陆","family","sanyuan",["sanyuan","taipei"]),
        pin("隔着台湾海峡","strait","台湾海峡 · 长期分隔","yu-sea"),
        visual("民众没有公开办理","blocked","strait",["sanyuan","strait","taipei"]),
        cast("于右任在台北","taipei","于右任","yu","隔海想念家人"),
        wish("三原的故乡"),
        visual("他也没能再回乡","wait","taipei",["sanyuan","strait","taipei"]),
      ],sources:[family,diary,visits,taiwan],
    },
    {
      ...common,...taiwanMap,phase:"action",heading:"诗先写在日记上，他已在想身后要朝哪个方向",
      when:"1962年1月 · 台北",area:"台北 / 玉山与阿里山",
      opening:"玉山、阿里山来自日记中的设想。歌写在哪一间屋里，未见确载。",sites:["taipei","yushan","alishan"],
      spoken:[
        say("一九六二年一月，于右任先在日记里写，希望身后能葬在玉山或阿里山的高处。后来又想，台北附近的高山也可以。他反复写到高处，因为想从那里望向大陆。"),
        say("一月下旬，他把这份心愿写成一首歌。原来的钢笔日记上没有《望大陆》这个题目，还留下了调整诗句顺序的数字。"),
      ],
      actions:[
        taipei(null),
        cast("于右任先在日记里写","taipei","于右任","yu","在日记里写下安葬愿望","玉山或阿里山"),
        visual("在日记里写","diary","taipei",["taipei"]),
        pin("葬在玉山","yushan","玉山 · 日记所想"),
        pin("玉山或阿里山","alishan","阿里山 · 日记所想"),
        visual("台北附近的高山也可以","mountain-wish","taipei",["taipei","yushan","alishan"]),
        visual("写成一首歌","draft","taipei",["taipei","yushan","alishan"]),
        visual("调整诗句顺序的数字","reorder","taipei",["taipei","yushan","alishan"]),
      ],sources:[diary,poem],
    },
    {
      ...common,...linkMap,phase:"action",heading:"这两句里，他把故乡和高山写在一起",
      when:"1962年1月下旬 · 日记所录",area:"台北 / 陕西三原",
      opening:"网页诗页按日记节录排版。箭头只示由台北望向三原。",sites:["taipei","sanyuan"],
      spoken:[
        say("这首诗里，他先把眼光放得很远，又落回自己的故乡。我们跟着纸上这两句，把目光从台北移向三原。"),
        say(verse[0],"quote"),
        say(verse[1],"quote"),
        say("他明知隔着海，看不到三原。日记能留下的，是故乡的方向和记忆。"),
      ],
      actions:[
        taipei(null),
        cast("先把眼光放得很远","taipei","于右任","yu","1962年日记写下诗句","把目光从台北移向三原"),
        sanyuan("把目光从台北移向三原"),
        wish("把目光从台北移向三原"),
        {...visual(verse[0],"verse-home","taipei",["taipei","sanyuan"]),lines:verse.slice(0,1)},
        {...visual(verse[1],"verse-memory","taipei",["taipei","sanyuan"]),lines:verse},
      ],sources:[diary,poem,home],
    },
    {
      ...common,...local,phase:"resolution",heading:"台北病逝后，墓园在大屯山一带",
      when:"1964年11月以后 · 台北与大屯山",area:"台北 / 阳明山国家公园",
      opening:"墓园点用文化部门的登记坐标。灰蓝箭头只标墓园朝西北。",sites:["taipei","datun"],
      spoken:[
        say("一九六四年十一月十日，于右任在台北病逝。后来，他葬在台北北边的阳明山、大屯山一带。今天的墓园在新北市，是登记保护的古迹。","resolution"),
        say("墓园顺着山势修建，朝向西北。诗里想望向的故乡在海峡另一边。玉山和阿里山是他在日记里考虑过的地方，实际的墓就在眼前这一个点。"),
      ],
      actions:[
        taipei(null),
        visual("于右任在台北病逝","death","taipei",["taipei"]),
        bearing("台北北边的阳明山","taipei","datun","从台北向北 · 墓园方位"),
        tomb("大屯山一带"),
        visual("今天的墓园","grave","datun",["taipei","datun"]),
        bearing("朝向西北","datun","northwest","墓园朝西北 · 方向示意"),
        visual("朝向西北","orientation","datun",["taipei","datun"]),
      ],sources:[taiwan,grave,park,diary],
    },
    {
      ...common,...linkMap,phase:"aftermath",heading:"人没能回去，写下诗的日记后来到了西安",
      when:"1964年以后 · 台北与西安",area:"台北 / 西安 / 陕西三原",
      opening:"线只表示展出地和诗人故乡的位置。未画日记的运送路线。",sites:["taipei","xian","sanyuan"],
      spoken:[
        say("去世以后，这首歌在报刊上传开，有刊本题作《国殇》，也有题作《望大陆》的。一九七八年，国史馆、监察院等机构联合出版了他的诗集。","memory"),
        say("一九八七年，台湾开始受理民众赴大陆探亲，于右任已经去世二十多年。二零一四年，他写下这首诗的日记原册，在西安交通大学博物馆展出。人没有回到陕西，读者能在故乡附近看到他当年写下的字。","memory"),
      ],
      actions:[
        taipei(null),
        visual("在报刊上传开","print","taipei",["taipei"]),
        visual("联合出版了他的诗集","books","taipei",["taipei"]),
        visual("台湾开始受理民众赴大陆探亲","visits","taipei",["taipei"]),
        pin("在西安交通大学博物馆展出","xian","西安 · 2014年日记展"),
        sanyuan("回到陕西"),
        visual("展出","exhibit","xian",["taipei","xian","sanyuan"]),
      ],
      relatedStories:[link("emotion-ed-yuan-longping","袁隆平与安江的稻田")],
      sources:[diary,books,visits,exhibit,home],
    },
  ]);
}
