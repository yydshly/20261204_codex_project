import {arrow,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";

export const duguimaId="civilian-modern-duguima";
export const duguimaTitle="都贵玛和二十八个孩子";

const interview=["新华每日电讯 · 都贵玛、扎拉木吉与孙保卫回忆","https://www.news.cn/2021-11/12/c_1128056219.htm"];
const shanghaiInterview=["解放日报 · 上海北上、保育院与孙保卫回访","https://www.jfdaily.com/wx/detail.do?id=373192"];
const reception=["文化和旅游部专题 · 儿童接收与脑木更苏木地望","https://zhuanti.mct.gov.cn/history_detail/714.html"];
const earlyProfile=["新华社2019年人物报道 · 保育员回忆与后来学接产","https://www.xinhuanet.com/politics/2019-10/13/c_1125098681.htm"];
const beds=["澎湃新闻 · 都贵玛口述保育和送别","https://www.thepaper.cn/newsDetail_forward_11643891"];
const geography=["内蒙古地方志 · 四子王旗行政区划和地理方位","https://nmgqq.com.cn/shuzishizhi/nianjian/neimengguniajian/2018juan/mengshiqixianshiqu/2020-02-15/18188.html"];
const award=["全国人大常委会决定 · 授予都贵玛人民楷模称号","https://cpc.people.com.cn/n1/2019/0917/c419242-31358374.html"];
const stagePlay=["文化和旅游部 · 儿童剧取材与改编","https://www.mct.gov.cn/wlbphone/wlbydd/xxfb/qglb/nmg/202412/t20241219_957179.html"];
const film=["中国电影资料馆 · 《海的尽头是草原》的创作与观影","https://www.cfa.org.cn/cfa/yj/lwby72/2023042814011770079/index.html"];
const deng=["清华大学校史馆 · 许鹿希与家属整理邓稼先传记","https://xsg.tsinghua.edu.cn/info/1004/3807.htm"];
const nextCanal=["杨贵《红旗渠建设的回顾》 · 林县缺水与引漳入林","https://news.12371.cn/2015/03/25/ARTI1427247134882332.shtml"];

const places={
  beijing:place("北京 · 上一篇",[116.407,39.904],deng,"从邓稼先篇末所在的北京接过来。","right"),
  shanghai:place("上海 · 儿童北上",[121.474,31.231],shanghaiInterview,"北上儿童出发城市。各批车次、站点和沿途行程未详。","left"),
  eastern:place("江浙皖 · 福利机构所在区域",[119.24,31.69],interview,"以位置标签提示苏浙皖。图上未定位每一家机构。","left"),
  hohhot:place("呼和浩特 · 方位参照",[111.75,40.84],geography,"乌兰花镇在呼和浩特以北。城市只作方位参照。","right"),
  wulanhua:place("乌兰花镇 · 旗保育院约位",[111.706,41.534],interview,"以镇区定位四子王旗临时保育院。院址门牌未详。","right"),
  grassland:place("脑木更苏木 · 牧区约位",[111.55,42.58],reception,"苏木是牧区乡一级的行政区划。图点标大致区域。保育用蒙古包、接养家庭与2006年探访的住处确址未详。","right"),
  linxian:place("河南林县 · 下一篇",[113.82,36.06],nextCanal,"今天的河南林州。下一篇从林县人找水讲起。","right"),
};
const camera=(id,bounds,start,compactStart)=>({regionalCamera:{id:"duguima-"+id,bounds,start,compactStart}});
const north=camera("north",[103,27.3,127,46.5],[115.5,36.2,1],[116,38,.76]);
const local=camera("local",[108.9,39.9,114.55,44.35],[111.45,42.02,.98],[111.59,42.9,.74]);
const grass=camera("grassland",[109.8,41.07,113.2,43.92],[111.49,42.31,.96],[111.55,42.93,.78]);
const handoff=camera("handoff",[107,33.2,119.2,46.5],[112.73,39.7,.94],[113,41.4,.84]);
const base={
  map:"today",segment:0,eraLabel:"当代 · 草原保育",mapLayout:"duguima",physical_map:true,prioritizeCityLabels:true,
  contextMap:{replaceTerritories:true,references:[]},
  characterArt:{src:"assets/tour/portraits/modern-duguima.svg",cellSize:96,columns:4,
    roles:["du","child","zala","sun"],caption:"人物头像是角色示意，地理点标相关地点的范围。"},
};
const pin=(cue,place,label,owner="duguima-place")=>({type:"city-control",cue,place,label,owner});
const visual=(cue,state,place)=>({type:"duguima-visual",cue,state,place,locate:false,panelHeight:159});
const cast=(cue,place,name,role,detail,until)=>({...character(cue,place,name,role,detail,until),compact:true,cardWidth:125});
const route=(cue,from,to,direction,traveler,until)=>({
  ...arrow(cue,[from,to],direction,"duguima-move",traveler,until),
  compact:true,priorityLabel:true,directionOverall:true,travelerCount:1,
});
const pan=(cue,view,compactView,guidance)=>({type:"guidance",cue,view,compactView,guidance});
const homePin=pin(null,"grassland","脑木更苏木 · 牧区约位","duguima-care");
const townPin=pin(null,"wulanhua","乌兰花镇 · 旗保育院约位","duguima-care");

export function duguimaEpisode(){
  return episode(places,[
    {
      ...base,...north,phase:"opening",heading:"六十年代初，一批孩子从上海北上",
      when:"1960年代初 · 上海、内蒙古",area:"北京 / 江南 / 内蒙古",
      opening:"底图标现代地方。上海与内蒙古是这一程的两端，箭头只表示北上方向。",sites:["beijing","shanghai","eastern","wulanhua"],
      spoken:[
        say("上一回停在北京，邓稼先的家人整理出了他留下的手稿。这一回，把时间拨回六十年代初，地图先转到上海。","context"),
        say("那几年粮食短缺，上海和江苏、浙江、安徽一些福利机构的孩子缺吃的，也有人生病。内蒙古组织接收，先后接来三千多名南方儿童。"),
        say("这批从上海出发的孩子坐火车往北走。到了草原，谁来照看他们？"),
      ],
      actions:[
        pin(null,"beijing","北京 · 上一篇"),
        pan("地图先转到上海",[116.8,35.3,1],[116.7,36.9,.76],"把视线从北京移到上海，接上儿童北上的路线。"),
        pin("地图先转到上海","shanghai","上海 · 北上起点"),
        visual("地图先转到上海","start","shanghai"),
        pin("江苏、浙江、安徽","eastern","苏、浙、皖 · 福利机构"),
        visual("缺吃的","shortage","shanghai"),
        townPinWithCue("内蒙古组织接收"),
        visual("三千多名南方儿童","reception","wulanhua"),
        route("坐火车往北走","shanghai","wulanhua","北上 · 行程方向示意","rail"),
      ],sources:[deng,interview,reception,shanghaiInterview],
    },
    {
      ...base,...local,phase:"opening",heading:"乌兰花镇备好保育院，都贵玛接下这份活",
      when:"1960年代初 · 四子王旗",area:"呼和浩特 / 乌兰花镇",
      opening:"保育院标在镇区。都贵玛到任年份与年龄有1960年18岁和1961年19岁两种记载。",sites:["hohhot","wulanhua"],
      spoken:[
        say("从呼和浩特往北，翻过阴山一带，就到四子王旗的乌兰花镇。当地在一九六零年办起临时保育院，准备接人。"),
        say("保育院选中了年轻的牧民都贵玛。她念过书，做事认真，也知道幼年失去双亲是什么滋味。分到这里的二十八个孩子，还得有人洗衣、喂饭、哄睡。她和一位助手先在镇上照看他们。"),
      ],
      actions:[
        pin(null,"hohhot","呼和浩特 · 方位参照"),
        townPinWithCue("乌兰花镇"),
        visual("办起临时保育院","nursery","wulanhua"),
        cast("牧民都贵玛","wulanhua","都贵玛","du","牧民保育员"),
        visual("选中了年轻的牧民","choice","wulanhua"),
        visual("二十八个孩子","children","wulanhua"),
        visual("她和一位助手","daily","wulanhua"),
      ],sources:[interview,earlyProfile,reception,geography,shanghaiInterview],
    },
    {
      ...base,...local,phase:"action",heading:"搬到牧区，一顶蒙古包里的床围成了圈",
      caption:"乌兰花镇 → 脑木更苏木 · 方位示意",when:"1960年代初 · 从旗保育院到牧区",area:"乌兰花镇 / 脑木更苏木",
      opening:"根据采访讲述绘制圆形床位示意。只表现围成一圈的关系，床位数量为示意。",sites:["wulanhua","grassland"],
      spoken:[
        say("孩子们先在镇上养了一阵。后来，都贵玛带他们去更靠北的脑木更苏木。苏木是牧区乡一级的地方，保育点只有一顶蒙古包。"),
        say("她把孩子的床围着自己摆成一圈，夜里哪边一哭，就往哪边照看。孩子生病，深夜也要出门找医生。"),
      ],
      actions:[
        townPin,
        route("去更靠北的脑木更苏木","wulanhua","grassland","向北 · 转到牧区保育点","family"),
        pin("脑木更苏木","grassland","脑木更苏木 · 保育点约位","duguima-care"),
        visual("只有一顶蒙古包","tent","grassland"),
        visual("床围着自己摆成一圈","night","grassland"),
        visual("出门找医生","doctor","grassland"),
      ],sources:[interview,reception,geography],
    },
    {
      ...base,...grass,phase:"action",heading:"二十八个孩子安了家，她还去看他们过得怎样",
      when:"1960年代初 · 从保育点到接养家庭",area:"四子王旗 · 牧区",
      opening:"图示照护与接养的先后。家庭住址和骑马探望路线未详。",sites:["grassland"],
      spoken:[
        say("二十八个孩子都活了下来，后来陆续由不同家庭接养。每送走一个，都贵玛就把孩子平时怎样吃饭、身体怎么样，告诉来接的人。"),
        say("有个孩子叫扎拉木吉。按他后来回忆，都贵玛发现头一家让年幼的他干重活，就把他抱了回来。后来又找到一家，她去看过几回，见他过得好，才慢慢放心。"),
      ],
      actions:[
        homePin,
        visual("陆续由不同家庭接养","homes","grassland"),
        visual("告诉来接的人","handover","grassland"),
        cast("有个孩子叫扎拉木吉","grassland","扎拉木吉","child","儿时由都贵玛照护"),
        visual("把他抱了回来","return-child","grassland"),
        visual("后来又找到一家","visits","grassland"),
      ],sources:[interview,beds,shanghaiInterview],
    },
    {
      ...base,...grass,phase:"resolution",heading:"孩子长大后，回来敲她的门",
      when:"2006年及以后 · 回访与寻亲",area:"四子王旗 · 脑木更苏木 / 乌兰花镇",
      opening:"根据公开采访交代往来。私人住处以乡镇标识。",sites:["grassland","wulanhua"],
      spoken:[
        say("孙保卫来时才一岁左右，后来由一对从河北来支援边疆的夫妇接养。他长大后在乌兰花镇开了兽药店。二零零六年，他和几位同样受过照护的人回脑木更探望都贵玛。","resolution"),
        say("扎拉木吉长大后还叫她额吉，就是蒙古语里的妈妈。入冬前，他会送来新土豆。有人也想找生身家人。都贵玛说，要是还记得孩子原来的汉语名字，找起来或许能多一条线索。"),
      ],
      actions:[
        homePin,townPin,
        cast("孙保卫来时","wulanhua","孙保卫","sun","年幼被接养","二零零六年"),
        visual("开了兽药店","sun-shop","wulanhua"),
        route("回脑木更探望","wulanhua","grassland","回牧区探望 · 方向示意","party"),
        visual("回脑木更探望","visit","grassland"),
        cast("扎拉木吉长大后","grassland","扎拉木吉","zala","长大后探望","有人也想找"),
        visual("他会送来新土豆","potatoes","grassland"),
        visual("原来的汉语名字","names","grassland"),
      ],sources:[interview,shanghaiInterview,beds],
    },
    {
      ...base,...grass,phase:"resolution",heading:"保育院之后，她又带着一个药箱上路",
      when:"1970年代—2016年 · 四子王旗",area:"乌兰花镇 / 脑木更苏木",
      opening:"旗医院和牧区按乡镇定位。画出的药箱是示意。",sites:["wulanhua","grassland"],
      spoken:[
        say("保育院的工作结束后，都贵玛回到牧区放牧。后来，她看到离医院远的妇女遇到难产，便去旗医院参加培训。回到草原，有人来求助，她便背起药箱去接生。"),
        say("二零一六年，她把老师当年送的旧药箱交给四子王旗蒙中医院的玛希毕力格。药箱已经磨掉了皮。玛希毕力格还记得，交接时箱上放着一条蓝色哈达。"),
      ],
      actions:[
        homePin,townPin,
        visual("旗医院参加培训","training","wulanhua"),
        cast("便背起药箱","grassland","都贵玛","du","到牧区接生"),
        visual("便背起药箱","kit","grassland"),
        visual("旧药箱交给","kit-pass","wulanhua"),
      ],sources:[interview,earlyProfile],
    },
    {
      ...base,...handoff,phase:"aftermath",heading:"留下孩子的名字，再从草原转向林县",
      when:"2019年以后 · 口述、照片与舞台",area:"内蒙古四子王旗 / 河南林县",
      opening:"舞台剧、电影与当事人的回忆分开。最后的箭头指向下一篇。",sites:["grassland","linxian"],
      spoken:[
        say("二零一九年，都贵玛获授人民楷模称号。后来，人们把孩子们来到草原的往事搬上舞台和银幕。要知道孙保卫回去见到了什么、是谁带去了新土豆，可以回到当事人的采访。","memory"),
        say("地图上先把四子王旗留下。下一篇，时间拨回六十年代初，我们往南去河南林县，看看当地人怎样从山那边引来水。"),
      ],
      actions:[
        homePin,
        visual("获授人民楷模","honor","grassland"),
        visual("搬上舞台和银幕","memory","grassland"),
        route("往南去河南林县","grassland","linxian","下一篇 · 导览向南","direction"),
        pin("河南林县","linxian","河南林县 · 下一篇"),
        pan("河南林县",[113.65,38.15,.99],[113,39.3,.85],"保留四子王旗定位，地图转向河南林县。"),
        visual("从山那边引来水","next","linxian"),
      ],
      relatedStories:[link("emotion-ed-saihanba-hongqi","林县把渠水引到村口")],
      sources:[award,interview,stagePlay,film,nextCanal],
    },
  ]);
}

function townPinWithCue(cue){
  return {...townPin,cue};
}
