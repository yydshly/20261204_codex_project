const assets = "assets/tour/sources/";

const linLetter = {
  file:assets+"lin-letter-manuscript.webp",
  title:"林觉民《与妻书》手迹书影",buttonText:"查看手迹",kind:"1911年家书 · 手迹书影",
  summary:"写在白手帕上的《与妻书》，纵行自右向左读。这张书影与福建博物院收藏的文物对应。",
  credit:"林觉民 · 公共领域书影",
  source:"https://commons.wikimedia.org/wiki/File:林覺民與妻書.pdf",
  evidence:"https://tyjrswt.fj.gov.cn/xwzx/sxdt/202503/t20250331_6789521.htm",
};

export const materials = [
  {
    beat:"jinshi-museum-edition",place:"linan",file:assets+"jinshi-weifang-edition.webp",
    title:"《金石录》馆藏书影",buttonText:"看《金石录》书影",kind:"潍坊市博物馆藏本外观",
    summary:"图为潍坊市博物馆收藏的一部《金石录》的外观，照片未注明该本版刻年代。南宋龙舒郡斋刻本的存世情况见国家图书馆版本说明。照片缩小并转存为 WebP。",
    credit:"Ngguls 摄 · CC0 1.0",
    source:"https://commons.wikimedia.org/wiki/File:金石录书影.jpg",
    evidence:"https://www.nlc.cn/migrated/www.nlc.cn/newhxjy/wjsy/wjls/wjqcsy/wjd28q/d28qtzdt/201011/P020101124400116511323.pdf#page=1",
    license:"https://creativecommons.org/publicdomain/zero/1.0/",
  },
  {
    beat:"huangzhou-cold-food-hand",place:"huangzhou",file:assets+"huangzhou-hanshi-handscroll.webp",
    title:"苏轼《黄州寒食诗》手迹",buttonText:"查看《寒食诗》手迹",kind:"宋代书迹 · 手卷正文",
    summary:"诗写于1082年，手卷书写日期未定。书影为苏轼正文，黄庭坚跋见馆藏全卷。图像转存为 WebP。",
    credit:"苏轼书 · 台北故宫博物院藏 · 公共领域书影",
    source:"https://commons.wikimedia.org/wiki/File:Su_Shi-_Huangzhou_hanshi_tie.jpg",
    evidence:"https://digitalarchive.npm.gov.tw/Collection/Detail?dep=P&id=14714",
    license:"https://creativecommons.org/publicdomain/mark/1.0/",
  },
  {
    beat:"dunhuang-mulian-scroll",place:"sanjie",file:assets+"dunhuang-mulian-p2193.webp",
    title:"敦煌写本《目连缘起》P.2193",buttonText:"看《目连缘起》",kind:"敦煌写本 · 页面局部",
    summary:"这件写本卷末有道真的题记。图为正面文字的一段，完整扫描件可在出处中查看。书影缩小并转存为 WebP。",
    credit:"法国国家图书馆藏 · Pelliot chinois 2193 · 公共领域",
    source:"https://commons.wikimedia.org/wiki/File:Pelliot_chinois_2193_-_btv1b100994326_(02_of_13).jpg",
    evidence:"https://cave17.e-dunhuang.com/item/FRA.BNF.Pel@2193@WX.Chs.html",
    license:"https://creativecommons.org/publicdomain/mark/1.0/",
  },
  {
    beat:"cao-wutai-mural",place:"mogao",file:assets+"mogao-cave-61-wutai.webp",
    title:"莫高窟第61窟《五台山图》",buttonText:"查看《五台山图》",kind:"五代壁画 · 西壁",
    summary:"壁画位于敦煌，描绘太原经五台山至镇州的地理与沿途生活。原图缩小并转码。",
    credit:"五代画工姓名不详 · 公共领域",
    source:"https://commons.wikimedia.org/wiki/File:莫高窟五臺山圖.jpg",
    evidence:"https://www.dha.ac.cn/info/1425/3588.htm",
    license:"https://creativecommons.org/publicdomain/mark/1.0/",
  },
  {
    beat:"dachen-beach-archive",place:"shore",file:assets+"dachen-evacuation-80-g-654920.webp",
    title:"1955年2月 · 大陈岛岸等船",buttonText:"查看撤离照片",kind:"美国海军档案照片",
    summary:"大陈撤离期间，军民在岛岸等待上船，水边可以看到登陆艇。照片的存档说明没有精确到图上示意的滩头。照片缩小并转码。",
    credit:"美国海军 · 80-G-654920 · 公共领域",
    source:"https://commons.wikimedia.org/wiki/File:80-G-654920_Tachen_Islands_evacuation,_February_1955.png",
    evidence:"https://tcmb.culture.tw/zh-tw/detail?id=753711&indexCode=Culture_Media",
    license:"https://creativecommons.org/publicdomain/mark/1.0/",
  },
  {
    beat:"baoji-identified-stone-drums",place:"baoji",file:assets+"palace-er-shi-drum.webp",
    title:"北京故宫博物院藏「而师」石鼓",buttonText:"查看石鼓",kind:"馆藏实物照片",
    summary:"照片摄于2010年，所摄为石鼓之一。这批石鼓原存国子监，抗战期间随北路迁运，后归北京。照片缩小、转码，同许可发布。",
    credit:"Mlogic（Yan Li）· CC BY-SA 3.0",
    source:"https://commons.wikimedia.org/wiki/File:Stone_Drum_Er_Shi.jpg",
    evidence:"https://www.dpm.org.cn/lemmas/244933.html",
    license:"https://creativecommons.org/licenses/by-sa/3.0/",
  },
  {
    beat:"song-north-station-photo",place:"northStation",file:assets+"song-shanghai-station-1908.webp",
    title:"1908年的沪宁铁路上海站",buttonText:"查看站房旧照",kind:"车站旧照",
    summary:"照片据图档标注摄于1908年。宋教仁1913年遇刺时，这里是沪宁铁路的上海站，后来才改称上海北站。",
    credit:"摄影者不详 · 公共领域",
    source:"https://commons.wikimedia.org/wiki/File:Shanghai_(North)_Railway_Station,_1908.jpg",
    evidence:"https://www.shanghai.gov.cn/shanghai/newshanghai/上海通志.pdf#page=305",
  },
  {...linLetter,beat:"lin-wife-original",place:"hongkong"},
  {...linLetter,beat:"lin-letter-in-collection",place:"museum"},
  {
    beat:"translate",place:"temple",file:assets+"wild-goose-pagoda.webp",
    title:"西安大雁塔",kind:"现地照片",
    summary:"大慈恩寺的大雁塔与保存玄奘带回的佛经、经像有关。照片拍摄于2014年。",
    credit:"O.Mustafin · CC0 1.0",
    source:"https://commons.wikimedia.org/wiki/File:Big_Wild_Goose_Pagoda_1.jpg",
    evidence:"https://whc.unesco.org/en/list/1442/maps",
  },{
    beat:"write",place:"puzhou",file:assets+"yan-requiem.webp",
    title:"颜真卿《祭侄文稿》局部",kind:"馆藏文物",
    summary:"颜真卿于758年写下的祭文草稿，纪念在常山遇难的侄子颜季明。原卷现藏台北故宫博物院。",
    credit:"颜真卿 · 公共领域",
    source:"https://commons.wikimedia.org/wiki/File:Yan_Zhenqing_Ji_Zhi_Wen_Gao.jpg",
    evidence:"https://digitalarchive.npm.gov.tw/Collection/Detail/3?dep=P",
  },{
    beat:"zhang-mural",place:"mogao",file:assets+"zhang-mogao.webp",
    title:"《张议潮统军出行图》局部",kind:"晚唐壁画",
    summary:"敦煌莫高窟第156窟的壁画之一。画面保留了归义军出巡的仪仗与队列。",
    credit:"晚唐画工，姓名不详 · 公共领域",
    source:"https://commons.wikimedia.org/wiki/File:Dunhuang_Zhang_Yichao_army.jpg",
    evidence:"https://www.dha.ac.cn/info/1425/3631.htm",
  },{
    beat:"repair",place:"palace",file:assets+"luoyang-gate.webp",
    title:"洛阳应天门遗址博物馆",kind:"遗址保护展示",
    summary:"应天门是隋唐洛阳宫城的南门。照片拍摄于2025年，所见外观是原址上的现代保护展示建筑。",
    credit:"Rongcan Lu · CC0 1.0",
    source:"https://commons.wikimedia.org/wiki/File:Yingtian_Gate,Luoyang.jpg",
    evidence:"https://www.ly.gov.cn/public-jc/2024/06-13/6103.html",
  },
  {
    beat:"pan-river-book",place:"sizhou",file:assets+"pan-river-map.webp",
    title:"《河防一览·两河全图》· 泗州与明祖陵",kind:"万历年间古图局部",
    summary:"图中画了泗州州城、明祖陵和一带水道。图按旧式方位绘制，上南下北。导览地图另以史载地望定位。",
    credit:"潘季驯编 · 公共领域",
    source:"https://commons.wikimedia.org/wiki/File:Ming_Zuling_1590.jpg",
    evidence:"https://www.shuge.org/view/he_fang_yi_lan/",
  },

  {
    beat:"dai-surviving-edition",place:"tongcheng",file:assets+"dai-nanshan-cover.webp",
    title:"《戴南山集》封面",buttonText:"查看书影",kind:"民国印本 · 馆藏书影",
    summary:"中国国家图书馆所藏民国印本，馆藏记录署约1933年。它展示后世怎样重印戴名世的文章。",
    credit:"中国国家图书馆藏 · 公共领域",
    source:"https://commons.wikimedia.org/wiki/File:NLC416-14jh001744-65361_戴南山集.pdf",
    evidence:"https://www.shidianguji.com/book/XXSK0000/chapter/1mm1365dvuply",
  },
];

export function materialFor(shot) {
  const card = materials.find(({beat,place}) => shot.actions?.some(action=>action.beat===beat && action.place===place));
  if (!card) return null;
  const timing = shot.actions.find(({beat,place})=>beat===card.beat && place===card.place);
  return {...card,timing};
}
