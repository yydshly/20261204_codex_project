import {arrow,callout,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";
import {panTerritories} from "./pan-territories.mjs";

export const geChengId="emotion-folk-ge-cheng";
export const geChengTitle="葛成 · 苏州的织机停下来以后";

const reports=["《明神宗实录》卷三六一 · 孙隆、曹时聘的奏报与朝廷答复","https://www.shidianguji.com/mid-page/7395681291925979162"];
const study=["徐进、赵鼎新《政府能力和万历年间的民变发展》· 苏州停织","https://shxyj.ajcass.com/Admin/UploadFile/20130926008/2015-08-18/Issue/bd3gf30t.pdf#page=10"];
const verdict=["《明神宗实录》卷三六一 · 苏州事诏答","https://ctext.org/wiki.pl?chapter=489570&if=gb&remap=gb"];
const tomb=["《虎丘新志》· 葛贤墓与陈继儒墓记（影印）","https://upload.wikimedia.org/wikipedia/commons/8/84/NLC511-13057439-68763_%E8%99%8E%E9%82%B1%E6%96%B0%E5%BF%97.pdf#page=184"];
const memory=["苏州市人民政府 · 苏州市区第一批吴文化地名保护名录","https://www.suzhou.gov.cn/szsrmzf/gbzfwj/202208/729d8227259f4b5ba408938eb4309849.shtml"];
const five=["张溥《五人墓碑记》","https://zh.wikisource.org/wiki/五人墓碑記"];
const xu=["上海市民政局 · 徐汇区地名与徐光启","https://mzj.sh.gov.cn/2023bsmz/20230529/c36543def44b49848c345d6c368d1d5e.html"];
const loc=(name,coords,source,description,side,precision="city")=>({
  ...place(name,coords,source,description,side),precision,
});
const places={
  jiangling:loc("江陵 · 今荆州古城",[112.192,30.352],reports,"上一故事的江陵只作篇间地图定位。","left"),
  beijing:loc("京师 · 今北京",[116.398,39.916],reports,"孙隆与曹时聘各自上奏，地图只连送达方向。","right"),
  suzhou:loc("苏州府 · 今苏州旧城",[120.619,31.303],reports,"织机和染坊在旧城故事中出现。奏报未逐户记地址；府衙用同一旧城点表示。","left"),
  shantang:loc("山塘街 · 葛成墓一带",[120.581,31.331],memory,"取山塘街五人墓与葛成墓一带，葛成墓在五人墓西侧。","left","region"),
  shanghai:loc("上海县 · 徐光启故乡",[121.488,31.225],xu,"上海旧县城区域，用于下一篇的地域引导。","right"),
  ming1588:loc("明",[109.8,33.3],reports,"采用1588—1594年的明疆域样本定位万历时期。","left","region"),
};
const ming={
  contextMap:{replaceTerritories:true,territories:panTerritories,principal:"ming1588",
    references:[{place:"ming1588",name:"明",idleLabel:"明",color:"#b5694d"}]},
  initialTerritories:["ming1588"],
};
const base={map:"ming-beijing",mapLayout:"ge-cheng",physical_map:true,prioritizeCityLabels:true,
  characterArt:{src:"assets/tour/portraits/ming-beijing-defense.svg",cellSize:96,columns:3,
    roles:["official","commander","emperor"],caption:"按身份绘制的人物示意"},
};
const lens=(name,bounds,start,compactStart,locatorOverview)=>({
  regionalCamera:{id:geChengId+"-"+name,bounds,start,compactStart},
  contextMap:{replaceTerritories:true,references:[],locatorOverview},fullMapContext:ming,
});
const east=lens("lower-yangtze",[108.6,25.8,125.05,36.85],[116.33,31.57,1.02],[116.3,31.98,.91],"从长江中游的江陵向东到苏州");
const city=lens("suzhou",[119.525,30.49,121.32,32.12],[120.56,31.36,1.04],[120.62,31.42,.93],"苏州旧城在太湖东北一侧");
const workerArt={src:"assets/tour/portraits/ming-ge-cheng.svg",cellSize:96,columns:1,roles:["civilian"],caption:"明代织工身份示意"};
const court=lens("reports",[111.8,27.0,124.95,43.4],[118.07,35.4,1],[118.2,35.68,.92],"苏州向北到京师 · 两份奏报送往朝廷");
const shantang=lens("memory",[120.445,31.185,120.76,31.46],[120.595,31.347,1.06],[120.601,31.352,.94],"苏州旧城向西北到山塘街");
const linkEast=lens("handoff",[119.88,30.67,121.98,31.81],[120.97,31.36,1],[120.95,31.43,.93],"从苏州向东看松江府上海县");
const pin=(cue,site,label,owner="gc-city")=>({type:"city-control",cue,place:site,label,owner});
const stage=(cue,state,site="suzhou")=>({type:"ge-cheng-visual",cue,state,place:site,locate:false});
const mail=(cue,nodes,direction,until)=>({
  ...arrow(cue,nodes,direction,"planned","letter",until),compact:true,priorityLabel:true,travelMs:4100,
});

export function geChengEpisode(quote){
  return episode(places,[
    {
      ...base,physical_map:false,...east,...ming,
      phase:"opening",when:"1601年 · 万历二十九年",area:"江陵 / 苏州府",
      heading:"从江陵向东，苏州的人靠什么吃饭",
      opening:"先把苏州放回万历年间的明朝地图，再进城看一张织机怎样养活不同人家。",
      caption:"明疆域用1588—1594年样本 · 江陵到苏州为篇间视线方向",sites:["jiangling","suzhou"],
      spoken:[
        say("上一回，我们从京师看到长江边的江陵。现在顺着长江方向向东，把时间推到一六零一年，也就是万历二十九年。苏州府在太湖东北。城里有出钱买织机的机户，也有上机织布拿工钱的织工。","context"),
        say("同一张织机，一头是主人的本钱，一头是做工人家的饭钱。旁边还有给布染色的染坊。事情要从这个分工讲起。苏州织工葛成，在巡抚奏疏里写作葛贤；他后来会一个人到府衙自首。","action"),
      ],
      actions:[
        pin(null,"jiangling","江陵 · 上一篇"),
        {...callout("顺着长江方向向东","视线向东 → 苏州 · 篇间转场"),view:[118.1,31.65,1.07]},
        pin("苏州府在太湖东北","suzhou","苏州府 · 太湖东北"),
        stage("出钱买织机","work"),
        stage("给布染色的染坊","dye"),
        {...character("织工葛成","suzhou","葛成","civilian","织工 · 奏疏作葛贤","一个人到府衙自首"),art:workerArt},
        stage("巡抚奏疏里写作葛贤","name"),
      ],
      sources:[reports,tomb],
    },
    {
      ...base,...city,
      phase:"action",when:"1601年 · 苏州旧城",area:"织机 / 染坊",
      heading:"一张织机，连着两家的生计",
      opening:"先看织机在运转，再听曹时聘怎么把机户与织工的关系写进奏疏。",
      caption:"织机与染坊按工序示意 · 织工的具体住址未详",sites:["suzhou"],quote,
      spoken:[
        say("买织机、置办原料的钱，由机户拿出来。踏机、穿梭、织成布，要靠织工。织工不是交税的人，却要等机户开机，才有活干。织造之外，另有染工靠染坊谋生。","context"),
        say("这一年，巡抚曹时聘上奏，说苏州遭了水灾，麦收不好，当地人平日很倚重织染的活计。他提到雇主和织工，用的是这一句。","action"),
        say(quote.text,"quote"),
      ],
      actions:[
        pin(null,"suzhou","苏州旧城 · 织造与染色"),
        stage("由机户拿出来","capital"),
        stage("踏机、穿梭","weave"),
        stage("染工靠染坊谋生","dye"),
        stage("苏州遭了水灾","flood"),
        {...stage(quote.text,"quote"),cueKind:"quote",text:quote.text},
      ],
      sources:[reports,study],
    },
    {
      ...base,...city,
      phase:"action",when:"1601年 · 税争与停工",area:"苏州旧城",
      heading:"消息传到机房，织机和染坊一起停了",
      opening:"区分奏报写的加派与街上传的机税。看见织机停下，就能看见做工的人先失去什么。",
      caption:"税额与人数都按曹时聘奏报标注 · 图中人、门与机房为示意",sites:["suzhou"],
      spoken:[
        say("宦官孙隆奉朝廷之命管苏州、杭州的织造，也管这一带的税。曹时聘的奏报说，起初主要向过往商人收税，后来孙隆手下的黄建节等人另加征收。城中又传出一个说法，每张织机要交三钱银。奏报把它写成妄议，我们只知道这话传开了。","context"),
        say("机户关门停织，染坊也停了。曹时聘说，失业的织工有几千，染工也有几千。这是他报给朝廷的数目。对不能上工的人，眼前的难处是工钱断了，一家人的吃饭钱从哪儿来。","action"),
      ],
      actions:[
        pin(null,"suzhou","苏州旧城 · 机房与染坊"),
        character("宦官孙隆","suzhou","孙隆","official","奉命管苏杭织造、税务","曹时聘的奏报说"),
        stage("起初主要向过往商人","collect"),
        stage("黄建节等人另加征收","extra"),
        stage("每张织机要交三钱银","rumor"),
        pin("机户关门停织","suzhou","苏州 · 关门停织","gc-case"),
        stage("机户关门停织","stop"),
        stage("失业的织工有几千","wages"),
      ],
      sources:[reports,study],
    },
    {
      ...base,...court,...ming,physical_map:false,
      phase:"action",when:"1601年 · 冲突与两份奏报",area:"苏州府 / 京师",
      heading:"同一场冲突，两份奏报各说了什么",
      opening:"先看苏州发生的事，再一起打开送到京师的两份奏报。",
      caption:"两报对抢掠的说法不同 · 虚线为奏报送达方向",sites:["suzhou","beijing"],
      spoken:[
        say("停工之后，人群聚集，把矛头指向经办征收的人。冲突里，黄建节被杀，有房屋被焚。消息从苏州送往北边的京师。","context"),
        say("孙隆说，人群烧抢杀人、围逼衙门。曹时聘也记了伤亡和烧房，却说并没有抢走财物；他从加派和停工讲起，记下地方官出面劝说后人群散去。同一场风波，朝廷收到的两份奏报，连有没有抢掠都说得不一样。","action"),
      ],
      actions:[
        pin(null,"suzhou","苏州 · 冲突发生","gc-case"),
        stage("黄建节被杀","clash"),
        stage("消息从苏州送往","close"),
        pin("北边的京师","beijing","京师 · 接到奏报"),
        mail("消息从苏州送往",["suzhou","beijing"],"苏州 → 京师 · 两份奏报北上"),
        stage("孙隆说","sun","beijing"),
        stage("曹时聘也记了","cao","beijing"),
        stage("地方官出面劝说","dispersal","beijing"),
      ],
      sources:[reports,study],
    },
    {
      ...base,...city,
      phase:"resolution",when:"1601年 · 到案与朝廷处置",area:"苏州府衙（旧城约位）",
      heading:"人群散了，葛成走进府衙",
      opening:"奏疏记下他愿受刑而不累众。府衙点按苏州旧城标示，走法只用图示交代。",
      caption:"人物移动只示从街市到府衙 · 奏报未记所走街巷",sites:["suzhou"],
      spoken:[
        say("回到苏州旧城。曹时聘的奏疏写道，一个叫葛贤的人到府里自首。这就是后来地方记载里的葛成。奏疏说，他愿自己受刑，希望别再牵连其他人。奏疏把他的自首和先前散去的人群分开记。","context"),
        say("朝廷答复，查办已列名的八名为首者，其余被裹挟的人免再追究。奏报没有接着写这些人什么时候再上工。葛成后来被关了多年，旧志才又记到他出了狱。","resolution"),
      ],
      actions:[
        pin(null,"suzhou","苏州旧城 · 府衙约位"),
        {...character("一个叫葛贤的人","suzhou","葛成（葛贤）","civilian","苏州织工 · 到府自首","奏报没有接着写"),art:workerArt},
        stage("到府里自首","surrender"),
        stage("他愿自己受刑","responsibility"),
        stage("已列名的八名为首者","reply"),
        stage("被关了多年","prison"),
      ],
      sources:[reports,verdict,tomb],
    },
    {
      ...base,map:"today",...shantang,fullMapContext:null,
      phase:"aftermath",when:"1601年以后 · 苏州山塘",area:"阊门外山塘街 / 五人墓、葛成墓",
      heading:"两场风波隔了多年，留下两处相邻的墓",
      opening:"从苏州旧城移向山塘。用墓碑和地方志接续出狱后的记载，区分1601年的停织与1626年的五人案。",
      caption:"葛成墓为山塘街约位 · 墓碑画面为文字示意",sites:["suzhou","shantang"],
      spoken:[
        say("从苏州旧城往西北看，阊门外是山塘。后来编成的《虎丘新志》说，葛成被关多年才获释，晚年住在五人墓旁，死后也葬在那里。这座五人墓，是纪念一六二六年另一场风波里被处死的五个人。两场风波隔了二十五年。","memory"),
        say("陈继儒为他写墓记，旧志又记有文震孟写的墓题，叫有吴葛贤之墓。今天，苏州的地名保护名录上，葛成墓和五人墓各有一项。走到山塘，仍能从两处相邻的墓地，认出两次不同的事。","memory"),
      ],
      actions:[
        pin(null,"suzhou","苏州旧城"),
        {...callout("往西北看","向西北 · 阊门外山塘街"),view:[120.582,31.342,1.08]},
        pin("阊门外是山塘","shantang","山塘 · 葛成墓一带","gc-memory"),
        stage("晚年住在五人墓旁","beside","shantang"),
        stage("两场风波隔了二十五年","years","shantang"),
        stage("有吴葛贤之墓","stone","shantang"),
        stage("地名保护名录上","protected","shantang"),
      ],
      sources:[tomb,five,memory],
    },
    {
      ...base,map:"today",...linkEast,fullMapContext:null,
      phase:"aftermath",when:"万历后期 · 下一篇",area:"苏州山塘 / 松江府上海县",
      heading:"从苏州的织机，走向上海县来的读书人",
      opening:"从山塘向东看上海县。下一篇从徐光启接起。",
      caption:"东移为篇间转场 · 标出徐光启出生的旧县城一带",sites:["shantang","shanghai"],
      spoken:[
        say("这一篇，从一张织机讲到苏州府的案子，也从朝廷的奏报走到了山塘的墓。接下来，继续往东，去松江府的上海县。那里出生的徐光启，后来和利玛窦一起翻译《几何原本》。","memory"),
      ],
      actions:[
        pin(null,"shantang","苏州山塘 · 葛成墓","gc-memory"),
        {...callout("继续往东","视线向东 → 上海县 · 徐光启故乡"),view:[121.28,31.33,1.13]},
        pin("松江府的上海县","shanghai","上海县 · 徐光启故乡"),
      ],
      relatedStories:[link("emotion-sent-xu-guangqi","徐光启")],
      sources:[memory,xu],
    },
  ],{eraLabel:"明 · 万历年间",shortLabels:true});
}
