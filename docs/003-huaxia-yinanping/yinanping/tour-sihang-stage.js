(() => {
  "use strict";

  const states={
    rear:["archive","1937年10月26日 · 大场失守","主力撤向沪西，仓库留下一个营",["中国军队主力：向西撤","第一营：留守掩护"]],
    banks:["archive","苏州河两岸 · 方位示意","一河之隔，处境已经不同",["北岸：四行仓库","南岸：公共租界一侧"]],
    hold:["archive","10月27日清晨 · 苏州河北岸","谢晋元、杨瑞符指挥守军",["楼内：各连排设防","河对岸：有人观望"]],
    count:["archive","进驻实数与对外称号","「八百壮士」从这里传开",["纪念馆记载：420余人进仓","对外称号：八百壮士"]],
    aid:["archive","苏州河南岸 · 市民与商会","有人传消息，有人筹慰劳品",["观望市民：向守军报信","商会等：募集慰劳品"]],
    scout:["paper","女童军队员 · 旧照","杨惠敏送旗，进仓路线有异说","sihang-yang-huimin.webp"],
    dispatch:["paper","1937年 · 四行仓库旧照","一面旗与被看见的仓库","sihang-warehouse-1937.webp"],
    disarmed:["archive","1937年10月31日 · 进入租界后","休整之后，武器被当局收缴",["原计划：借道继续抗战","结果：缴械并被关押"]],
    camp:["archive","由跑马总会继续向西","胶州路的兵营成了孤军营",["当时：新加坡路口","今天：余姚路321弄"]],
    work:["archive","上海市民援助 · 孤军营生产","营内搭房，也做肥皂和毛巾",["市民捐建材","官兵自己搭住处"]],
    death:["memory","1941年4月24日 · 孤军营","谢晋元在营中遇刺身亡",["遇害处：胶州路孤军营","大部分官兵仍被羁押"]],
    letters:["paper","1946年 · 四行孤军来函","战后还有人在海外等船",["朱云等人写信","请求协助返回中国"]],
    survivor:["memory","杨养正 · 四行守军少尉排长","在仓库受伤，后来在重庆生活",["上海：失去左眼","重庆：后来安家的地方"]],
    westWall:["paper","旧照与今天的纪念馆","西墙留有战损，旧址成为纪念馆","sihang-warehouse-1937.webp"],
    album:["archive","下一篇 · 南京","学徒私下留存照片",["罗瑾：多印照片","后来：吴旋保存并呈交"]],
  };
  const cards=Object.fromEntries(Object.entries(states).map(([id,[kind,tag,title]])=>[id,[kind,tag,title,""]]));

  function draw({panel,state,title,svg,path,words,move}){
    const layer=svg(panel,"g",{"aria-hidden":"true"});
    const text=(parent,x,y,value,style="note")=>words(parent,x,y,value,"tour-sihang-stage-"+style);
    const reveal=(node,delay=0)=>move(node,[{opacity:.15,translate:"0 3px"},{opacity:1,translate:"0 0"}],
      {duration:440,delay,easing:"ease-out"});
    const detail=states[state][3];
    text(layer,17,54,title,"title");
    if (typeof detail==="string") {
      svg(layer,"rect",{x:17,y:64,width:303,height:81,rx:4,class:"tour-sihang-stage-paper"});
      reveal(svg(layer,"image",{x:19,y:66,width:299,height:77,href:"assets/tour/sources/"+detail}));
      return;
    }
    if (state==="banks" || state==="hold"){
      svg(layer,"rect",{x:17,y:63,width:303,height:76,rx:4,class:"tour-sihang-stage-paper"});
      path(layer,"M18 106C78 104 95 119 143 110S210 94 319 103","tour-sihang-stage-water");
      path(layer,"M117 91L121 126","tour-sihang-stage-bridge");
      svg(layer,"rect",{x:53,y:79,width:27,height:14,rx:1,class:"tour-sihang-stage-fort"});
      text(layer,92,83,detail[0]);
      text(layer,133,129,detail[1]);
      text(layer,223,104,"苏州河","river");
      reveal(layer);
      return;
    }
    detail.forEach((value,index)=>{
      const x=17+154*index;
      const chip=svg(layer,"g",{"data-sihang-note":value});
      svg(chip,"rect",{x,y:65,width:149,height:44,rx:4,class:"tour-sihang-stage-paper"});
      text(chip,x+7,92,value);
      reveal(chip,index*140);
    });
  }

  window.tourSihangStage={cards,draw};
})();
