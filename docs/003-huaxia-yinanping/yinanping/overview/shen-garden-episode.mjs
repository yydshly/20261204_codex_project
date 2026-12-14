import {callout,episode,link,place,say} from "./pre-qin-episode-tools.mjs";

export const shenGardenId="emotion-v4-lu-you-shen-garden";
export const shenGardenTitle="陆游与沈园 · 桥下的春水";

const poemTitle=["陆游《剑南诗稿》卷二十五 · 禹迹寺南有沈氏小园",
  "https://www.shidianguji.com/zh/book/SK2561/chapter/1llwehfng83k0"];
const poems=["陆游《剑南诗稿》卷三十八 · 沈园二首",
  "https://zh.wikisource.org/zh-hans/沈園_(陸游)"];
const tang=["周密《齐东野语》卷一 · 放翁钟情前室",
  "https://zh.wikisource.org/wiki/齊東野語/卷一#放翁鍾情前室"];
const debate=["陈鹄、周密所记题词年月对读 · 《四川师范大学学报》",
  "https://wkxb.sicnu.edu.cn/Publish/202301/20230103180103071.pdf#page=9"];
const archaeological=["俞正《沈园文化略说》· 地望及文献考察",
  "https://zjjcmspublic.oss-cn-hangzhou-zwynet-d01-a.internet.cloud.zj.gov.cn/jcms_files/jcms1/web3000/site/attach/0/f3ee2b8a49014b56acd2ec3f6abc49a0.pdf#page=27"];
const performance=["俞正《沈园文化略说》· 越剧《陆游与唐琬》",
  "https://zjjcmspublic.oss-cn-hangzhou-zwynet-d01-a.internet.cloud.zj.gov.cn/jcms_files/jcms1/web3000/site/attach/0/f3ee2b8a49014b56acd2ec3f6abc49a0.pdf#page=28"];
const visit=["文化和旅游部 · 绍兴沈园景区",
  "https://sjfw.mct.gov.cn/site/dataservice/culdetails?curId=10&id=34887"];
const songAtlas=["中国疆域变迁 · 1141—1142年宋金和议","../geography/#chapter/song-jin"];

const loc=(name,coords,source,description,labelSide,precision="city")=>({
  ...place(name,coords,source,description,labelSide),precision,mapName:name.split(" · ",1)[0],
});
const places={
  linan:loc("临安 · 今杭州",[120.16,30.25],songAtlas,"南宋都城，在绍兴西北。","left"),
  shaoxing:loc("绍兴旧城 · 山阴一带",[120.582,30],archaeological,"取今绍兴旧城作位置参照。山阴是下一篇《示儿》所用地名。","left"),
  garden:loc("沈园 · 绍兴越城",[120.593,29.993],archaeological,"点示今日沈园故址。园内的寺、桥、池与石刻画成示意，不作复原定位。","right","site"),
};

const region=[117.7,27.9,123.0,32.3];
const local=[119.5,29.15,121.55,30.92];
const common={map:"huai",mapLayout:"shen-garden",prioritizeCityLabels:true};
const camera=(name,bounds,start)=>({
  regionalCamera:{id:shenGardenId+"-"+name,bounds,start},
  contextMap:{labelsOnly:true,references:[],locatorOverview:"浙东 · 绍兴沈园"},
});
const pin=(cue,place,label,owner="document")=>({type:"city-control",cue,place,owner,label});
const visual=(cue,place,state)=>({type:"shen-garden-visual",cue,place,state});
const view=(cue,camera,guidance)=>({...callout(cue,guidance),view:camera});
const bridgeQuote={text:"伤心桥下春波绿，曾是惊鸿照影来。",by:"陆游《沈园》其一"};

export function shenGardenEpisode() {
  return episode(places,[
    {
      ...common,...camera("shaoxing",region,[120.28,30.09,1.02]),
      phase:"opening",when:"南宋 · 绍兴",area:"临安 / 绍兴 / 沈园",
      heading:"从临安东南看绍兴，在旧城找一座园",
      opening:"临安和绍兴是两座城。沈园在绍兴旧城东南。",
      caption:"南宋疆域 · 宋金和议后",
      sites:["linan","shaoxing","garden"],
      spoken:[
        say("从梁祝篇回到绍兴。南宋都城临安，在绍兴西北。","context"),
        say("陆游是南宋诗人。他把沈园写进诗里，就在旧城东南。","context"),
        say("他的诗题说，园子在禹迹寺南边。","resolution"),
      ],
      actions:[
        pin(null,"shaoxing","绍兴","memory"),
        pin("临安","linan","临安 · 今杭州","context"),
        visual("临安","linan","capital"),
        view("沈园",[120.65,30,1.45],"从临安向东南看 · 绍兴旧城与沈园"),
        pin("沈园","garden","沈园 · 绍兴旧城东南"),
        visual("旧城东南","garden","southeast"),
        visual("禹迹寺南边","garden","temple"),
      ],
      sources:[archaeological,poemTitle,songAtlas],
    },
    {
      ...common,...camera("accounts",local,[120.58,30,1.23]),
      phase:"action",when:"早年相逢 · 见南宋笔记",area:"绍兴沈园",
      heading:"关于年轻时相逢，宋人笔记怎么说",
      evidenceLabel:"宋人笔记 · 相逢细节与题词纪年有异说",
      opening:"图中人物与送酒均为笔记情节示意。",
      caption:"南宋笔记 · 早年故事",
      sites:["garden"],
      spoken:[
        say("宋人笔记里，陆游年轻时娶过唐氏，后人叫她唐琬。两人后来分开，各自再婚。","context"),
        say("周密说，他们在沈园相遇，唐氏请人送去酒菜。","action"),
        say("陆游在墙上题了《钗头凤》。两部宋人笔记记的题词年不同。","action"),
        say("今天流传的唐氏和词，全篇的归属也未确定。","resolution"),
      ],
      actions:[
        pin(null,"garden","沈园 · 笔记所记相会地"),
        visual("娶过唐氏","garden","couple"),
        visual("后来分开","garden","parting"),
        visual("请人送去酒菜","garden","cup"),
        visual("在墙上题了","garden","wall"),
        visual("题词年不同","garden","differentYears"),
        visual("唐氏和词","garden","replies"),
      ],
      sources:[tang,debate,archaeological],
    },
    {
      ...common,...camera("return",local,[120.64,29.94,1.42]),
      phase:"action",when:"1192年 · 陆游重访",area:"绍兴沈园",
      heading:"再到沈园，壁上的小词已刻在石上",
      evidenceLabel:"陆游自记 · 《剑南诗稿》卷二十五",
      opening:"墙、石和园门为诗题中的物件示意。",
      caption:"陆游诗题 · 1192年",
      sites:["garden"],
      spoken:[
        say("一一九二年，陆游重到沈园，园子已经换了主人。","context"),
        say("他的诗题说，早年写在墙上的小词，后来刻到了石上。","action"),
        say("旧词还在。他再读，写下自己的怅然。","resolution"),
      ],
      actions:[
        pin(null,"garden","沈园 · 陆游重到"),
        visual("一一九二年","garden","return1192"),
        visual("换了主人","garden","changedGate"),
        visual("墙上的小词","garden","wallAgain"),
        visual("刻到了石上","garden","engraving"),
      ],
      sources:[poemTitle,debate],
    },
    {
      ...common,...camera("poems",local,[120.64,29.94,1.42]),
      phase:"resolution",when:"1199年 · 《沈园》二首",area:"绍兴沈园",
      heading:"七年后，诗里的桥下还有春水",
      evidenceLabel:"陆游原诗 · 桥、春水与照影是诗中意象",
      opening:"桥与水面依诗意画成示意。",
      caption:"陆游原诗 · 1199年",
      sites:["garden"],
      quote:bridgeQuote,
      spoken:[
        say("一一九九年，陆游又写《沈园》二首。","context"),
        say("第一首从斜阳和旧池台写到桥下的春水。","action"),
        say(bridgeQuote.text,"quote"),
        say("另一首写园中柳树已经老了。他还来凭吊旧迹。","resolution"),
      ],
      actions:[
        pin(null,"garden","沈园 · 《沈园》二首"),
        visual("一一九九年","garden","poems1199"),
        visual("桥下的春水","garden","bridge"),
        visual("伤心桥下","garden","reflection"),
        visual("园中柳树","garden","willow"),
      ],
      sources:[poems,tang],
    },
    {
      ...common,...camera("memory",local,[120.67,29.96,1.3]),
      map:"today",eraLabel:"今日沈园",
      phase:"aftermath",when:"今天 · 沈园和越剧",area:"绍兴越城",
      heading:"后人怎样读他的诗，又怎样演她的故事",
      evidenceLabel:"今日寻迹 · 舞台演绎",
      opening:"实地看沈园，读陆游的诗。舞台上的唐氏有后来写的唱段。",
      caption:"当代底图 · 今日沈园",
      sites:["garden","shaoxing"],
      spoken:[
        say("今天在绍兴，还能到沈园读陆游的诗。","memory"),
        say("顾锡东把这段往事写成越剧《陆游与唐琬》。舞台上的唐氏有了唱段。","memory"),
        say("下一篇仍在绍兴，读陆游留给孩子的《示儿》。","resolution"),
      ],
      actions:[
        pin(null,"garden","沈园 · 今日可访","memory"),
        visual("到沈园","garden","visit"),
        visual("顾锡东","garden","opera"),
        pin("仍在绍兴","shaoxing","山阴 · 今绍兴一带","context"),
        view("仍在绍兴",[120.63,30.03,1.22],"仍在绍兴 · 下一篇看山阴《示儿》"),
        visual("仍在绍兴","shaoxing","toChildren"),
      ],
      sources:[visit,performance],
      relatedStories:[link("emotion-exp-lu-you","陆游《示儿》")],
    },
  ],{eraLabel:"南宋 · 绍兴",shortLabels:true});
}
