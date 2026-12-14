import {arrow,character,episode,link,original,place,say} from "./pre-qin-episode-tools.mjs";

export const zhaoYimanId="emotion-hero-zhao-yiman";
export const zhaoYimanTitle="宁儿后来才读到母亲写的信";

const biography=["国家图书馆中国记忆项目 · 赵一曼","https://memory.nlc.cn/topic/resource/213"];
const service=["退役军人事务部 · 赵一曼与珠河游击区","https://www.mva.gov.cn/sy/zt/krzzsl75zn/mhkzyl/202009/t20200901_41897.html"];
const timeline=["东北抗联大事记 · 1935年11月负伤被俘","https://news.12371.cn/2016/01/15/ARTI1452850508797884.shtml"];
const report=["《日本帝国主义侵华资料档案选编》· 滨江省警务厅报告译文","https://m.krzzjn.com/show-607-46888.html"];
const exhibit=["中国人民抗日战争纪念馆展讯 · 1936年8月11日报告","https://www.bjmy.gov.cn/ywdt/rdgz/mtgz/202507/t20250708_502552.html"];
const family=["陈红《我的奶奶赵一曼》· 逃亡路线及协助者的遭遇","https://malie.dufe.edu.cn/content_93390.html"];
const voice=["央视《百年瞬间》· 家书、旧照及陈掖贤身份确认","https://www.12371.cn/2021/04/20/VIDE1618874520618438.shtml"];
const copy=["中国人民大学家书博物馆 · 陈掖贤抄录的家书及释文","https://www.moe.gov.cn/jyb_xwfb/xw_zt/moe_357/2025/2025_zt16/jqwhll/202509/t20250919_1413974.html"];
const memory=["北京市纪委监委 · 1957年寻访与陈掖贤抄信","https://www.bjsupervision.gov.cn/ywyl/202104/t20210402_73402.html"];
const found=["人民网《档案君》· 日文档案及中文回译的发现经过","https://politics.people.com.cn/n1/2017/1213/c1001-29704755.html"];
const museum=["新华社 · 东北烈士纪念馆与赵一曼遗书","https://www.xinhuanet.com/politics/20250626/463ac6d58f0844329e793d7e90a35555/c.html"];
const road=["云南省档案馆 · 1938年腾冲筑路工人催办伙食的档案","https://www.krzzjn.com/show-2294-105512.html"];

const places={
  zhuhe:place("珠河 · 今黑龙江尚志",[127.963,45.214],biography,"接上方志敏篇末。图点取旧县城一带。","right"),
  changchun:place("长春 · 当时被称作新京",[125.323,43.896],museum,"日本扶植的伪满洲国以长春为都城，历史底色取1936年分镜。","left"),
  harbin:place("哈尔滨 · 松花江边",[126.637,45.752],biography,"标城市，铁路走向引导以城市为节点。","left"),
  hospital:place("哈尔滨市立医院病房一带",[126.660,45.756],report,"按当时南岗病房所在一带定位。","right"),
  springHill:place("春秋岭 · 今尚志一曼村一带",[127.813,45.306],biography,"取纪念园及当年活动区约位，不逐点复原负伤和被俘处。","right"),
  acheng:place("阿城 · 阿什河流经一带",[126.975,45.539],report,"县域方向点，不标当年渡河位置。","left"),
  lijia:place("李家屯附近 · 阿城往宾县方向",[127.153,45.676],report,"按所述阿什河以东与阿城往宾县方向示意，不作为村屯确址。","right"),
  binxian:place("宾县方向 · 当时部分游击区",[127.486,45.754],report,"此点指示目的地方向，当年游击区范围未单独绘边。","right"),
  railPass:place("滨绥铁路 · 玉泉一带",[127.18,45.40],voice,"用于表现铁路的大致方向，未标列车停车站。","right"),
  police:place("旧警察厅 · 今东北烈士纪念馆",[126.646,45.769],museum,"按哈尔滨一曼街纪念馆一带约位。","left"),
  yibin:place("宜宾 · 赵一曼的故乡",[104.631,28.761],memory,"按宜宾城区定位。","left"),
  beijing:place("北京 · 中国人民大学家书博物馆",[116.318,39.969],copy,"按学校海淀校区约位，标今天的馆藏。","right"),
  tengchong:place("腾冲 · 下一篇滇缅公路",[98.491,25.021],road,"篇间转场只标下一篇的地理位置。","right"),
};
const lens=(id,bounds,start,compactStart=start)=>({regionalCamera:{id:"zhao-yiman-"+id,bounds,start,compactStart}});
const northeast=lens("northeast",[121,42.2,132.1,49.2],[126.3,45.85,1],[126.7,46.27,.84]);
const east=lens("east",[125.85,44.45,128.85,46.78],[127.26,45.64,1.04],[127.25,45.92,.89]);
const escape=lens("escape",[126.35,45.18,127.78,46.13],[127.03,45.72,.99],[127.04,45.83,.93]);
const city=lens("city",[126.50,45.65,126.80,45.88],[126.65,45.78,1],[126.65,45.81,.9]);
const country=lens("country",[91.2,21.5,133,50.8],[114.4,37,1],[114.5,38.6,.84]);
const art={src:"assets/tour/portraits/republic-ji-hongchang.svg",cellSize:96,columns:4,
  roles:["local","watch","zhao","nurse"],caption:"人物头像为身份剪影示意"};
const base={map:"wartime-control",segment:0,mapLayout:"zhao-yiman",prioritizeCityLabels:true,characterArt:art,
  physical_map:true,contextMap:{replaceTerritories:true,references:[]}};
const pin=(cue,place,label,owner="zhao-site")=>({type:"city-control",cue,place,label,owner});
const actor=(cue,place,name,role,detail,until)=>({...character(cue,place,name,role,detail,until),compact:true});
const route=(cue,points,label,tone,until,traveler=tone==="zhao-view"?"direction":"party")=>({
  ...arrow(cue,points,label,tone,traveler,until),
  compact:true,priorityLabel:true,directionOverall:true,travelMs:3700,travelerCount:1,
});
const card=(cue,state,place,material)=>({type:"zhao-yiman-visual",cue,state,place,locate:false,
  panelHeight:material?148:132,...(material&&{material})});
const quote={text:"母亲不用千言万语来教育你，就用实行来教育你。",by:"赵一曼致宁儿 · 日文档案的中文回译"};

export function zhaoYimanEpisode(){
  return episode(places,[
    {
      ...base,...northeast,physical_map:false,contextMap:undefined,phase:"opening",when:"1931—1935年 · 东北与珠河",area:"长春 / 哈尔滨 / 珠河",
      heading:"沿铁路往东，找到当时的珠河县",
      caption:"东北占领底色取1936年例 · 图点标此前活动",
      opening:"先看长春、哈尔滨和珠河的相对位置，再放近到铁路以北的村庄。",
      sites:["zhuhe","changchun","harbin"],
      spoken:[
        say("方志敏篇末，地图转到了东北的珠河，也就是今天的黑龙江尚志。九一八事变后，日本陆续占领东北，并扶植了以长春为都城的伪满洲国。底色取一九三六年的格局。","context"),
        say("哈尔滨在松花江边，从那里沿铁路向东南走，就到珠河。赵一曼原名李坤泰，是四川宜宾人。她受党组织派遣到东北，先做工人和妇女工作，后来到珠河组织抗日。"),
      ],
      actions:[pin(null,"zhuhe","珠河 · 今尚志"),pin("以长春为都城","changchun","长春 · 伪满洲国都城","zhao-custody"),
        card("底色取一九三六年","context","changchun"),pin("哈尔滨在松花江边","harbin","哈尔滨 · 在松花江边"),
        route("沿铁路向东南走",["harbin","railPass","zhuhe"],"从哈尔滨沿铁路向东南 → 珠河","zhao-view","赵一曼原名"),
        actor("赵一曼原名","zhuhe","赵一曼","zhao","原名李坤泰 · 曾在东北组织工人","后来到珠河"),
        card("到珠河组织抗日","work","zhuhe")],
      sources:[biography,service,museum],
    },
    {
      ...base,...east,phase:"action",when:"1934—1935年 · 珠河铁道北",area:"珠河 / 春秋岭 / 哈尔滨",
      heading:"珠河村里的抗日组织，后来走到了春秋岭",
      caption:"春秋岭一带按区域标示 · 押解线只示方向",
      opening:"春秋岭在旧县城西北一带。把村庄活动区和县城分别认清。",
      sites:["zhuhe","springHill","harbin"],
      spoken:[
        say("一九三四年，赵一曼在珠河铁路以北的乡村发动抗日。当地的农民会里，有青年跟她组成了游击队。后来，她成了东北人民革命军第三军第二团的政委。"),
        say("一九三五年十一月，部队在春秋岭一带遭到日伪军围攻。她掩护战友转移，受了伤，在养伤时被俘。她随后被押到哈尔滨，伤势严重，又被送到市立医院监视治疗。"),
      ],
      actions:[pin(null,"zhuhe","珠河 · 旧县城一带"),pin("铁路以北的乡村","springHill","铁道北 · 抗日活动区域","zhao-help"),
        card("农民会里","villagers","springHill"),actor("第二团的政委","springHill","赵一曼","zhao","东北人民革命军第三军第二团政委","遭到日伪军"),
        pin("在春秋岭一带","springHill","春秋岭 · 1935年负伤被俘一带","zhao-custody"),card("在养伤时被俘","caught","springHill"),
        route("被押到哈尔滨",["springHill","harbin"],"向西押往哈尔滨","zhao-custody"),
        pin("被押到哈尔滨","harbin","哈尔滨 · 羁押地","zhao-custody"),card("监视治疗","ward","harbin")],
      sources:[biography,service,timeline,report],
    },
    {
      ...base,...city,phase:"action",when:"1935年冬至1936年6月 · 哈尔滨",area:"哈尔滨市立医院",
      heading:"病房里，一名护士和一名看守决定帮她",
      caption:"按当年的南岗病房一带定位",
      opening:"放近到哈尔滨。两个名字随旁白出现，地图标同一处病房。",
      sites:["hospital"],
      spoken:[
        say("护士韩勇义来给赵一曼护理，看守董宪勋是警察署派来的警士。赵一曼和他们谈抗日，也告诉他们自己想回到队伍。两个人后来都答应帮她。"),
        say("赵一曼腿伤还没好。依家属和档案记载，韩勇义筹了路费，董宪勋和亲友准备了轿子。一九三六年六月二十八日夜里，两人把她带出了医院。"),
      ],
      actions:[pin(null,"hospital","哈尔滨市立医院病房一带"),
        actor("护士韩勇义","hospital","韩勇义","nurse","在医院护理赵一曼","看守董宪勋"),
        card("护士韩勇义","nurse","hospital"),
        actor("看守董宪勋","hospital","董宪勋","watch","受派来监视治疗 · 后来参与营救","两个人后来"),
        card("看守董宪勋","watch","hospital"),card("两个人后来","decision","hospital"),
        card("韩勇义筹了路费","fare","hospital"),card("准备了轿子","carry","hospital"),
        card("把她带出了医院","leave","hospital")],
      sources:[family,report,exhibit],
    },
    {
      ...base,...escape,phase:"action",when:"1936年6月28—30日 · 出逃与再被捕",area:"哈尔滨 / 阿什河 / 李家屯附近 / 宾县方向",
      heading:"过了阿什河，离游击区还有一段路",
      caption:"青线为出逃方向 · 红褐线为押回 · 李家屯按记载方向约位",
      opening:"从医院往阿什河以东看。图上停在再次被捕的大致区域。",
      sites:["hospital","acheng","lijia","binxian","police"],
      spoken:[
        say("他们先乘汽车，再换轿子，往东过阿什河。家属回忆，在阿城一带，董宪勋的亲友接应了他们，赶车的魏玉恒又用马车送他们往宾县方向走。"),
        say("六月三十日清晨，日伪警察在李家屯附近追上他们。赵一曼和帮她的人又被押回哈尔滨。董宪勋受刑后死在狱中，韩勇义被判了刑，后来病逝。"),
      ],
      actions:[pin(null,"hospital","出发 · 哈尔滨市立医院"),
        route("先乘汽车",["hospital","acheng"],"往东过阿什河 · 逃亡方向","zhao-help","马车送他们"),
        pin("过阿什河","acheng","阿什河 · 阿城一带","zhao-help"),card("亲友接应了他们","crossing","acheng"),
        actor("赶车的魏玉恒","acheng","魏玉恒","local","据家属回忆，以马车协助转送","六月三十日"),
        route("马车送他们",["acheng","lijia"],"马车向东 · 朝宾县游击区","zhao-help"),
        pin("往宾县方向","binxian","宾县方向 · 原拟前往","zhao-help"),
        pin("在李家屯附近","lijia","李家屯附近 · 再被捕区域约位","zhao-custody"),card("追上他们","intercept","lijia"),
        route("被押回哈尔滨",["lijia","police"],"折向西 → 押回哈尔滨","zhao-custody"),
        pin("被押回哈尔滨","police","哈尔滨 · 日伪警察厅一带","zhao-custody"),
        card("死在狱中","dong","police"),card("韩勇义被判了刑","han","police")],
      sources:[family,report,exhibit],
    },
    {
      ...base,...east,phase:"resolution",quote,when:"1936年8月2日 · 押往珠河",area:"哈尔滨 / 滨绥铁路 / 珠河县城",
      heading:"去珠河的火车上，她向押送者要来纸笔",
      caption:"列车按铁路方向示意 · 旁白引用遗书的中文回译",
      opening:"随着列车向东南回到珠河县城。信里的宁儿是她的儿子陈掖贤。",
      sites:["harbin","zhuhe"],
      spoken:[
        say("八月二日，日军把赵一曼押上从哈尔滨开往珠河的火车。她向押送者要来纸笔，写给小名宁儿的儿子陈掖贤。她遗憾自己没能陪他长大，留给他这样一句话。","resolution"),
        say(quote.text,"quote"),
        say("当天，赵一曼在珠河县城小北门外遇害。写给孩子的话留在日文记录里。那时，宁儿还不知道母亲留下了这封信。"),
      ],
      actions:[pin(null,"harbin","哈尔滨 · 押送起点","zhao-custody"),
        route("从哈尔滨开往珠河",["harbin","acheng","railPass","zhuhe"],"滨绥铁路 · 向东南开往珠河","zhao-rail",null,"rail"),
        pin("从哈尔滨开往珠河","zhuhe","珠河 · 今尚志","zhao-custody"),card("要来纸笔","letter","zhuhe"),
        card(quote.text,"close","zhuhe"),{...original(quote,"当天，赵一曼"),beat:null},
        pin("县城小北门外","zhuhe","珠河县城 · 小北门外一带","zhao-custody"),
        card("留在日文记录里","archive","zhuhe")],
      sources:[report,copy,voice,biography],
    },
    {
      ...base,...city,phase:"aftermath",when:"1936年以后 · 档案、回译、抄本",area:"哈尔滨东北烈士纪念馆",
      heading:"孩子长大后，亲手抄下了迟到的信",
      caption:"日文档案保存信的内容 · 抄本是儿子的笔迹",
      opening:"回到今天的东北烈士纪念馆一带。顺着三个阶段看同一封信的文字如何传到宁儿手里。",
      sites:["police"],
      spoken:[
        say("伪满滨江省警务厅的日文报告记下了信的内容。后来，人们在档案里找到这段话，翻回中文。最初那份中文手迹如今没有见到。","memory"),
        say("按家属和东北烈士纪念馆的记述，一九五七年，陈掖贤才知道赵一曼是自己的母亲。他来到哈尔滨，在东北烈士纪念馆把信抄了一遍。两页抄本后来由中国人民大学家书博物馆收藏。"),
        say("早先留下来的这张合影里，宁儿还被母亲抱着。抄本的字，是长大后的宁儿写的。","memory"),
      ],
      actions:[pin(null,"police","哈尔滨 · 东北烈士纪念馆","zhao-help"),
        card("日文报告记下了","japanese","police"),card("翻回中文","translation","police"),
        actor("陈掖贤才知道","police","陈掖贤","local","乳名宁儿 · 在纪念馆抄录母亲的信","两页抄本"),
        card("把信抄了一遍","copy","police"),card("家书博物馆收藏","collection","police"),
        card("这张合影","portrait","police","zhao-yiman-ning-er")],
      sources:[report,found,voice,memory,copy,museum],
    },
    {
      ...base,...country,map:"today",phase:"aftermath",when:"今日寻迹 · 接1937年以后云南",area:"哈尔滨 / 北京 / 宜宾 / 腾冲",
      heading:"从哈尔滨的档案和北京的抄本，转到西南的另一张纸",
      caption:"现代底图 · 引导线连接阅读去向与下一篇",
      opening:"把地图拉远，先找到档案故事留下的几个地点，再把视线移到云南。",
      sites:["police","beijing","yibin","tengchong"],
      spoken:[
        say("今天，哈尔滨的东北烈士纪念馆讲述母子的经历，北京的家书博物馆保存宁儿的抄本。四川宜宾是赵一曼的故乡。几个地方留下的东西，可以连起来看。","memory"),
        say("把视线再往西南移，到云南腾冲。全面抗战开始以后，那里的筑路民工也把想说的话写到纸上。下一篇，从他们催办伙食的一份文书讲起。"),
      ],
      actions:[pin(null,"police","哈尔滨 · 东北烈士纪念馆"),
        pin("北京的家书博物馆","beijing","北京 · 家书博物馆","zhao-help"),
        pin("四川宜宾","yibin","宜宾 · 赵一曼故乡"),
        card("几个地方","memories","beijing"),card("把视线再往西南","close","beijing"),
        route("往西南移",["beijing","tengchong"],"视线向西南 → 云南腾冲","zhao-view"),
        pin("到云南腾冲","tengchong","腾冲 · 接滇缅公路")],
      sources:[museum,copy,biography,road],relatedStories:[link("emotion-ed-burma-road","腾冲民工的伙食文书")],
    },
  ],{eraLabel:"民国 · 东北抗日",shortLabels:true});
}
