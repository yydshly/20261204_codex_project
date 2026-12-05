import {clamp,ease} from "./timeline.mjs";

// Repeated names refer to the same puppet and palette, even when the scene changes.
const figure=(id,name,role,tone=0,style="person")=>Object.freeze({id,name,role,tone,style});
export const cast={
  yang:figure("yang","杨业","general",13), di:figure("di","狄青","general",-31),
  zheng:figure("zheng","郑侠","scholar",17), su:figure("su","苏轼","scholar",0),
  wangfu:figure("wangfu","王弗","woman",10,"memory"),
  li:figure("li","李清照","woman",-8), zhao:figure("zhao","赵明诚","scholar",-29),
  zong:figure("zong","宗泽","general",31), militia:figure("militia","河北民兵","soldier",-8),
  emperor:figure("emperor","宋高宗","scholar",-36),
  yue:figure("yue","岳飞","general",-17), song:figure("song","宋军","soldier",4),
  people:figure("people","百姓","woman",-16), refugees:figure("refugees","流民","woman",23),
  liao:figure("liao","辽军","rider",0,"opponent"),
  court:figure("court","朝廷","scholar",-40),
  he:figure("he","何铸","scholar",33),
  xin:figure("xin","辛弃疾","scholar",-44),
  lu:figure("lu","陆游","scholar",47), family:figure("family","子孙","child",11),
  wangJian:figure("wangJian","王坚","general",11),
  mongke:figure("mongke","蒙哥","rider",0,"opponent"),
  wangLi:figure("wangLi","王立","general",21),
  lidehui:figure("lidehui","李德辉","scholar",-15),
  luXiufu:figure("luXiufu","陆秀夫","scholar",23),
  zhang:figure("zhang","张世杰","general",-10),
  child:figure("child","幼帝赵昺","child",4),
  yuan:figure("yuan","元军","soldier",0,"opponent"),
  wen:figure("wen","文天祥","scholar",54),
  envoy:figure("envoy","元廷使者","scholar",0,"opponent"),
  huang:figure("huang","黄道婆","woman",45),
  weavers:figure("weavers","乡中妇女","woman",-38),
};

const on=(person,slot,pose="stand",lead=false)=>({person,slot,pose,lead});
const act=(cue,title,actors,prop=null)=>({cue,title,actors,prop});
const held=(name,owner)=>({name,owner});
const pass=(name,owner,to)=>({name,owner,to});
const center=(p,pose)=>on(p,0,pose,true);

// Cue text is matched against the existing recording. Expressions and staging
// positions are symbolic; they do not add a trip, a conversation or a participant.
export const directions={
  "guard-medieval-yang-ye":[
    act(null,"护送居民",[on("people",-.8,"walk"),on("yang",.42,"watch",true)]),
    act("撤至陈家谷","退至陈家谷",[on("yang",-.33,"walk",true),on("liao",.78,"watch")]),
  ],
  "emotion-exp-di-qing":[
    act(null,"越过昆仑关",[on("song",-.78,"walk"),on("di",.39,"walk",true)]),
    act("仁宗想除去","请留军籍刺字",[on("di",-.36,"gesture",true),on("court",.77,"watch")]),
  ],
  "emotion-middle-zheng-refugees":[
    act(null,"开封城外",[on("refugees",-.82,"sit"),on("zheng",.34,"watch",true)]),
    act("画成《流民图》","绘图求赈",[on("zheng",-.18,"write",true),on("refugees",-.92,"sit"),on("court",.91,"watch")],pass("prop-order","zheng","court")),
  ],
  "emotion-v4-su-shi-wang-fu":[
    act(null,"密州旧梦",[on("su",-.43,"sit",true),on("wangfu",.77,"still")]),
    act("窗前梳妆","醒后写词",[on("su",-.43,"write",true),on("wangfu",.77,"gesture")],held("prop-book","su")),
  ],
  "li-qingzhao-jinshi":[
    act(null,"夫妇南迁",[on("li",-.48,"walk",true),on("zhao",.63,"walk")],held("prop-chest","zhao")),
    act("收藏的书画","书画散失",[on("li",-.34,"walk",true),on("zhao",.72,"walk")],held("prop-chest","zhao")),
  ],
  "emotion-hero-zong-ze":[
    act(null,"开封城破",[center("zong","watch")]),
    act("联络河北山寨","民兵会聚",[on("militia",-.88,"walk"),on("zong",.35,"gesture",true)]),
    act("上书，请回旧都","上书请回旧都",[on("zong",-.46,"write",true),on("emperor",.87,"watch")],pass("prop-memorial","zong","emperor")),
    act("临终三次","临终喊过河",[on("zong",-.35,"sit",true),on("militia",.74,"watch")]),
    act("车驾始终","车驾未回",[center("zong","sit")]),
  ],
  "return-yue-fei-withdrawal":[
    act(null,"郾城与颍昌",[on("song",-.82,"walk"),on("yue",.39,"watch",true)]),
    act("朝廷决定班师","班师诏令",[on("court",-.87,"gesture"),on("yue",.51,"watch",true)],pass("prop-order","court","yue")),
    act("有百姓拦路","百姓拦路哭诉",[on("song",-.94,"watch"),on("yue",.03,"watch",true),on("people",.92,"gesture")]),
    act("岳飞留下五天","等愿迁的百姓",[on("song",-.91,"walk"),on("yue",-.02,"watch",true),on("people",.91,"walk")]),
    act("次年宋金议和","班师之后",[center("yue","still")]),
  ],
  "emotion-treachery-qin-hui":[
    act(null,"岳飞被捕",[center("yue","still")]),
    act("何铸审问","何铸审问",[on("yue",-.50,"sit",true),on("he",.71,"gesture")],held("prop-order","he")),
  ],
  "emotion-hero-xin-qiji":[
    act(null,"渡江南归",[center("xin","sail")]),
    act("北方见闻","写入奏议",[on("xin",-.53,"write",true),on("court",.78,"watch")],pass("prop-memorial","xin","court")),
  ],
  "emotion-exp-lu-you":[
    act(null,"山阴写《示儿》",[center("lu","write")],held("prop-book","lu")),
    act("他嘱咐子孙","嘱咐子孙",[on("lu",-.46,"gesture",true),on("family",.77,"watch")],held("prop-book","lu")),
  ],
  "emotion-exp-diaoyucheng":[
    act(null,"合州迁治山城",[on("people",-.88,"walk"),on("wangJian",.40,"watch",true)]),
    act("王坚拒绝","拒绝招降",[on("wangJian",-.49,"gesture",true),on("song",.77,"watch")]),
    act("蒙哥亲自督战","山城内外",[on("wangJian",-.51,"watch",true),on("mongke",.81,"watch")]),
    act("钓鱼城成了孤城","孤城待援",[on("wangLi",-.42,"watch",true),on("people",.76,"still")]),
    act("王立开了城门","开城安顿军民",[on("wangLi",-.90,"gesture",true),on("lidehui",.04,"walk"),on("people",.91,"watch")]),
  ],
  "guard-medieval-yashan":[
    act(null,"临安降元",[]),
    act("沿海一路南行","护幼帝南行",[on("luXiufu",-.56,"sail",true),on("child",.64,"sail")]),
    act("战船连在一起","连船护幼帝",[on("zhang",-.86,"gesture",true),on("child",.01,"sail"),on("luXiufu",.89,"watch")],held("prop-lantern","child")),
    act("取水的路","取水路被断",[on("zhang",-.85,"watch"),on("child",.01,"sit"),on("luXiufu",.89,"gesture",true)],held("prop-jug","luXiufu")),
    act("背着幼帝投海","崖山海上",[on("luXiufu",.21,"depart",true),on("child",.67,"depart")]),
    act("没有留下名字","归入海声",[]),
  ],
  "emotion-v4-wen-tianxiang":[
    act(null,"大都柴市",[center("wen","still")]),
    act("元廷劝他","被囚时问还乡",[on("wen",-.51,"sit",true),on("envoy",.76,"gesture")]),
  ],
  "emotion-ed-huang-daopo":[
    act(null,"回到乌泥泾",[center("huang","walk")]),
    act("教乡中妇女","教乡人纺棉织花",[on("huang",-.57,"weave",true),on("weavers",.70,"weave")],held("prop-loom","huang")),
  ],
};

const colors={guard:"#954333",travel:"#376D68",writing:"#786044",life:"#566D40"};
const glyphs={guard:"守",travel:"行",writing:"文",life:"生"};
export const symbols=Object.freeze(Object.entries(glyphs).map(([kind,glyph])=>({kind,glyph,color:colors[kind]})));
const theme={
  guard:["guard-medieval-yang-ye","guard-medieval-chanzhou","emotion-exp-di-qing","emotion-ed-bazi-army","emotion-hero-zong-ze","emotion-treachery-qin-hui","emotion-fl-yu-jie","emotion-exp-diaoyucheng","guard-yuan-linan","guard-medieval-yashan","emotion-v4-wen-tianxiang","guard-yuan-anqing"],
  travel:["li-qingzhao-jinshi","return-yue-fei-withdrawal","emotion-hero-xin-qiji","emotion-v4-xie-fangde","emotion-middle-deng-letter"],
  writing:["emotion-v4-su-shi-wang-fu","su-shi-huangzhou-writing","emotion-v4-liang-zhu","emotion-v4-lu-you-shen-garden","emotion-exp-lu-you","emotion-v4-zheng-sixiao","emotion-v4-zhao-mengfu","emotion-v4-dou-e"],
  life:["emotion-ed-bi-sheng","emotion-middle-fan-estate","emotion-middle-zheng-refugees","emotion-ed-huang-daopo","civilian-yuan-wang-qingfu"],
};
const themes=new Map(Object.entries(theme).flatMap(([kind,ids])=>ids.map(id=>[id,kind])));
export function symbolFor(story) {
  const kind=themes.get(story.id);
  if(!kind) throw new Error("缺少故事地图标识："+story.id);
  return symbols.find(symbol=>symbol.kind===kind);
}

export function buildDirection(units,captions) {
  const byUnit=new Map();
  for(const unit of units) {
    const definition=directions[unit.key];
    if(!definition) continue;
    const spoken=captions.filter(c=>c.key===unit.key);
    byUnit.set(unit.key,definition.map((beat,index)=>{
      const previous=index?definition[index-1]:null;
      const cue=beat.cue&&spoken.find(line=>line.text.includes(beat.cue));
      if(beat.cue&&!cue) throw new Error("动作缺少原音频句子："+unit.key+" "+beat.cue);
      return {...beat,start:cue?.start??unit.start,previous};
    }));
  }
  for(const unit of units){
    const beats=byUnit.get(unit.key);
    beats?.forEach((beat,i)=>{beat.end=beats[i+1]?.start??unit.end;});
  }
  return byUnit;
}

export function stageAt(beats,time) {
  const index=beats.findIndex((beat,i)=>time>=beat.start && (i===beats.length-1||time<beats[i+1].start));
  const beat=beats[Math.max(0,index)];
  const elapsed=Math.max(0,time-beat.start);
  const enter=ease(elapsed/640);
  const prev=beat.previous?.actors||[];
  const crossing=clamp((elapsed-240)/Math.min(3300,beat.end-beat.start-240));
  const roles=beat.actors.map(row=>{
    const current=cast[row.person];
    const previous=prev.find(actor=>actor.person===row.person);
    const active=["walk","sail","write","gesture","weave","depart"].includes(row.pose);
    const cycle=Math.floor(elapsed/65)*.81;
    const amplitude=active?(row.pose==="sail"?1.7:row.pose==="walk"?2.5:0):0;
    const gesture=["walk","write","gesture","weave"].includes(row.pose)?Math.sin(cycle)*.075:0;
    const moving=row.pose==="walk"||row.pose==="sail";
    const shift=moving?(row.pose==="walk"?.54:.82):0;
    const heading=moving?(row.slot>.4?-1:1):0;
    const advance=heading*shift*(ease(crossing)-.63);
    const leaving=row.pose==="depart"?ease((elapsed-700)/1200):0;
    const slot=previous?previous.slot+(row.slot-previous.slot)*enter:row.slot;
    return {...current,slot:slot+advance+leaving*.15,lead:row.lead,pose:row.pose,active,heading,
      alpha:(previous?1:enter)*(1-leaving),bob:amplitude*Math.sin(cycle)*(1-leaving),
      wrist:gesture*enter,depth:(row.pose==="sit"?6:0)+leaving*15,
      ankles:row.pose==="walk"?Math.sin(cycle)*.12*(1-crossing):0,
      height:row.pose==="sit"?.84:1,fold:previous?1:enter};
  });
  return {title:beat.title,actors:roles,prop:beat.prop,
    handoff:ease((elapsed-350)/1200),elapsed};
}

export function deliveryState(units,index) {
  const previous=units.slice(0,index).flatMap(unit=>unit.stories||[]);
  const upcoming=units.slice(index+1).find(unit=>unit.stories?.length)?.stories[0]||null;
  const current=units[index].stories||[];
  return {previous,prior:previous.at(-1)||null,upcoming,current};
}
