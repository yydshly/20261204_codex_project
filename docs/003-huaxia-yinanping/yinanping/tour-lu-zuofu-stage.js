(() => {
  // All timings come from the spoken cues. The dock views explain the operations,
  // not the configuration of a particular ship, pier or warehouse.
  const cards={
    autumn:["paper","1938年秋 · 回到武汉","从汉口逆流向西","沿长江上溯到宜昌","upstream"],
    gateway:["paper","宜昌 · 三峡东口","下游的船，到了峡口","接下去得过险滩","rapids"],
    families:["paper","为什么都在西迁","工厂搬机器，学校迁走","一家人也在逃难","queue"],
    arrive:["paper","十月 · 武汉失守","下游一船船送来","人和机器都在等船","quay"],
    bottleneck:["paper","江路变窄 · 宜昌","能过滩的船不够","旅客和工厂设备积压","rapids"],
    store:["memory","张常武口述 · 民生职员","港口仓库已经装满","机器堆上沿江大道","quay"],
    beach:["memory","张常武口述 · 货物越堆越远","一路堆到郊外河滩","还得搬回水边装船","quay"],
    rapids:["paper","宜昌至重庆 · 川江","急流里还有险滩","行船得看水位","rapids"],
    shallow:["paper","枯水期将至 · 水位示意","水落下去，滩露出来","大轮船过不去了","rapids"],
    limit:["archive","据重庆市档案馆 · 抢运时限","趁大船还能过滩","得赶在枯水期前","days"],
    dispatch:["archive","谁来安排这趟抢运","民生公司总经理","卢作孚兼任交通部次长","list"],
    motto:["memory","民生公司宗旨 · 据重庆市档案馆"],
    companies:["paper","几家公司的船一起运","民生、招商局、三北","装船先后怎么定？","fleet"],
    clear:["paper","先把江边让出来","货往后挪，腾出通道","给抬机器的工人让路","quay"],
    list:["archive","按日调度 · 清单示意","按轻重缓急排顺序","货物、船只逐日配对","list"],
    up:["memory","卢作孚回忆 · 上水","逆流至少四天","从宜昌直达重庆","leg"],
    down:["memory","卢作孚回忆 · 下水","顺流至少两天","从重庆返回宜昌","leg"],
    six:["paper","还没算上装卸时间","往返至少六天","能不能早些回来？","leg"],
    direct:["paper","一 · 笨重设备","宜昌直达重庆","难装难卸，少搬一次","leg"],
    relay:["paper","二 · 轻一些的设备","先到万县，再换船","下一条船接着运到重庆","leg"],
    options:["paper","三 · 可以稍后续运的器材","先把货卸在峡江沿岸","各批货物可分别中转","ports"],
    badong:["paper","先看湖北这一边","往上游走，先有巴东","可以在这里卸货","ports"],
    ports:["paper","再看当时四川这一边","巫山、奉节也能卸货","各船按需挑选一处","ports"],
    shuttle:["paper","以巴东为例 · 船回宜昌","卸货后就能回头","腾出船来接下一趟","leg"],
    draft:["paper","按水情选船 · 浅滩","船底少沉进水里","水浅的地方也能行船","rapids"],
    power:["paper","按水情选船 · 急流","换马力大的船","顶着急流上行","rapids"],
    wood:["paper","轮船之外","木船也来帮忙","一起分担运输","wood"],
    shift:["paper","宜昌 · 昼夜接力","白天走船过滩","趁夜里装卸","night"],
    open:["paper","船员 · 进港前","舱盖已经打开","先把起重机的长臂举起","load"],
    carry:["paper","码头工人 · 合力搬运","一队人抬一件机器","随着号子一起走","carry"],
    barge:["paper","水上备货 · 驳船","货已在驳船上等着","大轮船一来就能接货","load"],
    alongside:["paper","拖船 · 靠拢","把驳船拉到轮船旁","两条船靠在一起","load"],
    lift:["paper","起重工 · 装舱示意","从驳船上吊起重件","移到轮船舱口，再落下","load"],
    lights:["memory","码头装卸记述","两岸的灯亮了一夜","船到就装，装完再走","night"],
    workers:["memory","张常武口述 · 空袭下的江边","船工和搬运工","有人受重伤，有人遇难","night"],
    waiting:["paper","一家人到了码头","轮到哪一家上船？","还要找个地方过夜","queue"],
    aid:["archive","民生公司 · 据重庆市档案馆","非常时期客运救济办法","购票和住宿都有安排","list"],
    tickets:["archive","买票 · 客运救济办法","先来的先买，票价下调","按到达次序购票","queue"],
    hotel:["archive","住宿 · 客运救济办法","增设水上旅馆","等船的旅客可以暂住","hotel"],
    children:["memory","卢国伦记述 · 一船孩子","开船前，卢作孚嘱托","请船长照看好孩子们","kids"],
    farewell:["memory","卢国伦记述 · 开船时","孩子们在船边鞠躬","又唱起了抗战歌曲","kids"],
    tally:["archive","据重庆市档案馆 · 从宜昌撤出","四十天后，分两笔看","一笔是人，一笔是物资","days"],
    departed:["archive","第一笔 · 当时滞留的待运人员","三万多人已运走","这里统计的是离开宜昌","total"],
    freight:["archive","第二笔 · 同一时间的物资","已运走三分之二","还有三分之一留在宜昌","total"],
    later:["archive","四十天后 · 继续抢运","剩余物资随后撤出","有些还要在上游转船","total"],
    lastNight:["memory","再跟一位亲历者走一程","民生公司职员和家属","水浅了，怎么上船？","night"],
    trainee:["memory","萧怀柱口述 · 船务处练习生","在宜昌等着撤离","上船时江水已经浅了","rapids"],
    steamer:["memory","萧怀柱口述 · 民风号","大船已经靠不了岸","停在江中，等人上来","board"],
    tender:["memory","从岸边到民风号 · 登船示意","先用小船分批接人","再登上江中的大船","board"],
    before:["memory","萧怀柱回想初到宜昌那晚","那时，码头灯火通明","从江上就看得见","night"],
    quiet:["memory","萧怀柱离开宜昌时","再回头，岸上黑了","他已经看不见灯光","night"],
    sail:["memory","只跟着萧怀柱这一趟走","民风号从宜昌开出","穿过三峡，向西入川","sail"],
    land:["memory","从宜昌到万县 · 这一次的船程","两天后，平安到万县","今天的重庆万州","leg"],
    province:["paper","把万县放回当时的地图","1938年，万县属四川","他们已经进了四川","sail"],
    shelter:["memory","萧怀柱口述 · 在万县等派工","他又遇到了空袭","人已撤出，战火还在","night"],
    workshop:["paper","后方 · 重庆周围和四川各地","运来的机器重新开工","供给军民所需","factory"],
    cases:["archive","另一批船货 · 据故宫博物院","故宫文物也经宜昌","这批文物在秋季前已抵渝","quay"],
    college:["paper","机器有了厂房，书有了去处","师生去哪儿上课？","回到学校迁移的起点","book"],
    next:["paper","下一篇 · 把时间拨回1937年","从北平再出发","三所大学，西南联大","book"],
  };
  function draw({panel,state,title,detail,svg,words,move}){
    const root=svg(panel,"g",{"aria-hidden":"true"});
    const ink="#213f3c",jade="#226657",paper="#fff8e6",blue="#407890",sand="#ad8651",red="#a04d34",light="#e5d1ad";
    let g=root;
    const rect=(x,y,width,height,fill,stroke="none",rx=1)=>svg(g,"rect",{x,y,width,height,fill,stroke,rx});
    const dot=(cx,cy,r,fill)=>svg(g,"circle",{cx,cy,r,fill});
    const line=(d,stroke=ink,w=1.6,fill="none",attrs={})=>svg(g,"path",{d,fill,stroke,"stroke-width":w,"stroke-linejoin":"round","stroke-linecap":"round",...attrs});
    const text=(x,y,msg,style="label")=>words(g,x,y,msg,"tour-lu-"+style);
    const run=(node,frames,duration=1300,delay=0)=>move(node,frames,{duration,delay,easing:"ease-in-out"});
    const slide=(node,dx,dy=0,ms,delay)=>run(node,[{transform:"translate("+dx+"px,"+dy+"px)"},{transform:"translate(0,0)"}],ms,delay);
    // Fixed positions and cue-relative movements live on separate SVG groups.
    function group(x,y,s,draw){
      const parent=g;
      const layer=svg(g,"g",{transform:"translate("+x+" "+y+") scale("+s+")"});
      g=svg(layer,"g");
      const node=g;
      draw();g=parent;
      return node;
    }
    function crate(x,y,size=16){
      return group(x,y,size/16,()=>{
        rect(0,0,16,14,"#dcb47d","#7c5030");
        line("M2 2L14 12M14 2L2 12","#97653d",1.1);
      });
    }
    function human(x,y,coat=ink,size=1,bow=false){
      return group(x,y,size,()=>{
        line("M-2 -8L-3 0M2 -8L3 0",ink,2.3);
        const torso=group(0,-7,1,()=>{
          dot(0,-14,3.5,coat);line("M-5 0L-3 -9H3L5 0Z",coat,1,coat);
        });
        if (bow) run(torso,[{transform:"rotate(0deg)"},{transform:"rotate(42deg)"},{transform:"rotate(0deg)"}],1800);
      });
    }
    function ship(x,y,scale,lit=false,children=false){
      return group(x,y,scale,()=>{
        rect(-23,-19,48,10,paper,ink);rect(-16,-27,34,8,paper,ink);
        line("M-12 -27V-38H-5V-27",ink,1.4,red);
        line("M-13 -38H-4M-19 -27H21M-25 -19H28",ink,2.6);
        for(let i=0;i<7;i++)rect(-20+i*6.5,-16,4,4,lit?"#e0a236":blue);
        for(let i=0;i<4;i++)rect(-13+i*8,-25,5,4,lit?"#e0a236":jade);
        if(children)for(let i=0;i<4;i++)human(-27+i*18,-9,i%2?red:jade,.85,state==="farewell");
        line("M-38 -10H34L29 -1H-30Z",ink,1,ink);
        line("M-29 -2H29",red,2.6);
      });
    }
    function water(dark=false){
      const c=dark?"#759b9f":blue;
      rect(14,109,111,21,dark?"#214151":"#d3e5df");
      line("M14 109H125",c,2);
      slide(line("M21 116q9 -3 18 0t18 0 M76 116q9 -3 18 0t18 0 M44 123q9 -3 18 0t18 0",c,1),7,0,2000);
    }
    function shore(dark=false,lit=true){
      line("M88 107V80L108 65L124 76V108Z",dark?ink:sand,1.3,dark?"#385459":light);
      for(const x of [95,105,115])rect(x,83,5,8,lit?"#f5c76d":ink);
      rect(81,96,44,13,dark?ink:"#896449");
      line("M82 96H124",lit?"#f9cb73":ink,2.3);
    }
    const motif=cards[state][4];
    if(state==="motto"){
      const q=title+detail;
      rect(15,45,310,89,paper,light);line("M27 88H310M27 125H310",light,1);
      text(49,78,q.slice(0,10),"quote");text(49,117,q.slice(10),"quote");
      run(g.lastElementChild,[{opacity:0},{opacity:1}],560,1450);
      return;
    }
    line("M137 48V132","#c9b48e",1);
    switch(motif){
      case "leg": {
        const back=state==="down"||state==="shuttle", relay=state==="relay";
        const start=state==="shuttle"?"巴东":state==="land"?"万县":"重庆";
        text(30,68,start);text(109,68,"宜昌");
        line("M28 88H110",light,5);
        const path=back?"M32 88H105l-6 -5m6 5l-6 5":"M107 88H33l6 -5m-6 5l6 5";
        const mark=line(path,back?red:jade,2.4,"none",{pathLength:100,"stroke-dasharray":"100"});
        run(mark,[{strokeDashoffset:"100"},{strokeDashoffset:"0"}],1250);
        for(const x of [26,114])dot(x,88,4,ink);
        if(relay){dot(70,88,7,paper);dot(70,88,4,red);text(70,112,"万县换船");}
        else if(state==="six"){
          line("M31 104H108l-5 -4m5 4l-5 4",red,2);text(70,126,"4 天 ＋ 2 天");
        } else text(70,116,back?"顺流回航":"逆流向西");
        break;
      }
      case "ports":
        line("M19 110Q32 78 60 86T122 73",blue,5);
        [["奉节",32,92,73],["巫山",68,88,115],["巴东",105,85,65]].forEach(([name,x,y,ty],i)=>{
          dot(x,y,5,paper);dot(x,y,3.7,(state==="badong"&&i===2)||(state==="ports"&&i<2)?red:ink);text(x,ty,name);
        });break;
      case "rapids":{
        const fall=state==="shallow"||state==="trainee";
        line("M15 114V94L29 51L46 75L54 59L70 98L97 55L107 83L124 70V115Z","#abb6a0",1,"#ced1b5");
        water();
        const layer=group(0,0,1,()=>{
          rect(14,95,111,17,"#a0c6cc");
          line("M14 95H125",blue,2);
          slide(ship(66,94,.76),16,0,1800);
        });
        if(fall)run(layer,[{transform:"translateY(-8px)"},{transform:"translateY(13px)"}],1450);
        line("M15 114L27 99L41 112L52 105L63 115M86 115L95 103L103 109L113 94L124 114","#957a56",1.3,"#bfab80");
        break;
      }
      case "quay": {
        water();line("M18 73L46 54L76 72Z",ink,1.6,jade);rect(20,73,54,33,paper,ink);rect(28,78,39,26,ink);
        for(let i=0;i<4;i++)crate(30+i%2*18,89-Math.floor(i/2)*11,14);
        const heap=group(0,0,1,()=>{
          for(let i=0;i<5;i++)crate(76+i%3*14,92-Math.floor(i/3)*12,14);
        });
        if(state==="clear")run(heap,[{transform:"translateX(0)"},{transform:"translateX(-31px)"}]);
        if(state==="beach")for(let i=0;i<3;i++)slide(crate(60+i*16,109),0,-10,550,150*i);
        if(state==="arrive")slide(ship(83,119,.75),14);
        break;
      }
      case "days":
        rect(26,56,87,65,paper,sand);rect(26,55,87,14,red);
        line("M44 51V62M95 51V62",ink,3);text(70,102,state==="limit"?"40余天":"40天","count");break;
      case "list":
        rect(32,55,78,66,light,sand);rect(27,49,78,66,paper,sand);rect(34,58,39,5,red);
        for(let i=0;i<3;i++){
          const y=74+i*15;line("M36 "+y+"h42",sand);
          run(line("M83 "+y+"l4 4l9 -10",jade,2.5),[{opacity:0},{opacity:1}],450,i*250);
        }break;
      case "total":{
        const people=state==="departed";
        text(70,81,people?"3万多人":state==="freight"?"2 / 3":"全部","count");
        if(people){
          for(let i=0;i<5;i++)slide(human(31+i*19,115,i%2?jade:ink),9,0,650,i*110);
        } else for(let i=0;i<3;i++)rect(21+i*33,97,30,15,i===2&&state==="freight"?light:jade,sand);
        break;
      }
      case "load":{
        water();ship(45,109,.78);
        line("M60 91V51L102 58L60 65M62 61L79 54",ink,2.1);
        const barge=group(0,0,1,()=>{
          line("M79 100H124L120 108H85Z",ink,1,red);
          if(state!=="lift")crate(93,85);
        });
        if(state==="alongside")slide(barge,12,0,1080);
        if(state==="open"){barge.remove();line("M98 58V76L102 72",ink,1.4);}
        if(state==="lift"){
          const rope=line("M101 58V86",ink,1.3);
          const load=crate(93,85);
          const travel=[{transform:"translate(0,0)"},{transform:"translate(0,-18px)"},{transform:"translate(-35px,-18px)"},{transform:"translate(-35px,4px)"}];
          run(load,travel,2030);
          rope.style.transformOrigin="101px 58px";
          run(rope,travel.map(({transform},i)=>({transform:"translateX("+(i>1?-35:0)+"px) scaleY("+[1,.36,.36,1.14][i]+")"})),2030);
        }
        break;
      }
      case "carry":{
        water();
        const team=group(0,0,1,()=>{
          for(const x of [25,43,84,102])human(x,108,x===43?red:ink,1.55);
          line("M19 83H113",sand,3);line("M56 83V91M73 83V91",ink,1.3);crate(54,87,22);
        });
        slide(team,9,0,1720);break;
      }
      case "queue":
        line("M17 112H121",sand,3);
        for(let i=0;i<4;i++)slide(human(32+i*24,110,[ink,red,jade,ink][i],i===1?1.34:2),7,0,950,i*125);
        if(state==="tickets"){
          rect(42,53,57,24,paper,red);line("M55 53V77",red,1,"none",{"stroke-dasharray":"2 3"});
          line("M61 61H91M61 68H82",sand,2);
        }break;
      case "night":case "board":{
        rect(14,48,111,80,"#243c49");
        water(true);
        const dark=state==="quiet"||state==="workers"||state==="shelter";
        shore(true,!dark);
        if(!dark)for(const x of [89,99,110,119])line("M"+x+" 113l-4 5m0 4h4","#deb466",2);
        const boat=ship(44,109,.75,!dark);
        if(state==="tender"){
          const launch=group(0,0,1,()=>{
            for(const x of [51,60,69])human(x,114,paper,.62);
            line("M42 114H77L70 120H49Z",paper,1,red);
          });
          slide(launch,41,0,1740);
        }
        if(state==="quiet")slide(boat,26,0,2150);
        break;
      }
      case "wood":
        water();line("M21 93Q69 105 116 93L102 107H36Z",ink,2,sand);
        human(90,95,ink,1.45);line("M81 75L108 115",ink,2.5);
        for(let i=0;i<2;i++)crate(38+i*18,83);break;
      case "fleet":case "upstream":case "hotel":case "kids":case "sail":
        if(motif==="fleet"){ship(41,76,.53);ship(94,80,.56);}
        if(motif==="sail"||motif==="upstream"){
          line("M15 97L37 61L51 82L63 53L97 103L112 77L124 90V110H15Z","#a5b5a0",1.4,"#c5d4bd");
        }
        water();slide(ship(61,109,motif==="fleet"?.79:1.16,motif==="hotel",motif==="kids"),motif==="hotel"?0:21,0,2060);break;
      case "factory":
        line("M20 117V56H32V89L57 71V88L85 71V88L112 71V117Z",ink,1.6,jade);
        for(let i=0;i<4;i++)rect(30+i*21,98,12,10,paper);
        slide(crate(92,99,26),15);break;
      case "book":
        line("M19 59Q45 55 70 66Q95 55 121 59V115Q96 110 70 122Q44 110 19 115ZM70 66V122",jade,1.8,paper);
        for(let i=0;i<4;i++)line("M28 "+(70+i*10)+"l31 4m21 0l30 -4",sand);
        break;
    }
    text(146,79,title,"title");
    text(146,106,detail,"body");
    run(g.lastElementChild,[{opacity:0},{opacity:1}],420);
  }
  window.tourLuZuofuStage={cards,draw};
})();
