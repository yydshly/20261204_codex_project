import {arrow,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";
import {nanjingCity} from "./nanjing-album-geography.mjs";

export const nanjingAlbumId="civilian-republic-nanjing-evidence-album";
export const nanjingAlbumTitle="南京相册，十六张照片怎样进了法庭";

const inventory=["国家档案局 · 《南京大屠杀档案》申报表，第1、4页","https://www.saac.gov.cn/mowcn/cn/c100512/202104/198ce6c260bf446f92c349288af86c7a/files/90aa5819fb7049e59240fb8060b973c8.pdf#page=4"];
const record=["中国第二历史档案馆 · 日本军人拍摄的暴行照片","https://www.saac.gov.cn/zt/2014-12/05/content_76541.htm"];
const file=["中国第二历史档案馆 · 京字第一号证据、吴旋呈文与转送公函","https://www.shac.net.cn/sy_59/njdatu/201512/t20151210_3457.html"];
const recall=["新华社 · 华东照相馆、毗卢寺和两人各自的回忆","https://www3.xinhuanet.com/politics/20250727/6cd7caf525b1451396e92524c2978160/c.html"];
const investigation=["国家档案局 · 南京市临时参议会组织调查","https://www.saac.gov.cn/daj/c100322/201512/e5e25930f35943cea47c27a6eda30dbb.shtml"];
const archivist=["刘传吉 · 中国第二历史档案馆保存的《南京照相馆》故事","https://cpc.people.com.cn/n1/2025/0819/c64387-40545680.html"];
const datian=["新华社 · 大田县的照相师傅、学徒郭雪玉和罗瑾的手稿","https://www.news.cn/politics/20250820/b6dc2a63663247da84e8d05145dfa858/c.html"];
const memory=["联合国教科文组织 · 2015年《南京大屠杀档案》","https://www.unesco.org/en/memory-world/documents-nanjing-massacre"];
const street=["今街道、水系与馆址参照 · © OpenStreetMap 贡献者，ODbL","https://www.openstreetmap.org/copyright"];
const shanghai=["上海党史网 · 苏州河畔的四行仓库","https://www.ccphistory.org.cn/shds/shhm/content/99c49841-e546-42fe-9278-bdbd60a1a0c6.html"];
const teng=["山东抗日战争纪念馆 · 王铭章与滕县保卫战","https://www.sdkrzzjng.com/wzdz/jdzy/201505/t20150525_12437421.htm"];

const places={
  shanghai:place("上海 · 四行仓库",[121.46663,31.24222],shanghai,"接上一站苏州河北岸。","right"),
  nanjing:place("南京 · 当时的中国首都",[118.791,32.055],inventory,"城市约位。1937年12月13日日军攻陷南京。","left"),
  studio:place("华东照相馆 · 估衣廊一带",[118.7808,32.04751],recall,"按今天长江路与估衣廊交会一带定位，店面门牌未标。电影中的吉祥照相馆取材于此。","left"),
  temple:place("毗卢寺 · 当年集训处",[118.79806,32.04491],file,"取今南京毗卢寺院落位置，不标墙洞、草丛或藏匿处。","right"),
  court:place("黄埔路 · 励志社旧址一带",[118.80574,32.04345],file,"按今黄埔路钟山宾馆一带定位。1947年公审在励志社黄埔厅举行。","right"),
  archive:place("中国第二历史档案馆 · 相册原件",[118.8088,32.04233],archivist,"中山东路309号。相册、吴旋呈文和参议会转送公函同属该组档案。","right"),
  memorial:place("江东门 · 侵华日军南京大屠杀遇难同胞纪念馆",[118.73967,32.0375],archivist,"按纪念馆展区约位。二史馆曾向这里提供复制展品。","left"),
  datian:place("福建大田 · 罗瑾晚年开店的县城",[117.848,25.693],datian,"县城约位。曾在这里开设上海照相，未复原当年的门牌。","left"),
  teng:place("山东滕县 · 今滕州",[117.166,35.084],teng,"取县城一带。1938年3月王铭章等在这里守城。","right"),
};
const lens=(id,bounds,start,compactStart=start)=>({regionalCamera:{id:"album-"+id,bounds,start,compactStart}});
const lowerRiver=lens("river",[117.1,29.6,123.2,34.1],[120.1,31.7,1],[120.15,32.18,.95]);
const centre={...nanjingCity,...lens("centre",[118.768,32.029,118.817,32.064],[118.792,32.046,1],[118.793,32.050,.98])};
const museumCity={...nanjingCity,...lens("museums",[118.71,32.003,118.838,32.08],[118.775,32.04,1],[118.775,32.049,.97])};
const south=lens("south",[112.6,22.8,123.7,35.4],[118.22,28.9,1],[118.3,29.87,.96]);
const north=lens("north",[113.6,30.5,122.5,36.9],[118.1,33.6,1],[118.1,34.17,.96]);
const base={map:"wartime-control",segment:0,mapLayout:"nanjing-album",physical_map:true,prioritizeCityLabels:true,
  contextMap:{replaceTerritories:true,references:[]},characterArt:{
    src:"assets/tour/portraits/republic-album.svg",cellSize:96,columns:4,
    roles:["luo","wu","photographer","visitor"],caption:"人物图标只区分讲述中的身份与时期。"
  }};
const pin=(cue,place,label,owner="album-place")=>({type:"city-control",cue,place,label,owner});
const person=(cue,site,name,role,detail,until)=>({...character(cue,site,name,role,detail,until),compact:true});
const shift=(cue,path,direction,until)=>({...arrow(cue,path,direction,"album-shift","direction",until),
  compact:true,priorityLabel:true,directionOverall:true,travelMs:3450,travelerCount:1});
const card=(cue,state,place,material)=>({type:"album-visual",cue,state,place,locate:false,
  panelHeight:material?158:134,...(material&&{material})});

export function nanjingAlbumEpisode(){
  return episode(places,[
    {
      ...base,...lowerRiver,phase:"opening",when:"1937年12月13日 · 南京沦陷",area:"上海 / 南京",
      heading:"从上海往西，一本相册留在南京",
      caption:"沿长江转场 · 虚线只示两城方位",
      opening:"从四行仓库回到1937年。接下来跟着一本相册，寻找它的两位保管人。",
      sites:["shanghai","nanjing"],
      spoken:[
        say("上一站，上海四行仓库的旧照里，屋顶升起了一面旗。现在沿长江往西看南京。这里有十六张照片，拍照的，是侵华日军自己。","context"),
        say("一九三七年十二月十三日，日军攻陷南京，屠杀平民和已经放下武器的中国军人。这些照片记录了日军的暴行。它们怎么会在战后，出现在审判战犯的法庭上？"),
      ],
      actions:[pin(null,"shanghai","上海 · 四行仓库"),
        shift("沿长江往西",["shanghai","nanjing"],"向西看南京","日军攻陷南京"),
        pin("看南京","nanjing","南京 · 长江下游"),
        pin("日军攻陷南京","nanjing","南京沦陷 · 12月13日","album-loss"),
        card("这些照片记录了","start","nanjing")],
      sources:[inventory,record,shanghai],
    },
    {
      ...base,...centre,phase:"action",when:"1938年1月 · 两卷胶卷",area:"南京 / 长江路 / 估衣廊",
      heading:"来冲洗的胶卷，罗瑾悄悄多印了一份",
      caption:"今街道作参照 · 照相馆标到街区",
      opening:"看长江路西段的估衣廊。讲到十六张时，图上用相纸背面表示数量。",
      sites:["studio"],
      spoken:[
        say("南京城里，长江路靠近估衣廊的地方，有一家华东照相馆。罗瑾是店里的学徒。电影《南京照相馆》里那家店，取材于这里。"),
        say("一九三八年一月，一名日军军官拿了两卷胶卷来冲洗。罗瑾发现，底片上竟有日军杀害中国人的场面。他冒险多印了一份，挑出十六张，用硬纸做成一本小相册。封面上，他写了一个耻字。"),
      ],
      actions:[pin(null,"studio","长江路 · 估衣廊一带"),
        pin("华东照相馆","studio","华东照相馆 · 约位","album-luo"),
        person("罗瑾是店里的学徒","studio","罗瑾","luo","照相馆学徒"),
        card("电影《南京照相馆》","film","studio"),
        card("两卷胶卷","rolls","studio"),
        card("挑出十六张","prints","studio"),
        card("封面上","cover","studio")],
      sources:[inventory,recall,datian,street],
    },
    {
      ...base,...centre,phase:"action",when:"1940—1941年初 · 罗瑾的回忆",area:"估衣廊一带 / 毗卢寺",
      heading:"从床板下换到墙洞里，再去找时相册不见了",
      caption:"向东看毗卢寺 · 不复原当年行走路径",
      opening:"看相册保管地点怎样改变。寺内的几处藏处只用文字说明。",
      sites:["studio","temple"],
      spoken:[
        say("从照相馆往东，是毗卢寺。一九四〇年，罗瑾为了谋生，到设在寺里的汪伪政府通讯队受训。他把相册带进宿舍，藏在床板底下。"),
        say("据罗瑾回忆，第二年年初，寺里突然大搜查。他赶紧把相册塞进墙洞，用泥糊住。过了几天，他再去找，相册不见了。罗瑾怕出事，离开了南京。"),
      ],
      actions:[pin(null,"studio","照相馆 · 估衣廊一带"),
        shift("往东",["studio","temple"],"向东 · 两处相对位置","寺里突然"),
        pin("是毗卢寺","temple","毗卢寺 · 集训处","album-luo"),
        person("罗瑾为了谋生","temple","罗瑾","luo","带相册入寺"),
        card("床板底下","bed","temple"),card("塞进墙洞","wall","temple"),
        card("相册不见了","lost","temple")],
      sources:[file,recall,datian,street],
    },
    {
      ...base,...centre,phase:"action",when:"1941年 · 吴旋的回忆",area:"南京 / 毗卢寺",
      heading:"吴旋在草丛里捡到一本小册子",
      caption:"两人所见之间有空白 · 不画当面交接",
      opening:"仍在毗卢寺。跟吴旋的回忆看他怎样确认相册还在。",
      sites:["temple"],
      spoken:[
        say("同在毗卢寺受训的，还有罗瑾的同学吴旋。吴旋后来回忆，他在草丛里捡到一本小册子，翻开一看，里面是日军暴行的照片。从墙洞到草丛，中间经过了谁的手，我们不知道。"),
        say("吴旋把相册藏进佛像底座的缝里。夜里有机会经过，他就伸手摸一摸，看看它还在不在。离开毗卢寺时，他把相册藏到了随身小箱的最底下。"),
      ],
      actions:[pin(null,"temple","毗卢寺 · 同一处院落","album-wu"),
        person("同学吴旋","temple","吴旋","wu","捡到并保管"),
        card("在草丛里","found","temple"),card("从墙洞到草丛","gap","temple"),
        card("佛像底座","hide","temple"),card("随身小箱","case","temple")],
      sources:[recall,file,street],
    },
    {
      ...base,...lowerRiver,map:"postwar-surrender",phase:"action",when:"1946年 · 市民呈交证据",area:"南京 / 市临时参议会",
      heading:"吴旋在呈文末尾，还提了一个请求",
      caption:"参议会标到南京市 · 点开呈文可读原页",
      opening:"一封呈文随相册一起送出。右边是缘由，往左读到附件和落款。",
      sites:["nanjing"],
      spoken:[
        say("抗战胜利后，南京要搜集日军暴行的证据。一九四六年，吴旋取出相册，交给南京市临时参议会，还写了一份呈文，请他们把照片转送审判机关。"),
        say("呈文快写完的时候，吴旋又提了个请求，希望案子审完，能把原片还给他，留作纪念。再往下，他把交出去的东西数得很清楚。照片册一本，照片十六张。"),
      ],
      actions:[pin(null,"nanjing","南京 · 征集罪证","album-wu"),
        person("吴旋取出相册","nanjing","吴旋","wu","呈交相册"),
        card("南京市临时参议会","submit","nanjing"),
        card("写了一份呈文","petition","nanjing","nanjing-petition"),
        card("留作纪念","request","nanjing"),
        card("照片册一本","inventory","nanjing")],
      sources:[investigation,file,recall],
    },
    {
      ...base,...centre,map:"postwar-surrender",phase:"resolution",when:"1947年2—3月 · 南京审判",area:"南京 / 黄埔路励志社",
      heading:"照片、呈文和公函，成了「京字第一号」证据",
      caption:"公审地点按黄埔路励志社旧址一带标示",
      opening:"从今天的黄埔路认出公审地点。看这组证据里有哪三件东西。",
      sites:["court"],
      spoken:[
        say("参议会用急件把呈文和相册送到军事法庭。今天在中国第二历史档案馆，除了这两件，还能看到参议会转送时的公函。","resolution"),
        say("一九四七年二月，南京黄埔路的励志社，公审日军原第六师团长谷寿夫。法庭出示了这组材料，编号是京字第一号。三月，军事法庭判处谷寿夫死刑。","resolution"),
      ],
      actions:[pin(null,"court","黄埔路 · 公审地点","album-law"),
        card("急件","forward","court"),card("转送时的公函","dossier","court"),
        pin("黄埔路的励志社","court","励志社 · 黄埔厅","album-law"),
        card("法庭出示了","trial","court"),card("判处谷寿夫","verdict","court")],
      sources:[file,archivist,recall,street],
    },
    {
      ...base,...south,map:"today",phase:"aftermath",when:"20世纪80年代 · 两地的生活",area:"南京 / 福建大田",
      heading:"一个在南京认出了相册，一个在大田给孩子拍照",
      caption:"两地为回忆所及 · 不补罗瑾离宁后的行程",
      opening:"一边是吴旋女儿记下的一次参观，一边是罗瑾的徒弟记下的照相师傅。",
      sites:["archive","datian"],
      spoken:[
        say("那本相册，吴旋后来又看见了。据女儿回忆，上世纪八十年代，父亲请她陪着去了一趟南京的中国第二历史档案馆。在展厅里，他认出了那本已经泛黄的小相册。","memory"),
        say("这时候，罗瑾又在哪里呢？往南看福建大田。一九八五年，他在这座县城开了一家照相馆。他的徒弟郭雪玉记得，师傅给孩子拍照，会拿个拨浪鼓，逗孩子笑。","memory"),
      ],
      actions:[pin(null,"archive","南京 · 中国第二历史档案馆","album-wu"),
        person("吴旋后来","archive","吴旋","visitor","与女儿参观","这时候"),
        card("在展厅里","recognise","archive"),
        pin("福建大田","datian","福建大田 · 上海照相","album-luo"),
        person("一九八五年","datian","罗瑾","photographer","开照相馆"),
        card("他在这座县城","shop","datian"),card("拨浪鼓","rattle","datian")],
      sources:[archivist,datian],
    },
    {
      ...base,...museumCity,map:"today",phase:"aftermath",when:"1990年代—2015年 · 重逢与馆藏",area:"南京 / 江东门 / 中山东路",
      heading:"罗瑾认出照片，两个人也终于见了面",
      caption:"原件藏于二史馆 · 纪念馆曾展出复制件",
      opening:"看清留存原件和展出复制件的两个地方。两位保管人在南京重逢。",
      sites:["memorial","archive"],
      spoken:[
        say("九十年代，罗瑾回到南京，在江东门的纪念馆里，认出了当年自己洗印的照片。纪念馆展出过复制件。相册原件，保存在城东的中国第二历史档案馆。","memory"),
        say("一九九五年，罗瑾和吴旋在南京重逢。这一回，两个人一起站在那些照片前，留下了一张合影。二〇一五年，包含这本相册的南京大屠杀档案，入选世界记忆名录。","memory"),
      ],
      actions:[pin(null,"memorial","江东门 · 纪念馆","album-luo"),
        person("罗瑾回到南京","memorial","罗瑾","photographer","认出照片"),
        card("纪念馆展出过","copy","memorial"),
        pin("相册原件","archive","二史馆 · 相册原件","album-wu"),
        card("城东的中国第二历史档案馆","original","archive"),
        person("吴旋在南京重逢","memorial","吴旋","visitor","与罗瑾合影"),
        card("一起站在","reunion","memorial"),card("二〇一五年","memory","archive")],
      sources:[archivist,memory,street],
    },
    {
      ...base,...north,phase:"aftermath",when:"回到1938年3月 · 下一站滕县",area:"南京 / 山东滕县",
      heading:"从南京的相册，转向滕县的电报",
      caption:"向北转场 · 不表示当事人行程",
      opening:"沿时间线回到1938年。下一篇从山东滕县接着讲。",
      sites:["nanjing","teng"],
      spoken:[
        say("回到一九三八年。罗瑾把十六张照片留下来的那一年，南京以北，山东滕县也留下了几封电报。","memory"),
        say("三月，日军攻打滕县。守在城里的，是川军师长王铭章和他的部下。下一篇，我们去看他们守的这座城。","transition"),
      ],
      actions:[pin(null,"nanjing","南京 · 相册"),
        shift("南京以北",["nanjing","teng"],"向北看山东","三月，日军"),
        pin("山东滕县","teng","山东滕县 · 今滕州","album-law"),
        card("川军师长王铭章","next","teng")],
      sources:[teng,record],relatedStories:[link("emotion-exp-wang-mingzhang","王铭章与滕县")],
    },
  ],{eraLabel:"民国 · 南京相册",shortLabels:true});
}
