(() => {
  "use strict";
  const cards={
    stoneTitle:["paper","西山故事 · 两个书名","《石头记》","后来通行书名《红楼梦》"],
    weaving:["archive","清宫档案 · 江宁织造","曹家数代任织造","雍正六年，曹頫一家返京"],
    duncheng:["archive","敦诚《四松堂集》","《寄怀曹雪芹》","劝旧友在村里著书"],
    yellowLeaves:["archive","敦诚《寄怀曹雪芹》","不如著书黄叶村","诗里有村名，具体地望未定"],
    dunmin:["archive","敦敏《赠芹圃》","诗人芹圃","敦敏在诗中写曹雪芹"],
    painting:["archive","敦敏《赠芹圃》","卖画钱来付酒家","友人诗中的生活片段"],
    archive:["archive","清宫档案 · 史实","曹家被抄，从江宁返京","查档案，可知曹家经历"],
    fiction:["memory","《石头记》· 小说第一回","故事从一块石头写起","这一幕在书页里"],
    storyPeople:["memory","《石头记》· 小说人物","贾宝玉、林黛玉","第三回写林黛玉到荣国府"],
    evidence:["paper","档案与小说","曹家 · 史料中","贾府 · 小说中"],
    copy:["paper","抄本传阅","借本 → 誊抄","不同本子留下不同字句"],
    jiaxu:["archive","甲戌本 · 书中题记","1754年","现存十六回"],
    quote:["archive","甲戌本 · 卷首题句",undefined,""],
    gengchen:["archive","庚辰本 · 总目题记","1760年","现存七十八回"],
    margins:["archive","批语写在不同位置","正文、夹批、眉批","夹批在行间，眉批在上方"],
    mourning:["archive","敦诚 · 挽诗","友人写下离别","研究者另对读邀约诗与批语"],
    death:["paper","曹雪芹 · 卒年待考","挽诗、邀约诗、抄本批语","不同研究对此有异说"],
    jiachen:["archive","甲辰本 · 梦觉主人序","1784年 · 序文落款","八十回抄本题《红楼梦》"],
    beforePrint:["paper","从手抄到印行","《红楼梦》已是抄本书名","120回印本尚未问世"],
    collect:["archive","程伟元在序中交代","历年搜求抄本和残稿","原稿来历仍有待考"],
    types:["paper","木活字排印 · 示意","把单字排成一页","刷印后可得到多份书页"],
    chengjia:["archive","1791年 · 萃文书屋","程甲本","《新镌全部绣像红楼梦》"],
    chengyi:["archive","1792年 · 萃文书屋","程乙本","再校后排印，仍为120回"],
    chapter67:["archive","程、高《红楼梦引言》","第六十七回","有的抄本缺回，有的正文不同"],
    fromEditors:["archive","程、高《红楼梦引言》","后四十回来自历年所得","他们说曾修辑前后衔接"],
    gaoe:["paper","后四十回 · 一种推断","有研究认为高鹗续写","可能参照旧稿或提纲"],
    otherDraft:["paper","后四十回 · 另一种推断","续稿可能已先流传","程伟元、高鹗搜集整理"],
    byline:["archive","人民文学出版社校注本","前80回 · 曹雪芹著","后40回 · 无名氏续"],
    readTogether:["archive","今天的藏本","甲戌本 · 上海博物馆","庚辰本 · 北京大学图书馆"],
    museum:["memory","北京国家植物园","原正白旗39号院","纪念馆在此 · 故居归属有争议"],
  };
  const editions=[
    ["jiaxu","甲戌本","1754"],
    ["gengchen","庚辰本","1760"],
    ["jiachen","甲辰本","1784"],
    ["chengjia","程甲本","1791"],
    ["chengyi","程乙本","1792"],
  ];

  function draw({panel,state,title,detail,svg,path,words,move}){
    const layer=svg(panel,"g",{"aria-hidden":"true"});
    const ink=(d,style="ink")=>path(layer,d,"tour-ql-"+style);
    const label=(x,y,text,style="label")=>words(layer,x,y,text,"tour-ql-"+style);
    const box=(x,y,width,height,style="paper")=>svg(layer,"rect",{x,y,width,height,rx:3,class:"tour-ql-"+style});
    const rise=(node,duration=840,x=0,y=6)=>move(node,[{opacity:.18,transform:`translate(${x}px,${y}px)`},
      {opacity:1,transform:"translate(0,0)"}],{duration,easing:"ease-out"});
    function trace(d,style="ink"){
      const line=ink(d,style);
      line.setAttribute("pathLength","1");
      move(line,[{strokeDasharray:"1 1",strokeDashoffset:1},{strokeDasharray:"1 1",strokeDashoffset:0}],{duration:1050,easing:"ease-out"});
    }
    function volume(x,y,style="sand"){
      rise(box(x,y,52,65,style));
      trace(`M${x+8} ${y}v65m10-49h22m-22 11h22m-22 10h18m-18 11h20`,"seam");
    }
    if(editions.some(([key])=>key===state)){
      label(170,68,detail,"heading");
      ink("M36 96H304","seam");
      for(const [index,[key,name,year]] of editions.entries()){
        const x=36+index*67;
        const current=key===state;
        if(current)rise(box(x-29,81,58,55,"sand"));
        svg(layer,"circle",{cx:x,cy:96,r:current?5:3,class:"tour-ql-"+(current?"warm":"ink")});
        label(x,115,name,current?"heading":"label");
        label(x,132,year);
      }
      return;
    }
    if(state==="evidence"){
      rise(box(16,53,145,71,"sand"));
      rise(box(179,53,145,71,"water"),1080);
      label(88,95,title,"heading");
      label(251,95,detail,"heading");
      return;
    }
    if(state==="quote"){
      rise(box(21,51,298,78,"sand"));
      label(170,99,title,"heading");
      return;
    }
    if(state==="byline"){
      rise(box(23,50,294,87,"sand"));
      label(170,73,title,"heading");
      label(170,100,detail,"heading");
      label(170,124,"程伟元、高鹗整理");
      return;
    }
    if(state==="chapter67"){
      rise(box(16,52,145,62,"sand"));
      rise(box(179,52,145,62,"water"),1000);
      label(88,77,"有的抄本有此回","heading");
      label(251,77,"有的抄本缺此回","heading");
      label(88,99,"同题也可能异文");
      label(251,99,"各本须逐页对照");
      label(170,135,"例子 · 第六十七回");
      return;
    }
    if(state==="types"){
      const characters=["木","活","字","排","印","书"];
      for(const [i,value] of characters.entries()){
        const x=21+i%3*28, y=56+Math.floor(i/3)*30;
        const stamp=svg(layer,"g",{});
        svg(stamp,"rect",{x,y,width:23,height:26,rx:2,class:"tour-ql-warm"});
        words(stamp,x+11.5,y+18,value,"tour-ql-label");
        rise(stamp,390+i*108,-10,14);
      }
      trace("M19 122h83","seam");
    }else if(state==="margins"){
      rise(box(15,52,113,81,"paper"));
      trace("M34 75v49m16-49v49m16-49v49m30-49v49m16-49v49");
      trace("M27 65h55M76 84v31m8-24v23","arrow");
    }else if(state==="fiction"||state==="storyPeople"){
      ink("M22 121q9-12 28-10l-8-12 8-15 17-7 9-24 15 5 6 23 15 9 3 31z","sand");
      trace("M55 107l13-16 11-6m-17 19 17 4 11-13","seam");
    }else if(state==="painting"){
      ink("M18 120q30-17 44-49l14 16 11-9 28 42z","water");
      trace("M43 117 61 89l14 12 10-6 20 21","seam");
    }else if(state==="museum"){
      ink("M19 83l48-26 52 26H19zm13 1h74v42H32zm25 15h25v27H57z","sand");
      trace("M25 126h88");
    }else if(state==="copy"||state==="collect"||state==="readTogether"){
      volume(20,53,"water");
      volume(61,65);
    }else{
      volume(41,57);
    }
    label(226,82,title,title.length>11?"label":"heading");
    label(226,116,detail);
  }

  window.tourCaoXueqinStage={cards,draw};
})();
