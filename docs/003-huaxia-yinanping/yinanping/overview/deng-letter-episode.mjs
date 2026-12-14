import {arrow,callout,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";

export const dengLetterId="emotion-middle-deng-letter";
export const dengLetterTitle="邓文原《家书帖》 · 天热了还没有薄衣";

const son=["故宫博物院 · 邓文原致庆长夫妇《家书帖》","https://www.dpm.org.cn/collection/handwriting/228960.html"];
const wife=["故宫博物院 · 邓文原致妻《家书帖》","https://www.dpm.org.cn/collection/handwriting/228906.html"];
const bio=["《元史》卷一七二 · 邓文原传","https://zh.wikisource.org/wiki/元史/卷172#鄧文原"];
const geography=["《元史》卷六十二 · 地理志","https://zh.wikisource.org/wiki/元史/卷062"];
const oldQianshan=["中国历史地理信息系统 · 铅山州治所地望","https://tgaz.fudan.edu.cn/tgaz/placename/hvd_32634"];
const oldXinzhou=["中国历史地理信息系统 · 广信府治上饶，前身信州路","https://chgis.hudci.org/tgaz/placename/hvd_32624"];
const oldYushan=["中国历史地理信息系统 · 玉山县","https://tgaz.fudan.edu.cn/tgaz/placename/hvd_41214"];
const oldRao=["中国历史地理信息系统 · 饶州与历史属县","https://tgaz.fudan.edu.cn/tgaz/placename/hvd_32615"];
const office=["《至大金陵新志》卷二 · 江东廉访司治所","https://hhl.cnkgraph.com/Book/%E5%8F%B2%E9%83%A8/%E5%9C%B0%E7%90%86%E9%A1%9E/%E8%87%B3%E5%A4%A7%E9%87%91%E9%99%B5%E6%96%B0%E5%BF%97/1252/KR2k0027_002"];
const rubbing=["台北故宫博物院 · 清《三希堂法帖》所收致庆长夫妇书","https://digitalarchive.npm.gov.tw/Collection/Detail/22072?dep=P"];
const yu=["《元史》卷一四三 · 余阙传","https://zh.wikisource.org/wiki/元史/卷143#余闕"];

const loc=(name,coords,source,description,labelSide="right")=>({
  ...place(name,coords,source,description,labelSide),mapName:name.split(" · ")[0],
});
const places={
  chuzhou:loc("楚州 · 上一篇的戏曲地望",[119.147,33.507],["淮安政协文史 · 《窦娥冤》版本与地望","https://zx.huaian.gov.cn/col/14069_277241/art/17828352/1783649319463DALQez4l.html"],"镜头从戏里的楚州移向赣东北，不表示邓文原本人从楚州走过。"),
  qianshan:loc("铅山州 · 今铅山永平镇一带",[117.7766,28.2085],oldQianshan,"标古州治一带，今县治在河口镇。信首提到从铅山发出，信末只署月日，无法指认整页落笔地点。","left"),
  xinzhou:loc("信州路治 · 今上饶信州区一带",[117.9649,28.4507],oldXinzhou,"元代设信州路，治上饶。信中说十六日在此收到妻子初三的信。","above"),
  yushan:loc("玉山 · 今江西玉山县城一带",[118.2402,28.6796],oldYushan,"致庆长夫妇书写到十七日至玉山、留十日。","right"),
  yongfeng:loc("永丰 · 今上饶广丰一带",[118.192,28.435],oldRao,"这里的永丰属元代信州路，对应今广丰一带。信中的「又五日」未说都住在永丰。","right"),
  dexing:loc("德兴 · 今江西德兴旧县城一带",[117.577,28.950],oldRao,"元代属饶州路。信中说过德兴后才可还司。","below"),
  xuancheng:loc("宣州（宛陵） · 今安徽宣城",[118.758,30.946],office,"元代宁国路治，也是江东建康道廉访司的治所。信里的宛陵和宣州指这个地方。","left"),
  hangzhou:loc("杭州 · 信中说的「杭」",[120.167,30.250],wife,"信里商量八月分司时再一道回杭州。图中只标信中提议的方向。"),
  beijing:loc("北京故宫博物院 · 家书原件现藏",[116.397,39.916],son,"用于标示今日收藏地。","right"),
  anqing:loc("安庆 · 下一篇",[117.048,30.512],yu,"下面将由书信转到余阙守安庆。","left"),
};

const wide=[113,27,124,36.4], local=[117.25,27.91,118.63,29.20], family=[115.8,27.4,122.6,32.55];
const last=[110.8,25.5,124.1,42.9];
const lens=(id,bounds,start,locatorOverview,compactStart)=>({
  regionalCamera:{id:dengLetterId+"-"+id,bounds,start,compactStart},
  contextMap:{references:[],locatorOverview},
});
const base={map:"dadu",mapLayout:"deng-letter",prioritizeCityLabels:true};
const routeLens=lens("journey",local,[117.94,28.59,1.08],"赣东北 · 信中的五处地名",[117.95,28.56,.94]);
const loopLens=lens("journey",local,[117.94,28.59,1.08],"赣东北 · 信中的五处地名",[117.95,28.74,.81]);
const pin=(cue,place,label,owner="letter-way")=>({type:"city-control",cue,place,owner,label});
const note=(cue,place,state)=>({type:"deng-letter-visual",cue,place,state});
const steer=(cue,view,guidance)=>({...callout(cue,guidance),view});
const travel=(cue,path,direction,tone,until)=>({
  ...arrow(cue,path,direction,tone,"party",until),compact:true,priorityLabel:true,travelMs:2800,
});

export function dengLetterEpisode() {
  return episode(places,[
    {
      ...base,...lens("entry",wide,[119.0,32.16,1.01],"楚州与赣东北"),
      phase:"opening",when:"元代 · 江东任职期间",area:"楚州 / 铅山 / 信州",
      heading:"从戏台上的案卷，转到写给家里的一页纸",
      opening:"地图从淮安向南移到赣东北。铅山和信州都在家书里。",
      caption:"致妻书约作于1319—1322年 · 两页落笔地点未详",
      sites:["chuzhou","qianshan","xinzhou"],
      spoken:[
        say("上一回，窦娥的案卷从戏台上的灯下翻了出来。现在把地图从楚州向南移，到江西东北的铅山和信州，看两页真留存下来的元代家书。","context"),
        say("写信的人叫邓文原，字善之。他曾在江东建康道的廉访司任职，查过地方政务和案子。我们先读他写给儿子邓衍和儿媳的一页。信上把儿子叫作庆长。","action"),
      ],
      actions:[
        pin(null,"chuzhou","戏里的楚州 · 上一篇","letter-past"),
        steer("向南移",[118.06,29.98,1.08],"镜头向南 · 赣东北"),
        pin("铅山和信州","qianshan","铅山 · 今永平镇一带"),
        pin("铅山和信州","xinzhou","信州路治 · 今上饶"),
        character("写信的人叫","xinzhou","邓文原","字善之 · 元代官员与书家","标信书所及区域，落笔处未详","先读他写给"),
        note("儿子邓衍和儿媳","xinzhou","recipients"),
      ],
      sources:[bio,son,wife,oldXinzhou,oldQianshan],
    },
    {
      ...base,...routeLens,phase:"action",when:"致庆长夫妇 · 初五、十六日",area:"铅山 / 信州路治",
      heading:"十六日，他在信州收到了家里的信",
      opening:"日期照信上月日。地图连的是信中说到的地名。",
      caption:"古州治与今地 · 点线只标行程方向",
      sites:["qianshan","xinzhou"],
      spoken:[
        say("信的开头写着，四月初五，铅山州发。铅山州的旧治在今天永平镇一带。往东北看是信州，州城在今天的上饶。","context"),
        say("十六日，邓文原在信州收到妻子初三写的信，才知道儿子出去扫墓，还没回来。他先前托人带的另一封信，也还没送到。","action"),
      ],
      actions:[
        pin("四月初五","qianshan","铅山州 · 初五"),
        note("四月初五","qianshan","departure"),
        travel("往东北看",["qianshan","xinzhou"],"往东北 · 铅山至信州","dispatch"),
        pin("往东北看","xinzhou","信州 · 今上饶"),
        {...note("在信州收到","xinzhou","letterReceived"),material:"deng-family-first"},
        pin("在信州收到","xinzhou","信州 · 十六日收信"),
        note("还没送到","xinzhou","undelivered"),
      ],
      sources:[son,oldQianshan,oldXinzhou,geography],
    },
    {
      ...base,...loopLens,phase:"action",when:"致庆长夫妇 · 十七日及以后",area:"信州 / 玉山 / 永丰 / 铅山 / 德兴",
      heading:"还要过玉山、永丰和德兴，才谈得上回官署",
      opening:"顺着信里的地名看方向。信把停留天数和后续几站写在一起。",
      caption:"原信所列行程 · 路线示意 · 返署和归期未证",
      sites:["xinzhou","yushan","yongfeng","qianshan","dexing"],
      spoken:[
        say("再往东，信里写十七日到玉山，要留十天。然后经过永丰，就是今天上饶的广丰一带。信上接着说，又过五天，再过铅山。","context"),
        say("从铅山还要经过北边的德兴，才能回官署。天渐渐热了，他手边没有轻薄的衣裳，估计要等到下旬才有望回去。具体哪一天到家，这封信没有交代。","resolution"),
      ],
      actions:[
        pin(null,"xinzhou","信州 · 上一站"),
        travel("十七日到玉山",["xinzhou","yushan"],"向东 · 十七日至玉山","dispatch"),
        pin("十七日到玉山","yushan","玉山 · 十七日"),
        note("要留十天","yushan","stay"),
        travel("经过永丰",["yushan","yongfeng"],"向南 · 过永丰","dispatch"),
        pin("经过永丰","yongfeng","永丰 · 今上饶广丰"),
        note("又过五天","yongfeng","fiveDays"),
        travel("再过铅山",["yongfeng","qianshan"],"向西 · 再过铅山","return"),
        pin("再过铅山","qianshan","铅山 · 再经此地"),
        note("再过铅山","qianshan","afterQianshan"),
        travel("北边的德兴",["qianshan","dexing"],"向北 · 经德兴方可还司","return"),
        pin("北边的德兴","dexing","德兴 · 还司前"),
        note("北边的德兴","dexing","throughDexing"),
        {...note("没有轻薄的衣裳","dexing","thinClothes"),locate:false},
        {...note("等到下旬","dexing","uncertainReturn"),locate:false},
      ],
      sources:[son,geography,oldYushan,oldRao],
    },
    {
      ...base,...lens("family",family,[119.48,30.15,1.10],"宣城与杭州 · 信中的会合提议",[119.42,30.43,.91]),
      phase:"action",when:"致妻书 · 宣州或杭州",area:"宣州（宛陵） / 杭州",
      heading:"若一时回不去，能不能先在宣州见面",
      opening:"这里转到致妻的另一页。地图上只提示信里商量的去处。",
      caption:"宣州在今安徽宣城 · 线条表示信中的提议",
      sites:["xuancheng","hangzhou"],
      spoken:[
        say("另一页写给妻子。邓文原说，连着收到庆长的信，知道妻子平安，心里很欢喜。要是回官署后一时走不开，想请妻子和稳儿先到宣州住一阵。","context"),
        say("宣州就是信里也叫宛陵的地方，在今天的安徽宣城。他还提到八月的安排，到时再一道回杭州。若是不方便来，就算了。现存的信没有告诉我们，她后来有没有动身。","resolution"),
      ],
      actions:[
        {...note("写给妻子","xuancheng","toWife"),locate:false},
        pin("先到宣州","xuancheng","宣州（宛陵） · 提议会合","letter-plan"),
        note("先到宣州","xuancheng","meet"),
        pin("一道回杭州","hangzhou","杭州 · 拟回方向","letter-plan"),
        travel("一道回杭州",["xuancheng","hangzhou"],"信中提议 · 再回杭州","memory","若是不方便来"),
        note("若是不方便来","xuancheng","ifPossible"),
      ],
      sources:[wife,son,geography,office],
    },
    {
      ...base,...lens("courier",family,[118.42,29.55,1.0],"途经地区与浙西方向",[118.5,29.9,.94]),
      phase:"resolution",when:"两页家书 · 托人顺路带信",area:"江东道 / 浙西方向",
      heading:"遇到一个恰好顺路的人，才把平安捎回去",
      opening:"托信与家人的行程分开看。只标书信里写明的去向。",
      caption:"浙西为带信方向 · 交信处、递送全程和落笔地点未详",
      sites:["qianshan","hangzhou"],
      spoken:[
        say("那时要等有人顺路，才好把家书带走。写给妻子的这一页，借了饶州一名文书小吏乘驿马的机会。","context"),
        say("写给庆长夫妇的那页，碰上经办文书的李公亮调往浙西，邓文原就托他报个平安。信里能读到托付给谁。这两页在哪儿落笔、后来从哪条路送到，信里都没有交代。","resolution"),
      ],
      actions:[
        {...note("饶州一名文书小吏","qianshan","post"),locate:false},
        pin("调往浙西","hangzhou","杭州 · 浙西方向参照","letter-plan"),
        note("李公亮调往浙西","hangzhou","carrier"),
        steer("调往浙西",[119.05,29.75,1.06],"往东看浙西 · 只标李公亮调任方向"),
        {...note("在哪儿落笔","qianshan","unlocated"),locate:false},
      ],
      sources:[wife,son,oldRao],
    },
    {
      ...base,map:"today",...lens("kept",last,[117.75,34.45,1],"安庆与北京 · 历史篇名及今日馆藏"),
      phase:"aftermath",eraLabel:"存世手迹 · 今日馆藏",when:"两页亲笔留下来之后",area:"北京故宫博物院 / 安庆",
      heading:"信还在，只是没有写进一家人再见的那一天",
      opening:"故宫藏两页原件。地图上的书影取后世刻本，并可对照馆藏释文。",
      caption:"原件今藏北京故宫 · 同文书影取清代刻本",
      sites:["beijing","anqing"],
      spoken:[
        say("今天，两页亲笔家书都藏在北京故宫博物院。这一页可以和清代刻出来的法帖对照来看。信到了没有，家人何时见的面，剩下的这两页没有答案。","memory"),
        say("把地图转回长江边的安庆。下一篇是几十年后的事，那里守城的人叫余阙。","memory"),
      ],
      actions:[
        pin("北京故宫博物院","beijing","北京故宫博物院 · 原件现藏","letter-memory"),
        {...note("清代刻出来的法帖","beijing","rubbing"),material:"deng-family-rubbing"},
        steer("长江边的安庆",[117.1,31.92,1.08],"镜头回到长江边 · 安庆"),
        pin("长江边的安庆","anqing","安庆 · 余阙篇","letter-way"),
      ],
      relatedStories:[link("guard-yuan-anqing","余阙守安庆")],
      sources:[son,wife,rubbing,yu],
    },
  ],{eraLabel:"元代 · 江东建康道",shortLabels:true});
}
