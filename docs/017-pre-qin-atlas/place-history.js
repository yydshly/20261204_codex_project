window.PRE_QIN_PLACES = (() => {
  const groups = [
    ["滇中元谋盆地","元谋的古人类牙齿、石器和盆地地层，把滇中的人类活动推到很早的年代。牙齿提供形态线索，地层帮助估算年代，可与北方遗址分别对照。","yuanmou"],
    ["滇西北剑湖与滇池周边","剑川海门口的木桩、稻粟和铜器记录山间水滨聚落。较晚的滇池和星云湖墓葬留下战国至汉的铜器与礼俗。两个地区的材料可按年代和证据类型对照。","haimenkou shizhaishan","yuanmou"],
    ["关中与渭河流域","蓝田化石和半坡村落记录了渭河流域的早期人群。周人在周原与丰镐发展，裘卫铜器记下土地交割，虢季子白盘记下出征和赏赐。秦石鼓保留秦系文字，战国时秦又在关中迁都、修渠。","lantian banpo zhouyuan-shang bronze-zhou qiuwei-land gonghe zhou-xuan western-end qin-yong qin-mu qin-stone-drums shang-yang xianyang fan-ju zhengguo hanfei"],
    ["甘青与陇东","大地湾、马家窑和齐家坪记录了西北地区的旱作、彩陶和早期金属工艺。到战国，陇东又是秦与义渠长期交往、争夺的地方。","dadiwan majiayao qijia qin-yiqu"],
    ["燕山南北与辽西","兴隆洼房址和牛河梁遗存留下早期聚落与礼仪的线索。青铜时代，大甸子有城墙和彩陶，小黑石沟留下礼器与车马具。燕山以南的琉璃河和战国燕下都则记录了燕国发展，辽西器物也反映出东北方向的交流。","nihewan zhoukoudian upper-cave xinglongwa niuheliang dadianzi xiaoheishigou yan yan-xiadu yan-liaoxi fall-yan"],
    ["汾河谷地与上党","丁村留下旧石器遗存，陶寺记录了更晚的古城。晋国在晋南立足，三家灭智发生于汾河谷地北段的晋阳。此后魏在晋南经营安邑，秦赵后来又在上党争夺。","dingcun taosi jin-west jinyang-battle wei-reforms changping","jin-split"],
    ["河南中南部与淮河上游","灵井记录较早的人类活动，贾湖与裴李岗记录定居后的生产和手工艺。进入东周，郑国在新郑铸刑书。这里后来先后由韩与秦控制。","lingjing jiahu peiligang zhou-zheng zichan-law han-zheng fall-han"],
    ["伊洛、郑洛与崤函","双槐树和古城寨记录了史前聚落的变化。青铜时代，二里头、偃师和郑州留下不同的都邑遗存。东周定都洛邑以后，崤函和黄河两岸屡有争夺，战国时秦在洛阳城南的伊阙击败韩魏。","shuanghuaishu guchengzhai yu erlitou bronze-erlitou yanshi zhengzhou shells chengzhou east-move guo-conquest chu-zhuang xiao-battle jin-split money hangu-coalition yique zhou-end"],
    ["殷墟与豫北","在安阳，较早的洹北商城和晚商殷墟留下了商代不同阶段的建筑和器物。再往后，牧野之战及周初东征改变了这里的归属。","huanbei yinxu oracle fuhao muye zhou-east-campaign iron","zhengzhou"],
    ["邯郸与太行山东麓","邯郸是战国赵都。赵武灵王推行胡服骑射，赵向北与中山往来并最终兼并中山。长平战后，魏、楚援军使邯郸解围。到前228年，秦再次攻下邯郸。","zhao-clothing zhongshan handan-relief fall-zhao","changping"],
    ["海岱与鲁中","大汶口与海岱龙山留下聚落和墓葬。西周初年齐、鲁在山东一带立足。春秋的齐桓公任用管仲，经由会盟扩大影响。战国临淄与兰陵又留下讲学和城邑资料。","dawenkou longshan qi-founding lu guan-zhong tax-lu confucius tian-qi jixia yan-qi xunzi fall-qi","qi-hegemon"],
    ["豫东、鲁西与淮泗","豫东、鲁西一带连接中原和海岱。葵丘、黄池及宋国弭兵留下不同阶段的会盟记录。桂陵和马陵则是理解战国齐魏争夺的两站。这里也与墨家、庄周及大梁的游说活动有关。","qi-hegemon chengpu song-peace huangchi mozi guiling zhuangzi maling mengzi fall-wei"],
    ["江汉平原与汉水","屈家岭和石家河留下稻作与古城线索。商周时期这里连接中原、曾国和早期楚，战国楚墓又留下简牍、丝织和水陆通行文物。","qujialing shijiahe panlong yejiashan chu-west zhou-zhao-south wu-chu zeng wuqi-chu ejun baoshan qin-chu-alignment mashan guodian ying"],
    ["长江下游与太湖","凌家滩和良渚留下玉器、墓葬及水利遗存。西周铜簋提供分封线索。吴曾由这里沿长江入楚，后来越灭吴，接管太湖一带并继续向北活动。","lingjiatan liangzhu yihou-gui wu-yue","wu-chu yue-after-wu"],
    ["钱塘江与浙东","上山的稻作、井头山的海岸生计和河姆渡的水乡聚落，记录了先民利用环境的不同方式。到东周，会稽成为读懂越国活动的重要参照。","shangshan jingtoushan hemudu yue-after-wu"],
    ["江西与赣江流域","仙人洞提供很早的陶器线索，吴城与新干大洋洲则留下更晚的青铜时代遗存。几处发现分别记录了不同时期的制作工艺。","xianrendong wucheng dayangzhou"],
    ["成都平原与岷江","宝墩、三星堆与金沙展现了成都平原不同时段的聚落与礼仪。秦入巴蜀后，青川田律和都江堰为理解地方治理与水利提供了不同证据。","baodun sanxingdui jinsha bashu qingchuan dujiangyan"],
    ["长江三峡与乌江下游","巫山大溪保留早期江边聚落的生活材料，涪陵小田溪的墓葬则留下战国前后巴人的乐器与礼俗。两处可沿长江对照年代和证据。","daxi ba-local-society"],
    ["东南沿海与岭南河谷","昙石山的贝器和石峡的玉器记录了不同生计与交流。战国时，银岗窑址、揭阳墓群与右江铜鼓又让各地工艺的差别变得可见。","tanshishan shixia yingang jieyang-zhongxia guogailing"],
    ["黄土高原北部与河套","石峁是早期石城遗址。到战国，云中的故城、阿鲁柴登的北方金饰和黄河西岸的争夺，分别留下城址、礼仪与边地政治的线索。","shimao hexifort qin-retakes-hexi zhao-yunzhong aluchaideng"],
    ["淮河中游","楚国的政治重心从江汉旧郢东移，经陈和钜阳，后来迁到寿春。寿春周边的楚墓保留晚期楚国的礼器和丧葬材料。","chu-shouchun fall-chu","ying ejun"],
    ["洞庭湖东岸与汨罗","汨罗保存了关于屈原的传说和纪念传统。把这里与江汉旧都郢和荆门楚简的出土地放在一起，可以分辨传世文学、纪念地点与考古材料。","chuci","ying guodian"]
  ];
  return new Map(groups.flatMap(([name,summary,keys,nearby]) => {
    const ids = keys.split(" ");
    const area = {name,summary,ids:nearby ? [...ids,...nearby.split(" ")] : ids};
    return ids.map(id => [id,area]);
  }));
})();
