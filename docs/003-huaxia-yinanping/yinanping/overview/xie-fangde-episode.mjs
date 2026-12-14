import {arrow,callout,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";

export const xieFangdeId="emotion-v4-xie-fangde";
export const xieFangdeTitle="谢枋得 · 从信州到悯忠寺";

const life=["《宋史》卷四二五 · 谢枋得传","https://zh.wikisource.org/zh-hans/宋史/卷425#谢枋得"];
const family=["《宋史》卷四六〇 · 谢枋得妻李氏","https://www.shidianguji.com/book/SK0729/chapter/1l9zdbbwt4o4m"];
const record=["《叠山集》· 叠山先生行实","https://www.shidianguji.com/zh/book/SBCK392/chapter/SBCK392_228"];
const letter=["谢枋得《与参政魏容斋书》","https://www.shidianguji.com/zh/book/HY0850/chapter/1klcua7cwfga1"];
const stele=["李源道《文节先生谢公神道碑》","https://www.shidianguji.com/book/HY0850/chapter/1klcuaif28ftf"];
const xinzhou=["中国历史地理信息系统 · 信州治所","https://tgaz.fudan.edu.cn/tgaz/placename/hvd_32622"];
const anren=["中国历史地理信息系统 · 安仁县","https://tgaz.fudan.edu.cn/tgaz/placename/hvd_41189"];
const jianyang=["南平史志网 · 建阳区历史沿革","https://np.fjdsfzw.org.cn/2025-08-04/content_163352.html"];
const caishi=["国家发展改革委长江经济带专题 · 采石矶","https://cjjjd.ndrc.gov.cn/gongzuodongtai/yanjiangyaowen/anhui/202108/t20210817_1294769.htm"];
const fayuan=["北京市政府 · 法源寺沿革","https://www.beijing.gov.cn/renwen/rwzyd/qgzdwwbhdw/fys/202210/t20221028_2846902.html"];
const academy=["江西日报 · 江西弋阳叠山书院","https://jiangxi.jxnews.com.cn/system/2024/06/08/020529406.shtml"];
const textile=["中国非物质文化遗产网 · 乌泥泾手工棉纺织技艺","https://www.ihchina.cn/project_details/14281/"];

const loc=(name,coords,source,description,labelSide="right",precision="city")=>({
  ...place(name,coords,source,description,labelSide),mapName:name.split(" · ")[0],precision,
});
const places={
  yiyang:loc("弋阳 · 今江西弋阳",[117.44,28.40],life,"谢枋得家乡，南宋时在信州所辖。","below"),
  xinzhou:loc("信州 · 今江西上饶",[117.97,28.45],xinzhou,"宋代信州治上饶县。以今上饶老城代指州治位置。"),
  anren:loc("安仁 · 今江西余江锦江镇",[116.903,28.404],anren,"安仁取宋县治所在的锦江镇一带。团湖坪交战点没有具体定位。","left","region"),
  guixi:loc("贵溪山中 · 今江西贵溪一带",[117.22,28.25],family,"李氏携两个儿子在贵溪山中藏身。图上只标区域。","left","region"),
  jiankang:loc("建康 · 今江苏南京",[118.78,32.06],family,"李氏被转押后死在建康狱中，具体狱址未标。"),
  tangshi:loc("唐石山一带 · 今福建建阳黄坑附近",[117.65,27.57],jianyang,"今黄坑镇为旧唐石里一带。取该区域示意，不指认山中住处。","left","region"),
  jianyang:loc("建阳 · 今福建南平建阳",[118.12,27.33],record,"谢枋得在建阳市中卖卜、后来讲学。点位取今城区，摊位确址未标。"),
  caishi:loc("采石 · 今安徽马鞍山长江边",[118.46,31.67],caishi,"《叠山先生行实》提到北行渡采石。这里取现今采石矶一带约位。","right","region"),
  dadu:loc("大都 · 今北京",[116.397,39.935],life,"1289年四月到大都。听到故宋太后与旧主的消息在到京以后。"),
  temple:loc("悯忠寺 · 今北京法源寺",[116.374,39.883],fayuan,"清雍正时重修并改今名。点位取今日寺院，不能据此复原元代房屋。","left","site"),
  school:loc("叠山书院 · 今江西弋阳东门岭",[117.45,28.40],academy,"信江北岸东门岭一带。以今书院附近约位，与谢枋得生前活动分开。","right","region"),
  wuni:loc("乌泥泾 · 今上海华泾一带",[121.43,31.13],textile,"下一故事从江南转往松江乌泥泾，图点接导览既有位置。","right","region"),
};

const wide=[107,24,128,43];
const familyArea=[115.5,26.5,121.5,33.5], hilly=[117.15,26.97,118.6,28.02];
const capital=[116.30,39.83,116.47,40.0], handoff=[114.5,26.8,124.7,41.6];
const political={labelsOnly:true,references:[
  {place:"yuan",name:"元",coords:[112.2,36.2],shape:{year:1272,id:"Mongol Empire"},color:"#446179"},
  {place:"song",name:"南宋",coords:[111.9,28.3],shape:{year:1272,id:"Southern Song"},color:"#8d492e"},
]};
const base={mapLayout:"xie-fangde",prioritizeCityLabels:true};
const lens=(id,bounds,start,locatorOverview,contextMap={references:[]})=>({
  regionalCamera:{id:xieFangdeId+"-"+id,bounds,start},
  contextMap:{...contextMap,locatorOverview},
});
const ground={replaceTerritories:true,references:[]};
const pin=(cue,place,label,owner="song")=>({type:"city-control",cue,place,owner,label});
const v=(cue,place,state)=>({type:"xie-fangde-visual",cue,place,state});
const steer=(cue,view,guidance)=>({...callout(cue,guidance),view});
const road=(cue,path,direction,tone,traveler,until,travelMs=3700)=>({
  ...arrow(cue,path,direction,tone,traveler,until),compact:true,priorityLabel:true,travelMs,
});

export function xieFangdeEpisode(quote) {
  return episode(places,[
    {
      ...base,map:"yuan-crossing",...lens("front",wide,[112.6,31.7,1.12],"元与南宋 · 江西东北",political),
      phase:"opening",when:"1275—1276年 · 元军南下与信州失守",area:"信州 / 弋阳 / 安仁",
      heading:"把时间拨回宋亡之前，信州还有人抵抗",
      opening:"先看元与南宋的大致格局，再推近江西东北。州治和县名都有今地对照。",
      caption:"1272年疆域年例 · 安仁、信州的易手随讲述标出",
      sites:["yiyang","xinzhou","anren"],
      spoken:[
        say("接着郑思肖篇，把时间拨回南宋快要亡国的时候。元军已顺着长江东下，江西东北的信州，还在宋人手里。","context"),
        say("信州治所在今上饶。谢枋得是信州弋阳人，做过官，也曾召集乡里的百姓当兵。元军南下时，他奉命守信州。","action"),
        say("他在安仁组织迎战。淮地来的张孝忠带兵迎敌，战死。元军从安仁进攻信州，州城也没守住。","resolution"),
      ],
      actions:[
        pin(null,"xinzhou","信州 · 南宋守地"),
        pin("治所在今上饶","xinzhou","信州 · 今上饶"),
        pin("信州弋阳人","yiyang","弋阳 · 谢枋得故乡"),
        steer("治所在今上饶",[117.4,28.7,2.85],"推近江西东北 · 信州、弋阳和安仁"),
        character("谢枋得","xinzhou","谢枋得","南宋守臣","弋阳人，曾招募地方民兵","在安仁组织迎战"),
        v("乡里的百姓当兵","xinzhou","militia"),
        pin("在安仁组织迎战","anren","安仁 · 今余江锦江镇"),
        v("淮地来的张孝忠","anren","zhang"),
        pin("战死","anren","安仁 · 张孝忠战死"),
        road("元军从安仁进攻",["anren","xinzhou"],"元军向东 · 安仁 → 信州","march","column",null,2600),
        pin("元军从安仁进攻","anren","安仁 · 已失守","yuan"),
        pin("州城也没守住","xinzhou","信州 · 1276年失守","yuan"),
        v("州城也没守住","xinzhou","fell"),
      ],
      sources:[life,xinzhou,anren],
    },
    {
      ...base,map:"dadu",physical_map:true,...lens("family",familyArea,[117.9,28.8,1.03],"从江西到建康 · 两条去路",ground),
      phase:"action",when:"信州失守后 · 谢家离散",area:"信州 / 贵溪 / 建康 / 建阳",
      heading:"谢枋得向东南逃入福建，李氏带孩子躲在山里",
      opening:"把丈夫、妻儿两条去路分开看。贵溪山中与福建避居处都只标大致区域。",
      caption:"避难、转押走向示意 · 山中住处与狱址未详",
      sites:["xinzhou","tangshi","guixi","jiankang"],
      spoken:[
        say("信州失守后，谢枋得改了姓名，往东南进了福建，躲到建阳唐石山一带。追捕也波及了他的家人。","context"),
        say("他的妻子李氏带两个儿子躲进贵溪山里。《宋史》记，搜捕的军队威胁要毁掉那里。她怕牵连别人，走出来被带走。","action"),
        say("李氏被押到建康，也就是今天的南京。她临终前嘱咐孩子，若能活着回去，要照顾祖母。李氏死在狱中，两个儿子熙之、定之后来获释。","resolution"),
      ],
      actions:[
        pin(null,"xinzhou","信州 · 已失守","yuan"),
        pin("唐石山一带","tangshi","福建唐石 · 避居区域","refuge"),
        road("往东南进了福建",["xinzhou","tangshi"],"谢枋得避入福建 · 示意","civilian","party"),
        pin("贵溪山里","guixi","贵溪山中 · 李氏与两个孩子","refuge"),
        steer("贵溪山里",[118.1,29.72,1.06],"转到李氏和两个儿子 · 贵溪至建康"),
        v("两个儿子躲进","guixi","familyHide"),
        v("她怕牵连别人","guixi","familyChoice"),
        road("被押到建康",["guixi","jiankang"],"李氏被转押 · 贵溪至建康示意","custody","escort"),
        pin("被押到建康","jiankang","建康 · 今南京","yuan"),
        steer("被押到建康",[118.17,30.65,1.11],"沿转押方向向北 · 看建康所在"),
        v("要照顾祖母","jiankang","familyFarewell"),
        v("死在狱中","jiankang","liDied"),
        v("后来获释","jiankang","twoSons"),
      ],
      sources:[life,family,stele,jianyang],
    },
    {
      ...base,map:"dadu",physical_map:true,...lens("teaching",hilly,[117.97,27.45,1.06],"闽北建阳 · 唐石与县城",ground),
      phase:"action",when:"入元后 · 建阳市中与乡里",area:"唐石山一带 / 建阳",
      heading:"在闽北，他一度能靠摆摊和教书过日子",
      opening:"把视线移到福建北部。地图标事件地区，摊位、住处和讲学处不落到某座房子。",
      caption:"闽北地望 · 市集与讲学画面示意",
      sites:["tangshi","jianyang"],
      spoken:[
        say("回到福建北部。谢枋得后来去建阳市中摆摊，给来问吉凶的人占卜。有人给钱，他谢绝，只收米和鞋。","context"),
        say("慢慢有人认出他，请他到家里给子弟讲学。朝廷几次征召他，他谢绝了，还能留在地方。","action"),
      ],
      actions:[
        pin(null,"tangshi","唐石一带 · 最初避居","refuge"),
        pin("去建阳市中","jianyang","建阳 · 今福建南平建阳","refuge"),
        road("去建阳市中",["tangshi","jianyang"],"从闽北山地到县城 · 方向示意","civilian","party","有人给钱"),
        v("给来问吉凶","jianyang","divination"),
        v("只收米和鞋","jianyang","riceShoes"),
        v("给子弟讲学","jianyang","teach"),
        v("朝廷几次征召","jianyang","refusals"),
      ],
      sources:[life,record,jianyang],
    },
    {
      ...base,map:"dadu",...lens("north",wide,[116.7,30.1,1.01],"建阳、采石和元大都"),
      phase:"action",when:"1288—1289年 · 从福建被带往大都",area:"建阳 / 长江采石 / 大都",
      heading:"到了魏天祐来请，他已经不能自己选去留",
      opening:"北行只绘有记载的节点和方向。读信时，地图留在闽北。",
      caption:"1300年例作区位参照 · 采石据《叠山先生行实》",
      sites:["jianyang","caishi","dadu"],
      spoken:[
        say("后来福建行省的魏天祐逼他北上。谢枋得在给魏天祐的信里说，自己愿意做百姓，不愿做官。","context"),
        say("人还是被带走了。《叠山先生行实》记途中渡过采石。图上只画建阳往北的大致方向。","action"),
        say("一二八九年四月，他到达元大都，也就是今天的北京。","resolution"),
      ],
      actions:[
        pin(null,"jianyang","闽北建阳 · 启程地区","refuge"),
        character("福建行省的魏天祐","jianyang","魏天祐","元福建行省官员","强令谢枋得随他北上","在给魏天祐的信里"),
        v("在给魏天祐的信里","jianyang","letter"),
        v("人还是被带走了","jianyang","forced"),
        road("人还是被带走了",["jianyang","caishi"],"由福建被带往北方 · 示意","custody","escort"),
        pin("渡过采石","caishi","采石 · 史料所载渡江处","yuan"),
        steer("渡过采石",[117.35,34.6,1.06],"北过长江 · 采石一带"),
        road("一二八九年四月",["caishi","dadu"],"继续北往大都 · 示意","custody","escort",null,2900),
        steer("一二八九年四月",[116.62,38.4,1.03],"往北到元大都 · 今北京"),
        pin("到达元大都","dadu","元大都 · 今北京","yuan"),
        v("到达元大都","dadu","arrived"),
      ],
      sources:[life,letter,record,caishi],
    },
    {
      ...base,map:"dadu",physical_map:true,...lens("temple",capital,[116.383,39.902,1.12],"北京 · 法源寺所在街区",ground),
      phase:"resolution",when:"1289年 · 大都悯忠寺",area:"大都 / 悯忠寺",
      heading:"到大都以后，他问起亡国的太后和旧主",
      opening:"从到京转到悯忠寺。《宋史》记了寺壁和病中的答话。",
      caption:"今法源寺所在 · 寺内场景据史传示意",
      sites:["dadu","temple"],quote,
      spoken:[
        say("到大都后，他问起宋太后的安葬处，又问旧主赵显在哪里，拜倒哭了。后来病了，移到悯忠寺。","context"),
        say("《宋史》记，他在那里见到寺壁上的曹娥碑。留梦炎是已入仕元朝的原宋臣，他派人送来药和米汤。谢枋得拒绝了。","action"),
        say(quote.text,"quote"),
        say("这是后来史书转述的答话。他最终绝食而死。","resolution"),
      ],
      actions:[
        pin(null,"dadu","大都 · 到京后","yuan"),
        v("宋太后的安葬处","dadu","asked"),
        pin("移到悯忠寺","temple","悯忠寺 · 今北京法源寺","refuge"),
        steer("移到悯忠寺",[116.377,39.891,1.36],"把地图推近 · 悯忠寺所在街区"),
        v("寺壁上的曹娥碑","temple","caoE"),
        v("药和米汤","temple","bowl"),
        v(quote.text,"temple","answer"),
        v("最终绝食而死","temple","lastTemple"),
      ],
      sources:[life,record,fayuan],
    },
    {
      ...base,map:"today",physical_map:true,...lens("traces",handoff,[116.7,35.12,1.0],"今天的北京与江西弋阳",ground),
      phase:"aftermath",when:"身后 · 弋阳叠山书院与今北京法源寺",area:"北京 / 弋阳 / 松江",
      heading:"定之护送父亲回乡，弟子把记忆留在信江边",
      opening:"归葬只标南归方向。书院和寺院是今天可辨认的寻迹地点。",
      caption:"遗址与后世纪念 · 归葬走向示意",
      sites:["temple","yiyang","school","wuni"],
      spoken:[
        say("谢枋得死后，儿子谢定之护送父亲的灵柩回江西弋阳。后来，弟子在弋阳城东的信江边建祠纪念，那里又有了叠山书院。","memory"),
        say("北京的悯忠寺后来改名法源寺。一个地方记着他最后的日子，一个地方记着他回去的故乡。接下来，往东看松江乌泥泾，那里留下的是黄道婆的手艺。","resolution"),
      ],
      actions:[
        pin(null,"temple","北京 · 今法源寺","refuge"),
        road("护送父亲的灵柩",["temple","yiyang"],"由大都南归江西 · 示意","memory","party",null,4400),
        pin("回江西弋阳","yiyang","弋阳 · 谢定之护柩南归"),
        steer("回江西弋阳",[117.44,31.2,1.1],"随谢定之往南 · 回弋阳"),
        pin("叠山书院","school","信江北岸 · 叠山书院","refuge"),
        v("叠山书院","school","school"),
        v("改名法源寺","temple","todayTemple"),
        steer("往东看松江",[121.0,31.0,1.1],"往东到松江 · 下一篇黄道婆"),
        pin("松江乌泥泾","wuni","松江乌泥泾 · 今上海华泾"),
      ],
      sources:[stele,record,fayuan,academy,textile],
      relatedStories:[link("emotion-ed-huang-daopo","黄道婆 · 松江乌泥泾")],
    },
  ],{eraLabel:"南宋与元 · 从信州到大都",shortLabels:true});
}
