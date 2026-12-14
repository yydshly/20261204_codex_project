import {arrow,character,episode,link,original,place,say} from "./pre-qin-episode-tools.mjs";

export const shenShouId="emotion-republic-shen-embroidery";
export const shenShouTitle="沈寿留下的绣谱";

const archives=["江苏省档案馆 · 沈寿与南通女工传习所","https://dajs.gov.cn/art/2017/2/3/art_120_9947.html"];
const technique=["江苏省档案局 · 《雪宧绣谱》所记针法、用色及教习作品","https://www.dajs.gov.cn/attach/0/1712181857597716.pdf#page=1"];
const museum=["上海博物馆 · 沈寿《刺绣花鸟图》","https://www.shanghaimuseum.net/mu/frontend/pg/article/id/CI00005019"];
const research=["Grace S. Fong · 刺绣知识史研究，译读绣谱序文","https://ftp.columbia.edu/itc/barnard/polisci/ko/Fong_Embroidery_Paper__pdf.pdf#page=56"];
const manual=["1919年《妇女杂志》第五卷第七号 · 《雪宧绣谱》连载首篇","https://archive.org/details/funu-zazhi-shanghai-sinica-v5-n7"];
const exhibition=["南通博物苑 · 传习所毕业师生合影、沈寿绣品与绣谱","https://wgxj.nantong.gov.cn/ntswgxj/upload/99146795-c69c-47ce-9171-12a92377c4de.pdf#page=44"];
const heritage=["中国非物质文化遗产数字博物馆 · 南通仿真绣及传人","https://www.ihchina.cn/project_details/13980.html"];
const oldSite=["南通市政府 · 女工传习所后期旧址和沈绣博物馆","https://en.nantong.gov.cn/2026-08/26/c_1208108.htm"];
const song=["上海市文旅推广网 · 宋教仁墓及闸北公园","https://www.meet-in-shanghai.net/cn/shanghai-cultural-relics-protection-unit/tomb-of-song-jiaoren-654618/"];
const next=["清华大学校史馆 · 王国维执教与颐和园","https://xsg.tsinghua.edu.cn/info/1004/2264.htm"];
const portrait=["1919年《治家全书》所载沈寿肖像 · 公版影像","https://commons.wikimedia.org/wiki/File:針神余沈壽女士肖像.jpg"];

const places={
  shanghai:place("上海 · 接宋教仁篇",[121.453,31.271],song,"沿用宋教仁篇闸北公园点。","right"),
  press:place("上海 · 《妇女杂志》刊载",[121.477,31.236],manual,"以上海城区约位，未定位出版机构旧址。","right"),
  suzhou:place("苏州 · 吴县",[120.619,31.310],museum,"标吴县苏州城一带，未定位沈寿童年家宅。","left"),
  nanjing:place("南京 · 南洋劝业会",[118.789,32.085],technique,"标会场所在的丁家桥一带。","left"),
  beijing:place("北京 · 晚清绣工科",[116.40,39.91],heritage,"标晚清在京教绣的城市，不定位教室。","left"),
  tianjin:place("天津 · 辛亥后设所教绣",[117.208,39.137],research,"取天津城区约位，原校舍位置未详。","right"),
  nantong:place("南通 · 长江北岸",[120.857,32.016],archives,"沿用张謇篇通州旧城约位，1914年在南通主持传习。","above"),
  museum:place("南通博物苑 · 濠河东南",[120.871,32.010],exhibition,"沿用张謇篇博物苑坐标，标现馆区域。","right"),
  site:place("沈绣博物馆 · 传习所后期旧址",[120.862,32.009],oldSite,"今崇川区环城南路一带，取区域约位。此处为后来校址。","left"),
  summerPalace:place("北京 · 颐和园",[116.270,39.987],next,"标下一篇的发生地。移图虚线代表视线转换。","left"),
};
const view=(id,bounds,start,compactStart=start)=>({regionalCamera:{id:"shen-shou-"+id,bounds,start,compactStart}});
const delta=view("delta",[118.23,30.48,122.24,32.79],[120.49,31.67,1.06],[120.61,31.76,.91]);
const corridor=view("corridor",[114.42,29.04,123.38,42.47],[118.87,35.47,1.03],[119.03,35.83,.88]);
const city=view("city",[120.765,31.904,120.981,32.16],[120.86,32.025,1.07],[120.86,32.032,.94]);
const art={src:"assets/tour/portraits/republic-shen-shou.svg",cellSize:96,columns:4,
  roles:["embroiderer","educator","sister","niece"],caption:"皮影人物按身份绘制"};
const base={map:"republic-formed",mapLayout:"shen-shou",prioritizeCityLabels:true,characterArt:art};
const local={...base,physical_map:true,contextMap:{replaceTerritories:true,references:[]}};
const pin=(cue,place,label,owner="shen-site")=>({type:"city-control",cue,place,label,owner});
const move=(cue,path,label,tone="shen-travel",until)=>({
  ...arrow(cue,path,label,tone,tone==="shen-sight"?"direction":"party",until),
  compact:true,priorityLabel:true,directionOverall:true,travelMs:4000,travelerCount:1,
});
const person=(cue,place,name,role,detail,until)=>({...character(cue,place,name,role,detail,until),compact:true});
const panel=(cue,state,place,material)=>({type:"shen-shou-visual",cue,state,place,panelHeight:166,locate:false,...(material&&{material})});
const lightQuote={text:"由浅而深，由明而晦。",by:"沈寿口述、张謇执笔 · 《雪宧绣谱》〈绣要·求光〉"};

export function shenShouEpisode(){
  return episode(places,[
    {
      ...local,...delta,phase:"opening",when:"1913年以后 · 从上海转到吴县",area:"上海 / 苏州 / 长江口",
      heading:"从上海往西，回到沈寿学会拿针的地方",
      caption:"1912年例 · 灰色虚线只表示导览转场",
      opening:"从上海闸北接上。苏州在上海以西，下一段要去的南通在长江北岸。",
      sites:["shanghai","suzhou","nantong"],
      spoken:[
        say("从上海闸北的宋教仁墓园往西看，过了太湖东边的水网，就到苏州。吴县女子沈寿，原名沈云芝，小时候看姐姐沈立用针，后来自己也成了绣工。","context"),
        say("一九零五年，俞樾给她的一组花鸟绣题过字，说她已奉命进京教绣。苏州的绣工，得把手上会做的事，讲给别人听了。"),
      ],
      actions:[pin(null,"shanghai","上海闸北 · 接宋教仁篇"),move("往西看",["shanghai","suzhou"],"视线向西 → 苏州","shen-sight","小时候看姐姐"),
        pin("就到苏州","suzhou","吴县 · 今苏州"),person("沈寿","suzhou","沈寿","embroiderer","原名沈云芝 · 自幼习绣"),
        panel("小时候看姐姐","portrait","suzhou","shen-shou-portrait"),panel("俞樾给她","inscription","suzhou")],
      sources:[song,museum,portrait,research],
    },
    {
      ...base,...corridor,phase:"action",when:"清末民初 · 北京、南京与天津",area:"北京 / 南京 / 天津",
      heading:"张謇先在展会上见到她的手艺，她后来在天津教绣谋生",
      caption:"1912年例为年代参照 · 虚线只连所讲城市",
      opening:"按先后辨清三个地点。北上进京任教，后在南京展会上遇到张謇，清朝结束后在天津办学。",
      sites:["suzhou","beijing","nanjing","tianjin"],
      spoken:[
        say("先看北面的北京。清末，沈寿在那里任绣工科教习。再看南京。一九一零年的南洋劝业会，张謇见到她绣的意大利皇后像，也看她凭针法辨认旧绣品。"),
        say("辛亥革命以后，京师绣工科停办。沈寿和丈夫去了天津，办起教女子学手艺的传习所，靠教绣维持生计。"),
      ],
      actions:[pin("北面的北京","beijing","北京 · 晚清绣工科"),move("北面的北京",["suzhou","beijing"],"苏州 → 北京 · 北上教绣","shen-travel","再看南京"),
        pin("再看南京","nanjing","南京 · 1910年南洋劝业会"),panel("张謇见到","exhibition","nanjing"),
        panel("辛亥革命以后","close","nanjing"),move("去了天津",["beijing","tianjin"],"北京 → 天津 · 另设传习所","shen-travel"),
        pin("去了天津","tianjin","天津 · 靠教绣谋生"),person("办起教女子","tianjin","沈寿","embroiderer","与丈夫余觉设所教绣")],
      sources:[archives,technique,research,heritage],
    },
    {
      ...base,...corridor,phase:"action",when:"1914年 · 天津到长江北岸",area:"天津 / 南通",
      heading:"一九一四年，更多女子可以到南通跟着她学绣",
      caption:"天津至南通只示迁居方向 · 不复原交通工具",
      opening:"从天津往南，沿海看到长江口北岸的南通。讲到传习所时再打开人物与教学卡。",
      sites:["tianjin","nantong"],
      spoken:[
        say("一九一四年，张謇请沈寿南下，来长江北岸的南通主持女工传习所。这里的女工指女子学做的手艺。开这所学校，是想让更多女子学会刺绣，也多一种谋生的办法。"),
        say("沈寿任所长，也亲自教。姐姐沈立和侄女沈粹缜也参与教学。学生可以当面观察教习怎么选丝线、怎么落针。留下的合影，能看到当时有教习和一批学成的学生。"),
      ],
      actions:[pin(null,"tianjin","天津 · 上一处传习所"),move("请沈寿南下",["tianjin","nantong"],"天津南下 → 长江北岸南通","shen-travel","这里的女工"),
        pin("长江北岸的南通","nantong","南通 · 1914年女工传习所"),person("张謇请","nantong","张謇","educator","创办南通女工传习所","沈寿任所长"),
        person("沈寿任所长","nantong","沈寿","embroiderer","主持传习所，也亲自教绣","姐姐沈立"),panel("这里的女工","school","nantong"),
        panel("姐姐沈立","teachers","nantong"),panel("留下的合影","students","nantong")],
      sources:[archives,technique,exhibition,research],
    },
    {
      ...local,...city,quote:lightQuote,phase:"action",when:"在南通学绣 · 从一片叶子看懂配色",area:"南通女工传习所",
      heading:"看清叶面哪里亮，再一批一批下针",
      caption:"动画为针路和色阶示意 · 馆藏花鸟图另可放大",
      opening:"把画面缩到绣绷。依旁白先辨亮暗，再看丝线如何分批接上。",
      sites:["nantong"],
      spoken:[
        say("仿真绣怎么绣出光影？拿一片叶子看。先辨叶面哪里受光，翻过去的一边哪里暗。沈寿说，给深浅不同的部分选不同颜色，再用后一批针接着前一批。"),
        say("由浅而深，由明而晦。","quote"),
        say("丝线一层层接过去，亮面和暗面之间就有了过渡。上海博物馆藏的沈寿花鸟图里，鸟的羽毛和树干也能看出这种由针法与配色合成的层次。"),
      ],
      actions:[pin(null,"nantong","南通 · 教绣"),panel("拿一片叶子看","light","nantong"),panel("不同颜色","first","nantong"),
        panel("后一批针接着前一批","stitch","nantong"),{...original(lightQuote,"丝线一层层"),beat:null},
        panel("丝线一层层","shading","nantong"),panel("上海博物馆藏","embroidery","nantong","shen-shou-flower-bird")],
      sources:[technique,museum,heritage],
    },
    {
      ...local,...city,phase:"action",when:"在南通病中 · 口述、记下、再问",area:"南通",
      heading:"她讲得动的时候，张謇把每种针法记下来",
      caption:"笔录流程依据张謇序与档案研究 · 不定位养病房间",
      opening:"看针法怎样从口头讲解变成可以交给别人读的稿子。",
      sites:["nantong"],
      spoken:[
        say("沈寿身体越来越弱。张謇怕手艺没人能完整讲下去，就等她身体稍好时，请她细说。张謇在序里记，有时一天记一两条，也有一条要讲上两三天。"),
        say("记下初稿，再拿给沈寿问清楚，然后改。书里写绣架、剪子和用线，也写针法怎么选。她还把自己久坐刺绣的经历变成一条嘱咐，坐一阵，要起身走一走。"),
      ],
      actions:[person("沈寿身体","nantong","沈寿","embroiderer","身体稍好时口授","张謇在序里"),
        panel("请她细说","dictation","nantong"),person("张謇在序里","nantong","张謇","educator","分类笔录，反复问对","书里写绣架"),
        panel("一天记一两条","pace","nantong"),panel("记下初稿","proof","nantong"),panel("书里写绣架","tools","nantong"),
        panel("坐一阵","rest","nantong")],
      sources:[archives,research,technique],
    },
    {
      ...local,...delta,phase:"resolution",when:"1919年至1921年 · 绣谱见刊，教习接续",area:"南通 / 上海",
      heading:"绣谱刊出来了，传习所还有人继续教",
      caption:"上海连载刊本 · 双城连线说明出版传播",
      opening:"先读上海刊出的书页，再回南通看继续教绣的人。",
      sites:["nantong","press"],
      spoken:[
        say("一九一九年，上海出版的《妇女杂志》开始连载《雪宧绣谱》。书页上，吴县沈寿是口述的人，南通张謇是执笔的人。离开南通的学生，后来也有了可以再翻的文字。","resolution"),
        say("一九二一年，沈寿病逝于南通。姐姐沈立后来继续主持传习所。我们今天还能见到她的《鹦鹉图》，也能见到沈粹缜所绣的《碧桃画眉》。普通学员后来在哪里做工，留下的记录还不够逐人回答。"),
      ],
      actions:[pin(null,"nantong","南通 · 沈寿口述"),move("上海出版",["nantong","press"],"南通口授 → 上海刊载","shen-sight","书页上"),
        pin("上海出版","press","上海 · 《妇女杂志》刊载"),panel("书页上","manual","press","shen-shou-manual"),
        panel("沈寿病逝于南通","close","nantong"),person("姐姐沈立","nantong","沈立","sister","沈寿姐姐 · 继续主持传习所","也能见到"),
        panel("《鹦鹉图》","parrot","nantong"),person("也能见到沈粹缜","nantong","沈粹缜","niece","沈寿侄女 · 教习与绣工"),
        panel("《碧桃画眉》","peach","nantong")],
      sources:[manual,museum,archives,technique,exhibition,research],
    },
    {
      ...local,...corridor,map:"today",phase:"aftermath",when:"今日寻迹 · 南通濠河 / 下一篇1927年北京",area:"南通沈绣博物馆 / 北京颐和园",
      heading:"沿濠河找传习所旧址，再从南通望向北京",
      caption:"当代底图 · 北移只表示篇间转场",
      opening:"濠河旁是今天的寻迹点。讲完针法如何传下去，再把地图移向下一篇。",
      sites:["site","museum","summerPalace"],
      spoken:[
        say("今天到南通，濠河边的传习所后期旧址成了沈绣博物馆。南通博物苑也曾展出沈寿和师生留下的照片、绣品与绣谱。又有新的传人，沿着这门手艺做双面绣。","memory"),
        say("离开南通，目光往北到北京的颐和园。下一篇讲一九二七年的王国维，从他在清华教过的课，讲到后来留下的文字。"),
      ],
      actions:[pin(null,"site","濠河 · 沈绣博物馆"),pin("南通博物苑","museum","南通博物苑 · 展陈记录"),panel("又有新的传人","legacy","site"),
        panel("离开南通","close","site"),move("目光往北",["site","summerPalace"],"视线北移 → 北京颐和园","shen-sight"),
        pin("北京的颐和园","summerPalace","北京颐和园 · 下一篇王国维")],
      sources:[oldSite,exhibition,heritage,next],relatedStories:[link("emotion-v4-wang-guowei","王国维与清华国学研究院")],
    },
  ],{eraLabel:"民国初年 · 江南与北方",shortLabels:true});
}
