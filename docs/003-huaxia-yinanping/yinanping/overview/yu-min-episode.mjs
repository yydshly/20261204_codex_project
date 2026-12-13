import {arrow,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";

export const yuMinId="emotion-modern-yu-min";
export const yuMinTitle="于敏 · 北京、上海与家里那扇门";

const bio=["中国科学院 · 于敏院士生平","https://www.cas.cn/zt/rwzt/qmj2020/ym/sp/202004/t20200402_4739648.shtml"];
const early=["中国科学家博物馆 · 于敏的早年研究与转向","https://mmcs.cast.org.cn/kxjfc/kxjfc/ym/bd/art/2023/art_4b33ec1e4b79443b86c377ca5aed5633.html"];
const qian=["清华大学转载《科技日报》· 钱三强与1961年的谈话","https://www.tsinghua.edu.cn/info/1661/56152.htm"];
const award=["中国科学院转载新华社 · 于敏获国家最高科学技术奖","https://www.cas.cn/kxyj/kj/zg/2014/ym/mt/201501/t20150112_4297194.shtml"];
const peers=["中国科学院学部转载《中国科学报》· 杜祥琬等回忆共事","https://ad.cas.cn/mtbd2022/202303/t20230302_4877239.html"];
const hu=["中国科学院数学与系统科学研究院 · 胡锦回忆赴沪","https://amss.cas.cn/nyq20/zwhd/201811/t20181115_5178044.html"];
const institute=["华东计算技术研究所沿革 · 1963年迁往嘉定","https://shzr.saq.org.cn/up/20200813/a565fb311d6c49a4ac77c540c5b080e3.pdf#page=3"];
const memoir=["中国工程院 · 杜祥琬、贺贤土的纪念文章","https://www.cae.cn/cae/html/main/col38/2019-01/18/20190118170008716147286_1.html"];
const home=["中国科学院学部转载《中国科学报》· 于敏、于辛谈家庭生活","https://casad.cas.cn/mtbd2022/202303/t20230302_4877238.html"];
const son=["中国科学院转载《科技日报》· 于辛回忆父亲","https://www.cas.cn/cm/202509/t20250909_5081782.shtml"];
const forest=["承德市人民政府 · 塞罕坝林场","https://www.chengde.gov.cn/art/2014/3/14/art_360_67825.html"];
const lankao=["兰考县人民政府 · 焦裕禄生平","https://www.lankao.gov.cn/kfslkxwz/c00360/pc/content/content_1976560526651985920.html"];

const places={
  saihanba:place("河北塞罕坝 · 上一篇",[117.2,42.41],forest,"从上一篇所在的坝上林场约位接入。","left"),
  beijing:place("北京",[116.407,39.904],bio,"于敏早年在北京求学、工作。标市区作参照。","left"),
  shanghai:place("上海",[121.474,31.231],hu,"标上海市区。北京到上海的曲线只表示行程方向。","right"),
  jiading:place("嘉定 · 计算所约域",[121.265,31.385],institute,"按华东计算技术研究所沿革标嘉定，未定位到机房。","left"),
  home:place("北京 · 家庭所在城市",[116.407,39.904],home,"只标城市。房间是采访所述生活关系的示意。","left"),
  lankao:place("河南兰考 · 下一篇",[114.822,34.822],lankao,"导览转场，时间回到1962年。","left"),
};
const bounds=(id,extent,start,compactStart)=>({regionalCamera:{id:"yu-min-"+id,bounds:extent,start,compactStart}});
const north=bounds("north",[112.0,37.5,122.9,44.0],[117.15,40.50,.99],[116.85,41.19,.85]);
const capital=bounds("capital",[114.25,38.05,118.77,41.95],[116.42,39.65,1],[116.39,40.43,.81]);
const corridor=bounds("corridor",[111.25,28.6,126.6,43.3],[118.70,35.95,.97],[118.63,36.54,.88]);
const east=bounds("east",[119.83,30.4,122.65,32.85],[121.13,31.36,.94],[121.18,31.58,.82]);
const south=bounds("south",[109.65,31.78,121.16,42.54],[115.45,37.44,.97],[115.58,38.22,.85]);
const common={
  map:"today",segment:0,mapLayout:"yu-min",physical_map:true,prioritizeCityLabels:true,
  eraLabel:"当代 · 于敏",
  contextMap:{replaceTerritories:true,references:[]},
  characterArt:{src:"assets/tour/portraits/modern-yu-min.svg?v=1",cellSize:96,columns:4,
    roles:["yu","peng","qian","deng","zhou","huang","sun-he","sun-yu","cai","child"],
    caption:"人物是角色示意。位置取有记载的城市或区县。"},
};
const pin=(cue,place,label,owner="yu-min-research")=>({type:"city-control",cue,place,label,owner});
const visual=(cue,state,place,avoidPlaces)=>({type:"yu-min-visual",cue,state,place,locate:false,panelHeight:159,avoidPlaces});
const cast=(cue,place,name,role,detail,until)=>({...character(cue,place,name,role,detail,until),compact:true,cardWidth:126});
const travel=(cue,path,direction,traveler="direction",options={})=>({
  ...arrow(cue,path,direction,"yu-min-travel",traveler),compact:true,priorityLabel:true,directionOverall:true,travelerCount:1,...options,
});
const bj=cue=>pin(cue,"beijing","北京 · 研究与讨论");
const sh=cue=>pin(cue,"shanghai","上海 · 团队借用机时");
const jd=cue=>pin(cue,"jiading","嘉定 · 华东计算所约域");
const family=cue=>pin(cue,"home","北京 · 家庭所在城市","yu-min-family");

export function yuMinEpisode(){
  return episode(places,[
    {
      ...common,...north,phase:"opening",heading:"从塞罕坝回到北京，于敏原先研究什么",
      when:"1951—1961年 · 北京",area:"河北塞罕坝 / 北京",
      opening:"从上一段的坝上回到北京。早年的研究位置只标城市。",sites:["saihanba","beijing"],
      spoken:[
        say("沿着塞罕坝往南，我们回到一九六一年的北京。于敏一九五一年从北大读完研究生，进了中国科学院近代物理研究所，跟着彭桓武做理论研究。"),
        say("他们想弄清原子核的结构，写成论文，再拿到同行中讨论。后来，于敏带起了理论小组。他原本想继续做这种基础研究。"),
      ],
      actions:[
        pin(null,"saihanba","塞罕坝 · 上一篇","yu-min-forest"),
        travel("沿着塞罕坝往南",["saihanba","beijing"],"往南到北京 · 导览转场"),
        bj("一九六一年的北京"),
        cast("于敏一九五一年","beijing","于敏","yu","理论物理研究者","跟着彭桓武"),
        cast("跟着彭桓武","beijing","彭桓武","peng","早期研究小组负责人","原子核的结构"),
        visual("原子核的结构","papers","beijing"),
        visual("带起了理论小组","study","beijing"),
      ],sources:[forest,bio,early,qian],
    },
    {
      ...common,...capital,phase:"action",heading:"钱三强来找他，任务要留在保密范围内",
      when:"1961年1月12日 · 北京",area:"北京 / 原子能研究所",
      opening:"谈话日期可据钱三强和于敏的相关记述核对。地图标市区。",sites:["beijing"],
      spoken:[
        say("一九六一年一月十二日，负责组织原子能科研的钱三强找来于敏。国家正筹备氢弹理论研究，需要熟悉原子核理论的人。钱三强把任务交给了做过多年基础研究的于敏。"),
        say("改做这项工作，就要把原先的研究放下。于敏后来回忆，自己考虑的是国家有这个需要。他接下任务，此后工作转入保密范围。"),
      ],
      actions:[
        bj(null),
        cast("钱三强找来于敏","beijing","钱三强","qian","组织科研、交代任务","钱三强把任务交给"),
        cast("做过多年基础研究的于敏","beijing","于敏","yu","接手新的理论研究","工作转入保密范围"),
        visual("需要熟悉原子核理论的人","invitation","beijing"),
        visual("把原先的研究放下","choice","beijing"),
        visual("工作转入保密范围","closed","beijing"),
      ],sources:[qian,early,award],
    },
    {
      ...common,...capital,phase:"action",heading:"几组人在北京一起做，年轻人也可以提意见",
      when:"1965年初 · 北京",area:"北京 / 科研协作",
      opening:"讨论场面依据共事者回忆作示意，座次未复原。",sites:["beijing"],
      spoken:[
        say("一九六五年初，于敏的小组转入理论部。邓稼先、周光召、黄祖洽和于敏分别带组，遇到问题就拿到一起谈。"),
        say("年轻研究员杜祥琬后来记得，大家把讨论叫作鸣放会。刚参加工作的人也可以提出意见。几组人谈完，还得用计算来复核各自的判断。"),
      ],
      actions:[
        bj(null),
        cast("邓稼先、周光召","beijing","邓稼先","deng","参与组织协作","黄祖洽和于敏"),
        cast("周光召、黄祖洽","beijing","周光召","zhou","理论部带组","遇到问题"),
        cast("黄祖洽和于敏","beijing","黄祖洽","huang","理论部带组","遇到问题"),
        visual("遇到问题就拿到一起谈","teams","beijing"),
        visual("刚参加工作的人也可以提出意见","discussion","beijing"),
      ],sources:[bio,peers,memoir],
    },
    {
      ...common,...corridor,phase:"action",heading:"北京机时排不开，一批人南下上海",
      when:"1965年秋 · 北京到上海",area:"北京 / 上海 / 嘉定",
      opening:"箭头连城市以示方向。嘉定仅标当时计算所所在区县。",sites:["beijing","shanghai","jiading"],
      spoken:[
        say("当时北京能用计算机的时间不够。那年秋天，一批研究人员从北京南下上海，借用华东计算所的机器。计算所在嘉定。"),
        say("据同行的胡锦回忆，研究室主任孙和生和副主任蔡少辉都去了。于敏也在队伍里，跟大家一起讨论，主要负责分析结果。"),
      ],
      actions:[
        bj(null),
        visual("北京能用计算机的时间不够","schedule","beijing",["beijing"]),
        travel("从北京南下上海",["beijing","shanghai"],"北京往南到上海 · 行程方向","party"),
        sh("借用华东计算所"),
        jd("计算所在嘉定"),
        cast("研究室主任孙和生","jiading","孙和生","sun-he","赴沪的研究室主任","蔡少辉都去了"),
        cast("副主任蔡少辉","jiading","蔡少辉","cai","赴沪的研究室副主任","于敏也在队伍里"),
        cast("于敏也在队伍里","jiading","于敏","yu","主要分析结果"),
        visual("主要负责分析结果","jiading","jiading",["beijing","shanghai","jiading"]),
      ],sources:[hu,peers,institute],
    },
    {
      ...common,...east,phase:"action",heading:"纸带出来后，还要有人逐项复核",
      when:"1965年秋 · 嘉定",area:"上海嘉定",
      opening:"画面依据同事回忆示意分工，使用空白纸带。",sites:["jiading"],
      spoken:[
        say("在嘉定，有人准备计算，有人上机，还有人接过打出来的纸带，整理结果。于敏和同事要把结果一项项读过去。"),
        say("有一次，他发现纸带上一组数对不上。大家回头查，才发现机器出了问题。纸带拿到手里，工作并没有结束。"),
      ],
      actions:[
        jd(null),
        visual("有人准备计算","prepare","jiading"),
        visual("有人上机","computer","jiading"),
        visual("打出来的纸带","paper-tape","jiading"),
        cast("于敏和同事","jiading","于敏","yu","与同事一起复核","有一次"),
        visual("把结果一项项读过去","read-back","jiading"),
        visual("纸带上一组数对不上","recheck","jiading"),
      ],sources:[peers,hu],
    },
    {
      ...common,...corridor,phase:"resolution",heading:"上海的进展传回北京，邓稼先赶来听汇报",
      when:"1965年11月起 · 上海与北京",area:"上海 / 北京",
      opening:"一条虚线表示交流方向，另一条表示邓稼先赴沪。",sites:["shanghai","beijing","jiading"],
      spoken:[
        say("十一月，上海的进展报到北京，邓稼先赶到上海，听于敏汇报，又请同事一起复核。工作由不同小组接力做下去。"),
        say("一九六七年六月，中国首颗氢弹试验成功。从于敏接下任务算起，已经六年多了。在这期间，家人对他的工作知道多少呢？","resolution"),
      ],
      actions:[
        sh(null),
        travel("上海的进展报到北京",["shanghai","beijing"],"上海往北到北京 · 联系示意","letter",{until:"邓稼先赶到上海"}),
        bj("报到北京"),
        travel("邓稼先赶到上海",["beijing","shanghai"],"邓稼先从北京到上海 · 行程方向","direction",{until:"工作由不同小组接力"}),
        cast("听于敏汇报","jiading","邓稼先","deng","赴沪听汇报、组织复核","一九六七年六月"),
        visual("又请同事一起复核","report","jiading",["beijing","shanghai"]),
        visual("首颗氢弹试验成功","milestone","jiading",["beijing","shanghai"]),
      ],sources:[hu,memoir,bio],
    },
    {
      ...common,...capital,phase:"action",heading:"在家里，孙玉芹知道他去出差，具体工作却说不得",
      when:"长期保密期间 · 家人的回忆",area:"北京 / 家庭生活",
      opening:"这一幕合看妻儿多年生活的回忆。家宅街址未定位。",sites:["home"],
      spoken:[
        say("妻子孙玉芹知道他常出差，很长时间不知道他具体做什么。后来全家在北京团聚，三代五口人住两间屋。于敏在其中一间工作，家人不能进去。等家人要休息时，他就转到厨房继续工作。"),
        say("儿子于辛记得，父亲去上海出差时，有时托同事给姐弟俩带奶糖。那是孩子能知道的上海。至于父亲在那儿做什么，要等很多年以后才渐渐弄明白。"),
      ],
      actions:[
        family(null),
        cast("妻子孙玉芹","home","孙玉芹","sun-yu","操持一家人的日常","三代五口人"),
        visual("很长时间不知道他具体做什么","family","home"),
        visual("三代五口人住两间屋","rooms","home"),
        visual("他就转到厨房继续工作","kitchen","home"),
        cast("儿子于辛记得","home","于辛","child","儿子，回忆父亲出差","带奶糖"),
        visual("给姐弟俩带奶糖","candy","home"),
        visual("很多年以后才渐渐弄明白","family-later","home"),
      ],sources:[home,son,award],
    },
    {
      ...common,...south,phase:"aftermath",heading:"于敏后来选择留下，家人也开始讲起他的日子",
      when:"20世纪70年代末以后 · 北京",area:"北京 / 河南兰考",
      opening:"于辛回忆的是后来能知道的那部分。下一篇拨回1962年的兰考。",sites:["beijing","lankao"],
      spoken:[
        say("据于辛回忆，几十年后，钱三强又问父亲愿不愿意回科学院做基础研究。于敏动过心。想到原来的团队还需要有人带，他最后还是留下了。","memory"),
        say("一九九九年，于敏获颁两弹一星功勋奖章。二零一九年，他在北京去世。母亲去世后，于辛整理家里的旧报纸，找到一篇写父亲的报道。他又去问父亲和同事，才慢慢听懂这些年的事。","memory"),
        say("从北京往南，地图带我们回到一九六二年的河南兰考。下一篇，焦裕禄来到这里时，也要先摸清手头的难处。"),
      ],
      actions:[
        bj(null),
        visual("愿不愿意回科学院做基础研究","second-choice","beijing"),
        cast("他最后还是留下了","beijing","于敏","yu","继续带原来的团队","一九九九年"),
        visual("两弹一星功勋奖章","award","beijing"),
        visual("整理家里的旧报纸","memory","beijing"),
        travel("从北京往南",["beijing","lankao"],"往南到兰考 · 回到1962年"),
        pin("河南兰考","lankao","河南兰考 · 下一篇","yu-min-forest"),
        visual("焦裕禄来到这里时","lankao","lankao"),
      ],
      relatedStories:[link("emotion-exp-jiao-yulou","焦裕禄")],
      sources:[bio,son,memoir,lankao],
    },
  ]);
}
