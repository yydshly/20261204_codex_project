import {callout,episode,focus,link,place,point,say} from "./pre-qin-episode-tools.mjs";

export const liyeId = "tour-qin-liye";
export const liyeTitle = "里耶秦简 · 一个秦县怎样办事";

const annals = ["《史记·秦始皇本纪》","https://zh.wikisource.org/zh-hans/史記/卷006"];
const empire = ["中国国家博物馆 · 秦汉时期","https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail4.html"];
const excavated = ["湖南省文物局 · 里耶古城遗址与秦简","https://wwj.hunan.gov.cn/wwj/c100310/c100313/202510/t20251031_33837727.html"];
const archives = ["国家档案局 · 里耶秦简申报书","https://www.saac.gov.cn/mowcn/cn/6sbs/202512/2ff404ba00dc424ba385e7e754fa890d.shtml"];
const commandery = ["中国社会科学网 · 以里耶简深化南楚地区秦制化进程研究","https://www.cssn.cn/kgxc/kgxc_kgxl/202301/t20230105_5578129.shtml"];
const chart = ["深圳博物馆《小城故事》图录 · 8-1151 迁陵洞庭郡简","https://cdn1.shenzhenmuseum.com/userfiles/uploadFile/20240428083556.pdf#page=3"];
const household = ["王子今 · 试说里耶户籍简所见（K27 释文）","https://www.ctwx.tsinghua.edu.cn/__local/9/6C/2C/F7EB2D1CE6D1DD3626A9D75153F_E201F579_A91C4.pdf?e=.pdf#page=1"];
const householdPhoto = ["深圳博物馆《小城故事》图录 · K27 户籍简","https://cdn1.shenzhenmuseum.com/userfiles/uploadFile/20240428083556.pdf#page=14"];
const land = ["晋文 · 新出秦简中的授田制问题（9-2350、9-14 释文）","https://www.fdgwz.org.cn/Web/Show/4579"];
const grain = ["游逸飞 · 里耶秦简博物馆藏第九层简牍释文校释（9-762）","https://m.bsm.org.cn/?qinjian%2F6146.html%EF%BB%BF%2C="];
const posting = ["西南大学汉语言文献研究所 · 里耶秦简文书的生成、传递和存档（含 8-157）","https://wxs.swu.edu.cn/info/1025/1455.htm"];
const envelope = ["新华社 · 读里耶秦简上的邮检","https://www2.xinhuanet.com/20240416/d5ab77753adc4bb6bbf8addc2df6e5c8/c.html"];
const letter = ["湖北省民族宗教事务委员会 · 云梦秦汉简牍（淮阳前线与家书）","https://mzw.hubei.gov.cn/ztzl/jcfy/jcxm/202412/t20241218_5465727.shtml"];
const shaft = ["王自兴 · 沙丘宫遗址地望续考","https://m.fx361.com/news/2013/0815/13122213.html"];

const liye = [109.295,28.789];
const places = {
  huaiyang:place("淮阳 · 黑夫家书写自一带",[114.89,33.73],letter,"黑夫和惊给家里写信时，秦军还在楚地作战。"),
  xianyang:{...place("咸阳 · 秦都",[108.87,34.38],annals,"秦统一六国后，从关中的咸阳发出政令。","left"),precision:"city"},
  dongting:place("洞庭郡 · 属县分布一带",[111.10,29.28],commandery,"已知属县主要分布在今沅水、澧水流域。标的是这一带的方位。","left"),
  qianling:{...place("迁陵县 · 今湘西里耶",[...liye],excavated,"今湖南龙山里耶古城。南阳里、高里、南里及启陵乡的办事记录都用县廷定位。"),precision:"site"},
  shaqiu:place("沙丘 · 今河北邢台一带",[115.182,36.965],shaft,"《史记》记始皇末次巡行途中死于沙丘。点位只标出沙丘一带。"),
};
const broad=[102.5,22.5,124,41.5];
const south=[105,26,116.5,35.8];
const xiangxi=[107,26.5,113.5,31.4];
const camera=(id,bounds,start)=>({id:liyeId+"-"+id,bounds,start});
const move=(cue,guidance,view)=>({...callout(cue,guidance),view});
const documentMark=(cue,label,until)=>({type:"evidence",place:"qianling",cue,symbol:"tablet",label,pin:"below",until});
const county=(cue,symbol,title,detail,tone="ink")=>focus(cue,"qianling",symbol,title,detail,tone);
const chain=(cue,rows,active)=>({type:"person-chain",place:"qianling",rows,active,cue});
const fields=[
  {name:"民户",event:"申报地块和用途"},
  {name:"乡里",event:"登记后上报"},
  {name:"田官",event:"复查与备案"},
];
const rations=[
  {name:"田官",event:"经办发粮"},
  {name:"令史扁",event:"监督量粮"},
  {name:"久铁",event:"戍卒领粮"},
];
const postal=[
  {name:"启陵乡",event:"报缺员、荐人"},
  {name:"县廷",event:"查问、批转"},
  {name:"邮递",event:"答复送回乡"},
];

export const liyeStory = {
  story_id:liyeId,chapter_id:"qin-han",map_id:"qin",year:-221,
  intro:"秦统一以后，迁陵：县吏登记民户、受理垦地、发粮和收发公文",
  title:liyeTitle,shortName:"里耶秦简",evidence:"history",dynamic_type:"point",
  event_place:{name:"迁陵县 · 今湖南龙山里耶",coords:liye,precision:"site",off_map:false},
  people:[{name:"蛮强",role:"户主"},{name:"吾武",role:"申请垦地的民户"},{name:"憗",role:"申请垦地的寡妇"},{name:"久铁",role:"戍卒"}],
  episode:{sources:[excavated,household,land,grain,posting]},motifs:["cultural-flame"],
  readHref:"../index.html#reading/guided-qin-register-grain",readLabel:"读里耶简牍资料 →",
};

export function liyeEpisode() {
  return episode(places,[
    {
      phase:"opening",map:"qin",segment:1,regionalCamera:camera("empire",broad,[113,32.5,1.16]),
      heading:"一封家书之后，看秦怎样管到一座县城",
      when:"前221年 · 秦统一六国",area:"淮阳 · 咸阳 · 洞庭郡 · 迁陵县",
      sites:["xianyang","dongting","qianling"],
      opening:"从咸阳往南找洞庭郡，再认迁陵县。郡名标在属县分布区域。",
      caption:"秦统一后的疆域年例 · 洞庭郡仅标方位",
      spoken:[
        say("上一封木牍，是黑夫和惊从淮阳前线写回家的。秦灭楚，又灭齐，前二百二十一年统一六国。","context"),
        say("地图偏西的咸阳是秦都。六国旧地归了秦，地方上的事，由郡、县两级官府来办。","context"),
        say("从咸阳往南看，江南有个洞庭郡。它下辖的迁陵县，就在今天湖南龙山的里耶。","context"),
        say("出土木简上，迁陵和洞庭郡写在一起。往下读，能看见县里一天到晚在忙什么。","question"),
      ],
      actions:[
        point("淮阳前线","huaiyang"),
        point("偏西的咸阳","xianyang"),
        focus("偏西的咸阳","xianyang","fort","咸阳 · 秦都","秦统一六国，地方由郡县管辖","geography"),
        {type:"focus-clear",cue:"从咸阳往南看"},
        point("江南有个洞庭郡","dongting"),
        focus("江南有个洞庭郡","dongting","fort","洞庭郡 · 属县分布一带","今沅水、澧水流域为主","geography"),
        move("从咸阳往南看","从咸阳往南看。洞庭郡的已知属县主要分布在沅水、澧水流域。",[110.8,31.6,1.32]),
        point("下辖的迁陵县","qianling"),
        county("下辖的迁陵县","fort","迁陵县 · 今湘西里耶","秦朝洞庭郡管辖的县","geography"),
        documentMark("迁陵和洞庭郡写在一起","8-1151 · 迁陵／洞庭郡"),
      ],
      sources:[empire,annals,letter,commandery,chart,excavated],
    },
    {
      phase:"action",map:"qin",segment:1,regionalCamera:camera("household",south,[109.45,29.18,1.88]),
      heading:"户籍简上，一户人分开几栏来记",
      when:"秦代档案 · K27 未署确年",area:"迁陵县 · 南阳里",sites:["qianling"],
      opening:"南阳里的确址未定，用里耶古城定位这份县里的档案。",
      caption:"K27 户籍简 · 乡里未单独落点",
      spoken:[
        say("先看南阳里的一块户籍木版。户主叫蛮强，旁边记着他的爵位。妻子和儿女，另分几栏。"),
        say("女儿的名字读作驼。儿子的名字有一字认不出来。最后一栏还有个叫聚的人，身份写的是臣。"),
        say("登记这户时，官府把家里有谁、各是什么身份分别记下。简里没有写这一家后来怎么样。"),
      ],
      actions:[
        point("南阳里的一块","qianling"),
        county("户主叫蛮强","person","蛮强 · 南阳里户主","木版分栏记爵位和家人"),
        documentMark("妻子和儿女","K27 · 户主、妻、子女分栏","女儿的名字读作驼"),
        county("女儿的名字读作驼","person","驼 · 户籍简上的女儿","儿子的名字无法完整辨认"),
        county("还有个叫聚的人","person","聚 · 身份记作“臣”","K27 释文 · 臣曰聚"),
      ],
      sources:[household,householdPhoto,archives],
    },
    {
      phase:"action",map:"qin",segment:1,regionalCamera:camera("grain",xiangxi,[109.75,29,1.70]),
      heading:"远来戍守的久铁，怎样领到粮",
      when:"前216年 · 秦始皇三十一年",area:"迁陵县 · 戍卒口粮",sites:["qianling"],
      opening:"用迁陵定位这份发粮简，戍卒的具体营地未详。",
      caption:"9-762 · 发粮簿记载一次发放",
      spoken:[
        say("县里也要给戍卒发粮。久铁是巫县来的戍卒，秦始皇三十一年，他在迁陵领口粮。"),
        say("田官这边经办发粮，叫扁的令史在旁监督量粮。木简既记给谁，也记经手的人。"),
        say("粮数写到石、斗，还有分数。黑夫和惊得托家里寄衣钱。到迁陵这一简，我们看见另一个戍卒怎么领粮。久铁后来去了哪里，简里没有写。"),
      ],
      actions:[
        point("久铁是巫县来的戍卒","qianling"),
        county("久铁是巫县来的戍卒","person","久铁 · 来自巫县的戍卒","在迁陵领口粮"),
        {type:"focus-clear",cue:"田官这边经办发粮"},
        chain("田官这边经办发粮",rations,0),
        chain("叫扁的令史",rations,1),
        chain("木简既记给谁",rations,2),
        documentMark("粮数写到石","9-762 · 口粮数与经办人"),
      ],
      sources:[grain,excavated,letter],
    },
    {
      phase:"action",map:"qin",segment:1,regionalCamera:camera("dispatch",xiangxi,[109.75,29,1.70]),
      heading:"乡里缺了送公文的人，县里还要查问",
      when:"前215年 · 秦始皇三十二年",area:"迁陵县 · 启陵乡",sites:["qianling"],
      opening:"用简牍上的公文往返说明乡县怎么打交道。启陵乡的确切位置未落图。",
      caption:"8-157 · 乡报缺员，县廷批转",
      spoken:[
        say("启陵乡也给迁陵县送过一份请示。乡里缺送公文的人，也报了管里的人缺员，请县里任命人手。"),
        say("县里的官员核问成里已有管事的人，为什么还要再任一个。县丞、县尉经手，答复传回乡里。"),
        say("另外一枚写着迁陵以邮行洞庭的木检，就像公文外的封套。上面的字告诉送信人，这份文书往哪里送。"),
      ],
      actions:[
        point("迁陵县送过一份请示","qianling"),
        chain("迁陵县送过一份请示",postal,0),
        documentMark("请县里任命人手","8-157 · 启陵乡请示","另外一枚写着迁陵"),
        chain("县里的官员核问",postal,1),
        chain("答复传回乡里",postal,2),
        county("另外一枚写着迁陵","tablet","邮检 · 迁陵以邮行洞庭","封护公文，木检写明送往何处","message"),
      ],
      sources:[posting,envelope,archives],
    },
    {
      phase:"action",map:"qin",segment:1,regionalCamera:camera("fields",xiangxi,[109.75,29,1.70]),
      heading:"吾武想种田，憗想种桑",
      when:"前214年、前212年 · 两件申请",area:"迁陵县 · 高里与南里",sites:["qianling"],
      opening:"两件申请相隔两年。流程图表示文书怎样递交，村落和田地的确址未定。",
      caption:"9-2350 与 9-14 · 两份不同的垦地申请",
      spoken:[
        say("要开荒，也得留下文书。前二百一十四年，高里的吾武申报，想把武门外六亩荒地开成田。"),
        say("两年后，南里的寡妇憗也以自己的名义申报。她看中旧桑地，想继续种桑。"),
        say("这类申请写清地块和用途，乡里登记上报，田官复查备案。简牍到了这里，没告诉我们两户后来收成怎样。"),
      ],
      actions:[
        point("高里的吾武","qianling"),
        county("高里的吾武","person","吾武 · 高里民户","9-2350 · 申请垦六亩荒地"),
        documentMark("武门外六亩","9-2350 · 吾武申请六亩","南里的寡妇憗"),
        county("南里的寡妇憗","person","憗 · 南里的寡妇","9-14 · 以本人名义申报旧桑地"),
        documentMark("想继续种桑","9-14 · 憗申请种桑","乡里登记上报"),
        {type:"focus-clear",cue:"这类申请写清"},
        chain("这类申请写清",fields,0),
        chain("乡里登记上报",fields,1),
        chain("田官复查备案",fields,2),
      ],
      sources:[land,commandery],
    },
    {
      phase:"aftermath",map:"qin",segment:1,regionalCamera:camera("handoff",broad,[110.5,31,1.35]),
      heading:"回到咸阳，接一封留在沙丘的信",
      when:"前210年 · 秦始皇最后一次巡行",area:"迁陵 → 咸阳 · 沙丘在东",sites:["qianling","xianyang","shaqiu"],
      opening:"从里耶拉回秦的全图。这里按方位引出下一篇，巡行路线在沙丘篇展开。",
      caption:"秦统一后的疆域年例 · 沙丘标区域方位",
      spoken:[
        say("这些木简后来埋在里耶，留下县里怎样处理户籍、田事、粮食和公文。它们也留下了蛮强、吾武、憗和久铁的名字。","memory"),
        say("再把图拉回咸阳。秦始皇三十七年，他在东方巡行，走到今天河北邢台一带的沙丘。","resolution"),
        say("县里发公文，封套要写明送往何处。沙丘也有一封命人回咸阳的信。它封好了，却没有送出去。","resolution"),
      ],
      actions:[
        point("埋在里耶","qianling"),
        county("埋在里耶","tablet","迁陵 · 县廷留下的档案","木简把办事的人写了下来","memory"),
        point("拉回咸阳","xianyang"),
        focus("拉回咸阳","xianyang","fort","咸阳 · 秦都","始皇此时正在外巡行","geography"),
        move("拉回咸阳","从湘西的迁陵拉回关中。下一篇从秦都转向东面的巡行车队。",[111.7,33.9,1.07]),
        point("邢台一带的沙丘","shaqiu"),
        focus("邢台一带的沙丘","shaqiu","letter","沙丘 · 一封没发出的信","始皇最后一次巡行的终点"),
      ],
      relatedStories:[link("emotion-treachery-zhao-gao","沙丘的车继续向前")],
      sources:[archives,excavated,annals,shaft],
    },
  ],{eraLabel:"秦朝",shortLabels:true});
}
