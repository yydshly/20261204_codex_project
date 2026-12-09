import {tangPoetArt} from "./character-art.mjs";
import {arrow,callout,character,episode,focus,link,original,place,say} from "./pre-qin-episode-tools.mjs";

export const liuLiuId = "emotion-early-liu-liu-farewell";
export const liuLiuTitle = "柳宗元与刘禹锡 · 衡阳两次经过";

const tang = ["《新唐书》卷一六八 · 王叔文、刘禹锡、柳宗元传","https://zh.wikisource.org/zh-hans/新唐書/卷168"];
const history = ["《资治通鉴》卷二三九 · 召还、外任与裴度陈情","https://zh.wikisource.org/wiki/資治通鑑/卷239"];
const epitaph = ["韩愈《柳子厚墓志铭》 · 换任准备、柳州施政与归葬","https://zh.wikisource.org/zh-hans/柳子厚墓誌銘"];
const life = ["刘禹锡《子刘子自传》 · 卢氏、回京与连州","https://zh.wikisource.org/wiki/子劉子自傳"];
const parting = ["柳宗元《衡阳与梦得分路赠别》","https://zh.wikisource.org/wiki/衡陽與夢得分路贈別"];
const memorial = ["刘禹锡《祭柳员外文》 · 衡阳接到讣书与遗书","https://zh.wikisource.org/zh-hans/祭柳員外文"];
const collection = ["刘禹锡《唐故柳州刺史柳君集》 · 答应整理遗稿","https://www.shidianguji.com/zh/book/SBCK149/chapter/SBCK149_488"];
const printed = ["户崎哲彦《南宋永州刊〈唐柳先生文集〉三三卷本初考》","https://ir.lib.shimane-u.ac.jp/files/public/3/35363/20170425034151515441/a007039002.pdf#page=3"];
const boz = ["《元和郡县图志》卷三十 · 黔中播州","https://zh.wikisource.org/zh-hans/元和郡縣圖志/卷30#播州"];
const geography = ["《旧唐书》卷四十 · 衡州、朗州、永州、连州与柳州","https://zh.wikisource.org/zh-hans/舊唐書/卷40"];
const shrine = ["柳州博物馆 · 柳侯祠、罗池和历代碑刻","https://www.lzbwg.org.cn/home/index/dynamicdetail.html?id=34"];
const stone = ["韩愈《柳州罗池庙碑》 · 柳州立庙与请文","https://zh.wikisource.org/wiki/柳州羅池廟碑"];
const shazhou = ["《资治通鉴》卷二四九 · 沙州使者及张议潮","https://zh.wikisource.org/wiki/資治通鑑/卷249"];

const loc = (name,...args) => ({...place(name,...args),mapName:name.split(" · ",1)[0]});
const places = {
  changan:loc("长安 · 唐都，今西安",[108.94,34.26],history,"两人同在唐廷任职。815年返京后，又由朝廷外派。","right"),
  langzhou:loc("朗州 · 今湖南常德",[111.69,29.04],geography,"唐朗州治武陵。刘禹锡第一次获贬后在此任司马。","right"),
  yongzhou:loc("永州 · 今湖南永州零陵区",[111.62,26.22],geography,"唐永州治零陵。柳宗元第一次获贬后在此任司马。","left"),
  bozhou:loc("播州 · 今贵州遵义一带",[106.93,27.77],boz,"唐播州属黔中，此点示遵义一带。刘禹锡只接到任命，未赴播州。","left"),
  liuzhou:loc("柳州 · 今广西柳州",[109.417,24.316],geography,"唐柳州治马平，柳宗元于815年赴任，819年在任上去世。","left"),
  lianzhou:loc("连州 · 今广东连州",[112.38,24.78],geography,"唐连州治桂阳。刘禹锡实际到任的地方。","right"),
  hengyang:loc("衡阳 · 唐衡州，今湖南衡阳",[112.57,26.89],parting,"两人赴任时分路的地方。刘禹锡后来护送母亲灵柩还乡，到这里收到讣书。","right"),
  wannian:loc("万年 · 京兆万年县，长安一带",[109.02,34.21],epitaph,"墓志记柳宗元归葬万年先人墓侧。图上只示县所在一带。","right"),
  luochi:loc("柳侯祠 · 柳州城中区罗池旁",[109.416,24.315],shrine,"原名罗池庙。今天可在祠内见到碑刻，旁边的纪念墓是衣冠墓。","right"),
  shazhou:loc("沙州 · 今甘肃敦煌一带",[94.66,40.14],shazhou,"下一篇将从河西走廊西端的沙州讲起。","left"),
};

const allSouth = [102.2,21.9,119.7,36.0];
const xiang = [105.8,22.5,117.15,29.9];
const liuzhouCity = [108.72,23.94,110.15,24.89];
const hexi = [91,22,120,43.2];
const setting = {
  map:"tang-retreat",mapLayout:"liu-liu-parting",physical_map:true,characterArt:tangPoetArt,prioritizeCityLabels:true,
  caseContext:"贬谪与故人",
  contextMap:{replaceTerritories:true,territories:{},principal:"tang",region:allSouth,
    locatorOverview:"长安 · 湘江一带 · 柳州 · 连州",
    references:[{place:"tang",name:"唐",coords:[109.65,30.04],shape:{id:"Tang Dynasty",year:800},color:"#bba17d"}]},
  initialTerritories:["tang"],
  factions:[{id:"zongyuan",name:"柳宗元",color:"#215f70"},{id:"yuxi",name:"刘禹锡",color:"#99492f"}],
  caption:"800年例 · 地名按唐代地望标示",
};

const camera = (part,bounds,start) => ({id:liuLiuId+"-"+part,bounds,start});
const pin = (cue,site,owner,label) => ({type:"city-control",cue,place:site,owner,label});
const portrait = (cue,site,name,role,detail,until) => ({...character(cue,site,name,role,detail,until),slot:name});
const liu = (cue,site,detail,until) => portrait(cue,site,"刘禹锡","governor",detail,until);
const zong = (cue,site,detail,until) => portrait(cue,site,"柳宗元","editor",detail,until);
const travel = (cue,path,label,tone,traveler,until) =>
  ({...arrow(cue,path,label,tone,traveler,until),compact:true,priorityLabel:true,travelMs:3800});
const look = (cue,view,tip) => ({...callout(cue,tip),view});
const strip = (cue,step,note) => ({type:"story-strip",cue,step,note});
const step = (name,symbol) => ({name,symbol});
const next = "emotion-horizon-zhang-yichao";
const quote = {text:"途次衡阳，云有柳使。谓复前约，忽承讣书。",by:"刘禹锡《祭柳员外文》"};

export function liuLiuEpisode() {
  return episode(places,[
    {
      ...setting,phase:"opening",regionalCamera:camera("from-the-court",allSouth,[110.2,30.65,1.12]),
      when:"805年 → 815年 · 两次离开长安",area:"长安 · 朗州 · 永州",
      heading:"八一五年，两个旧友被召回长安，又得离京",
      opening:"先认唐都和两个早年的贬所。朗州在洞庭湖以西，永州在湘江上游。",
      sites:["changan","langzhou","yongzhou"],
      spoken:[
        say("接上元稹和白居易。我们把年份拨回八一五年，从长安认识另一对旧友。柳宗元，字子厚。刘禹锡，字梦得。唐顺宗在位时，两人都参与过王叔文主持的政事。","context"),
        say("八〇五年，顺宗退位，宪宗继位，王叔文失势。柳宗元被贬到永州，也就是今天湖南零陵一带。刘禹锡被贬到洞庭湖西面的朗州，在今天湖南常德。多年以后，朝廷把他们召回长安，但很快又把两人派往外州。","resolution"),
      ],
      actions:[
        pin(null,"changan","tang","长安 · 唐都"),
        zong("柳宗元，字子厚","changan","字子厚","顺宗退位"),
        liu("刘禹锡，字梦得","changan","字梦得","顺宗退位"),
        pin("柳宗元被贬到永州","yongzhou","zongyuan","永州 · 柳宗元"),
        travel("柳宗元被贬到永州",["changan","yongzhou"],"向南 · 柳宗元赴永州","mawei-north","party","朝廷把他们召回"),
        pin("洞庭湖西面的朗州","langzhou","yuxi","朗州 · 刘禹锡"),
        travel("洞庭湖西面的朗州",["changan","langzhou"],"向南 · 刘禹锡赴朗州","mawei-south","party","朝廷把他们召回"),
        look("朝廷把他们召回",[109.6,32.05,1.23],"时隔多年，两人又回到长安。下一幕看新的任命。"),
      ],sources:[tang,life,epitaph,geography],
    },
    {
      ...setting,phase:"action",regionalCamera:camera("the-appointment",allSouth,[109.8,29.8,1.09]),
      when:"815年 · 柳州与播州的任命",area:"长安 · 播州 · 柳州",
      heading:"去播州的任命下来，柳宗元先想到的是刘禹锡的母亲",
      opening:"播州与柳州都在长安以南。标出播州的来文，保留为拟任地点。",
      caption:"方位示意 · 播州是原任命",
      sites:["changan","bozhou","liuzhou"],
      spoken:[
        say("这次两个官都升成了刺史，要各管一州。柳宗元领的是柳州，在今天广西。刘禹锡原领的是播州，在今天贵州遵义一带，属于当时的黔中，进出要经过山地。","context"),
        say("刘禹锡的母亲姓卢，已经年老。韩愈后来在墓志里写，柳宗元担心卢氏没法一起走，母子若分开，可能就再见不到了。他准备上书，请朝廷让自己去播州，把柳州留给刘禹锡。","resolution"),
      ],
      actions:[
        pin(null,"changan","tang","长安 · 发出任命"),
        pin("柳宗元领的是柳州","liuzhou","zongyuan","柳州 · 柳宗元任命"),
        pin("刘禹锡原领的是播州","bozhou","yuxi","播州 · 原拟任所"),
        look("今天贵州遵义一带",[109.1,28.9,1.23],"播州在黔中山地。这里展示任命指向，没有赴任路线。"),
        focus("母亲姓卢","changan","person","刘禹锡的母亲卢氏","自传记下了她的姓氏。换任的细节来自韩愈墓志。"),
        focus("他准备上书","changan","letter","柳宗元准备请换任","愿自己赴播州，将柳州留给刘禹锡。"),
      ],sources:[history,tang,epitaph,life,boz],
    },
    {
      ...setting,phase:"action",regionalCamera:camera("pei-du",allSouth,[110.6,29.22,1.09]),
      when:"815年 · 裴度陈情，任命改发",area:"长安 · 播州 · 连州 · 柳州",
      heading:"裴度在朝廷替卢氏说话，刘禹锡改去连州",
      opening:"看两个任命在地图上先后出现。实际南行从下一幕开始。",
      caption:"播州未赴任 · 连州是改命后的任所",
      sites:["changan","bozhou","lianzhou","liuzhou"],
      storyStrip:{kind:"record",title:"一纸任命怎样改变",topFirst:true,
        steps:[step("柳宗元拟换任","letter"),step("裴度当面说情","person"),step("刘禹锡改连州","tablet")]},
      spoken:[
        say("墓志写柳宗元准备进呈奏疏。《资治通鉴》又记，御史中丞裴度也在朝廷当面说情。他请唐宪宗想一想，卢氏年迈，这一走可能就是生离死别。宪宗起先责备刘禹锡，最后同意改派。","context"),
        say("刘禹锡改任连州刺史，去的是今天广东北部的连州。播州的原命没有成行，柳宗元仍赴广西的柳州。真要走的，是接下来这两条南行的路。","resolution"),
      ],
      actions:[
        pin(null,"changan","tang","长安 · 唐廷"),
        pin(null,"bozhou","yuxi","播州 · 原先任命"),
        strip("准备进呈奏疏",0,"韩愈记柳宗元准备请求互换。"),
        strip("裴度也在朝廷",1,"裴度在宪宗面前为卢氏陈情。"),
        portrait("裴度也在朝廷","changan","裴度","relative","御史中丞","刘禹锡改任"),
        strip("刘禹锡改任连州",2,"朝廷改发了连州的任命。"),
        pin("刘禹锡改任连州","lianzhou","yuxi","连州 · 刘禹锡改任"),
        pin("播州的原命没有成行","bozhou","tang","播州 · 未赴任"),
        pin("柳宗元仍赴广西","liuzhou","zongyuan","柳州 · 柳宗元照原命"),
      ],sources:[history,tang,epitaph,boz,geography],
    },
    {
      ...setting,phase:"action",regionalCamera:camera("at-the-fork",xiang,[111.1,25.64,1.10]),
      when:"815年 · 衡阳第一次分别",area:"衡阳 → 柳州、连州",
      heading:"两人走到湘江边的衡阳，在这里分路",
      opening:"由衡阳分两条方向线，青线去柳州，赭线去连州。",
      caption:"分路方向 · 途中驿程未详",
      sites:["hengyang","liuzhou","lianzhou"],
      spoken:[
        say("两人离开长安，一同到了湖南的衡阳，城在湘江边。柳宗元在这里写诗送给刘禹锡，诗题就记着两人在衡阳分路。他回想自己在外多年，刚到京城，又要往岭南走。","context"),
        say("从衡阳看，柳宗元往西南去柳州，刘禹锡向南到连州。连州在柳州以东。地图能指明他们的去向，沿途经过哪些驿站，诗里没有记下来。","resolution"),
      ],
      actions:[
        pin("湖南的衡阳","hengyang","tang","衡阳 · 湘江边分路"),
        zong("柳宗元在这里写诗","hengyang","写诗赠别","柳宗元往西南"),
        liu("写诗送给刘禹锡","hengyang","字梦得","柳宗元往西南"),
        travel("柳宗元往西南",["hengyang","liuzhou"],"向西南 · 柳州","mawei-north","party"),
        pin("柳宗元往西南","liuzhou","zongyuan","柳州 · 柳宗元"),
        travel("刘禹锡向南",["hengyang","lianzhou"],"向南 · 连州","mawei-south","party"),
        pin("刘禹锡向南","lianzhou","yuxi","连州 · 刘禹锡"),
      ],sources:[parting,history,geography],
    },
    {
      ...setting,phase:"action",regionalCamera:camera("debt-register",liuzhouCity,[109.45,24.34,1.08]),
      when:"815—819年 · 柳宗元在柳州",area:"柳州 · 柳江边",
      heading:"到了柳州，他遇到把孩子抵债的人家",
      opening:"地图落到柳州。图签把抵债、记工、回家分开说明。",
      sites:["liuzhou"],
      storyStrip:{kind:"record",title:"韩愈墓志记下的赎人办法",topFirst:true,
        steps:[step("家人被抵债","coin"),step("记工抵债","tablet"),step("偿清后归家","house")]},
      spoken:[
        say("柳宗元到柳州任职。按韩愈的墓志，有人家缺钱，把儿女押给别人。到期赎不回来，孩子就可能落到别人家做奴婢。柳宗元设法让这些人赎身归家。","context"),
        say("特别贫困、实在没有钱的，就把已经做的工记下来，用工钱抵债。抵够了，便可以回家。上级又把这个办法推到别州。墓志写了办法和结果，没留下获准归家者的姓名。","resolution"),
      ],
      actions:[
        pin("柳宗元到柳州任职","liuzhou","zongyuan","柳州 · 柳宗元任上"),
        zong("柳宗元到柳州任职","liuzhou","柳州刺史","特别贫困"),
        strip("把儿女押给别人",0,"旧俗中家计和人的去留绑在一起。"),
        strip("把已经做的工记下来",1,"无钱赎身者，按所做工钱抵账。"),
        strip("便可以回家",2,"抵足准归，墓志未记姓名。"),
      ],sources:[epitaph,stone,tang],
    },
    {
      ...setting,phase:"action",regionalCamera:camera("the-obituary",xiang,[111.5,26.32,1.10]),
      when:"819年末至820年初 · 衡阳再一次收到消息",area:"连州 → 衡阳 ← 柳州",
      heading:"刘禹锡护送母亲归葬，没在衡阳等到故人",
      opening:"刘禹锡北上到衡阳，柳州来的使者也到此。两条虚线分别标明旅人和消息的来向。",
      caption:"来向示意 · 使者行程未详",
      sites:["lianzhou","hengyang","liuzhou"],
      quote,
      spoken:[
        say("几年后，卢氏在连州去世。刘禹锡从连州北行，护送母亲的灵柩归葬。他在祭文中说，自己还没离开连州，柳宗元先后三次派人来慰问，两人还约过在途中说说话。八一九年冬，柳宗元却先在柳州病逝了。","context"),
        say("刘禹锡又一次走到衡阳，听说有柳州使者来了，以为是故人践约。接到手里的，是讣书。","resolution"),
        say(quote.text,"quote"),
      ],
      actions:[
        pin("卢氏在连州去世","lianzhou","yuxi","连州 · 卢氏去世"),
        travel("刘禹锡从连州北行",["lianzhou","hengyang"],"向北 · 刘禹锡到衡阳","mawei-south","party"),
        pin("先后三次派人来慰问","liuzhou","zongyuan","柳州 · 柳宗元问候"),
        pin("柳州病逝了","liuzhou","tang","柳州 · 柳宗元病逝"),
        pin("又一次走到衡阳","hengyang","yuxi","衡阳 · 等到柳州使者"),
        liu("又一次走到衡阳","hengyang","护送母亲归葬"),
        travel("有柳州使者来了",["liuzhou","hengyang"],"向东北 · 柳州使者","envoy","letter"),
        original(quote),
      ],sources:[memorial,epitaph,printed],
    },
    {
      ...setting,phase:"aftermath",regionalCamera:camera("the-papers",allSouth,[109.9,29.68,1.08]),
      when:"820年前后 · 归葬、照应家人、收拾旧文",area:"柳州 · 衡阳 · 长安万年",
      heading:"卢遵送人回乡，刘禹锡把他留下的文章编成集",
      opening:"这一幕分清出资人、送归葬者和整理文集的人。万年只标长安一带。",
      caption:"归葬去向示意 · 不复原道路和墓穴位置",
      sites:["liuzhou","hengyang","wannian"],
      storyStrip:{kind:"record",title:"柳宗元身后，谁接着做",topFirst:true,
        steps:[step("刘禹锡应托孤","letter"),step("卢遵相送归葬","house"),step("刘禹锡编遗稿","book")]},
      spoken:[
        say("讣书之外，刘禹锡还读到了柳宗元的遗书。柳宗元的长子叫周六。韩愈在墓志里说，父亲去世时这孩子才四岁。刘禹锡在祭文里说，会把周六当作自己的孩子。","resolution"),
        say("柳家要把灵柩送回乡。韩愈记，观察使裴行立出资，随柳宗元多年、和柳家同住的亲属卢遵，送他归葬长安万年县，此后还要照管柳家。柳宗元把文章托给刘禹锡，刘禹锡收到后编成了文集。韩愈写的墓志也附在集子里。","memory"),
      ],
      actions:[
        pin(null,"liuzhou","zongyuan","柳州 · 柳家"),
        pin(null,"hengyang","yuxi","衡阳 · 刘禹锡接遗书"),
        strip("当作自己的孩子",0,"这是刘禹锡在祭文中给故友的承诺。"),
        portrait("观察使裴行立出资","liuzhou","裴行立","relative","出归葬所需","亲属卢遵"),
        portrait("亲属卢遵","liuzhou","卢遵","relative","随侍多年 · 送葬","柳宗元把文章托给"),
        strip("亲属卢遵",1,"裴行立出资，卢遵送归万年。"),
        travel("归葬长安万年县",["liuzhou","wannian"],"向北 · 柳州归葬万年","mawei-north","party","柳宗元把文章托给"),
        pin("归葬长安万年县","wannian","tang","万年 · 柳宗元归葬约位"),
        strip("编成了文集",2,"各传本卷数有异，刘禹锡为编者。"),
      ],sources:[memorial,epitaph,collection,printed],
    },
    {
      ...setting,phase:"aftermath",regionalCamera:camera("luochi-to-shazhou",hexi,[106.7,30.8,1.06]),
      when:"柳州的后世纪念 · 接到九世纪中叶",area:"柳州罗池 → 河西沙州",
      heading:"柳州有人立庙刻碑。再往西北，下一篇去沙州",
      opening:"罗池旁标的是今天的柳侯祠。随后地图拉向河西走廊。",
      sites:["luochi","shazhou"],
      spoken:[
        say("柳州本地的人也留住了他的名字。罗池旁立过庙，魏忠、欧阳翼后来让谢宁去请韩愈写碑文。这座纪念柳宗元的祠今天叫柳侯祠。到柳州城中，还能在祠里看到历代留下的碑。","memory"),
        say("长安的一纸任命，把这两个人送到岭南。接下来把时间再往后推，地图由柳州转向遥远的西北，从河西走廊西端的沙州，听张议潮和一群使者的故事。","memory"),
      ],
      actions:[
        pin("罗池旁立过庙","luochi","zongyuan","柳侯祠 · 原名罗池庙"),
        focus("请韩愈写碑文","luochi","stele","柳州来人请韩愈写碑","碑文记魏忠、欧阳翼托谢宁赴京请文。"),
        look("地图由柳州转向遥远的西北",[100.7,36.7,1.07],"从岭南转到河西走廊。两地间没有本故事的行程。"),
        pin("河西走廊西端的沙州","shazhou","tang","沙州 · 下一篇"),
      ],
      relatedStories:[link(next,"张议潮从沙州送出消息")],sources:[stone,shrine,shazhou],
    },
  ],{eraLabel:"唐 · 永贞至元和",shortLabels:true});
}
