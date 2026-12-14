(() => {
  "use strict";
  const cards={
    regent:["paper","1645年 · 天台迎请","鲁王朱以海","到了绍兴，代行朝政"],
    orders:["archive","绍兴 · 鲁王监国","张煌言掌管文书","为鲁王起草命令"],
    grain:["paper","钱塘江防 · 筹粮","浙东几郡拿田赋供粮","守江需要兵，也需要粮"],
    villagers:["paper","上虞一带 · 平冈山寨","管束士卒","约束队伍侵扰乡里"],
    command:["paper","舟山失守以后","张名振  →  张煌言","接领海上旧部"],
    rear:["paper","1659年 · 两支船队","张部溯江到芜湖","粮运与接应还靠下游"],
    blocked:["paper","芜湖 · 下游撤路受阻","清军船只封截","上游的张部无法顺江东出"],
    land:["paper","铜陵、无为州一带","焚舟上岸","具体弃船处不详"],
    scattered:["memory","上岸以后","原船队走散","多数人的去向没有记下"],
    shelter:["archive","《北征得失纪略》· 高河埠","金、徐两人","认出张煌言，帮他藏身"],
    house:["archive","《北征得失纪略》· 村野","何姓人家","让他暂避，后有人陪他出江"],
    riceBoat:["archive","《北征得失纪略》· 渡江","金、徐另买运稻船","由江北渡到南岸"],
    restStop:["archive","《北征得失纪略》· 休宁","投宿徐家亲戚处","歇脚后沿水路进浙江"],
    regroup:["paper","回到浙东海边","招回旧部","郑成功也拨给他兵员"],
    dike:["paper","沿海驻地 · 筹粮","筑塘挡潮，开田种粮","堤塘、农田与海面示意"],
    relocate:["paper","1661年起 · 迁界","部分沿海居民迁往内地","各家迁到何处不详"],
    supplies:["paper","迁界以后 · 海岛供给","岸上的接济断开","张部改靠屯田自给"],
    losses:["memory","1662年 · 援手渐少","永历帝、郑成功、鲁王去世","鲁王最后在金门"],
    ports:["paper","1663年 · 闽南沿海","厦门失守","近海各部渐散"],
    disband:["paper","1664年夏 · 浙东外海","张煌言遣散旧部","跟随他归隐的人很少"],
    letter:["archive","张煌言《与赵总督书》","散兵者，悯遗民之涂炭","归隐者，念先世之暴荒"],
    hermit:["archive","张煌言《采薇吟》","收有《入山》","保留了归隐时写下的诗"],
    capture:["memory","《清史稿》· 搜索悬岙","清方从旧部打听下落","夜里登岛捕人"],
    disputed:["archive","悬岙地望 · 地方志异说","南田、悬山、桃花","地图只标浙东外海一带"],
    escaped:["archive","全祖望所撰碑文","幕客王居敬设法脱身","后来出了家"],
    hometownPoem:["archive","张煌言《被执归故里》","有腼此面目","难为父老言"],
    refusal:["archive","张煌言《与赵总督书》","信中举文天祥、谢枋得","未接受劝降"],
    family:["paper","张煌言亲属 · 传记与年谱","妻董氏、子张万祺","被拘押，后来的细节有异载"],
    companions:["archive","《清史稿》· 张煌言传","罗纶、叶金、王发、汤冠玉","史传记录的同难者"],
    graveNames:["memory","杭州文保记录 · 墓名","罗子木；杨冠玉及舟子","侍者姓氏与史传不同"],
    westLakePoem:["archive","张煌言《忆西湖》","高坟武穆连忠肃","添得新坟一座无？"],
    tombs:["memory","西湖南屏山 · 今日寻迹","张煌言及从者墓群","张煌言墓与两座陪葬墓"],
    repair:["memory","南屏山 · 墓道","吴乾阳修复墓道","山间留下可供祭扫的路"],
    inscription:["archive","全祖望所撰","张公神道碑铭","记张煌言，也记随行的人"],
    memorial:["paper","南屏山 · 后来的祭扫","钱广伯等人筹祭田","让祭扫有持续的供给"],
    restored:["memory","杭州文保 · 今日寻迹","近代墓群重修","三座墓留在南屏山"],
    volumes:["archive","张煌言留下的文字","纪事、诗与书信","后来的编者收入《张苍水集》"],
  };

  function draw({panel,state,title,detail,svg,path,words,move}){
    const layer=svg(panel,"g",{"aria-hidden":"true"});
    const ink=(d,style="ink")=>path(layer,d,"tour-ql-"+style);
    const label=(x,y,text,style="label")=>words(layer,x,y,text,"tour-ql-"+style);
    const rect=(x,y,width,height,style="paper")=>svg(layer,"rect",{x,y,width,height,rx:4,class:"tour-ql-"+style});
    const reveal=(node,duration=740)=>move(node,[{opacity:.12},{opacity:1}],{duration,easing:"ease-out"});
    const slide=(node,x,y)=>move(node,[{transform:`translate(${x}px,${y}px)`,opacity:.2},
      {transform:"translate(0,0)",opacity:1}],{duration:1180,easing:"ease-out"});
    const pin=(cx,cy,style="warm")=>reveal(svg(layer,"circle",{cx,cy,r:5,class:"tour-ql-"+style}));
    function trace(d,style="ink"){
      const line=ink(d,style);
      line.setAttribute("pathLength","1");
      move(line,[{strokeDasharray:"1 1",strokeDashoffset:1},{strokeDasharray:"1 1",strokeDashoffset:0}],
        {duration:1100,easing:"ease-out"});
    }
    function page(x,y){
      ink(`M${x} ${y}h48v63h-48zm7 1v61`,"paper");
      trace(`M${x+14} ${y+16}h23m-23 11h23m-23 11h19m-19 11h21`);
    }
    function boat(x,y){
      const base=ink(`M${x} ${y}h69l-14 14H${x+12}z`,"sand");
      slide(base,-12,-4);
      trace(`M${x-2} ${y+22}q12-5 24 0t24 0t24 0`,"arrow");
    }
    if(state==="westLakePoem"||state==="hometownPoem"||state==="letter"){
      reveal(rect(18,49,304,80,"paper"));
      trace("M33 91H307","seam");
      label(170,78,title,"heading");
      label(170,116,detail,"heading");
      return;
    }
    if(state==="disputed"){
      for(const [x,name] of [[15,"南田"],[121,"悬山"],[227,"桃花"]]){
        reveal(rect(x,56,97,39,"water"));
        label(x+48,80,name,"heading");
      }
      label(170,125,"取浙东外海约位 · 不画隐居屋址");
      return;
    }
    if(state==="graveNames"||state==="tombs"){
      const names=[["罗子木（罗纶）","西侧从者墓"],["张煌言","主墓"],["杨冠玉及舟子","东侧从者墓"]];
      for(const [index,[name,caption]] of names.entries()){
        const x=9+index*108;
        reveal(rect(x,58,104,64,index===1?"warm":"sand"),650+index*170);
        label(x+52,82,name);
        label(x+52,106,caption);
      }
      return;
    }
    if(state==="dike"){
      rect(18,51,100,78,"water");
      ink("M20 54h49l-8 23 14 27-8 24H20z","sand");
      trace("M67 54 57 77l15 26-8 25","arrow");
      trace("M26 68h24m-24 16h22m-22 15h31m-31 16h25M89 73h22m-20 24h19m-26 16h22","seam");
    }else if(["riceBoat","rear","blocked","land","ports"].includes(state)){
      boat(28,95);
      if(state==="riceBoat"){
        slide(ink("M48 95q-6-9 2-16l-2-6h10l-3 6q8 7 2 16zm15 0q-6-10 2-16l-2-5h10l-3 5q8 8 2 16z","warm"),-12,-4);
      }else if(state==="blocked"){
        trace("M103 66v38m11-36v35","arrow");
      }else if(state==="land"){
        trace("M97 91 117 72m-7 0h7v8","arrow");
      }
    }else if(["shelter","house","restStop","capture","villagers"].includes(state)){
      ink("M24 89l42-28 43 28H24zm10 0h65v35H34z","sand");
      trace("M65 102h15v22m-35-23h9v11h-9z");
      if(state==="capture") slide(ink("M86 120a27 27 0 0 0 23-34q-3 29-23 34z","water"),8,-13);
      else pin(77,112);
    }else if(["scattered","regroup","relocate","disband","supplies"].includes(state)){
      pin(35,72); pin(35,110); pin(108,91,"water");
      trace("M43 74 69 89m-26 18 26-16","seam");
      if(state==="supplies")trace("M74 91h10m8 0h8","arrow");
      else trace(state==="regroup"?"M71 91h29m-6-4 6 4-6 4":"M100 91H71m7-4-7 4 7 4","arrow");
    }else if(state==="restored"||state==="repair"||state==="inscription"){
      ink("M26 122h84v-8H26zm22-8V63l20-8 20 8v51z","sand");
      trace("M68 68v34m-9-27v25m18-25v25","seam");
    }else if(state==="grain"||state==="memorial"){
      rect(21,57,89,69,"sand");
      trace("M37 62v59m20-59v59m21-59v59m16-59v59M26 77h79m-79 19h79m-79 17h79","seam");
    }else{
      page(38,57);
      if(state==="volumes")page(61,65);
    }
    label(226,82,title,title.length>12?"label":"heading");
    label(226,116,detail);
  }

  window.tourZhangHuangyanStage={cards,draw};
})();
