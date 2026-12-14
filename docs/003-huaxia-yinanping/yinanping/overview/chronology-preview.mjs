import {earlyPolities,highlightCore} from "./early-polities.mjs";
import {place,words,at,label,focus,steer,route} from "./late-ming-frames.mjs";
import {fangTerritories} from "./fang-territories.mjs";
import {yuQianTerritories} from "./yu-qian-territories.mjs";
import {panTerritories} from "./pan-territories.mjs";
import {epilogueSites} from "./epilogue.mjs";
import {dachenWater} from "./dachen-water.mjs";
import {eurasiaInset} from "./eurasia-inset.mjs";
import {feishuiTerritories,feishuiMapCredit} from "./feishui-territories.mjs";

const yinxu = ["联合国教科文组织 · 殷墟","https://whc.unesco.org/en/list/1114/"];
const fenghao = ["中国社会科学网 · 丰镐遗址考古","https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552703.shtml"];
const zhou = ["《史记·周本纪》","https://zh.wikisource.org/wiki/史記/卷004"];
const shang = ["《史记·殷本纪》","https://zh.wikisource.org/wiki/史記/卷003"];
const enfeoffment = ["中国社会科学网 · 先秦族群迁徙融合与华夏文明进程研究","https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552640.shtml"];
const wu = ["《史记·吴太伯世家》","https://zh.wikisource.org/wiki/史記/卷031"];
const reform = ["《史记·商君列传》","https://zh.wikisource.org/wiki/史記/卷068"];
const qin = ["《史记·秦始皇本纪》","https://zh.wikisource.org/wiki/史記/卷006"];
const letter = ["湖北省博物馆 · 睡虎地秦简墓黑夫家信木牍","https://hbww.org.cn/zhujian/p/5381.html"];
const qinLaw = ["湖北省博物馆 · 云梦睡虎地秦简","https://www.hbww.org.cn/zgzb/p/6912.html"];
const chuHan = ["《史记·高祖本纪》","https://zh.wikisource.org/zh-hans/史記/卷008"];
const lateHan = ["《三国志·魏书·武帝纪》","https://zh.wikisource.org/zh-hans/三國志/卷01"];
const jiKang = ["《晋书》卷四十九 · 嵇康和向秀传","https://zh.wikisource.org/zh-hans/晉書/卷049"];
const jinFounding = ["《晋书》卷三 · 武帝纪","https://zh.wikisource.org/zh-hans/晉書/卷003"];
const jinConflict = ["《晋书》卷五十九 · 八王传","https://zh.wikisource.org/zh-hant/晉書/卷059"];
const jinFalls = ["《晋书》卷五 · 怀帝纪","https://zh.wikisource.org/zh-hans/晉書/卷005"];
const jinCourt = ["《晋书》卷六 · 元帝纪","https://zh.wikisource.org/zh-hant/晉書/卷006"];
const zuTi = ["《晋书》卷六十二 · 祖逖传","https://zh.wikisource.org/zh-hans/晉書/卷062"];
const liuSong = ["《宋书》卷三 · 武帝纪下","https://zh.wikisource.org/wiki/宋書/卷3"];
const weiAnnals = ["《魏书》卷四下 · 世祖纪下","https://zh.wikisource.org/wiki/魏書/卷4下"];
const zhouAnnals = ["《周书》卷六 · 武帝纪下","https://zh.wikisource.org/wiki/周書/卷06"];
const suiFounding = ["《隋书》卷一 · 高祖纪上","https://zh.wikisource.org/zh-hans/隋書/卷01"];
const suiAnnals = ["《隋书》卷二 · 高祖纪下","https://zh.wikisource.org/zh-hans/隋書/卷02"];
const hexi = ["《汉书·卫青霍去病传》","https://zh.wikisource.org/wiki/漢書/卷055"];
const envoy = ["《汉书·李广苏建传》","https://zh.wikisource.org/wiki/漢書/卷054"];
const defense = ["《后汉书·耿弇列传》附耿恭传","https://zh.wikisource.org/wiki/後漢書/卷19"];

const suiCanal = ["《隋书》卷三 · 开通济渠","https://zh.wikisource.org/zh-hans/隋書/卷03"];
const tangFounding = ["《旧唐书》卷一 · 高祖本纪","https://zh.wikisource.org/zh-hans/舊唐書/卷1"];
const tangCanalMap = ["中国疆域变迁 · 隋统一与运河","../geography/#chapter/sui-reunion"];
const xuanzang = ["国家图书馆《文津流觞》·《大唐大慈恩寺三藏法师传》","https://www.nlc.cn/upload/attachments/2025-07-15/24265a9c.pdf"];
const xuanzangRoute = ["《品读中华经典》· 慈恩传中的西行与译经","https://www.12371.cn/2020/06/16/VIDE1592239923542411.shtml"];
const anRevolt = ["《资治通鉴》卷二一六 · 安禄山起兵","https://zh.wikisource.org/zh-hans/資治通鑑/卷216"];
const tangDefense = ["《新唐书》卷一九二 · 颜杲卿、张巡、许远与南霁云","https://zh.wikisource.org/zh-hans/新唐書/卷192"];
const yuanDefends = ["《旧唐书》卷一八七下 · 袁光庭","https://zh.wikisource.org/zh-hant/舊唐書/卷187下#袁光庭"];
const xiYuNews = ["《资治通鉴》卷二二七 · 西域奏报入朝","https://zh.wikisource.org/zh-hans/資治通鑑/卷227"];
const hexiChanges = ["中国疆域变迁 · 河西走廊逐段易手","../geography/#chapter/late-tang-contraction"];
const mogao = ["敦煌研究院 · 莫高窟第156窟","https://www.dha.ac.cn/info/1425/3631.htm"];
const luoyangReturn = ["《旧五代史》卷六十三 · 张全义传","https://zh.wikisource.org/zh-hans/舊五代史/卷63#張全義"];
const fiveStates = ["中国疆域变迁 · 五代开局与汴洛易手","../geography/#chapter/five-dynasties-923"];
const liYu = ["《宋史》卷四七八 · 南唐李氏","https://zh.wikisource.org/zh-hans/宋史/卷478#南唐李氏"];
const yanYun = ["中国疆域变迁 · 燕云易手与北宋立国","../geography/#chapter/northern-song-unification"];

const yangYeSources = ["《宋史》卷二七二 · 杨业传","https://zh.wikisource.org/zh-hans/宋史/卷272#杨业"];
const chanzhouSources = ["《续资治通鉴长编》卷五十八 · 澶州与宋辽和议","https://zh.wikisource.org/zh-hans/續資治通鑑長編/卷058"];
const fanSources = ["钱公辅《义田记》· 置田、分米与掌管","https://www.shidianguji.com/book/SBCK192/chapter/SBCK192_603"];
const zhengSources = ["郑侠《西塘集》卷一 · 进呈《流民图》","https://zh.wikisource.org/zh-hans/西塘集_(四庫全書本)/卷1"];
const southernSongMap = ["中国疆域变迁 · 辽金更替与宋室南渡","../geography/#chapter/song-jin"];
const gaozongSources = ["《宋史》卷二四 · 高宗纪","https://zh.wikisource.org/zh-hans/宋史/卷024"];
const zongSources = ["《宋史》卷三六〇 · 宗泽传","https://zh.wikisource.org/zh-hans/宋史/卷360#宗泽"];
const zongAfter = ["《建炎以来系年要录》卷二十六 · 守军与居民离京","https://www.shidianguji.com/book/CADAL01034167/chapter/1l47xns7b3ndz"];
const yueSources = ["《宋史》卷三六五 · 岳飞传","https://zh.wikisource.org/zh-hans/宋史/卷365"];
const mongolMap = ["中国疆域变迁 · 蒙古诸部统一与元朝建立","../geography/#chapter/mongol-to-yuan"];
const mengSources = ["《宋史》卷四一二 · 孟珙传","https://zh.wikisource.org/zh-hans/宋史/卷412#孟珙"];
const diaoyuSources = ["重庆市地方志办公室 · 钓鱼城","https://dfz.cq.gov.cn/zqlswh/fjms_417821/202411/t20241126_13833431.html"];
const khanSources = ["《元史》卷三 · 宪宗纪","https://zh.wikisource.org/zh-hans/元史/卷003"];
const earlyYuanMap = ["中国疆域变迁 · 襄阳至崖山","../geography/#chapter/yuan-unification"];
const yashanSources = ["《宋史》卷四五一 · 张世杰、陆秀夫传","https://zh.wikisource.org/zh-hans/宋史/卷451"];
const wenSources = ["《宋史》卷四一八 · 文天祥传","https://zh.wikisource.org/zh-hans/宋史/卷418"];
const wenPoem = ["文天祥《指南后录》卷三 · 《正气歌》并序","https://zh.wikisource.org/wiki/指南後錄/卷3#正氣歌"];
const huangSources = ["陶宗仪《南村辍耕录》卷二十四 · 黄道婆","https://www.shidianguji.com/book/HY1347/chapter/1kkxj444o7uvd"];

const mingFounded = ["《明史》卷二 · 洪武元年建明与北伐","https://zh.wikisource.org/wiki/明史/卷2"];
const jingnanSources = ["《明史》卷五 · 燕军从北平到南京","https://zh.wikisource.org/wiki/明史/卷5"];
const fangSources = ["《明史》卷一四一 · 方孝孺传","https://zh.wikisource.org/zh-hans/明史/卷141"];
const fangDebate = ["杨永康 · 方孝孺拒草诏叙事的演变","https://www.aisixiang.com/data/184313.html"];
const capitalMing = ["《明史》卷七 · 迁都北京","https://zh.wikisource.org/wiki/明史/卷7"];
const zhengHe = ["《明史》卷三〇四 · 郑和传","https://zh.wikisource.org/wiki/明史/卷304#鄭和"];
const yuQian = ["《明史》卷一七〇 · 于谦传","https://zh.wikisource.org/zh-hans/明史/卷170"];
const qiSources = ["《明史》卷二一二 · 戚继光传","https://zh.wikisource.org/zh-hans/明史/卷212"];
const panSources = ["《明史》卷二二三 · 潘季驯传","https://www.shidianguji.com/zh/book/LS0024/chapter/LS0024_1126"];
const riverDefense = ["中国国家博物馆 · 《河防一览图》卷","https://www.chnmuseum.cn/zp/zpml/201812/t20181218_25436.shtml"];
const mingSuzhou = ["《明神宗实录》卷三六一 · 曹时聘与孙隆奏报苏州停织","https://www.shidianguji.com/mid-page/7395681291925979162"];
const xuSources = ["《明史》卷二五一 · 徐光启传","https://zh.wikisource.org/zh-hans/明史/卷251"];
const qinLiangyu = ["《明史》卷二七〇 · 秦良玉传","https://zh.wikisource.org/zh-hans/明史/卷270"];
const islandRefuge = ["《崇祯长编》附录 · 辽民避难聚居海岛","https://sillok.history.go.kr/mc/id/msilok_014_0040_0030_0070_0090_0010"];
const dengzhouRequest = ["《明熹宗实录》卷二十五 · 毛文龙请移家属到登州","https://sillok.history.go.kr/mc/id/msilok_013_0250_0010_0010_0060_0100"];
const yuanChonghuan = ["《明史》卷二五九 · 辽沈失守、宁远与袁崇焕案","https://zh.wikisource.org/zh-hans/明史/卷259"];
const suzhouFive = ["张溥《五人墓碑记》","https://zh.wikisource.org/zh-hans/五人墓碑記"];
const zhouSources = ["《明史》卷二四五 · 周顺昌与苏州五人","https://zh.wikisource.org/wiki/明史/卷245"];
const sheMemorial = ["北京市文物局 · 袁崇焕祠和墓","https://wwj.beijing.gov.cn/bjww/362771/362779/dlpqgzdwwbhdw/523490/index.html"];
const songYingxing = ["宋应星《天工开物·自序》","https://zh.wikisource.org/zh/天工開物/自序"];
const mingEnd = ["《明史》卷二十四 · 庄烈帝纪","https://zh.wikisource.org/wiki/明史/卷24"];
const mingQingMap = ["中国疆域变迁 · 北京两次易手","../geography/#chapter/ming-qing"];

const jiangyinChronicle = ["韩菼《江阴城守纪》","https://zh.wikisource.org/zh-hans/江陰城守紀"];
const jiangyinArchive = ["无锡市档案史志馆 · 江阴守城","https://daj.wuxi.gov.cn/doc/2009/02/17/2425257.shtml"];
const xiaLetter = ["夏完淳《狱中上母书》","https://zh.wikisource.org/zh-hans/獄中上母書"];
const liDingguo = ["《清史稿》· 李定国传","https://www.shidianguji.com/book/LS0025/chapter/1kt95ntvvd3xy"];
const zhengTaiwan = ["故宫博物院 · 隆武政权、郑成功与台湾","https://www.dpm.org.cn/court/event/159831.html"];
const taiwanChronology = ["台北市政府 · 台湾史纪年","https://www-ws.gov.taipei/Download.ashx?icon=.pdf&n=MTA5MDgxOOWkp%2BS6i%2Be0gC5wZGY%3D&u=LzAwMS9VcGxvYWQvMzI0L3JlbGZpbGUvMC8xMDc5Ny82MTExMDE3NTEzMjcxLnBkZg%3D%3D#page=2"];
const qingNorth = ["中国疆域变迁 · 准噶尔与天山","../geography/#chapter/qing-northwest"];
const qingWhole = ["中国疆域变迁 · 伊犁与盛清格局","../geography/#chapter/high-qing-frontiers"];
const daiSources = ["《清史稿》卷四八四 · 戴名世传","https://zh.wikisource.org/zh-hans/清史稿/卷484#戴名世"];
const daiPapers = ["《文史哲》· 《南山集》案与桐城戴氏家族的衰落","https://www.lhp.sdu.edu.cn/__local/2/91/7B/F30AFF0A14C851397C07B134DC8_248BBED6_DB361B.pdf#page=80"];
const caoSources = ["北京市园林绿化局 · 曹雪芹与西山","https://yllhj.beijing.gov.cn/ztxx/lhysh/rw/202509/t20250928_4212413.shtml"];
const chenYun = ["沈复《浮生六记》卷一 · 闺房记乐","https://zh.wikisource.org/zh-hans/闺房记乐"];
const guanChen = ["《清史稿》卷三七二 · 关天培与陈化成","https://zh.wikisource.org/zh-hans/清史稿/卷372"];
const hufen = ["中国国家博物馆 · 虎门炮台战事及守军合葬","https://www.chnmuseum.cn/portals/0/web/zt/fuxing/special_atc_1.html"];
const nankingTreaty = ["故宫博物院 · 1842年签订《南京条约》","https://www.dpm.org.cn/court/event/157696.html"];
const jingkouRecord = ["法芝瑞《京口偾城录》· 镇江逃难实录","https://www.shidianguji.com/book/CADAL02027740/chapter/1lah4xjjwia7c"];
const taipingMuseum = ["南京市博物总馆 · 太平天国历史陈列","https://njmuseumadmin.com/Exhibit/show/id/16"];
const tianjing = ["赵烈文《能静居日记》· 天京城陷后的居民","https://zh.wikisource.org/zh-hans/能靜居日記/同治三年六月二十三日"];
const garden = ["北京市政府 · 圆明园遗址与历史记忆","https://www.beijing.gov.cn/renwen/bjgk/hdgk/hdfy/202208/t20220822_2797517.html"];
const northeast = ["中国疆域变迁 · 黑龙江和乌苏里江边界","../geography/#chapter/amur-frontier"];
const zuoSources = ["《清史稿》卷四一二 · 左宗棠与新疆军务","https://zh.wikisource.org/zh-hans/清史稿/卷412"];
const iliTreaty = ["中国疆域变迁 · 伊犁交涉与西北新界","../geography/#chapter/late-qing-northwest"];
const dingwu = ["麻省理工学院 Visualizing Cultures · 《铁泪图》与丁戊奇荒","https://visualizingcultures.mit.edu/tears_from_iron/tfi_essay01.html"];
const zhiyuan = ["辽宁省文化和旅游厅 · 致远舰水下考古调查","https://whly.ln.gov.cn/whly/wlzt/lnww/qgsdkg/17B1A339016644999B6D5C567BEA7F5C/"];
const taiwanChange = ["中国疆域变迁 · 甲午战后台湾与澎湖管辖变化","../geography/#chapter/taiwan-penghu"];
const bagua = ["彰化县政府 · 乙未战事与八卦山","https://www.chcg.gov.tw/ch2/print_all.aspx?bull_id=279150"];
const tanSources = ["梁启超《谭嗣同传》","https://zh.wikisource.org/zh-hans/譚嗣同傳"];
const zhanRail = ["吉林铁路博物馆 · 詹天佑签发的京张铁路获奖牌执照","https://museum.jty.edu.cn/Home/Content/101"];
const linJuemin = ["福建党史方志网 · 林觉民和《与妻书》","https://www.fjdsfzw.org.cn/2021-11-10/content_109391.html"];
const republicChronology = ["辛亥革命博物院 · 辛亥革命年表","https://1911museum.cn/list_30.html"];

const earlyRepublicMap = ["中国疆域变迁 · 民国立国、接收范围与实际管辖","../geography/#chapter/republic-founding"];
const songJiaoren = ["湖南省档案馆 · 宋教仁","https://sdaj.hunan.gov.cn/sdaj/wszt/xxsl/xxrw/200609/t20060928_1977864.html"];
const songCase = ["北京大学 · 刺宋案事实和证据争议","https://news.pku.edu.cn/info/7921/2934741.htm"];
const shenShou = ["江苏省档案馆 · 南通女工传习所与沈寿","https://dajs.gov.cn/art/2017/2/3/art_120_9947.html"];
const mayFourth = ["外交部 · 1919年五四运动","https://www.fmprc.gov.cn/web/ziliao_674904/historytoday_674971/200305/t20030504_9284558.shtml"];
const republicanMovements = ["《中国共产党简史》· 五四运动、建党和北伐","https://www.sport.gov.cn/n4/n133/n136/c321731/content.html"];
const northernExpedition = ["应急管理部党史专题 · 北伐战争","https://www.mem.gov.cn/xw/ztzl/2021/dsxxjy/xxfd/202103/t20210329_382246.shtml"];
const republicPhotoHistory = ["中国文化研究院 · 北伐、南京国民政府与东北易帜","https://www.chiculture.org.hk/index.php/sc/photo-story?topicid=2718"];
const occupationMap = ["中国疆域变迁 · 东北被占、全面抗战与战后受降","../geography/#chapter/wartime-occupation"];
const zhaoLetter = ["中国人民大学家书博物馆 · 赵一曼遗书与陈掖贤抄录","https://www.moe.gov.cn/jyb_xwfb/xw_zt/moe_357/2025/2025_zt16/jqwhll/202509/t20250919_1413974.html"];
const zhaoProtection = ["《东北抗日烈士传》赵一曼传略 · 脱逃经过","https://m.krzzjn.com/show-2327-107387.html"];
const palaceMove = ["故宫博物院 · 文物南迁史料馆","https://www.dpm.org.cn/topic/move_south/index.html"];
const palaceWest = ["故宫博物院 · 文物西迁","https://www.dpm.org.cn/lemmas/240835.html"];
const warehouse = ["上海四行仓库抗战纪念馆 · 追忆上海四行仓库保卫战","https://www.ccphistory.org.cn/shds/shhm/content/99c49841-e546-42fe-9278-bdbd60a1a0c6.html"];
const warehouseRecords = ["台湾图书馆所收研究 · 守军与工部局资料","https://www.ntl.edu.tw/public/ntl/4216/%E9%AB%98%E5%AE%9C%E5%AE%8F%E5%85%A8%E6%96%87.pdf#page=155"];
const nanjingAlbum = ["人民日报 · 南京大屠杀纪念馆研究馆员谈罗瑾、吴旋与相册","https://paper.people.com.cn/rmrb/pc/content/202512/13/content_30120275.html"];
const taierzhuang = ["国家档案局 · 台儿庄战报及战区电文","https://www.saac.gov.cn/zt/2014-09/03/content_65288_5.htm"];
const luArchive = ["重庆市档案馆 · 民生公司抗战文书","https://jda.cq.gov.cn/web/article/web/content_1463121864266047488.html"];
const yichangArchive = ["宜昌市档案馆 · 宜昌大抢运与码头工人","https://daj.yichang.gov.cn/content-62300-974932-1.html"];
const liandaTravel = ["清华大学校史馆 · 西南联大旅行团与抵昆","https://xsg.tsinghua.edu.cn/info/1003/3681.htm"];
const liandaRoutes = ["清华大学校史馆 · 西南联大三条入滇路线","https://xsg.tsinghua.edu.cn/info/1003/3522.htm"];
const liandaMemories = ["西南联大博物馆 · 汪曾祺《跑警报》","https://bwg.ynnu.edu.cn/info/1043/1362.htm"];
const yupingTravel = ["玉屏县政府 · 当地住户和商家接待旅行团","https://www.yp.gov.cn/contents/2025/06/26/receive-7e0b2513-1158-49e3-8518-0e4a1421f0d5.html"];
const nanqiao = ["国家档案局 · 南侨机工档案名录及原件","https://www.saac.gov.cn/mowcn/cn/c100513/202104/77d37779d7534cdd8e7f2ff73bf05ed9/files/882996d668c84e30a8c56bf79e1849ee.pdf#page=17"];
const nanqiaoChen = ["广东省侨联 · 陈团圆回国参加运输","https://www.gdql.org.cn/dsdt/content/post_1304692.html"];
const henanFamine = ["美国驻华使馆1942年11月公文 · 河南灾情","https://history.state.gov/historicaldocuments/frus1942China/d200"];
const henanPeople = ["威斯康星大学密尔沃基分校图书馆 · 福尔曼拍摄的河南灾民底片","https://collections.lib.uwm.edu/digital/collection/agsphoto/id/4573/"];
const henanRail = ["Mark Baker · Spaces of Starvation，陇海铁路与河南大饥荒","https://agrarianstudies.macmillan.yale.edu/sites/default/files/files/Spaces%20of%20Starvation%20-%20BAKER.pdf#page=15"];
const dongjiArchive = ["浙江省档案馆 · 东极渔民营救英军战俘","https://www.zjda.gov.cn/art/2024/10/21/art_1402546_58924021.html"];
const dongjiResearch = ["浙江省委党史和文献研究室 · 三名获救战俘的营救及转送","https://www.zjds.org.cn/zhyj/44855.jhtml"];
const taiwanSurrender = ["中国疆域变迁 · 台澎受降与行政接收","../geography/#chapter/taiwan-penghu"];
const wenYiduo = ["清华大学校史馆 · 闻一多与最后一次讲演","https://xsg.tsinghua.edu.cn/info/1004/3064.htm"];
const huaihai = ["国防部 · 淮海战役纪念馆与群众支前","https://www.mod.gov.cn/gfbw/gfjy_index/js_214151/4886300.html"];
const dongCart = ["中国国家博物馆 · 董力生的支前独轮车","https://www.chnmuseum.cn/zp/zpml/gmww/202209/t20220907_257291.shtml"];
const foundingMap = ["中国疆域变迁 · 内战政局变化与1949年两岸格局","../geography/#chapter/strait-government"];

const islandSettlement = ["档案管理局 · 1955年大陈来台接待安置","https://art.archives.gov.tw/tw/art/1525-13290.html"];
const islandHistory = ["国史馆 · 据两蒋档案考察大陈撤离","https://www.drnh.gov.tw/var/file/3/1003/img/29/6_17.pdf#page=1"];
const islandLanding = ["国家电影及视听文化中心 · 大陈居民抵达基隆影像","https://tcmb.culture.tw/zh-tw/detail?id=753711&indexCode=Culture_Media"];
const islandVillages = ["国立台东生活美学馆 · 富冈渔村与大陈渔民","https://tcmb.culture.tw/zh-tw/detail?id=263349&indexCode=Culture_Object"];
const dengBiography = ["中国科学院 · 邓稼先生平与档案","https://kxrsbn.casad.cas.cn/2024/bnysml/djx/"];
const dengFamily = ["清华大学校史馆 · 许鹿希与家人合写的回忆","https://xsg.tsinghua.edu.cn/info/1004/3807.htm"];
const dengMemory = ["国家国防科技工业局转新华社 · 许鹿希编写《邓稼先传》并采访同事","https://www.sastind.gov.cn/n10086200/n10086361/n10561063/n10561044/c10566400/content.html"];
const duGuima = ["乌兰察布文明网 · 四子王旗保育院及都贵玛的回忆","https://wlcb.wenming.cn/wmpy/rmhm/202502/t20250228_8836378.shtml"];
const duInterview = ["中国新闻网 · 都贵玛口述照顾孩子","https://www.chinanews.com/gn/2017/07-13/8276473_3.shtml"];
const canalArchive = ["国家档案局 · 红旗渠建设档案","https://www.saac.gov.cn/daj/zgdawxycml/202506/7ac5bc0a9dc940d5bf1d2d226c07ea0d/files/ac822c916c15426c974e1bf609d6d886.pdf"];
const canalWork = ["中国水利报 · 平顺渠首与林县引水","https://public.zhengdong.gov.cn/02Z/1181729.jhtml"];
const lankao = ["人民日报 · 1966年通讯与兰考治沙记录","https://syss.12371.cn/2015/05/15/ARTI1431670371340553.shtml"];
const tangshan = ["国家档案局 · 唐山抗震救灾和恢复重建档案","https://www.saac.gov.cn/mowcn/cn/6sbs/202512/89f13fe3328343b1a0bc75ee42c1d5ca.shtml"];
const liuExam = ["浙江大学转载《人民日报》· 刘海峰回忆1977年高考","https://www.zju.edu.cn/2021/0301/c32861a2252753/pagem.htm"];
const specialZones = ["深圳市委统战部 · 改革开放与首批经济特区","https://tzb.sz.gov.cn/xwzx/gzdt/content/post_715334.html"];
const postRider = ["中国邮政报 · 王顺友接过马班邮路","https://www.chinapost.com.cn/newspaper/epaper/html/2021-06/11/content_134661.htm"];
const postToday = ["中国邮政 · 木里马班邮路后续","https://www.chinapost.com.cn/cn/report/2302/0183-1.htm"];
const returnArchives = ["档案管理局 · 台湾开放探亲文件","https://art.archives.gov.tw/tw/art/1608.html"];
const returnCampaign = ["人民网 · 何文德与老兵返乡运动","https://tw.people.com.cn/n1/2017/1201/c14657-29679205-2.html"];
const returnFamily = ["常州市台办 · 周纯娟返乡与父亲重逢","https://tb.changzhou.gov.cn/html/twsw/2012/QJMQNMHL_0731/6189.html"];
const returnViaHK = ["常州市台办 · 周纯娟由香港返乡的回忆","https://tb.changzhou.gov.cn/html/twsw/2017/IJQCBMHA_0926/8647.html"];
const fastSite = ["中国科学报 · 南仁东选址与望远镜建成后的调试","https://www.cas.cn/cm/202610/t20261009_5121561.shtml"];
const pearlMap = ["中国疆域变迁 · 珠江口两侧及港澳交接","../geography/#chapter/hong-kong-macao"];
const sunCase = ["《广州市天河区志》· 广州收容案的审判记载","https://www.thnet.gov.cn/thxxw/thnjj/201706/522b495e267347d497f37a97f8a54818/files/08c0c3cafcf44192b888c73eb1a21ecf.pdf#page=178"];
const rescueRule = ["国务院公报 · 城市生活无着的流浪乞讨人员救助管理办法","https://www.gov.cn/zhengce/pdfFile/2003_PDF.pdf#page=63"];
const quakeSurvey = ["中国地震局地球物理研究所 · 2008年地震震中","https://www.cea-igp.ac.cn/Uploads/Attach/mrbj/2682491872.pdf#page=1"];
const quakeRoad = ["中国地震局工程力学研究所 · 汶川地震公路桥梁震害","https://pubs.cstam.org.cn/data/article/eeed/preview/pdf/dzgcygczd200903013.pdf#page=2"];
const quakeAid = ["新华社 · 映秀湾办公楼救援统计","https://news.cctv.cn/china/20080521/107576.shtml"];
const quakeLocals = ["中国教育报 · 映秀小学教师和家长参与搜救","https://www.cernet.edu.cn/edu/shi_ye/news/200806/t20080603_300559.shtml"];
const huapingSchool = ["教育部 · 2008年华坪女高落成开学","https://hudong.moe.gov.cn/jyb_xwfb/xw_zt/moe_357/jjyzt_2022/2022_zt17/dbfc/202210/t20221020_670884.html"];
const huapingReturn = ["新华社 · 周云丽、周云翠与华坪女高","https://app.xinhuanet.com/news/article.html?articleId=d03e31aa0ae52f0fe3ae88b777319134"];
const huangCareer = ["吉林大学 · 黄大年的任教、赴英和2009年回国","https://tzb.jlu.edu.cn/info/1033/5201.htm"];
const huangLab = ["教育部 · 吉林大学团队接续黄大年的科研和教学","https://www.moe.gov.cn/jyb_xwfb/xw_zt/moe_357/2023/2023_zt08/jldx/hfgj/202307/t20230717_1069303.html"];
const stories = {
  boyi:["emotion-v4-boyi-shuqi","伯夷与叔齐"],
  zhaoWang:["emotion-v4-zhou-zhaowang","周昭王南征"],
  yuDing:["emotion-v4-yu-ding-soldiers","禹鼎里的出征者"],
  shaoGong:["emotion-v4-shao-gong","召公护太子"],
  xianGao:["emotion-folk-xian-gao","弦高犒秦师"],
  zhaoOrphan:["emotion-v4-zhao-orphan","赵氏孤儿 · 史书与戏台"],
  qiLiangWife:["civilian-spring-qi-liang-wife","杞梁妻 · 从辞郊吊到孟姜女"],
  confucius:["emotion-fl-confucius","孔子周游列国"],
  yurang:["emotion-v3-yurang-houying","豫让、侯嬴与朱亥"],
  bigan:["emotion-exp-bigan-boyi","比干与商周易代"],
  wu:["emotion-hero-wu-zixu","伍子胥与吴越"],
  shang:["emotion-exp-shang-yang","商鞅在秦国"],
  letter:["civilian-qin-family-letter","黑夫与惊的家书"],
  envoy:["return-li-ling-su-wu","苏武与李陵"],
  defense:["emotion-exp-geng-gong","耿恭与范羌"],
  jiKang:["emotion-v4-ji-kang","嵇康与向秀"],
  zuTi:["guard-early-zu-ti","祖逖和南下的乡亲"],
  liuYu:["civilian-jin-changan-fathers","刘裕北伐与长安父老"],
  xuanzang:["emotion-exp-xuanzang","玄奘西行"],
  changshan:["city-changshan","常山举兵"],
  suiyang:["city-suiyang","睢阳守城与求援"],
  yizhou:["emotion-fl-yuan-guangting","袁光庭与伊州守军"],
  shazhou:["emotion-horizon-zhang-yichao","张议潮与沙州"],
  luoyangReturn:["emotion-middle-luoyang-return","洛阳离散的农户"],
  liYu:["emotion-sent-li-yu","李煜离开金陵"],
  yangYe:["guard-medieval-yang-ye","杨业与陈家谷"],
  chanzhou:["guard-medieval-chanzhou","澶州与澶渊之盟"],
  fan:["emotion-middle-fan-estate","范仲淹和范氏义庄"],
  zhengXia:["emotion-middle-zheng-refugees","郑侠与《流民图》"],
  liQingzhao:["li-qingzhao-jinshi","李清照南渡与金石散失"],
  zongZe:["emotion-hero-zong-ze","宗泽留守开封"],
  yueFei:["return-yue-fei-withdrawal","岳飞班师与百姓南迁"],
  fishCastle:["emotion-exp-diaoyucheng","钓鱼城的守军与居民"],
  yashan:["guard-medieval-yashan","崖山船阵与南宋覆亡"],
  wen:["emotion-v4-wen-tianxiang","文天祥与《正气歌》"],
  huang:["emotion-ed-huang-daopo","黄道婆回到乌泥泾"],
  fang:["emotion-hero-fang-xiaoru","方孝孺与南京易主"],
  yuGuard:["guard-middle-yu-qian-beijing","土木堡之后守北京"],
  yuCase:["emotion-treachery-duomen","于谦与夺门之变"],
  qi:["guard-mq-taizhou","戚继光与义乌募兵"],
  pan:["emotion-fl-pan-jixun","潘季驯与黄淮运河"],
  ge:["emotion-folk-ge-cheng","织工停织与葛成投案"],
  xu:["emotion-sent-xu-guangqi","徐光启与《几何原本》"],
  liaoRefugees:["civilian-late-liaodong-refugees","辽沈失守后的渡海百姓"],
  qinLiangyu:["emotion-horizon-qin-liangyu","秦良玉与石砫土兵"],
  five:["civilian-ming-suzhou-five","苏州五人与《五人墓碑记》"],
  ningyuan:["guard-mq-ningyuan","宁远城与觉华岛"],
  she:["emotion-folk-she-guardian","佘家世代守墓"],
  songYingxing:["emotion-sent-song-yingxing","宋应星与《天工开物》"],
  chongzhen:["emotion-sent-chongzhen","北京城破与崇祯之死"],
  jiangyin:["emotion-exp-jiangyin","阎应元、陈明遇与江阴军民"],
  yangzhouMass:["city-yangzhou","扬州城陷后的居民"],
  xia:["emotion-hero-xia-wanchun","夏完淳的狱中家书"],
  liDingguo:["emotion-hero-li-dingguo","李定国与南明余部"],
  zhengTaiwan:["guard-mq-zeelandia","郑成功与热兰遮堡"],
  dai:["emotion-v4-dai-mingshi","戴名世与《南山集》"],
  cao:["emotion-v4-cao-xueqin","曹雪芹与《红楼梦》抄本"],
  chenYun:["civilian-qing-chen-yun","陈芸和《浮生六记》"],
  linZexu:["emotion-exp-lin-zexu","林则徐虎门销烟"],
  guanChen:["emotion-hero-guan-chen","关天培与陈化成"],
  zhenjiangCivilians:["civilian-late-zhenjiang-1842","镇江逃难的百姓"],
  taiping:["emotion-v4-shi-dakai","太平天国支线 · 石达开与大渡河"],
  garden:["emotion-v4-yuanmingyuan","圆明园被焚"],
  zuo:["guard-mq-western-campaign","左宗棠西征与运粮的人"],
  famine:["emotion-late-qing-iron-tears","《铁泪图》与义赈"],
  deng:["emotion-hero-deng-shichang","邓世昌与致远舰"],
  liugong:["guard-mq-liugongdao","刘公岛守岛官兵"],
  taiwan:["emotion-ed-taiwan-1895","吴汤兴与彰化八卦山"],
  tan:["emotion-horizon-tan-sitong","谭嗣同与戊戌变法"],
  zhan:["emotion-ed-zhan-tianyou","詹天佑与京张铁路"],
  linJuemin:["emotion-hero-lin-juemin","林觉民与《与妻书》"],
  songJiaoren:["emotion-v4-song-jiaoren","宋教仁从国会选举到上海遇刺"],
  shen:["emotion-republic-shen-embroidery","沈寿和女工传习所"],
  zhao:["emotion-hero-zhao-yiman","赵一曼的家书与同行的人"],
  palace:["emotion-horizon-palace-relics","护送故宫文物南迁的人"],
  sihang:["guard-modern-sihang","四行仓库与撤入租界"],
  nanjingAlbum:["civilian-republic-nanjing-evidence-album","罗瑾与吴旋留下的相册"],
  taierzhuang:["guard-modern-taierzhuang","台儿庄守军"],
  luZuofu:["emotion-sent-lu-zuofu","卢作孚与宜昌抢运"],
  lianda:["emotion-v3-xinan-lianda","西南联大迁校与复课"],
  burmaRoad:["emotion-ed-burma-road","修滇缅公路的民工"],
  nanqiao:["emotion-ed-nanqiao-drivers","沿滇缅公路回国的南侨机工"],
  henanFamine:["civilian-republic-henan-famine-railway","河南灾荒中的铁路与逃难者"],
  dongji:["emotion-folk-lisbon-maru","东极岛渔民营救英国战俘"],
  wenYiduo:["emotion-v4-wen-yiduo","闻一多的最后一次讲演"],
  dongCart:["emotion-folk-wheelbarrow","董力生与淮海战役支前"],
  dachen:["civilian-modern-dachen","大陈迁居与新村"],
  dengJX:["emotion-modern-deng-jiaxian","邓稼先和家人"],
  du:["civilian-modern-duguima","都贵玛照顾孩子"],
  canal:["emotion-ed-saihanba-hongqi","林县开凿红旗渠"],
  jiao:["emotion-exp-jiao-yulou","焦裕禄和兰考的村民"],
  tangshan:["emotion-v4-tangshan-earthquake","唐山抗震救援"],
  exam:["emotion-modern-liu-gaokao","刘海峰和恢复高考"],
  mail:["emotion-folk-wang-shunyou","王顺友走马班邮路"],
  veterans:["emotion-v4-veterans-return","台湾老兵与家属回大陆探亲"],
  nan:["emotion-exp-nan-rendong","南仁东和天眼选址"],
  sun:["emotion-modern-sun-zhigang-2003","孙志刚案与救助制度变更"],
  yingxiu:["emotion-modern-yingxiu-rescue","映秀湾的救援"],
  huaping:["emotion-folk-zhang-guimei","张桂梅和华坪女高"],
  huangDN:["emotion-exp-huang-danian","黄大年回到长春"],
};
const scene = {places:{
  yellowRiver:place("黄河",110.42,36.73),
  yangtze:place("长江",112.22,30.33),
  yin:place("殷墟 · 今安阳",114.31,36.12),
  fenghao:{...place("丰镐 · 今西安西南",108.73,34.23),labelSide:"left"},
  luoyi:place("洛邑 · 今洛阳",112.45,34.66),
  qi:{...place("齐 · 今山东北部",118.32,36.86),precision:"region"},
  lu:{...place("鲁 · 曲阜一带",116.99,35.61),precision:"region"},
  jin:place("晋都新田 · 今侯马一带",111.33,35.75),
  wu:place("吴都 · 今苏州一带",120.62,31.30),
  yue:place("会稽 · 今绍兴一带",120.58,30.00),
  qin:place("秦 · 关中",108.70,34.34),
  riverWest:place("河西 · 秦魏相争的黄河西岸",110.22,35.13),
  huaiyang:place("淮阳 · 今河南周口",114.89,33.73),
  anlu:place("古安陆 · 今云梦、安陆一带",113.753,31.020),
  changan:place("长安 · 今西安",108.94,34.26),
  hanzhong:{...place("汉中",107.03,33.07),labelSide:"left"},
  pengcheng:place("彭城 · 今徐州",117.19,34.26),
  chengdu:{...place("成都 · 蜀汉",104.07,30.66),labelSide:"left"},
  jianye:place("建业 · 孙吴",118.78,32.08),
  jiankang:place("建康 · 今南京",118.79,32.06),
  jinLuoyang:place("洛阳 · 汉魏故城一带",112.62,34.73),
  shanyang:{...place("山阳旧居 · 今焦作一带",113.45,35.23),precision:"region"},
  centralPlains:{...place("中原 · 起程地未详",114.60,35.52),precision:"region"},
  huaisi:{...place("淮泗一带 · 今淮安附近",118.96,33.57),precision:"region",labelSide:"left"},
  jingkou:place("京口 · 今江苏镇江",119.45,32.21),
  yongqiu:place("雍丘 · 今河南杞县",114.78,34.55),
  qiaoLiang:{...place("谯、梁一带",115.45,34.14),precision:"region"},
  pingcheng:place("平城 · 今山西大同",113.30,40.10),
  daxing:place("大兴 · 今西安",108.94,34.26),
  guanzhong:place("关中 · 北周的中心",108.94,34.26),
  upperYangtze:place("巴蜀 · 长江上游",107.39,29.70),
  middleYangtze:place("长江中游",114.30,30.59),
  xuZhou:place("徐州一带",117.28,34.27),
  ye:place("邺城 · 今临漳一带",114.62,36.33),
  feishui:{...place("淝水 · 今寿县附近",116.77,32.57),precision:"region"},
  luoyang:place("洛阳 · 东汉都城",112.62,34.73),
  wuwei:place("武威",102.64,37.93),
  zhangye:place("张掖",100.46,38.93),
  jiuquan:place("酒泉",98.51,39.74),
  dunhuang:place("敦煌",94.66,40.14),
  shule:{...place("疏勒城 · 地望约示",89.76,43.62),precision:"region",labelSide:"left"},
  yumen:place("玉门关 · 方向示意",93.86,40.35),
  tangLuoyang:place("洛阳 · 黄河一侧",112.57,34.72),
  canalBian:{coords:[114.34,34.80]},
  canalSu:{coords:[116.98,33.65]},
  canalHuai:{coords:[118.37,33.50]},
  jiangdu:{...place("江都 · 今扬州",119.42,32.39),labelSide:"left"},
  jinyang:place("晋阳 · 今太原一带",112.48,37.73),
  gaochang:{...place("高昌 · 今吐鲁番一带",89.53,42.85),labelSide:"left"},
  nalanda:place("那烂陀 · 今印度比哈尔邦",85.44,25.14),
  tangYutian:{coords:[79.92,37.11]},
  tangSogdia:{coords:[66.96,39.65]},
  fanyang:place("范阳 · 今北京一带",116.35,39.89),
  changshan:{...place("常山 · 今河北正定一带",114.57,38.15),labelSide:"left"},
  suiyang:place("睢阳 · 今河南商丘一带",115.65,34.39),
  linhuai:place("临淮 · 唐泗州，今江苏盱眙附近",118.45,33.05),
  longyou:{coords:[103.84,36.06]},
  yizhou:place("伊州 · 今哈密一带",93.51,42.82),
  beiting:place("北庭 · 今吉木萨尔一带",89.18,44.09),
  anxi:{...place("安西 · 今库车一带",82.96,41.72),labelSide:"left"},
  northernDetour:{coords:[100.50,45.35]},
  shazhou:{...place("沙州 · 今敦煌",94.66,40.14),labelSide:"left"},
  tiande:{...place("天德军一带 · 约位",108.20,41.00),labelSide:"left"},
  luoFarms:{...place("洛阳周围诸县 · 区域约位",112.93,34.61),precision:"region"},
  bianjing:{...place("汴京 · 今开封",114.35,34.80),labelSide:"left"},
  jinling:{...place("金陵 · 今南京",118.80,32.04),labelSide:"left"},
  caishi:place("采石矶 · 今马鞍山",118.45,31.66),
  youzhou:place("幽州 · 今北京一带",116.39,39.91),
  yunzhou:{...place("云州 · 今大同一带",113.30,40.08),labelSide:"left"},
  taiyuan:place("太原 · 今山西太原一带",112.48,37.73),
  waqiao:place("瓦桥关 · 今河北雄县一带",116.107,38.990),
  yanmen:{...place("雁门关",112.85,39.18),labelSide:"left"},
  shuozhou:{coords:[112.43,39.33]},
  chenValley:{...place("陈家谷 · 地望约位",112.15,39.27),precision:"region",labelSide:"left"},
  dingzhou:{coords:[114.99,38.52]},
  chanzhou:place("澶州 · 今濮阳一带",115.044,35.709),
  suzhou:place("苏州 · 范氏义庄",120.616,31.311),
  jinHuining:place("会宁 · 今哈尔滨阿城一带",126.97,45.52),
  shangqiu:place("应天府 · 今商丘",115.65,34.39),
  yangzhou:place("扬州 · 长江北岸",119.42,32.39),
  hebeiMilitia:{...place("河北山寨 · 区域示意",114.54,37.19),precision:"region",labelSide:"left"},
  linan:place("临安 · 今杭州",120.16,30.25),
  ezhou:place("鄂州 · 今武汉武昌",114.31,30.54),
  yancheng:place("郾城 · 今漯河一带",114.02,33.57),
  yingchang:{...place("颍昌 · 今许昌一带",113.85,34.03),labelSide:"left"},
  xiangyang:{...place("襄阳 · 汉水门户",112.14,32.05),labelSide:"left"},
  hanSettlers:{...place("汉水一带 · 安置区域示意",112.64,31.66),precision:"region",labelSide:"left"},
  huaiBorder:place("淮河 · 宋金东段界线",117.35,32.95),
  dasanguan:{...place("大散关 · 西段界点",106.94,34.25),labelSide:"left"},
  steppe:{...place("蒙古草原 · 区域示意",105.50,47.15),precision:"region",labelSide:"left"},
  xingqing:{...place("兴庆府 · 今银川一带",106.23,38.49),labelSide:"left"},
  dali:{...place("大理",100.17,25.70),labelSide:"left"},
  caizhou:place("蔡州 · 今汝南",114.36,33.01),
  chongqing:place("重庆 · 嘉陵江汇入长江",106.573,29.560),
  fishCastle:place("钓鱼城 · 今重庆合川",106.31,29.99),
  chengduSong:{coords:[104.07,30.67]},
  songLake:{coords:[116.05,29.71]},
  wenzhou:{coords:[120.64,28.04]},
  fuzhou:{...place("福州 · 赵昰在此即位",119.30,26.08),labelSide:"left"},
  naozhou:{...place("硇洲 · 今湛江外海",110.59,20.89),labelSide:"left"},
  yashan:place("崖山 · 今江门崖门水域",113.079,22.265),
  haifeng:place("海丰 · 五坡岭一带",115.323,22.991),
  lingding:{...place("零丁洋 · 珠江口",113.79,22.32),precision:"region",labelSide:"left"},
  dadu:place("大都 · 今北京",116.39,39.91),
  yazhou:{...place("崖州 · 今三亚崖城一带",109.16,18.14),labelSide:"left"},
  wuni:place("乌泥泾 · 今上海华泾一带",121.462,31.128),
  yuanYangtze:{coords:[120.58,31.30]},
  yuanCanalNorth:{coords:[116.59,35.42]},
  yuanTianjin:{coords:[117.20,39.12]},
  mingNanjing:place("南京 · 明初应天府",118.795,32.053),
  mingBeiping:place("北平 · 燕王驻地",116.39,39.91),
  earlyBeiping:place("元大都 · 入明改称北平",116.39,39.91),
  mingBeijing:place("北京 · 明代京师",116.39,39.91),
  northYuan:{coords:[112.4,46.7]},
  earlyMing:{coords:[109.0,30.9]},
  laterMing:{coords:[110.0,30.5]},
  oldYuan:{coords:[108.3,39.6]},
  ming1449:{coords:[108.9,34.8]},
  oirat1449:{coords:[106.0,46.1]},
  joseon:{coords:[126.8,37.4]},
  ming1564:{coords:[111.0,29.6]},
  shangdu:place("上都 · 今正蓝旗一带",116.18,42.36),
  mingJinan:place("济南",117.02,36.67),
  lingbi:{coords:[117.55,33.54]},
  guazhou:place("瓜洲 · 长江北岸",119.39,32.24),
  jinchuan:{...place("金川门 · 南京旧城北侧约位",118.777,32.103),precision:"region"},
  mingFangTomb:place("方孝孺墓 · 南京雨花台",118.785,31.997),
  liujiagang:place("刘家港 · 今太仓浏河镇",121.28,31.51),
  champa:{...place("占城一带 · 今越南中部",109.15,13.78),precision:"region"},
  melaka:place("满剌加 · 今马六甲",102.25,2.20),
  tumu:{...place("土木堡 · 今怀来一带",115.60,40.385),labelSide:"left"},
  beijingNorth:{coords:[115.91,41.6]},
  mingJuyong:{coords:[116.071,40.290]},
  mingDatong:place("大同 · 明军出征所至",113.30,40.08),
  zijingguan:{...place("紫荆关 · 今易县西北",115.17,39.43),labelSide:"left"},
  mingYiwu:{...place("义乌 · 戚继光招募兵员",120.08,29.31),labelSide:"left"},
  mingTaizhou:place("台州 · 以临海城定区域",121.13,28.85),
  coastOuter:{coords:[122.38,28.32]},
  mingPei:place("沛县 · 明代旧城一带",116.95,34.72),
  mingXu:place("徐州",117.18,34.27),
  mingSuqian:{coords:[118.28,33.96]},
  mingQingkou:place("清口 · 今淮安马头镇一带",118.97,33.63),
  mingLake:{coords:[118.61,33.27]},
  mingHuai:{coords:[118.25,32.98]},
  gaoJiaYan:{...place("高家堰 · 今洪泽湖东堤一带",118.84,33.36),precision:"region"},
  suzhouCity:place("苏州",120.62,31.31),
  mingFiveTomb:place("五人墓 · 苏州山塘街",120.581,31.331),
  hetu:place("赫图阿拉 · 今新宾一带",124.83,41.70),
  mingShenyang:place("沈阳 · 后来称盛京",123.43,41.80),
  mingLiaoyang:{...place("辽阳",123.18,41.27),labelSide:"left"},
  hunhe:{...place("浑河 · 沈阳附近河段约位",123.39,41.72),precision:"region"},
  shizhu:{...place("石砫 · 今重庆石柱一带",108.11,29.99),labelSide:"left"},
  dengzhou:place("登州 · 今山东蓬莱一带",120.76,37.81),
  liaoIslands:{...place("辽东近海诸岛 · 避难区域示意",122.85,39.18),precision:"region"},
  shanhai:place("山海关 · 辽西通道与华北相接",119.76,40.01),
  ningyuan:place("宁远 · 今辽宁兴城",120.70,40.62),
  juehua:{...place("觉华岛 · 宁远东南近海",120.796667,40.498333),labelSide:"left"},
  donghuashi:place("东花市 · 袁崇焕墓祠",116.43173,39.8936),
  fenyi:place("分宜 · 今江西新余分宜一带",114.68,27.81),
  xian:{...place("西安 · 大顺先于此建政",108.94,34.26),labelSide:"left"},
  mingTaiyuan:{coords:[112.48,37.73]},
  xuanfu:{coords:[115.05,40.61]},
  jingshan:place("景山 · 明宫城以北",116.396,39.925),
  qingNanjing:place("江宁 · 今南京",118.786,32.097),

  jiangyin:place("江阴旧城 · 长江南岸",120.267,31.909),
  jiangyinHill:{...place("砂山 · 今华士镇一带",120.456,31.865),labelSide:"left"},
  zhutang:{...place("祝塘 · 收葬区域约位",120.398,31.786),precision:"region",labelSide:"left"},
  songjiang:place("松江 · 夏完淳家乡",121.23,31.02),
  nanmingKunming:{...place("昆明 · 永历行朝所在",102.71,25.05),labelSide:"left"},
  guilin:place("桂林",110.28,25.28),
  hengzhou:place("衡州 · 今衡阳",112.60,26.90),
  xiamen:{...place("厦门 · 郑氏海上据点",118.08,24.47),labelSide:"left"},
  penghu:place("澎湖",119.56,23.57),
  anping:place("安平 · 旧热兰遮堡",120.159,22.999),
  nerchinsk:place("尼布楚 · 今涅尔琴斯克",116.58,51.98),
  argun:place("额尔古纳河 · 议定界段之一",120.49,51.88),
  khalkha:{...place("喀尔喀 · 漠北范围示意",105.10,47.50),precision:"region",labelSide:"left"},
  tongcheng:{...place("桐城 · 戴名世故里",116.95,31.04),labelSide:"left"},
  suzhouPrint:place("苏州 · 《南山集》刊刻地",120.62,31.31),
  qingBeijing:place("北京",116.39,39.91),
  ili:place("伊犁 · 伊犁河谷",81.32,43.91),
  hamipass:place("哈密",93.51,42.84),
  kashgar:{...place("喀什 · 天山南侧绿洲",76.00,39.47),labelSide:"left"},
  caoHills:{...place("西山 · 曹雪芹故地一带",116.21,40.00),precision:"region"},
  qingSuzhou:place("苏州 · 沈复与陈芸",120.62,31.31),
  qingGuangzhou:place("广州 · 珠江口内",113.256,23.119),
  pearlMouth:{coords:[113.720,22.461]},
  humen:place("虎门水道",113.611,22.781),
  opiumPonds:place("虎门销烟池",113.658,22.826),
  jingyuanQing:place("靖远炮台 · 关天培守处",113.622,22.800),
  jointGrave:{...place("节兵义坟 · 白草山麓约位",113.664,22.762),precision:"region"},
  oceanYangtze:{coords:[121.98,31.37]},
  wusong:place("吴淞口 · 黄浦江入长江",121.513,31.396),
  tongjiang:{coords:[120.74,31.99]},
  qingZhenjiang:{...place("镇江 · 长江南岸",119.431,32.207),labelSide:"left"},
  jintian:{...place("金田 · 今广西桂平一带",110.08,23.61),labelSide:"left"},
  qingWuchang:place("武昌 · 今武汉",114.31,30.545),
  tianjing:place("天京 · 今南京",118.80,32.05),
  dagu:place("大沽口 · 今天津海口",117.73,38.98),
  gardenRuins:{...place("圆明园 · 北京西北",116.31,40.01),labelSide:"left"},
  aigun:{...place("瑷珲 · 今黑河一带",127.51,49.99),labelSide:"left"},
  ussuri:place("乌苏里江汇入黑龙江一带",134.60,48.17),
  suzhouGansu:{...place("肃州 · 今甘肃酒泉",98.51,39.74),labelSide:"left"},
  gumudi:place("古牧地 · 今乌鲁木齐米东一带",87.66,43.96),
  famineShanxi:{...place("晋南 · 丁戊奇荒灾区一带",111.49,36.08),precision:"region",labelSide:"left"},
  printTaohuawu:place("桃花坞 · 苏州募赈刊图",120.61,31.32),
  dadonggou:{...place("大东沟近海 · 黄海海战区域",124.01,39.75),precision:"region",labelSide:"left"},
  liugong:place("刘公岛 · 威海湾",122.19,37.50),
  qingPyeongyang:{...place("平壤 · 朝鲜半岛",125.75,39.03),labelSide:"left"},
  zhanghua:place("彰化 · 八卦山一带",120.55,24.07),
  qingFujian:{...place("福建沿海",118.10,24.48),labelSide:"left"},
  taipei:place("台北",121.52,25.04),
  qingXuannan:{...place("宣南 · 菜市口一带",116.37,39.89),precision:"region",labelSide:"left"},
  qingNankou:place("南口 · 京张铁路沿线",116.14,40.24),
  qingZhangjiakou:{...place("张家口",114.89,40.81),labelSide:"left"},
  linFuzhou:place("福州 · 林家与藏信",119.299,26.084),
  linHongkong:{...place("香港 · 写信地点取城区",114.171,22.294),precision:"region"},
  linGuangzhou:{...place("广州 · 起义旧址一带",113.269,23.133),labelSide:"left"},
  republicanNanjing:place("南京 · 临时政府成立地",118.80,32.05),
  republicBeijing:place("北京 · 清廷退位与国会",116.39,39.91),
  kulun:{...place("库伦 · 今乌兰巴托",106.92,47.92),labelSide:"left"},
  songNorthStation:{...place("上海北站 · 旧址一带",121.47,31.25),precision:"region"},
  republicNantong:place("南通 · 女工传习所",120.89,31.98),
  mayBeijing:place("北京 · 学生集会",116.39,39.91),
  republicQingdao:place("青岛 · 巴黎和会上山东问题",120.32,36.06),
  republicShanghai:place("上海",121.473,31.230),
  repChangsha:{...place("长沙",112.94,28.23),labelSide:"left"},
  repShenyang:{...place("沈阳",123.43,41.81),labelSide:"left"},
  repChangchun:{...place("长春 · 日占时期称新京",125.32,43.90),labelSide:"left"},
  zhuhe:place("珠河 · 今黑龙江尚志一带",127.97,45.21),
  repHarbin:place("哈尔滨",126.64,45.75),
  beipingPalace:place("北平故宫 · 文物装箱起运",116.39,39.92),
  repZhengzhou:{coords:[113.65,34.76]},
  pukou:{...place("浦口 · 长江北岸铁路码头",118.64,32.10),labelSide:"left"},
  repXian:{coords:[108.94,34.26]},
  repAnshun:{...place("安顺 · 文物南路存放地之一",105.95,26.25),labelSide:"left"},
  repLeshan:{...place("乐山 · 文物存放地之一",103.77,29.55),labelSide:"left"},
  repEmei:{...place("峨眉 · 北路文物存放地之一",103.49,29.60),labelSide:"left"},
  repChongqing:place("重庆 · 战时内迁重镇",106.55,29.56),
  lugou:{...place("卢沟桥 · 北平西南",116.215,39.850),labelSide:"left"},
  sihang:{...place("四行仓库 · 北岸",121.4669,31.2421),labelSide:"left"},
  suzhouCreekSouth:{...place("公共租界 · 南岸",121.468,31.238),precision:"region"},
  creekWest:{coords:[121.454,31.245]},
  creekBend:{coords:[121.466,31.2408]},
  creekEast:{coords:[121.480,31.241]},
  creekLabel:{...place("苏州河",121.473,31.2408),labelSide:"right"},
  repTaierzhuang:place("台儿庄 · 今山东枣庄南部",117.735,34.556),
  southShandong:{coords:[117.58,35.08]},
  repXuzhou:{...place("徐州",117.19,34.26),labelSide:"left"},
  repWuhan:place("武汉三镇 · 长江中游",114.30,30.59),
  repYichang:place("宜昌 · 三峡东口",111.29,30.70),
  repYunyang:{coords:[108.69,30.93]},
  repTianjin:place("天津 · 南开大学",117.17,39.11),
  repYuping:{...place("玉屏 · 旅行团途中一站",108.92,27.24),labelSide:"left"},
  repGuiyang:{coords:[106.71,26.58]},
  repHaiphong:{coords:[106.68,20.86]},
  repHanoi:{coords:[105.85,21.03]},
  repKunming:place("昆明 · 西南联大",102.71,25.05),
  repTengchong:{...place("滇西 · 滇缅公路中国段一带",98.50,25.02),precision:"region"},
  repWanding:{...place("畹町 · 中缅交界",98.10,24.08),labelSide:"left"},
  repLashio:{...place("腊戍 · 今缅甸东北",97.75,22.93),labelSide:"left"},
  repLuoyang:place("洛阳 · 陇海铁路沿线",112.45,34.62),
  zhouFamine:{...place("河南中西部 · 灾区约位",113.09,34.09),precision:"region"},
  repHongkong:{...place("香港 · 里斯本丸离港",114.17,22.28),labelSide:"left"},
  seaFujian:{coords:[120.27,26.10]},
  lisbonWreck:place("里斯本丸沉没海域 · 约位",122.75,30.21),
  miaozihu:place("庙子湖岛",122.680,30.200),
  qingbang:{...place("青浜岛 · 藏护英俘",122.699,30.177),labelSide:"left"},
  repGuoju:{...place("郭巨 · 宁波一带转运点",121.90,29.85),labelSide:"left"},
  ganyu:place("赣榆 · 董力生家乡",119.13,34.84),
  modernHainan:place("海南岛 · 琼州海峡南侧",109.75,19.25),
  modernTaizhou:{...place("台州 · 椒江口",121.477,28.675),labelSide:"left"},
  yijiangshan:place("一江山岛 · 大陈西北",121.812,28.61),
  dachenIslands:{...place("大陈岛 · 台州外海",121.886,28.46),labelSide:"right"},
  dachenSea:{coords:[121.88,26.86]},
  keelung:place("基隆港",121.746,25.147),
  hualienVisit:{...place("花莲美仑 · 大陈聚落",121.618,24.005),labelSide:"left"},
  fugangVisit:place("台东富冈 · 渔山新村",121.194,22.794),
  modernNorthwest:{...place("西北 · 公开记述所及区域",96.2,36.9),precision:"region",labelSide:"left"},
  shanghaiWelfare:place("上海 · 部分孩子出发地",121.47,31.23),
  grasslandNursery:{...place("四子王旗 · 保育点约位",111.706,41.534),precision:"region",labelSide:"left"},
  canalHead:{...place("平顺石城 · 引漳渠首一带",113.61,36.55),precision:"region",labelSide:"left"},
  linxian:place("林县 · 今林州",113.82,36.08),
  lankao:{...place("兰考 · 治沙一带",114.82,34.82),precision:"region"},
  tangshan:place("唐山",118.18,39.63),
  longyan:{...place("龙岩 · 江山公社一带",117.017,25.076),precision:"region",labelSide:"left"},
  modernXiamen:place("厦门 · 首批经济特区之一",118.10,24.46),
  shenzhen:place("深圳 · 1980年设立经济特区",114.05,22.55),
  zhuhai:{...place("珠海",113.57,22.27),labelSide:"left"},
  shantou:place("汕头",116.69,23.35),
  muli:place("木里 · 马班邮路",101.28,27.928),
  muliHills:{...place("木里山乡 · 邮路所及",101.01,27.99),precision:"region",labelSide:"left"},
  modernHongKong:place("香港 · 珠江口东侧",114.16,22.29),
  modernMacao:{...place("澳门 · 珠江口西侧",113.54,22.19),labelSide:"left"},
  hongqiaoVisit:place("上海虹桥 · 周家父女重逢",121.33,31.20),
  changzhouHometown:{...place("常州 · 周纯娟的家乡",119.96,31.81),labelSide:"left"},
  pVisitors:place("贵州平塘 · 大窝凼",106.857,25.653),
  sunGuangzhou:{...place("广州 · 孙志刚案",113.28,23.10),precision:"region"},
  modernChengdu:place("成都",104.066,30.657),
  quakeEpicenter:{...place("地震震中 · 台网测定",103.4,31.0),labelSide:"left"},
  yingxiuTown:place("映秀 · 岷江边",103.488,31.060),
  dujiangyan:place("都江堰",103.643,31.012),
  zipingpu:{...place("紫坪铺水库",103.574,31.035),labelSide:"right"},
  huaping:place("华坪县 · 免费女子高中",101.265,26.629),
  huapingHills:{...place("华坪山村 · 走访过的乡村示意",101.1,26.74),precision:"region",labelSide:"left"},
  ...Object.fromEntries(epilogueSites.map(site=>["visit-"+site.id,site])),
  modernLeeds:place("英国利兹",-1.5517,53.8072),
  modernCambridge:place("英国剑桥一带",0.1218,52.2053),
  huaihaiCenter:{...place("淮海战场 · 徐州周边",117.27,33.83),precision:"region",labelSide:"left"},
}};

const [dachenWest,dachenSouth,dachenEast,dachenNorth] = dachenWater.bounds;
const dachenIslandDetail = {
  rings:[],
  landRings:dachenWater.landRings.filter(ring=>ring.every(([lon,lat])=>
    lon>dachenWest && lon<dachenEast && lat>dachenSouth && lat<dachenNorth)),
  source:dachenWater.source,
};
const full = [63,2,150,63];
const heartland = [100,24,129,44];
const northwest = [82,30,116,49];
const named = (places,cue,fallback=0) => ({...label(places),...at(cue,fallback)});
const site = (id,symbol,title,detail,cue,fallback=0,tone="geography") =>
  focus(id,"summary-"+id,symbol,title,detail,at(cue,fallback),tone);
const slide = (guidance,view,cue,fallback=0) => steer(guidance,view,at(cue,fallback));

function shot({map,heading,when,area,start,bounds,actions=[],lines,caption,sources=[],related=[],physical_map=false,...details}) {
  const spoken = lines.map(text=>words(text));
  return {
    shot:{
      map,heading,scene,actions,sources,spoken,physical_map,caption,related,shortSubtitles:true,
      speechPacing:"continuous",cueWithinLine:true,showStoryMarkers:false,roomForEraRail:true,
      orientation:when ? {when,area} : undefined,
      regionalCamera:{id:"chronology-preview",bounds,start},
      mapLayout:"chronology-summary",
      narration:lines.join(""),time:lines.reduce((ms,text)=>ms+250*text.length+460,1200),...details,
    },
  };
}

const mingContext = (territories, principal, entries) => ({
  replaceTerritories:true, territories, principal,
  references:entries.map(([place,name,color,shape])=>({place,name,idleLabel:name,color,shape})),
});
const foundingMingContext = mingContext(fangTerritories,"laterMing",[
  ["oldYuan","元","#88779f",{year:1300,id:"Yuan Dynasty"}],["northYuan","北元","#88779f"],
  ["earlyMing","明","#b5694d"],["laterMing","明","#b5694d"],
]);
const capitalMingContext = mingContext(yuQianTerritories,"ming1449",[
  ["ming1449","明","#b5694d"],["oirat1449","瓦剌","#81759a"],["joseon","朝鲜","#728c84"],
]);
const centralMingContext = mingContext(panTerritories,"ming1564",[["ming1564","明","#b5694d"]]);

const sections = [
  {key:"summary-intro",era:"prologue",frames:[
    shot({
      map:"today",heading:"先看全图，再走进故事",area:"当代全图",bounds:full,start:[106.5,32.5,1],physical_map:true,
      caption:"现代轮廓 · 供辨认位置",
      lines:[
        "把地图摊开。先认出黄河和长江。有了这两条参照，再看都邑怎么换，疆域怎样分合，人又为什么要离家。",
        "这一次，从商周一路走到今天。每次换图，先看天下变了什么，再看这件事怎样落到当时的人身上。",
      ],
      actions:[named(["yellowRiver","yangtze"],"黄河和长江",1000),
        named(["yin","fenghao"],"从商周一路走到今天",10500),
        slide("下一幕从两处都邑讲商周易代。",[111.0,35.2,2.6],"从商周一路走到今天",10500)],
    }),
  ]},
  {key:"summary-pre-qin",era:"pre-qin",frames:[
    shot({
      map:"late-shang",heading:"商周易代，从两座都邑看起",when:"晚商至西周初年",area:"安阳 · 丰镐",bounds:heartland,start:[111.7,35.1,1.16],
      caption:"晚商与先周 · 色块标示核心范围",
      ...earlyPolities("late-shang",{showGuzhu:true}),
      lines:[
        "今河南安阳的殷墟是晚商王都遗址。向西到今西安一带，找到周人的丰镐。周灭商后，旧臣也各有去处。",
        "比干是商王的臣子。《史记》记他进谏后被杀。",
      ],
      actions:[named(["yin"],"安阳"),highlightCore(["late-shang-core"],"安阳"),
        named(["fenghao"],"向西到",3600),highlightCore(["early-zhou-core"],"向西到",3600),
        site("yin","person","比干 · 商臣","《史记》记比干进谏后被杀，图点用于指认殷都一带。","比干是商王",10500)],
      sources:[yinxu,fenghao,shang],related:[stories.bigan,stories.boyi],
    }),
    shot({
      map:"zhou-west",heading:"从王都向东看，周人怎样治理各地",when:"西周 · 约前950年例",area:"丰镐 · 东方的齐、鲁",bounds:heartland,start:[111.7,35.1,1.16],
      caption:"西周王室与封国 · 色块标示核心范围",
      ...earlyPolities("zhou-west"),
      lines:[
        "周立国后，王室以丰镐为中心，陆续把亲族和功臣封到各地，让他们在当地立国。这叫分封。",
        "顺黄河向东找，能看到齐和鲁所在的地方。周王有自己的都邑，诸侯也各自管着土地和人。到了东周，这些诸侯的力量越发重要。",
      ],
      actions:[named(["fenghao"],"王室以丰镐为中心"),highlightCore(["western-zhou-fenghao"],"王室以丰镐为中心"),
        named(["qi","lu"],"齐和鲁所在的地方",10000),highlightCore(["western-zhou-lu"],"齐和鲁所在的地方",10000),
        slide("从王都向东找到齐、鲁所在地区。",[113.6,35.5,1.12],"顺黄河向东找",8500)],
      sources:[zhou,enfeoffment],related:[stories.zhaoWang,stories.yuDing,stories.shaoGong],
    }),
    shot({
      map:"zhou",heading:"周王东迁，诸侯之间有了更多争斗",when:"东周 · 春秋",area:"丰镐 → 洛邑 · 吴越",bounds:heartland,start:[111.7,35.1,1.16],
      caption:"迁都线为两地之间的方向示意",
      lines:[
        "后来周王室从关中东迁洛邑，也就是今天的洛阳一带。列国各自扩张，东南的吴、越也成了对手。",
        "吴国的伍子胥劝吴王提防越国，最后被吴王赐死。",
      ],
      actions:[
        route(["fenghao","luoyi"],"message","东迁洛邑",at("从关中东迁",2400)),
        named(["luoyi"],"洛阳一带",3900),named(["wu","yue"],"东南的吴、越",6100),
        slide("移向东南，看吴国和越国的位置。",[118.0,33.1,1.8],"东南的吴、越",6100),
        site("wu","person","伍子胥 · 吴国臣子","吴越争衡时，他反复劝吴王提防越国。","吴国的伍子胥",9000),
      ],sources:[zhou,wu],related:[stories.xianGao,stories.zhaoOrphan,stories.qiLiangWife,stories.wu,stories.confucius],
    }),
    shot({
      map:"jin-before",next_map:"jin-after",cutCue:"原来一个晋国分成韩、赵、魏",cutAfter:7400,
      heading:"看一个晋国如何变成韩、赵、魏",when:"春秋晚期至战国",area:"关中 · 黄河 · 东方列国",bounds:heartland,start:[112.5,34.8,1.32],
      caption:"约前460年 · 晋国形势概图",afterCaption:"约前400年 · 韩、赵、魏分立",
      lines:[
        "再看黄河两岸。韩、赵、魏原来是晋国的三个掌权家族，后来各自立国。看地图，原来一个晋国分成韩、赵、魏。",
        "秦在关中，东面就是魏，两国争过黄河西岸的河西。秦孝公任用商鞅变法，想让秦国在列国争夺中强起来。",
      ],
      actions:[named(["jin"],"晋国的三个掌权家族",3000),named(["qin"],"秦在关中",12000),
        site("riverWest","pass","河西 · 秦魏相争之地","这里指黄河西岸，下一段汉朝的河西走廊在更偏西北的地方。","黄河西岸的河西",8000),
        site("qin","person","商鞅 · 在秦变法","秦孝公任用他推行新法。","秦孝公任用商鞅",10200)],
      sources:[reform,qin],related:[stories.yurang,stories.shang],
    }),
  ]},
  {key:"summary-qin-han",era:"qin-han",frames:[
    shot({
      map:"qin-before",next_map:"qin",nextSegment:1,cutCue:"六国都并入秦",cutAfter:6100,
      heading:"从列国到郡县，天下一统落到谁身上",when:"前221年前后 · 秦并六国",area:"关中 · 淮阳 · 古安陆",bounds:heartland,start:[111.7,34.5,1.25],
      caption:"约前250年例 · 秦与东方六国",afterCaption:"六国并入后的格局 · 家书在统一前的秦楚交战时写下",
      lines:[
        "战国末年，秦从关中向东兼并。前二二一年，六国都并入秦。旧国的土地设郡县，地方官登记户口，也按法令征发劳役。",
        "倒回灭楚的战场。黑夫和惊在淮阳一带写信回家，问家里人好不好，也请家里寄些钱和衣服。",
      ],
      actions:[
        named(["huaiyang"],"淮阳一带",8700),
        site("huaiyang","tablet","黑夫与惊 · 两名秦卒","睡虎地出土的木牍留下了前线士卒写给家人的话。","黑夫和惊",8000),
        route(["huaiyang","anlu"],"message","家书寄回古安陆 · 方向示意",at("写信回家",9700),{traveler:"letter"}),
        named(["anlu"],"写信回家",9700),
      ],sources:[qin,qinLaw,letter],related:[stories.letter],
    }),
    shot({
      map:"chu-han-rivalry",next_map:"western-han-founded",cutCue:"刘邦建汉",cutAfter:11200,
      heading:"秦亡之后，为什么又从长安讲起",when:"秦末至西汉初年",area:"汉中 · 关中 · 彭城",bounds:heartland,start:[112.1,34.3,1.18],
      caption:"约前203年例 · 高亮楚汉两方范围",afterCaption:"前202年刘邦建立汉朝 · 政治中心后来定在长安",
      lines:[
        "秦统一以后只过了十多年，各地再次起事。秦亡后，刘邦从汉中进入关中，项羽以彭城为中心，两方争夺中原。",
        "前二零二年，刘邦建汉。都城最终定在长安。下一个镜头从长安出发，往西北找河西走廊。",
      ],
      actions:[
        named(["hanzhong","pengcheng"],"刘邦从汉中",7100),
        route(["hanzhong","changan"],"army","从汉中入关 · 方向示意",at("进入关中",8200)),
        named(["changan"],"都城最终定在长安",14100),
      ],sources:[chuHan],
    }),
    shot({
      map:"hexi-before",next_map:"hexi",cutCue:"汉在沿线陆续设立四郡",cutAfter:16600,
      heading:"从匈奴活动的河西，到汉朝沿路设郡",when:"西汉",area:"长安 → 武威、张掖、酒泉、敦煌",bounds:northwest,start:[102.2,38.6,1.22],
      caption:"约前200年例 · 河西仍有匈奴势力活动",afterCaption:"河西四郡陆续形成 · 连线表示地理通道",
      lines:[
        "从长安往西北，祁连山北侧有一串绿洲，连成今天说的河西走廊。汉初，这一带还有匈奴势力活动。",
        "汉武帝时，霍去病出击河西。汉在沿线陆续设立四郡，驻军、运粮都能沿这条路通向更西边。",
        "往北看。苏武出使被扣，后来回汉。领兵出塞的李陵兵败投降，没有回来。",
      ],
      actions:[
        named(["changan"],"从长安往西北"),
        route(["changan","wuwei","zhangye","jiuquan","dunhuang"],"geography","从关中向西，经河西到敦煌",at("一串绿洲",5500),{arrow:false,steady:true}),
        named(["wuwei","zhangye","jiuquan","dunhuang"],"汉在沿线陆续设立四郡",16600),
        site("changan","staff","苏武与李陵","苏武回到长安，李陵留在匈奴。这里标两人故事的出发背景。","苏武出使被扣",13100),
      ],sources:[hexi,envoy],related:[stories.envoy],
    }),
    shot({
      map:"eastern-han-founded",heading:"东汉还在向西经营，有人守着城等援军",when:"东汉 · 耿恭守疏勒发生在75—76年",area:"洛阳 · 敦煌 · 疏勒城",bounds:northwest,start:[102.2,38.6,1.2],
      caption:"底色为东汉早期格局 · 疏勒城地望及路线按既有篇目约示",
      lines:[
        "到东汉，都城在洛阳，朝廷仍在经营西域。耿恭和守军在疏勒城被围，范羌带援军赶到。出城时有二十六人，走到玉门关时只剩十三人。",
        "从都城到守军之间隔得越远，出事以后能不能等到援军，就越要看沿途的驻军和道路。",
      ],
      actions:[
        named(["luoyang"],"都城在洛阳"),named(["shule","yumen"],"疏勒城被围",6000),
        slide("往西看疏勒城和援军接应的方向。",[94.5,42.0,1.9],"耿恭和守军",5400),
        site("shule","fort","耿恭与士卒 · 守疏勒城","守军被围，范羌随援军来接应。","疏勒城被围",6000),
        route(["shule","yumen"],"return","往玉门关退回 · 方向示意",at("出城时有二十六人",11600),{traveler:"party"}),
        site("yumen","person","到玉门关 · 十三人","《后汉书》记耿恭等人抵关时仅余十三人。","走到玉门关",14500),
      ],sources:[defense],related:[stories.defense],
    }),
    shot({
      map:"han-breakup",next_map:"three-kingdoms",cutCue:"后来形成魏、蜀、吴三方",cutAfter:10300,
      heading:"从东汉州郡，走到三国分立",when:"东汉后期至三国",area:"洛阳 · 成都 · 长江下游",bounds:heartland,start:[111.7,34.2,1.2],
      caption:"约180年例 · 东汉尚未分立",afterCaption:"250年例 · 三方成形后的格局",
      lines:[
        "把地图移回洛阳。东汉末年，黄巾起事，州郡越来越多地靠地方将领掌兵。原来同属一个朝廷的地方，后来形成魏、蜀、吴三方。",
        "看洛阳、成都和长江下游。不同政权分据各地，人要从哪里避乱，又能往哪里回家？这就是下一段魏晋南北朝要回答的问题。",
      ],
      actions:[
        named(["luoyang"],"把地图移回洛阳"),
        named(["chengdu","jianye"],"成都和长江下游",16000),
      ],sources:[lateHan],
    }),
  ]},
  {key:"summary-wei-jin",era:"wei-jin",frames:[
    shot({
      map:"three-kingdoms",heading:"洛阳仍属魏，实际掌权的是司马氏",when:"三国 · 曹魏末年",area:"洛阳 · 成都 · 建业",bounds:heartland,start:[111.7,34.2,1.2],
      caption:"250年例 · 认出魏、蜀汉和吴，再看曹魏晚年的洛阳",
      lines:[
        "接着看三国图。北面是曹魏，都城在洛阳。蜀汉据巴蜀，吴据长江中下游。到了曹魏晚年，洛阳朝廷的军政大权已在司马氏手里。",
        "嵇康替朋友吕安作证，自己也被牵连处死。后来向秀经过山阳旧居，写《思旧赋》记下两位故人。",
      ],
      actions:[
        named(["jinLuoyang","chengdu","jianye"],"北面是曹魏",700),
        slide("从三国全局推到北方，找到洛阳和山阳。",[113.8,35.4,2.35],"曹魏晚年",7300),
        site("jinLuoyang","person","嵇康 · 吕安案牵连","嵇康为吕安作证，两人后来都被杀。","嵇康替朋友",10500),
        named(["shanyang"],"向秀经过山阳旧居",16800),
        site("shanyang","book","向秀 · 经过山阳旧居","《思旧赋》同时记下嵇康和吕安。","写《思旧赋》",19600),
      ],sources:[jiKang],related:[stories.jiKang],
    }),
    shot({
      map:"western-jin-founded",next_map:"western-jin",nextSegment:1,cutCue:"二八零年，晋灭吴",cutAfter:14800,
      heading:"从三方并立到西晋一统",when:"263—280年 · 魏蜀吴归晋",area:"洛阳 · 巴蜀 · 长江下游",bounds:heartland,start:[111.7,33.6,1.17],
      caption:"265年例 · 晋承接魏与巴蜀，孙吴仍在",afterCaption:"晋灭吴 · 统一后的283年例",
      lines:[
        "先看西南。二六三年，曹魏灭了蜀汉。两年后，司马炎在洛阳代魏建晋，北方和巴蜀从魏转到晋，长江下游仍归孙吴。",
        "晋军后来从巴蜀顺江而下。二八零年，晋灭吴。看建业和洛阳，两地又在同一个政权之下。",
      ],
      actions:[
        named(["chengdu"],"先看西南"),
        site("jinLuoyang","fort","司马炎 · 代魏建晋","265年，西晋承接曹魏的北方与巴蜀。","司马炎在洛阳",7000),
        named(["jianye"],"长江下游仍归孙吴",10000),
        route(["upperYangtze","middleYangtze","jianye"],"army","晋灭吴 · 水军沿江东下的方向",at("从巴蜀顺江而下",12700),{water:true}),
        site("jianye","fort","建业 · 孙吴旧都","280年，晋灭吴。图示统一后的版图。","二八零年，晋灭吴",15000),
      ],sources:[jinFounding],
    }),
    shot({
      map:"western-jin",next_map:"yongjia",cutCue:"三一一年，洛阳失守",cutAfter:12500,
      heading:"洛阳失守，乡亲们往哪儿走",when:"西晋末 · 311年前后",area:"洛阳 → 淮泗 · 江南",bounds:heartland,start:[111.7,33.6,1.17],
      caption:"283年例 · 晋统一后的格局",afterCaption:"311—318年转折 · 南行线为区域方向示意",
      lines:[
        "这次统一维持不久。晋武帝死后，司马氏诸王争夺朝廷，打成了内战，史称八王之乱。北方局势越来越乱。",
        "三一一年，洛阳失守。北方许多家户陆续南下。《晋书》记载，祖逖带亲族和乡人避乱，到淮泗一带，把车马让给年老和生病的人。",
      ],
      actions:[
        named(["jinLuoyang"],"司马氏诸王",3300),
        site("jinLuoyang","fort","洛阳 · 311年失守","刘氏所建的汉政权攻入西晋都城，后世常称汉赵。","三一一年，洛阳失守",12400,"blocked"),
        route(["centralPlains","huaisi"],"civilian","由中原一带往淮泗 · 南下方向示意",at("祖逖带亲族和乡人",18000),{traveler:"party"}),
        slide("把洛阳与淮泗放在一张图，看向东南的路。",[115.2,34.0,1.42],"北方许多家户陆续南下",14500),
        site("huaisi","person","淮泗 · 祖逖与同行乡亲","《晋书》记他把车马让给年老和生病的人。","把车马让给",21600,"civilian"),
      ],sources:[jinFounding,jinConflict,jinFalls,zuTi],related:[stories.zuTi],
    }),
    shot({
      map:"yongjia",heading:"到江南安顿以后，还有人渡江北返",when:"两晋之际 · 东晋立足江南",area:"建康 · 京口 → 河南雍丘",bounds:heartland,start:[116.0,33.3,1.55],
      caption:"底图为两晋交替时期 · 北渡线为方向示意",
      lines:[
        "长江下游的建康成了东晋的政治中心。有人留在江南重新安家，也有人想回北方。祖逖从京口向北渡江，逐步在河南立足。",
        "他把营垒设在雍丘，劝人耕种，让守地的人能继续生活。《晋书》还记下，祖逖死后，谯、梁一带百姓为他立祠。",
      ],
      actions:[
        named(["jiankang"],"长江下游的建康"),
        site("jiankang","fort","建康 · 东晋政治中心","今南京一带，先后多次成为南方王朝的都城。","东晋的政治中心",2000),
        named(["jingkou"],"祖逖从京口",7800),
        route(["jingkou","huaisi","yongqiu"],"return","京口北渡往河南 · 方向示意",at("向北渡江",8500),{traveler:"party"}),
        site("yongqiu","grain","雍丘 · 祖逖驻守","今河南杞县一带。经营守地时组织耕种。","把营垒设在雍丘",12800,"civilian"),
        site("qiaoLiang","stele","谯、梁一带 · 百姓立祠","位置用于标示史书记载的区域。","百姓为他立祠",19200),
      ],sources:[jinCourt,zuTi],related:[stories.zuTi],
    }),
    shot({
      map:"jiankang",heading:"南边是刘宋，北边是北魏",when:"420—439年 · 南北分立形成",area:"平城 · 建康",bounds:heartland,start:[114.2,35.5,1.16],
      caption:"约450年例 · 北魏与刘宋的范围",
      lines:[
        "东晋之后，南方的都城仍在建康。四二零年，曾北伐长安的刘裕代晋建宋，史称刘宋。建康后来还先后做过南齐、梁和陈的都城。",
        "向北找今天大同一带的平城。鲜卑拓跋氏建立的北魏，在四三九年统一北方。南北各有朝廷，这种格局延续了很久。",
      ],
      actions:[
        named(["jiankang"],"都城仍在建康"),
        site("jiankang","fort","建康 · 刘宋都城","420年刘裕代晋建宋。此处简称刘宋。","刘裕代晋建宋",5900),
        named(["pingcheng"],"大同一带的平城",12300),
        site("pingcheng","fort","平城 · 北魏前期都城","439年北魏灭北凉，统一北方。","统一北方",18500),
      ],sources:[liuSong,weiAnnals],related:[stories.liuYu],
    }),
    shot({
      map:"northern-zhou-qi",segment:0,next_map:"northern-zhou-qi",nextSegment:1,cutCue:"北周灭了北齐",cutAfter:5900,
      heading:"先看北方合并，南方的陈还在",when:"576—577年 · 北周灭北齐",area:"关中 · 邺城 · 建康",bounds:heartland,start:[113.6,35.2,1.16],
      caption:"576年 · 北周、北齐与南陈",afterCaption:"577年 · 北齐并入北周，陈仍在江南",
      lines:[
        "北魏后来分裂，北方最后分成北周和北齐。北周的中心在关中，北齐的都城是邺。五七七年，北周灭了北齐。南边的陈还在，仍以建康为都。",
      ],
      actions:[
        named(["guanzhong","ye"],"北周的中心在关中",4900),
        site("ye","fort","邺城 · 北齐故都并入北周","北齐曾以这里为都。","北周灭了北齐",9800),
        named(["jiankang"],"南边的陈还在",11100),
      ],sources:[zhouAnnals],
    }),
    shot({
      map:"sui-before",next_map:"sui",nextSegment:1,cutCue:"五八九年，隋军渡江灭陈",cutAfter:8800,
      heading:"隋再渡江，南北归于一个王朝",when:"581—589年 · 南北重归一统",area:"关中 · 长江 · 建康",bounds:heartland,start:[113.6,33.0,1.16],
      caption:"隋已承接北周 · 南方仍是陈",afterCaption:"隋灭陈 · 统一后的600年例",
      lines:[
        "五八一年，杨坚建立隋，接过北周的疆域。长江以南还有陈，都城仍是建康。先辨清江两岸的颜色，再看版图怎样合起来。",
        "五八九年，隋军渡江灭陈，南北又归于一个王朝。下一段看统一之后，南北怎样通起来，唐又怎样走向更远的地方。",
      ],
      actions:[
        named(["daxing","jiankang"],"杨坚建立隋",6500),
        site("jiankang","fort","建康 · 南陈都城","江南这一块在隋灭陈前仍由陈管辖。","长江以南还有陈",9500),
        route(["xuZhou","jiankang"],"army","隋军过江 · 方向示意",at("隋军渡江灭陈",12600)),
        site("jiankang","fort","建康 · 陈都归隋","589年，隋军攻占建康，陈朝结束。","南北又归于",15100),
      ],sources:[suiFounding,suiAnnals],
    }),
  ]},
  {key:"summary-sui-tang-five",era:"sui-tang-five",frames:[
    shot({
      map:"sui",segment:2,heading:"统一以后，粮船怎样走通南北",when:"589年以后 · 隋扩大南北水运",area:"洛阳 · 淮河 · 江都",bounds:heartland,start:[115.3,33.8,1.48],
      caption:"隋统一后的600年例 · 水线示运河走向",
      lines:[
        "隋灭陈后，先看黄河边的洛阳，再顺水线朝东南走。隋炀帝征发民工开渠，把黄河、淮河与长江间的水路接了起来。",
        "朝廷可以走水路运粮，修渠和连年征战却都得征发人力。到隋末，各地接连起事。",
      ],
      actions:[
        named(["tangLuoyang"],"黄河边的洛阳",1500),
        route(["tangLuoyang","canalBian","canalSu","canalHuai","jiangdu"],"message","洛阳向东南 · 运河走向示意",at("顺水线朝东南",3800),{arrow:true,water:true,traveler:"boat"}),
        site("jiangdu","grain","江都 · 水路接向长江","这一段水路把黄河、淮河、长江的运输接在一起。","走水路运粮",12600,"message"),
      ],sources:[suiCanal,tangCanalMap],
    }),
    shot({
      map:"tang-established",segment:0,next_map:"tang-reunites",cutCue:"唐逐步平定各地",cutAfter:14500,
      heading:"李渊从晋阳入关，唐在长安立国",when:"617—628年 · 从隋末到唐初",area:"晋阳 → 关中长安",bounds:heartland,start:[110.9,35.7,1.47],
      caption:"617年例 · 晋阳入关走向示意",afterCaption:"628年例 · 唐立国后陆续平定各地",
      lines:[
        "隋末，在今天太原一带镇守的李渊从晋阳起兵。他向西南入关中，占了长安，六一八年在这里建立唐朝。",
        "开国时各地还有别的势力。唐逐步平定各地，重新经营通向西域的路。",
      ],
      actions:[
        named(["jinyang"],"从晋阳起兵",3400),
        route(["jinyang","changan"],"army","晋阳向西南入关 · 方向示意",at("向西南入关中",5200),{traveler:"party"}),
        site("changan","fort","长安 · 唐朝在此立国","隋都大兴一带成为唐都长安。","六一八年",8200),
      ],sources:[tangFounding],
    }),
    shot({
      map:"tang-reunites",physical_map:true,heading:"玄奘向西求经，又沿另一条路回长安",when:"唐初 · 从长安到天竺",area:"长安 → 河西 → 高昌 → 那烂陀",bounds:[63,20,122,49],start:[93.2,35,1.13],
      caption:"地形供定位 · 取经与返程均为走向示意，省略部分节点",
      lines:[
        "唐初，僧人玄奘从长安西行求取佛典。他经过河西走廊、高昌，从更西面折向南，到了天竺的那烂陀寺求学。",
        "回程走的是西域南道。他把佛典带回长安，和译场里的人一起译成汉文。",
      ],
      actions:[
        named(["changan","wuwei"],"从长安西行",2000),
        route(["changan","wuwei","dunhuang","gaochang","tangSogdia","nalanda"],"journey","长安向西，经河西往天竺 · 方向示意",at("西行求取佛典",3000),{traveler:"party"}),
        named(["gaochang"],"高昌",6200),
        site("nalanda","book","那烂陀 · 玄奘在此求学","今印度比哈尔邦。","那烂陀寺求学",10400,"message"),
        route(["nalanda","tangYutian","dunhuang","changan"],"return","经西域南道东返 · 方向示意",at("回程走的是西域南道",13200),{traveler:"party"}),
        site("changan","book","长安 · 把佛典译成汉文","西行结束后，玄奘在长安组织译经。","带回长安",16900,"message"),
      ],sources:[xuanzang,xuanzangRoute],related:[stories.xuanzang],
    }),
    shot({
      map:"tang-before-rebellion",heading:"安禄山从范阳南下，守军在两处拦他",when:"755—757年 · 安史之乱",area:"范阳 → 洛阳 · 常山 · 睢阳",bounds:heartland,start:[114.6,36.6,1.71],
      caption:"754年例 · 叛军南下与守城求援方向示意",
      lines:[
        "到天宝末年，长安朝廷要靠各地军镇守边。七五五年，掌着东北重兵的安禄山从范阳起兵，向南打到洛阳。",
        "常山的颜杲卿举兵抵抗。再往南，张巡、许远守住通往江淮的睢阳。南霁云突围去临淮求援，城里没等到解围，最后失守。",
      ],
      actions:[
        named(["fanyang"],"安禄山从范阳起兵",7900),
        route(["fanyang","tangLuoyang"],"army","叛军由范阳南下 · 方向示意",at("向南打到洛阳",10800),{traveler:"column"}),
        site("changshan","fort","常山 · 颜杲卿举兵抵抗","常山在叛军南下方向以西。","颜杲卿举兵",13100),
        site("suiyang","fort","睢阳 · 城南是江淮","张巡与许远在城里合兵防守。","守住通往江淮",16100),
        route(["suiyang","linhuai"],"message","南霁云出城求兵 · 方向示意",at("去临淮求援",19300),{traveler:"rider"}),
        site("suiyang","fort","睢阳 · 援军未能解围","757年，睢阳城破。","最后失守",24100,"blocked"),
      ],sources:[anRevolt,tangDefense],related:[stories.changshan,stories.suiyang],
    }),
    shot({
      map:"tang-before-rebellion",segment:0,next_map:"tang-retreat",nextSegment:1,cutCue:"吐蕃陆续夺取",cutAfter:8500,
      heading:"边兵东调后，河西走廊一段段断了",when:"755年以后 · 河西易手与伊州坚守",area:"长安 · 河西走廊 · 伊州",bounds:[81,29,119,49],start:[100.3,38.8,1.08],
      caption:"754年例 · 河西通往西域 · 调兵走向示意",afterCaption:"800年结果图 · 城标回指战时坚守处",
      lines:[
        "东边告急，朝廷从西边调兵平叛。河西、陇右的守备变薄，吐蕃陆续夺取沿线城镇，长安通往西域的旧路被切断。",
        "往西看今哈密一带的伊州。刺史袁光庭和部下仍留在那里守城。过了许多年，西域使者辗转到长安，朝廷才收到消息。",
      ],
      actions:[
        route(["dunhuang","zhangye","wuwei","changan","tangLuoyang"],"army","部分边军向东入内地 · 只示走向",at("从西边调兵平叛",4000),{traveler:"column",travelMs:3500,until:"今哈密一带",untilAt:14500}),
        site("zhangye","fort","河西城镇相继易手","底图用800年例对照失地范围，不表示同一年失守。","吐蕃陆续夺取",8500,"blocked"),
        named(["yizhou"],"今哈密一带",14500),
        site("yizhou","fort","伊州 · 袁光庭与守卒","点位是今哈密一带。朝廷后来追赠袁光庭官职。","袁光庭和部下",16800),
        route(["beiting","northernDetour","changan"],"message","西域使者北绕入朝 · 只示走向",at("使者辗转到长安",22000),{traveler:"rider"}),
      ],sources:[hexiChanges,yuanDefends,xiYuNews],related:[stories.yizhou],
    }),
    shot({
      map:"tang-retreat",physical_map:true,heading:"几十年后，沙州又把消息送到长安",when:"848—851年 · 沙州与归义军",area:"沙州 → 天德军 → 长安",bounds:northwest,start:[102.0,39.8,1.24],
      caption:"地形供定位 · 使者北绕走向示意",
      lines:[
        "几十年后，敦煌一带的沙州有了变局。吐蕃内乱，张议潮在沙州起事。使者往北绕行，消息经天德军传到长安。",
        "八五一年，唐廷在沙州设归义军，由张议潮统领。今天敦煌莫高窟，还有画着他出行队伍的壁画。",
      ],
      actions:[
        named(["shazhou"],"敦煌一带的沙州",2300),
        site("shazhou","person","沙州 · 张议潮起事","沙州是今天敦煌一带。","张议潮在沙州起事",6100),
        route(["shazhou","tiande","changan"],"message","沙州北绕，经天德军通报长安 · 示意",at("使者往北绕行",8200),{traveler:"rider"}),
        site("shazhou","book","莫高窟第156窟 · 张议潮统军出行图","壁画保留在敦煌莫高窟。","敦煌莫高窟",16900,"memory"),
      ],sources:[mogao,hexiChanges],related:[stories.shazhou],
    }),
    shot({
      map:"tang-luoyang",segment:0,next_map:"five-dynasties",nextSegment:0,cutCue:"九零七年唐亡",cutAfter:14700,
      heading:"唐末的洛阳，先要让离散的人回来",when:"唐末至五代初 · 洛阳复耕与南北分立",area:"洛阳 · 大梁 · 南方诸国",bounds:[92,20,129,45],start:[113.2,33.4,1.28],
      caption:"905年末唐格局供定位 · 招户早于年例",afterCaption:"五代初年 · 北方相继换朝，南方多国并立",
      lines:[
        "把视线从沙州收回洛阳。唐末战事把许多人赶离家乡。张全义任河南尹，派人分赴十八县招户，让回乡的人重新开垦。",
        "九零七年唐亡，中原以大梁和洛阳等地为中心相继换朝。往南看，四川的前蜀、江淮的吴和东南的吴越各守一方。",
      ],
      actions:[
        named(["tangLuoyang"],"收回洛阳",2500),
        site("luoFarms","grain","洛阳周边 · 招户复耕","旧史记流散者逐渐返回。个人返乡路线未详。","招户",10200,"civilian"),
        named(["bianjing","tangLuoyang"],"大梁和洛阳",16900),
        slide("向南认出前蜀、吴和吴越的疆域。",[110.9,30.9,1.10],"往南看",21000),
      ],sources:[luoyangReturn,fiveStates],related:[stories.luoyangReturn],
    }),
    shot({
      map:"song-before",segment:0,next_map:"yanyun",nextSegment:2,cutCue:"可再往北看燕云",cutAfter:14400,
      heading:"金陵归宋，北面的燕云仍在辽手",when:"960—979年 · 北宋接续五代",area:"汴京 → 金陵 · 幽州与云州",bounds:heartland,start:[116.45,33.9,1.50],
      caption:"960年例 · 宋军后续进军方向示意",afterCaption:"979年例 · 金陵已归宋，燕云要地仍属辽",
      lines:[
        "北宋在开封立国时，长江边的金陵还在南唐手里。宋军渡江围城，九七五年金陵失守，李煜出降，随后被送到汴京。",
        "可再往北看燕云。幽州和云州早在五代时就已交给契丹。南边逐步归宋，北面的这道门还在辽手。",
      ],
      actions:[
        named(["bianjing","jinling"],"长江边的金陵",4000),
        route(["bianjing","caishi","jinling"],"army","宋军南下渡江 · 只示走向",at("宋军渡江围城",6600),{traveler:"column",until:"被送到汴京",untilAt:11800}),
        {...site("jinling","person","金陵 · 李煜出降","975年金陵陷落，南唐结束。","金陵失守",8900),until:"往北看燕云",untilAt:14400},
        route(["jinling","bianjing"],"retreat","李煜由金陵北上汴京 · 只示走向",at("被送到汴京",11800),{traveler:"party",until:"往北看燕云",untilAt:14400}),
        slide("视线转到北边的幽州和云州。",[115.0,39.2,1.55],"往北看燕云",14900),
        named(["youzhou","yunzhou"],"幽州和云州",15800),
        site("youzhou","fort","燕云 · 北宋往北的关口","幽州在今北京，云州在今大同。两处当时都在辽境。","早在五代时",16800),
      ],sources:[liYu,yanYun],related:[stories.liYu],
    }),
  ]},
  {key:"summary-song-liao-jin-yuan",era:"song-liao-jin-yuan",frames:[
    shot({
      map:"song-before",segment:1,next_map:"yanyun",nextSegment:0,cutCue:"北汉归宋",cutAfter:6550,
      heading:"燕云在辽，杨业从北汉归宋",when:"960—986年 · 宋辽争夺北边关口",area:"开封 · 太原 · 燕云",bounds:[105,31,125,43],start:[114.5,37.0,1.28],
      caption:"960年例 · 北宋、北汉与辽并立",afterCaption:"979年例 · 北汉已归宋，燕云仍属辽",
      lines:[
        "接着看燕云。幽州和云州在辽手里。它们以南的太原原属北汉，九七九年，北汉归宋，守太原的杨业也归了宋。",
        "后来宋想夺回燕云。辽军反击，杨业撤到陈家谷，谷口的接应已经撤了。他重伤被俘，身边许多士卒也没回来。后来的《杨家将》把这段写成了传奇。",
      ],
      actions:[
        named(["youzhou","yunzhou"],"幽州和云州",1100),
        site("taiyuan","person","太原 · 杨业随北汉归宋","979年北宋灭北汉，杨业其后为宋镇守代州。","北汉归宋",6300),
        route(["taiyuan","yanmen","shuozhou"],"march","宋军由山西向北 · 方向示意",at("宋想夺回燕云",12600),{traveler:"column",until:"撤到陈家谷",untilAt:15800}),
        route(["shuozhou","chenValley"],"retreat","撤向陈家谷 · 谷口地望约位",at("撤到陈家谷",16000),{traveler:"column"}),
        site("chenValley","fort","陈家谷 · 守在谷口的人已经离开","杨业退到这里时缺少接应。《宋史》《辽史》对被俘前的细节记载有别。","谷口的接应",17500,"blocked"),
      ],sources:[yangYeSources,yanYun],related:[stories.yangYe],
    }),
    shot({
      map:"yanyun",heading:"骑兵到了澶州，使者后来能往返",when:"1004—1005年 · 从澶州会军到议和",area:"辽境 → 澶州 ← 开封",bounds:[108,31,124,43],start:[115.5,36.9,1.28],
      caption:"沿用979年例定位 · 进军与传话均示方向",
      lines:[
        "辽军再次南下，到了黄河边的澶州。开封这边，寇准劝宋真宗北上，皇帝到澶州后渡河到了北城。",
        "先前被俘的宋将王继忠在辽方传话，两边遣使谈成澶渊之盟。宋辽长期没有再打这样的大仗，边地也设了通商的市场。",
      ],
      actions:[
        route(["youzhou","dingzhou","chanzhou"],"army","辽军由北向南 · 方向示意",at("辽军再次南下",100),{traveler:"column",until:"在辽方传话",untilAt:11600}),
        named(["chanzhou","bianjing"],"黄河边的澶州",1900),
        route(["bianjing","chanzhou"],"march","宋真宗从开封北上 · 方向示意",at("劝宋真宗北上",4700),{traveler:"escort",until:"在辽方传话",untilAt:11600}),
        site("chanzhou","boat","澶州 · 宋真宗渡河","史书记其到澶州北城。旧河道与今日不同。","渡河到了北城",8150),
        route(["youzhou","chanzhou"],"message","宋辽之间传递和议消息 · 只示方向",at("在辽方传话",11600),{traveler:"letter"}),
        site("chanzhou","book","澶渊之盟 · 由交兵到议和","边地此后长期停战，开放通商。","谈成澶渊之盟",15100,"message"),
      ],sources:[chanzhouSources],related:[stories.chanzhou],
    }),
    shot({
      map:"kaifeng",segment:0,heading:"北宋的太平日子，有义田，也有逃荒的人",when:"11世纪中后期 · 苏州和开封",area:"苏州义庄 · 开封城门",bounds:heartland,start:[117.2,33.6,1.27],
      caption:"1100年例供定位 · 范氏义庄和《流民图》早于图年",
      lines:[
        "北边停战以后，往南看苏州。范仲淹在家乡置田，把收来的稻米接济族人。他死后，子孙继续管着义庄。",
        "几十年后，北方遇上旱荒，有人走到开封讨生活。守城门的郑侠把见到的流民画下来，附上奏疏，送进了朝廷。",
      ],
      actions:[
        site("suzhou","grain","苏州 · 义田收成给族人供米","范氏后人照章继续管理义庄。","在家乡置田",4400,"civilian"),
        slide("从苏州转回北方的开封。",[115.8,34.7,1.36],"北方遇上旱荒",11000),
        site("bianjing","book","开封 · 郑侠进呈《流民图》","郑侠见到逃荒者，把所见画成图，附奏疏进呈。","把见到的流民画下来",16600,"message"),
      ],sources:[fanSources,zhengSources],related:[stories.fan,stories.zhengXia],
    }),
    shot({
      map:"song-jin-alliance",segment:0,next_map:"jingkang",nextSegment:1,cutCue:"金又分兵南下",cutAfter:10500,
      heading:"金取代辽，开封成了两路进兵的交点",when:"1115—1127年 · 辽亡、金军南下",area:"会宁 · 燕京 · 太原 · 开封",bounds:[105,30,136,49],start:[119.4,39.2,1.17],
      caption:"约1120年 · 辽还在燕京，金起于东北",afterCaption:"1126—1127年 · 金军从河北、山西南下",
      lines:[
        "从开封向东北看。女真建立金，北宋与金约定夹攻辽，想取回燕云。辽灭亡后，金又分兵南下，一路经河北，一路经太原，合兵围攻开封。",
        "一一二七年，徽宗、钦宗被押往北方。原来在北宋腹地的开封，如今成了战地。",
      ],
      actions:[
        named(["bianjing","jinHuining"],"从开封向东北看",150),
        site("jinHuining","fort","会宁 · 金起于东北","金初的政治中心在今哈尔滨阿城一带。","女真建立金",3300),
        named(["youzhou","taiyuan"],"金又分兵南下",10500),
        route(["youzhou","dingzhou","bianjing"],"army","东路由河北南下 · 方向示意",at("一路经河北",12000),{traveler:"column",until:"被押往北方",untilAt:17500}),
        route(["taiyuan","bianjing"],"army","西路由太原南下 · 方向示意",at("一路经太原",13300),{traveler:"column",until:"被押往北方",untilAt:17500}),
        site("bianjing","fort","开封 · 北宋旧都失守","徽宗、钦宗被俘北迁。","合兵围攻开封",14600,"blocked"),
        route(["bianjing","youzhou","jinHuining"],"retreat","二帝被押向北方 · 只示方向",at("被押往北方",17500),{traveler:"escort"}),
      ],sources:[southernSongMap,gaozongSources],related:[stories.liQingzhao],
    }),
    shot({
      map:"linan",segment:0,heading:"朝廷去了扬州，宗泽留在开封",when:"1127—1129年 · 朝廷南下与留守",area:"商丘 → 扬州 · 开封与河北",bounds:[109,26,125,41],start:[116.2,33.4,1.37],
      caption:"北方参照1126年例 · 江南淡色示后来稳住的核心",
      lines:[
        "赵构先在商丘即位，后来到了扬州。北边的开封由宗泽留守，他联络河北山寨的民兵，一再上书请高宗回来。",
        "宗泽临终三次喊过河，高宗始终没回开封。杜充接手，后来驻军撤出，有些城里人也跟着南下。",
      ],
      actions:[
        named(["shangqiu","yangzhou"],"在商丘即位",1400),
        route(["shangqiu","yangzhou"],"retreat","宋廷从商丘向东南 · 方向示意",at("后来到了扬州",3300),{traveler:"escort",until:"联络河北",untilAt:6600}),
        site("bianjing","person","宗泽 · 留在开封","宗泽联络地方义军，多次请求朝廷还京。","开封由宗泽留守",5400),
        route(["hebeiMilitia","bianjing"],"march","河北山寨的民兵向开封汇集 · 示意",at("联络河北",6700),{traveler:"party",until:"上书请高宗",untilAt:8600}),
        route(["bianjing","yangzhou"],"message","留守司的奏书向扬州送出 · 示意",at("上书请高宗",9000),{traveler:"letter",until:"驻军撤出",untilAt:17100}),
        site("bianjing","book","过河 · 宗泽临终所呼","《宋史》记三呼过河。朝廷没有按他的请求返回开封。","临终三次喊过河",12000,"message"),
        route(["bianjing","jiankang"],"retreat","守军撤离，部分居民随行 · 只示南下方向",at("驻军撤出",17800),{traveler:"refugees"}),
      ],sources:[gaozongSources,zongSources,zongAfter],related:[stories.liQingzhao,stories.zongZe],
    }),
    shot({
      map:"linan-stabilized",segment:0,next_map:"huai",nextSegment:0,cutCue:"后来两国议和",cutAfter:19700,
      heading:"岳飞接令撤兵，送过粮的百姓也要走",when:"1140—1142年 · 班师与宋金划界",area:"郾城 · 颍昌 → 汉水 · 淮河",bounds:[104,26,124,39.5],start:[114.4,32.9,1.43],
      caption:"1139年例 · 1140年的城池易手与行军另用点线标示",afterCaption:"1142年例 · 东段以淮河为界，西段见大散关",
      lines:[
        "宋廷在临安站稳后，宋金一度议和，开封回到宋手里。第二年，金军又夺回开封。岳飞所部北上，在郾城、颍昌迎战，朝廷却下令撤回。",
        "给宋军送过粮的百姓拦路，怕金军回来追究。岳飞等了五天，奏请把愿走的人安置在汉水一带。后来两国议和，淮河成了东段界线，岳飞也被赐死。",
      ],
      actions:[
        named(["linan","bianjing"],"宋廷在临安站稳",200),
        {...site("bianjing","fort","开封 · 1139年短暂归宋","此前宋金议和，宋接收包括开封在内的部分州地。","开封回到宋手里",4800),until:"金军又夺回开封",untilAt:7000},
        {...site("bianjing","fort","开封 · 1140年再归金","金军次年南下，开封再度易手。","金军又夺回开封",7100,"blocked"),until:"在郾城、颍昌迎战",untilAt:10800},
        route(["ezhou","yancheng","yingchang"],"march","宋军向北 · 方向示意",at("岳飞所部北上",9500),{traveler:"column",until:"下令撤回",untilAt:13200}),
        named(["yancheng","yingchang"],"在郾城、颍昌迎战",10900),
        route(["yancheng","ezhou"],"retreat","奉令班师 · 南撤方向示意",at("下令撤回",13200),{traveler:"column",until:"安置在汉水",untilAt:16600}),
        site("yancheng","grain","郾城一带 · 送粮的人拦住归军","《宋史》记有人忧虑宋军走后，自己因送粮而获罪。","百姓拦路",10400,"civilian"),
        route(["yancheng","hanSettlers"],"return","愿走的百姓迁往汉水一带 · 走向示意",at("安置在汉水",16200),{traveler:"refugees"}),
        named(["huaiBorder","dasanguan"],"淮河成了东段界线",20700),
        site("linan","person","临安 · 岳飞被赐死","绍兴十一年岁末。读完整故事可看班师与议和的先后。","岳飞也被赐死",23000,"blocked"),
      ],sources:[yueSources,southernSongMap],related:[stories.yueFei],
    }),
    shot({
      map:"mongol-rise",segment:1,next_map:"yuan-established",nextSegment:2,cutCue:"忽必烈后来定国号为元",cutAfter:18000,
      heading:"北面又换了对手，从宋金转到宋元",when:"1206—1271年 · 蒙古兴起",area:"草原 · 西夏 · 金 · 大理",bounds:[93,19,134,53],start:[112.0,37.5,1.10],
      caption:"1206年例 · 蒙古草原与南面的各政权",afterCaption:"1272年例 · 以同一类色标合绘元及蒙古诸汗国",
      lines:[
        "从淮河往北看草原。铁木真统一蒙古诸部。蒙古先灭西夏，南宋一度与蒙古合攻金。金在蔡州灭亡后，双方又争河南。",
        "蒙古攻宋，也从西南取了大理。忽必烈后来定国号为元。这时长江以南还有南宋，四川的城一座接一座遇到战事。",
      ],
      actions:[
        site("steppe","person","北方草原 · 蒙古诸部统一","1206年建立大蒙古国。","铁木真统一",2500),
        named(["xingqing"],"先灭西夏",5600),
        site("caizhou","fort","蔡州 · 金朝末都陷落","1234年，宋蒙军队共同攻蔡州。","金在蔡州灭亡",9500,"blocked"),
        named(["dali"],"从西南取了大理",15100),
        site("dadu","fort","大都 · 元朝政治中心","忽必烈于1271年定国号为元。","定国号为元",18600),
        named(["linan"],"还有南宋",20800),
      ],sources:[mongolMap,mengSources],related:[stories.fishCastle],
    }),
    shot({
      map:"yuan-established",segment:2,heading:"蜀地山城守住江路，钓鱼城最后开了城",when:"1259—1279年 · 四川山城与合州",area:"成都方向 → 合州 · 重庆",bounds:[99,25,116,35],start:[106.7,30.5,1.7],physical_map:true,
      caption:"地形供定位 · 不以1272年疆域推定守城当日控制范围",
      lines:[
        "四川的平地城难守，宋人把州治搬上山。合州到了嘉陵江畔的钓鱼城。王坚领兵守城，蒙古大汗蒙哥在围城期间去世，死因记法不一。",
        "二十年后，重庆失守，王立等不到援兵，终于开城。元将李德辉过江，安顿了城里的百姓。",
      ],
      actions:[
        named(["fishCastle"],"嘉陵江畔的钓鱼城",4900),
        site("fishCastle","fort","钓鱼城 · 山城护住嘉陵江一带","南宋迁合州州治到钓鱼山。","搬上山",3700),
        route(["chengduSong","fishCastle"],"army","入蜀后逼近钓鱼城 · 走向示意",at("王坚领兵守城",6700),{traveler:"column",until:"重庆失守",untilAt:16100}),
        {type:"route",rings:["fishCastle"],tone:"army",...at("围城期间",10300),until:"终于开城",untilAt:19400},
        site("chongqing","fort","重庆 · 钓鱼城失去近旁支点","重庆失守在合州开城之前。","重庆失守",16100,"blocked"),
        site("fishCastle","fort","合州开城 · 李德辉安顿居民","1279年正月开城。史书没有逐一记录军民的去向。","安顿了城里的百姓",21500,"civilian"),
      ],sources:[diaoyuSources,khanSources,yashanSources],related:[stories.fishCastle],
    }),
    shot({
      map:"yuan-linan",segment:1,heading:"临安早已降元，余下的宋廷沿海南退",when:"1273—1278年 · 从襄阳到岭南海面",area:"襄阳 → 临安 → 福州 → 硇洲",bounds:[103,17,129,38],start:[115.7,28.7,1.14],
      caption:"1272年例 · 进军和沿海南退分别画出，均为走向示意",
      lines:[
        "合州开城之前，南宋已经丢了襄阳和临安。元军打开汉水门户，沿长江东进，一二七六年，临安降元。",
        "还有宋臣带着年幼的宗室向南。赵昰在福州即位，后来病逝，赵昺接续。船队继续到了珠江口以西的崖山。",
      ],
      actions:[
        site("xiangyang","fort","襄阳 · 南宋失去汉水门户","1273年襄阳、樊城失守。","丢了襄阳",2300,"blocked"),
        route(["xiangyang","ezhou","songLake","jinling","linan"],"army","元军顺长江东进 · 方向示意",at("沿长江东进",6000),{traveler:"column",until:"还有宋臣",untilAt:10000}),
        site("linan","fort","临安 · 南宋朝廷投降","1276年临安降元，沿海仍有南宋余部。","临安降元",9000,"blocked"),
        route(["linan","wenzhou","fuzhou","naozhou","yashan"],"retreat","余部沿海南下 · 省略部分停靠地",at("带着年幼的宗室向南",11500),{traveler:"boat",travelMs:6300}),
        site("fuzhou","person","福州 · 赵昰即位","先立赵昰。赵昰死后，由赵昺接续。","在福州即位",14400),
        site("yashan","boat","崖山 · 宋廷到达海口","点位在今江门崖门水域。","珠江口以西的崖山",19800),
      ],sources:[earlyYuanMap,yashanSources],related:[stories.yashan],
    }),
    shot({
      map:"yuan-linan",segment:1,next_map:"yuan-linan",nextSegment:2,cutCue:"南宋在这里结束",cutAfter:20000,
      heading:"船连在一起，取水的路却被截断",when:"1279年 · 崖门水域",area:"崖门 · 南宋船阵",bounds:[109,19,118,25],start:[113.15,22.28,1.46],
      caption:"1272年旧域供对照 · 船位与围困仅示意",afterCaption:"1300年例 · 斜纹标原南宋范围",
      lines:[
        "崖门水面上，张世杰把战船连成一片，把幼帝留在中间。元军封住取水的路，船上的军民只好吃干粮，喝咸水。",
        "宋军战败后，陆秀夫背着幼帝投海，许多随船的人没有留下姓名。张世杰突围，后来遇风覆舟。南宋在这里结束。",
      ],
      actions:[
        {type:"fleet",place:"yashan",state:"linked",caption:"战船相连 · 阵形与船数示意",...at("战船连成一片",4400)},
        {type:"fleet-state",place:"yashan",state:"center",caption:"幼帝在船阵中央",...at("把幼帝留在中间",5700)},
        {type:"fleet-state",place:"yashan",state:"blocked",caption:"淡水被切断",...at("封住取水的路",7600)},
        {type:"route",rings:["yashan"],tone:"army",...at("封住取水的路",7600),until:"南宋在这里结束",untilAt:21200},
        {type:"fleet-state",place:"yashan",state:"broken",caption:"宋军船阵溃散",...at("宋军战败后",11900)},
        site("yashan","person","南宋覆亡 · 许多人姓名无载","陆秀夫与幼帝死于崖山，张世杰突围后覆舟。","许多随船的人",15400,"memory"),
      ],sources:[earlyYuanMap,yashanSources],related:[stories.yashan],
    }),
    shot({
      map:"dadu",segment:0,heading:"从广东押到大都，文天祥留下两篇文字",when:"1278—1283年 · 被俘、北押与狱中",area:"海丰 · 零丁洋 → 建康 → 大都",bounds:[103,19,128,43],start:[115.3,30.5,1.12],
      caption:"1300年例供定位 · 北押路线省略部分节点",
      lines:[
        "崖山打仗之前，另一位宋臣文天祥已在海丰被俘。随元军经过珠江口时，他写下《过零丁洋》。",
        "后来他被押往大都，在牢狱里写下《正气歌》。他始终没有归降，最后在大都被杀。后人在城里建祠，记住了他。",
      ],
      actions:[
        site("haifeng","person","海丰 · 文天祥被俘","《宋史》记文天祥退到海丰五坡岭时被俘。","在海丰被俘",4850,"blocked"),
        site("lingding","book","零丁洋 · 战俘所写的诗","由海丰一带沿海转押，经过今珠江口。","过零丁洋",8650,"message"),
        route(["lingding","jiankang","dadu"],"retreat","经建康押向大都 · 省略部分节点",at("被押往大都",10400),{traveler:"escort"}),
        site("dadu","book","大都 · 在狱中写《正气歌》","文天祥拒绝归降，后来在大都被杀。","在牢狱里写下",12600,"memory"),
      ],sources:[wenSources,wenPoem],related:[stories.wen],
    }),
    shot({
      map:"dadu",segment:1,heading:"海路带回织布的手艺，乌泥泾有了新生计",when:"元代 · 海南和松江",area:"崖州 → 松江乌泥泾",bounds:[102,15,129,36],start:[115.2,25.1,1.24],
      caption:"1300年例 · 返乡线只示海上走向",
      lines:[
        "再从元大都往南看。江南的粮食沿水路北运，南边也有人沿海回乡。黄道婆从海南崖州回到松江乌泥泾。",
        "她把去棉籽、弹棉、纺纱和织布的方法教给乡人。当地人靠这门手艺添了生计，后来还为她建祠。从江南继续往西到南京，下一段看明朝怎样建立。",
      ],
      actions:[
        route(["linan","yuanYangtze","yangzhou","yuanCanalNorth","yuanTianjin","dadu"],"message","江南漕粮经水路向北 · 方向示意",at("江南的粮食沿水路北运",2700),{water:true,traveler:"boat",until:"从海南崖州",untilAt:6950}),
        named(["wuni","yazhou"],"南边也有人沿海回乡",4900),
        route(["yazhou","yashan","fuzhou","wuni"],"return","从崖州向东北回乡 · 只示海上走向",at("从海南崖州回到",6950),{traveler:"boat"}),
        slide("乌泥泾在今上海华泾一带。",[119.7,28.5,1.18],"回到松江乌泥泾",9200),
        site("wuni","loom","乌泥泾 · 黄道婆教乡人纺织","从棉花去籽到织布，乡人学会后以此为生。","教给乡人",14000,"civilian"),
        named(["jinling"],"到南京",20600),
      ],sources:[huangSources,earlyYuanMap],related:[stories.huang],
    }),
  ]},
  {key:"summary-ming",era:"ming",frames:[
    shot({
      map:"dadu",next_map:"ming-beijing",cutCue:"明军进入大都",cutAfter:18100,physical_map:true,
      contextMap:foundingMingContext,initialTerritories:["oldYuan"],
      heading:"南京建立明朝，元廷从大都北撤",when:"1368年 · 元明易代",area:"南京 → 大都 → 上都",bounds:[101,25,131,50],start:[115.1,36.2,1.10],
      caption:"1300年元例用于定位前情 · 北伐只示节点",afterCaption:"约1375—1384年样本 · 明与北元",
      lines:[
        "上一幕看到松江的织户。向西沿江到南京，元末，朱元璋先打下这座城，后来又击败江南的对手。他派徐达、常遇春率军北伐。",
        "一三六八年，朱元璋在南京建明。明军进入大都，元顺帝退往北边的上都。草原上仍有蒙古朝廷，后世常称北元。",
      ],
      actions:[
        named(["wuni","mingNanjing"],"沿江到南京",2800),
        route(["mingNanjing","mingXu","mingJinan","bianjing","dadu"],"march","明军由江南北伐 · 主要节点示意",at("率军北伐",11400),{traveler:"column",travelMs:5200}),
        site("mingNanjing","fort","南京 · 朱元璋建立明朝","1368年在应天称帝。此时北伐仍在进行。","在南京建明",14300),
        {type:"territory-context",places:["earlyMing","northYuan"],highlight:["earlyMing","northYuan"],...at("明军进入大都",18000)},
        route(["dadu","shangdu"],"retreat","元廷从大都北退上都 · 方向示意",at("退往北边的上都",19700),{traveler:"escort"}),
        named(["shangdu","earlyBeiping"],"退往北边的上都",19800),
      ],sources:[mingFounded],related:[stories.fang],
    }),
    shot({
      map:"ming-beijing",physical_map:true,contextMap:foundingMingContext,initialTerritories:["laterMing","northYuan"],
      heading:"燕王从北平打进南京，方孝孺没能走出这座城",when:"1398—1402年 · 削藩与靖难",area:"北平 → 山东 → 长江 → 南京",bounds:[105,26,128,44],start:[116.6,35.8,1.30],
      caption:"1385—1401年样本 · 燕军与南京朝廷都在明境",
      lines:[
        "朱元璋死后，孙子建文帝在南京继位。他担心手握军队的叔父不受节制，开始收回诸王的权力。燕王朱棣就在北平起兵，最终渡江打进南京。",
        "方孝孺是建文朝的臣子。史书记他拒绝替朱棣写即位诏书，被杀。“诛十族”的细节出自后来的记述，不能据此确定受害的范围。",
      ],
      actions:[
        site("mingNanjing","person","南京 · 建文帝即位","朱元璋死后，由皇太孙朱允炆继位。","在南京继位",3000),
        named(["mingBeiping","bianjing"],"收回诸王的权力",6900),
        route(["mingBeiping","mingXu","lingbi","guazhou","jinchuan"],"army","燕军南下渡江 · 主要节点示意",at("就在北平起兵",9800),{traveler:"column",travelMs:5000,until:"拒绝替朱棣写",untilAt:16800}),
        site("jinchuan","fort","南京金川门 · 燕军入城","城门取南京旧城北侧约位。","渡江打进南京",12300),
        site("mingFangTomb","book","方孝孺 · 后人留下著述与墓址","《明史》记其拒草诏；后出记述的细节不能逐项还原。墓在南京雨花台一带。","方孝孺是建文朝的臣子",13800,"memory"),
      ],sources:[jingnanSources,fangSources,fangDebate],related:[stories.fang],
    }),
    shot({
      map:"ming-beijing",segment:1,heading:"北京要粮，江南通水路，船队也走向海外",when:"永乐年间 · 迁都、水运与远航",area:"北京 ← 江南 · 刘家港 → 南洋",bounds:[96,2,133,48],start:[114.4,29.5,1.02],
      caption:"1420年例 · 运河与南洋航线均为走向示意",
      lines:[
        "朱棣后来迁都北京，朝廷靠运河从江南运粮。还是这片江南水网，另有船从刘家港驶向外海。",
        "永乐年间，郑和奉命多次远航，经过占城、满剌加等地，船队还到了印度洋。北面的边防、南面的粮和海路，把明初朝廷连到不同方向。",
      ],
      actions:[
        named(["mingNanjing","mingBeijing"],"迁都北京",900),
        route(["yangzhou","mingQingkou","mingXu","yuanCanalNorth","yuanTianjin","mingBeijing"],"message","江南漕粮向北 · 主要水运方向",at("靠运河从江南运粮",3400),{water:true,traveler:"boat",until:"从刘家港驶向外海",untilAt:7700}),
        site("liujiagang","boat","刘家港 · 船队由此驶出长江口","今江苏太仓浏河镇。航行另经过福建沿海。","从刘家港驶向外海",7900),
        slide("视线从江南移向南洋。",[112.0,21.0,1.05],"郑和奉命多次远航",11200),
        route(["liujiagang","fuzhou","champa","melaka"],"return","郑和船队南下 · 只示部分航路",at("郑和奉命多次远航",11300),{traveler:"boat",travelMs:5200}),
        named(["champa","melaka"],"经过占城、满剌加",14600),
      ],sources:[capitalMing,zhengHe],
    }),
    shot({
      map:"ming-beijing",physical_map:true,contextMap:capitalMingContext,initialTerritories:["ming1449","oirat1449","joseon"],
      heading:"土木堡兵败，北京守住，于谦后来却被杀",when:"1449—1457年 · 从守城到夺门",area:"土木堡 · 紫荆关 → 北京",bounds:[107,34,126,47],start:[116,39.6,1.48],
      caption:"1449年形势样本 · 进退线示主要方向",
      lines:[
        "到一四四九年，北面的瓦剌与明交兵。明英宗亲征，退到土木堡时被俘。瓦剌越过紫荆关逼近北京，于谦力主守城，与守军把京师保住了。",
        "英宗回来后，先被奉为太上皇，后来重新做了皇帝。参与复位的人构陷于谦，他被杀，直到成化初年才昭雪。",
      ],
      actions:[
        route(["mingBeijing","mingJuyong","xuanfu","mingDatong"],"march","明军出征到大同 · 节点示意",at("明英宗亲征",4400),{traveler:"column",travelMs:1900,until:"退到土木堡",untilAt:6250}),
        route(["mingDatong","xuanfu","tumu"],"retreat","明军东撤到土木堡 · 节点示意",at("退到土木堡",6250),{traveler:"column",travelMs:2350,until:"越过紫荆关",untilAt:9600}),
        site("tumu","fort","土木堡 · 英宗被俘","1449年明军在回军途中战败。","退到土木堡时被俘",6200,"blocked"),
        route(["beijingNorth","zijingguan","mingBeijing"],"army","瓦剌经紫荆关逼近北京 · 方向示意",at("越过紫荆关",9400),{traveler:"column",until:"英宗回来后",untilAt:15200}),
        site("mingBeijing","fort","北京 · 于谦和守军保住京城","于谦反对弃守，参与组织守城。","于谦力主守城",11300),
        site("mingBeijing","person","京师 · 复位之后于谦被杀","成化初年恢复原官，朝廷为他昭雪。","构陷于谦",20200,"memory"),
      ],sources:[yuQian],related:[stories.yuGuard,stories.yuCase],
    }),
    shot({
      map:"ming-beijing",physical_map:true,contextMap:centralMingContext,initialTerritories:["ming1564"],
      heading:"浙东海面有倭患，义乌百姓被募入戚家军",when:"嘉靖后期 · 义乌募兵与台州守御",area:"义乌 → 台州 · 浙江沿海",bounds:[115.5,25.0,125.8,33.5],start:[120.5,29.6,1.35],
      caption:"1564年前后明疆域样本 · 沿海袭扰和集结示方向",
      lines:[
        "把视线从长城移到浙江海边。嘉靖年间，海上武装袭扰州县，其中既有日本人，也有中国沿海的参与者。",
        "戚继光到内陆义乌招兵，把从田里、村里来的人编成队伍。一五六一年，戚家军在台州一带迎战，守住了多处城镇。",
      ],
      actions:[
        named(["mingTaizhou"],"移到浙江海边",2000),
        route(["coastOuter","mingTaizhou"],"army","外海向沿海州县袭扰 · 只示方向",at("海上武装袭扰州县",5200),{traveler:"boat",until:"义乌招兵",untilAt:10500}),
        site("mingYiwu","person","义乌 · 征募与训练乡民","戚继光在义乌募兵，训练成队。","到内陆义乌招兵",10300,"civilian"),
        route(["mingYiwu","mingTaizhou"],"march","从义乌赴台州守御 · 只示方向",at("编成队伍",13600),{traveler:"column"}),
        site("mingTaizhou","fort","台州 · 守军迎战","1561年，戚继光所部在台州一带作战。","在台州一带迎战",17900),
      ],sources:[qiSources],related:[stories.qi],
    }),
    shot({
      map:"ming-beijing",physical_map:true,contextMap:centralMingContext,initialTerritories:["ming1564"],
      heading:"黄河决口，粮船和沿河村庄都受影响",when:"1565年起 · 治河与运粮",area:"徐州、沛县 → 淮安清口 · 高家堰",bounds:[114.4,30.5,122.5,36.5],start:[118.1,33.9,1.38],
      caption:"明代黄河旧道与今河不同 · 水线按历史河道概示",
      lines:[
        "再向北看江淮。那时黄河会经过徐州，往淮河方向去。河一决口，沿河人家的田屋被淹，运粮的船也走不通。",
        "潘季驯最初在徐州、沛县一带和朱衡治河。后来到了清口，他主张筑堤，把淮水导来冲刷黄河的泥沙。这些办法留在了《河防一览图》里。",
      ],
      actions:[
        route(["mingXu","mingSuqian","mingQingkou"],"message","明代黄河旧道 · 走向示意",at("黄河会经过徐州",3500),{water:true,traveler:"boat"}),
        site("mingPei","water","徐、沛一带 · 决口阻断水运","1565年治河重点在徐州、沛县附近。","在徐州、沛县一带",11300,"blocked"),
        route(["mingHuai","mingLake","mingQingkou"],"return","引淮河水向清口 · 走向示意",at("把淮水导来",15800),{water:true,traveler:"boat"}),
        site("gaoJiaYan","water","高家堰与清口 · 筑堤束水","潘季驯1578年以后主持这一带的工程。","他主张筑堤",15100),
        site("mingQingkou","book","《河防一览图》· 明代黄淮与运河","可从国家博物馆藏图看沿河堤坝与闸口的记载。","河防一览图",20100,"memory"),
      ],sources:[panSources,riverDefense],related:[stories.pan],
    }),
    shot({
      map:"later-jin-established",physical_map:true,
      heading:"一边是苏州停机，一边是北京翻译新书",when:"1601—1607年 · 织机与《几何原本》",area:"苏州 · 北京",bounds:[106,26,128,44],start:[117.2,34.1,1.17],
      caption:"地形供定位 · 两城各自发生的事",
      lines:[
        "到了万历后期，苏州许多人靠织造生活。税使加派，织机停了，工人断了生计。葛成参与请罢税使，事后自己到官府投案。",
        "再往北到北京。徐光启与利玛窦合译《几何原本》，把几何的定义和证明写成中文。两件事都发生在晚明，一边是饭碗，一边是新书。",
      ],
      actions:[
        site("suzhouCity","loom","苏州 · 织机停下，工人失业","1601年反对加派税费。葛成投案后被收监。","织机停了",4700,"civilian"),
        slide("沿同一张地图北上，找到北京。",[116.8,37,1.22],"再往北到北京",12000),
        site("mingBeijing","book","北京 · 徐光启与利玛窦译书","1607年刊行《几何原本》前六卷。","合译《几何原本》",14700,"memory"),
      ],sources:[mingSuzhou,xuSources],related:[stories.ge,stories.xu],
    }),
    shot({
      map:"later-jin-established",next_map:"qing-before",nextSegment:0,cutCue:"沈阳、辽阳先后失守",cutAfter:8300,
      heading:"后金打过辽沈，有人来应援，也有人渡海逃难",when:"1616—1621年 · 辽东战事扩展",area:"赫图阿拉 → 辽沈 · 渤海 → 山东",bounds:[102,28,130,46],start:[120.2,39.5,1.28],
      caption:"1619年例 · 沈阳、辽阳仍在明朝一侧",afterCaption:"1630年例 · 用后续疆域看辽沈已归后金",
      lines:[
        "顺着北京往东北走，努尔哈赤在赫图阿拉建立后金。几年后，沈阳、辽阳先后失守。秦良玉从四川石砫派兵应援，她的兄长秦邦屏战死在浑河。",
        "失去家园的人也在走，有人逃到海岛耕种。毛文龙奏请用船把部分家属送到山东登州。奏疏留下了这个打算，各家后来怎样安顿，书里没有细记。",
      ],
      actions:[
        site("hetu","fort","赫图阿拉 · 努尔哈赤建后金","1616年建后金。沈阳与辽阳到1621年才易手。","在赫图阿拉建立后金",3400),
        route(["hetu","mingShenyang","mingLiaoyang"],"army","后金从东北向辽沈推进 · 方向示意",at("沈阳、辽阳先后失守",8300),{traveler:"column",until:"从四川石砫",untilAt:11700}),
        route(["shizhu","shanhai","hunhe"],"march","石砫土兵北上赴援 · 只示大方向",at("从四川石砫派兵应援",11600),{traveler:"column",travelMs:3700,until:"逃到海岛耕种",untilAt:18300}),
        site("hunhe","person","浑河 · 秦邦屏和石砫土兵","秦邦屏战死，同行官兵有死伤。河段是区域约位。","秦邦屏战死",14500,"blocked"),
        site("liaoIslands","grain","辽东近海 · 有人上岛避难耕种","《崇祯长编》记有辽民聚居海岛。","逃到海岛耕种",17700,"civilian"),
        route(["liaoIslands","dengzhou"],"retreat","毛文龙奏请送家属到登州 · 方向示意",at("送到山东登州",21500),{traveler:"boat"}),
        named(["dengzhou"],"送到山东登州",21900),
      ],sources:[yuanChonghuan,qinLiangyu,islandRefuge,dengzhouRequest],related:[stories.liaoRefugees,stories.qinLiangyu],
    }),
    shot({
      map:"qing-before",segment:0,heading:"宁远守住了，近海的觉华岛却被攻破",when:"1626年初 · 辽西与近海",area:"山海关 · 宁远 · 觉华岛",bounds:[117.5,38.5,124.2,42.5],start:[120.55,40.55,1.47],
      caption:"1630年例供定位 · 两处战斗按城与岛分开示意",
      lines:[
        "再看辽西通道。山海关是入关的口子，往东北是宁远。一六二六年初，后金攻宁远，袁崇焕和守军守住了城。",
        "后金又去攻近海的觉华岛。那里是水师和粮草所在，岛上的军民遭了难。地图上两处挨得很近，最后却是两种结局。",
      ],
      actions:[
        named(["shanhai","ningyuan"],"往东北是宁远",3900),
        route(["mingLiaoyang","ningyuan"],"army","后金沿辽西向宁远 · 只示方向",at("后金攻宁远",7100),{traveler:"column",until:"后金又去攻",untilAt:12800}),
        site("ningyuan","fort","宁远 · 守军留下了这座城","今辽宁兴城。1626年明军守住宁远。","守住了城",9700),
        slide("把宁远城和东南近海的觉华岛分开看。",[120.75,40.56,4.2],"后金又去攻近海",12900),
        named(["ningyuan","juehua"],"后金又去攻近海",12900),
        route(["ningyuan","juehua"],"army","战事转到近海 · 只示方向",at("后金又去攻近海",12900),{traveler:"column"}),
        site("juehua","grain","觉华岛 · 岛上军民遇难","岛在宁远东南，曾屯兵储粮。","岛上的军民遭了难",17300,"blocked"),
      ],sources:[yuanChonghuan],related:[stories.ningyuan],
    }),
    shot({
      map:"qing-before",physical_map:true,heading:"苏州人为周顺昌请命，碑上留下五个名字",when:"1626年 · 苏州请命与北京厂狱",area:"苏州 → 北京 · 五人墓",bounds:[107,26,128,45],start:[117.8,35.7,1.23],
      caption:"地形供定位 · 押送仅示南北方向",
      lines:[
        "同一年春天，江南也出了事。魏忠贤掌权，朝廷派人到苏州拘捕周顺昌，许多市民赶来请命，现场后来发生冲突。",
        "周顺昌被押到北京，死在牢里。参与请命的颜佩韦等五人也被处死。他们后来合葬在苏州，张溥把五个人的名字写在了碑记里。",
      ],
      actions:[
        site("suzhouCity","person","苏州 · 市民为周顺昌请命","据《明史》与张溥碑记，请命现场后来发生冲突。","市民赶来请命",8400,"civilian"),
        route(["suzhouCity","mingBeijing"],"retreat","周顺昌被押往北京 · 只示方向",at("被押到北京",11400),{traveler:"escort",until:"合葬在苏州",untilAt:18700}),
        site("mingBeijing","fort","北京 · 周顺昌死于狱中","苏州人朱祖文曾赶到北京送粥药。","死在牢里",13200,"blocked"),
        site("mingFiveTomb","stele","山塘街 · 五人墓","张溥给五人写下碑记，今日仍可在苏州山塘街寻访。","五个人的名字",21100,"memory"),
      ],sources:[suzhouFive,zhouSources],related:[stories.five],
    }),
    shot({
      map:"qing-before",segment:1,next_map:"qing-established",nextSegment:1,cutCue:"在盛京改国号为清",cutAfter:19600,
      heading:"袁崇焕死在北京，关外的后金改国号为清",when:"1629—1636年 · 京师围逼、袁案与清立国",area:"北京东花市 · 山海关 · 盛京",bounds:[111,35.5,129,45.5],start:[120.0,40.2,1.22],
      caption:"1630年例 · 后金与明在关内外相持",afterCaption:"1636年例 · 关外称清，北京仍是明都",
      lines:[
        "再回北京。后金逼近京师时，先前守宁远的袁崇焕带兵回援。他后来被下狱，一六三零年被处死。北京东花市的墓祠，后来有佘家人守护。",
        "关外的争战还在继续。一六三六年，皇太极在盛京改国号为清。山海关以西的北京，这时仍是明朝的都城。",
      ],
      actions:[
        route(["ningyuan","shanhai","mingBeijing"],"march","袁崇焕赴京回援 · 主要方向",at("带兵回援",6100),{traveler:"column",until:"被处死",untilAt:10800}),
        site("mingBeijing","person","北京 · 袁崇焕被下狱处死","1630年袁案。此时距宁远守城已过去数年。","被下狱",8200,"blocked"),
        site("donghuashi","stele","东花市 · 袁崇焕墓和祠","守墓家族后人的事迹有报道与地方记忆。","东花市的墓祠",12500,"memory"),
        named(["shanhai","mingShenyang"],"皇太极在盛京",18800),
        site("mingShenyang","fort","盛京 · 后金改国号为清","1636年皇太极称帝，北京仍在明朝手里。","在盛京改国号为清",19600),
      ],sources:[yuanChonghuan,sheMemorial,mingQingMap],related:[stories.she],
    }),
    shot({
      map:"qing-established",segment:1,next_map:"qing-entry",nextSegment:1,cutCue:"李自成的大顺军打进北京",cutAfter:15100,
      heading:"晚明有人把手艺写进书，后来大顺攻入北京",when:"1637—1644年 · 明末生计与政局",area:"江西分宜 · 西安 → 北京",bounds:[100,24,130,45],start:[113.8,34.0,1.19],
      caption:"1636年例 · 北京仍属明，清在关外",afterCaption:"1644年 · 北京城点改属大顺，各地并非同时易手",
      lines:[
        "当辽东的战事还在继续，江西分宜有个教书人宋应星，把农人、织工和匠人做活的办法写成《天工开物》。",
        "与此同时，年年打仗要粮要银，北方又有灾荒，许多人失去生计。到一六四四年，李自成的大顺军打进北京，崇祯死在景山。",
      ],
      actions:[
        site("fenyi","book","分宜 · 宋应星写下农工技艺","《天工开物》记录种植、纺织、冶炼等。","写成《天工开物》",7200,"civilian"),
        named(["xian"],"到一六四四年",13200),
        route(["xian","mingTaiyuan","xuanfu","mingBeijing"],"army","大顺军从西北向北京 · 主要节点示意",at("李自成的大顺军打进北京",15000),{traveler:"column"}),
        site("jingshan","person","景山 · 崇祯死于此","大顺军攻入北京后，明朝在北京的统治结束。","崇祯死在景山",17800,"blocked"),
      ],sources:[songYingxing,mingEnd,mingQingMap],related:[stories.songYingxing,stories.chongzhen],
    }),
    shot({
      map:"qing-entry",segment:1,next_map:"qing-entry",nextSegment:2,cutCue:"清军进了北京",cutAfter:12700,
      heading:"北京一年两次易手，南京还有一个明廷",when:"1644年 · 山海关前后",area:"山海关 → 北京 · 南京",bounds:[107,25,130,44],start:[117.9,36.3,1.16],
      caption:"1644年 · 北京先由大顺接掌",afterCaption:"清接掌北京 · 南京一带仍有南明政权",
      lines:[
        "大顺接手北京时，明将吴三桂还在山海关。大顺军到了关口，吴三桂向清军求援。清军入关交战，大顺军败退。",
        "随后清军进了北京。同一年，南京另立明朝宗室为帝，这就是南明弘光朝。下一段顺江往东，到江阴去看改朝换代怎样落到一城百姓身上。",
      ],
      actions:[
        named(["mingBeijing","shanhai"],"吴三桂还在山海关",3200),
        route(["mingBeijing","shanhai"],"march","大顺军从北京去山海关 · 方向示意",at("大顺军到了关口",5500),{traveler:"column",until:"清军入关交战",untilAt:9900}),
        route(["mingShenyang","shanhai","mingBeijing"],"army","清军由东北入关 · 方向示意",at("清军入关交战",9500),{traveler:"column"}),
        site("mingBeijing","fort","北京 · 清军进入京城","1644年北京先由大顺接掌，继而为清接掌。","清军进了北京",12300),
        site("mingNanjing","fort","南京 · 南明弘光朝","北京明廷覆亡之后，南京仍有明朝廷。","南京另立明朝宗室",16200),
      ],sources:[mingEnd,mingQingMap],related:[stories.chongzhen],
    }),
  ]},
  {key:"summary-qing",era:"qing",frames:[
    shot({
      map:"qing-south",segment:0,next_map:"qing-south",nextSegment:1,cutCue:"随后进入南京",cutAfter:7600,
      heading:"南京失守以后，江阴军民守自己的县城",when:"1645年 · 长江下游陆续易手",area:"南京 → 江阴 · 城内与砂山",bounds:[116.2,28.5,124.3,35.7],start:[119.45,32.14,1.20],
      caption:"1645年 · 南京仍是弘光朝廷所在",afterCaption:"南京改属清 · 淡红为南明前情，江阴单独标出",
      lines:[
        "上一幕还在南京。一六四五年，清军攻下扬州，从瓜洲渡江到镇江，随后进入南京。沿长江向东到江阴，剃发令传来，陈明遇组织守城，请阎应元从砂山入城。",
        "商人程璧出钱帮助守城，城里还按人分柴米。后来城破，阎应元、陈明遇死难。县志记有人到祝塘一带收葬遗骨。",
      ],
      actions:[
        site("qingNanjing","fort","南京 · 南明弘光朝廷所在","1645年清军渡江后，南京失守。","上一幕还在南京",0),
        named(["yangzhou","guazhou","qingZhenjiang"],"清军攻下扬州",3200),
        route(["yangzhou","guazhou","qingZhenjiang"],"army","清军从瓜洲渡江到镇江 · 方向示意",at("从瓜洲渡江",5200),{traveler:"column",travelMs:2200,until:"随后进入南京",untilAt:7600}),
        route(["qingZhenjiang","qingNanjing"],"army","清军从镇江西进入南京 · 方向示意",at("随后进入南京",7600),{traveler:"column",travelMs:2100,until:"沿长江向东到江阴",untilAt:9800}),
        slide("沿江移到江阴，辨认县城和东边的砂山。",[120.25,31.86,2.12],"沿长江向东到江阴",6500),
        site("jiangyin","fort","江阴 · 陈明遇先组织守城","剃发令传到县里，当地人抗命据守。","陈明遇组织守城",10000),
        route(["jiangyinHill","jiangyin"],"march","应请由砂山入城 · 方向示意",at("从砂山入城",13000),{traveler:"party"}),
        site("jiangyin","grain","江阴城中 · 发放柴米","程璧出钱相助，阎应元等安排守城物资。","按人分柴米",17300,"civilian"),
        {type:"route",rings:["jiangyin"],tone:"army",...at("商人程璧出钱",14600),until:"后来城破",untilAt:19500},
        site("zhutang","stele","祝塘 · 事后收葬遗骨","旧县志记录僧人印白等参与收葬，点位取所在镇。","祝塘一带收葬遗骨",23400,"memory"),
      ],sources:[jiangyinChronicle,jiangyinArchive,mingQingMap],related:[stories.jiangyin,stories.yangzhouMass],
    }),
    shot({
      map:"qing-south",segment:1,physical_map:true,
      heading:"江南城破之后，抵抗留在书信里，也延续到西南",when:"1647—1662年 · 南明继续抵抗",area:"松江 → 南京 · 桂林 · 衡州 · 云南",bounds:[97,20,128,37],start:[112,28.25,1.14],
      caption:"地形供定位 · 各地易手有先后，路线只示方向",
      lines:[
        "江南还有人继续抵抗。松江的夏完淳被押到南京，在狱中给母亲写信，把家里的事托给亲人。后来他在南京遇害。",
        "往西南看，永历朝廷还有军队。李定国在桂林、衡州与清军作战，一度挡住清军南进。后来清军进云南，永历帝退到缅甸，李定国未能接回他。",
      ],
      actions:[
        route(["songjiang","qingNanjing"],"retreat","夏完淳押往南京 · 只示方向",at("被押到南京",4000),{traveler:"escort",until:"往西南看",untilAt:10500}),
        site("qingNanjing","letter","南京狱中 · 夏完淳写信给母亲","他在信中交代母亲与家人的去处。","给母亲写信",5600,"memory"),
        slide("转到西南，找到桂林、衡州和云南。",[108.5,26.45,1.18],"往西南看",11100),
        named(["guilin","hengzhou"],"在桂林、衡州",15000),
        site("hengzhou","fort","衡州 · 李定国与清军交战","1652年，南明军与清军在桂林、衡州作战。","与清军作战",16300),
        site("nanmingKunming","fort","云南 · 永历朝廷的最后据点之一","清军进入云南，永历帝退入缅甸。","清军进云南",20700,"blocked"),
      ],sources:[xiaLetter,liDingguo],related:[stories.xia,stories.liDingguo],
    }),
    shot({
      map:"qing-south",segment:1,next_map:"qing-south",nextSegment:2,cutCue:"次年清廷在台湾设府",cutAfter:19800,
      heading:"一支船队到了台湾，二十多年后台澎再换管辖",when:"1661—1684年 · 福建、澎湖与台湾",area:"厦门 → 澎湖 → 台南安平",bounds:[114,20.7,124.6,27.6],start:[119.75,23.95,1.27],
      caption:"地理参照 · 岛上政权按事件点标示",afterCaption:"1700年例 · 台湾设府后的管辖格局",
      lines:[
        "西南战事还在继续时，东南的郑成功从厦门出海，经澎湖到了台湾，围住荷兰人的热兰遮堡。一六六二年，荷兰守军投降，台湾由郑氏治理。",
        "二十多年后，施琅率清军攻下澎湖，郑氏降清。次年清廷在台湾设府，归福建管辖。",
      ],
      actions:[
        route(["xiamen","penghu","anping"],"march","郑成功从厦门渡海 · 节点示意",at("从厦门出海",3600),{traveler:"boat",until:"二十多年后",untilAt:14600}),
        named(["xiamen","penghu"],"经澎湖到了台湾",5600),
        site("anping","fort","热兰遮堡 · 今台南安平","1662年荷兰守军投降，随后郑氏设机构治理。","围住荷兰人的热兰遮堡",7500),
        route(["xiamen","penghu"],"army","清军进攻澎湖 · 方向示意",at("施琅率清军攻下澎湖",16100),{traveler:"boat"}),
        site("anping","fort","1684年 · 清廷设置台湾府","清廷接收台湾后，次年设府，隶福建。","次年清廷在台湾设府",19800),
      ],sources:[zhengTaiwan,taiwanChronology,mingQingMap],related:[stories.zhengTaiwan],
    }),
    shot({
      map:"nerchinsk",segment:1,heading:"东北与俄国议界，草原诸部有新的选择",when:"1689—1691年 · 北部边地",area:"尼布楚 · 额尔古纳 · 喀尔喀",bounds:[79,36,137,58],start:[111.6,47.0,1.08],
      caption:"1700年参照 · 条约只议定当时所涉界段",
      lines:[
        "再往北看，清和俄国在黑龙江上游相遇。一六八九年，双方到尼布楚议界，约定额尔古纳河等界段。",
        "向西到漠北，喀尔喀蒙古受到准噶尔进攻，转而向清廷求援。一六九一年，喀尔喀诸部归附清朝。伊犁一带，此时仍由准噶尔控制。",
      ],
      actions:[
        site("nerchinsk","book","尼布楚 · 清俄议界","1689年双方签订《尼布楚条约》。","到尼布楚议界",5500,"message"),
        named(["argun"],"额尔古纳河",7600),
        slide("从东北转到戈壁以北的喀尔喀。",[103,46,1.09],"向西到漠北",10200),
        site("khalkha","person","喀尔喀 · 转向清廷求援","因准噶尔进逼，喀尔喀诸部向清廷求援，1691年归附。","转而向清廷求援",15100),
        named(["ili"],"伊犁一带",21200),
      ],sources:[mingQingMap,qingNorth],
    }),
    shot({
      map:"qing-south",segment:2,
      heading:"明朝已经亡了，写它的人仍会被追究",when:"1711—1713年 · 《南山集》案",area:"桐城 · 苏州 → 北京",bounds:[105,26,126,44],start:[116.2,34.7,1.22],
      caption:"1700年例供定位 · 出版地与案发地分别标示",
      lines:[
        "先回长江以北的桐城。戴名世想把明末的事写下来，引用了方孝标在西南听到的记闻，还写到南明的年号。",
        "门人刊成《南山集》，朝廷却因此追究。戴名世在北京被处死，刻书、写序和被牵连的亲族也受到惩处，一些文章后来靠散稿重新流传。",
      ],
      actions:[
        site("tongcheng","book","桐城 · 戴名世写明末旧事","他引用西南记闻，在文中使用南明年号。","戴名世想把明末的事写下来",4500,"message"),
        site("suzhouPrint","book","苏州 · 门人刊行《南山集》","门人尤云鹗等参与刊刻。","门人刊成《南山集》",11600,"message"),
        route(["suzhouPrint","qingBeijing"],"message","从江南刊刻地向京师案发地 · 只示方向",at("朝廷却因此追究",13200),{traveler:"letter"}),
        site("qingBeijing","person","北京 · 戴名世因书案被处死","1713年处刑，亲族与刊印者等亦受牵连。","在北京被处死",15500,"blocked"),
      ],sources:[daiSources,daiPapers],related:[stories.dai],
    }),
    shot({
      map:"dzungar",segment:1,next_map:"ili",cutCue:"清军进入伊犁",cutAfter:8700,
      heading:"清与准噶尔相持，后来天山南北换了归属",when:"18世纪中期 · 天山与伊犁",area:"哈密 → 天山北麓 · 伊犁 · 喀什",bounds:[71,31,111,51],start:[89.8,42.6,1.11],
      caption:"1740年前后 · 准噶尔据天山一带，清在东面",afterCaption:"1759年例 · 天山南北纳入清的治理体系",
      lines:[
        "把地图移到哈密西面，准噶尔在天山北侧有自己的政权，对南边的绿洲也有影响。一七五五年，清军进入伊犁。",
        "随后战事又在天山南北展开。到一七五九年，清控制了天山南北，后来在伊犁设置将军和驻防。伊犁从前线变成了长期治理的中心。",
      ],
      actions:[
        named(["hamipass","ili"],"移到哈密西面",1750),
        route(["hamipass","ili"],"march","清军向西进入伊犁 · 只示大方向",at("清军进入伊犁",8700),{traveler:"column"}),
        named(["kashgar"],"战事又在天山南北展开",12000),
        site("ili","fort","伊犁 · 从军队进入到设官驻防","1762年设伊犁将军。疆域图为概化范围。","伊犁设置将军和驻防",18600),
      ],sources:[qingNorth,qingWhole],
    }),
    shot({
      map:"qing",segment:0,heading:"把盛清版图拉远，再看看城里的人怎样过日子",when:"18世纪后半叶 · 书稿与家常",area:"北京西山 · 苏州",bounds:[101,25,131,45],start:[116.15,35.1,1.17],
      caption:"1820年格局供定位 · 故事发生于乾隆时期",
      lines:[
        "再从疆域图回到城里，看人们怎样过日子。北京西郊，曹雪芹写《红楼梦》，早期的《石头记》靠人手抄传阅。",
        "几十年后，江南的沈复写他和陈芸过日子。陈芸做针线贴补家用，也和沈复一起看花出游。我们还能读到她，是因为这些小事被写进了《浮生六记》。",
      ],
      actions:[
        site("caoHills","book","北京西山 · 曹雪芹与《石头记》","西山为生平活动区域。早期版本以抄本流传。","靠人手抄传阅",7600,"memory"),
        slide("从北京向南，到苏州读一家人的日常。",[117.3,33.2,1.19],"江南的沈复",12000),
        site("qingSuzhou","loom","苏州 · 陈芸做针线贴补家用","依据沈复回忆。作品保留了陈芸生活的一部分。","陈芸做针线",15700,"civilian"),
      ],sources:[caoSources,chenYun],related:[stories.cao,stories.chenYun],
    }),
    shot({
      map:"qing",segment:0,heading:"虎门守珠江口，销烟后关天培在这里战死",when:"1839—1841年 · 珠江口的炮台",area:"珠江口 → 虎门水道 → 广州",bounds:[111.5,20.6,116.3,24.3],start:[113.75,22.75,1.48],
      caption:"1820年例定位 · 进兵和炮台示意",
      lines:[
        "视线沿海岸来到广州。由外海进珠江，要过虎门水道。一八三九年，林则徐等在这里销毁收缴的鸦片，开池和搬运都有民夫参与。",
        "鸦片战争打起来后，英军进攻虎门炮台。关天培和守军在靖远炮台一带坚守，他战死。当地乡亲后来合葬了部分阵亡守兵。",
      ],
      actions:[
        named(["qingGuangzhou","humen"],"由外海进珠江",2600),
        slide("虎门水道在珠江口与广州之间。",[113.73,22.82,2.85],"要过虎门水道",3900),
        site("opiumPonds","water","虎门 · 林则徐等组织销烟","1839年，兵勇与民夫参与开池、运烟。","销毁收缴的鸦片",8200,"civilian"),
        route(["pearlMouth","humen"],"army","英军由珠江口攻向虎门 · 只示方向",at("英军进攻虎门炮台",14700),{traveler:"boat"}),
        site("jingyuanQing","fort","靖远炮台 · 关天培战死","1841年虎门战事中，关天培与多名官兵阵亡。","他战死",19800,"blocked"),
        site("jointGrave","stele","节兵义坟 · 乡亲收葬守兵","纪念地取白草山麓约位；守军姓名未尽录。","合葬了部分阵亡守兵",23200,"memory"),
      ],sources:[guanChen,hufen,nankingTreaty],related:[stories.linZexu,stories.guanChen],
    }),
    shot({
      map:"qing",segment:0,heading:"吴淞守长江口，英军后来打到镇江和南京",when:"1842年 · 长江口到清廷议和",area:"吴淞 → 镇江 → 南京",bounds:[116.3,28.1,125.7,34.9],start:[120.5,31.69,1.34],
      caption:"1820年例定位 · 进江走向示意",
      lines:[
        "第二年，战事到了长江口。英军从外海进吴淞，陈化成带守军在江边炮台抵抗，最后战死。英军再沿江向西，攻进镇江。",
        "逃难的人出城找路，有附近村民为他们指方向。英军继续到南京，清廷签下《南京条约》，开放五处港口，割让香港岛。",
      ],
      actions:[
        route(["oceanYangtze","wusong"],"army","从外海进长江口 · 只示方向",at("从外海进吴淞",4400),{traveler:"boat",until:"沿江向西",untilAt:10600}),
        site("wusong","fort","吴淞 · 陈化成与守军","炮台在黄浦江汇入长江一带。陈化成在吴淞战事中阵亡。","陈化成带守军",5800),
        route(["wusong","tongjiang","qingZhenjiang","qingNanjing"],"army","由吴淞沿长江向上游 · 只示方向",at("沿江向西",10500),{traveler:"boat"}),
        site("qingZhenjiang","person","镇江 · 出城的人找路","亲历记录写到，附近村民曾为逃难者指路。","逃难的人出城找路",13400,"civilian"),
        site("qingNanjing","book","南京 · 清廷签下《南京条约》","1842年，条约约定开放五处港口并割让香港岛。","签下《南京条约》",19200,"message"),
      ],sources:[guanChen,jingkouRecord,nankingTreaty],related:[stories.guanChen,stories.zhenjiangCivilians],
    }),
    shot({
      map:"amur-before",physical_map:true,
      heading:"从广西到南京，天京成了另一座都城",when:"1851—1864年 · 太平天国与长江流域",area:"金田 → 武昌一线 → 天京",bounds:[103,19,125,36],start:[114.6,27.5,1.20],
      caption:"地形供定位 · 行军方向不代表整个流域同时归属",
      lines:[
        "《南京条约》签下不到十年，广西金田起事。洪秀全领导的太平军从广西北上，再沿长江往东，一八五三年攻下南京，改名天京。",
        "清军后来围攻天京。城中缺粮，许多居民没能逃走。一八六四年天京城破，留下来的记载还能看到寻粮、逃难和伤亡的人。",
      ],
      actions:[
        site("jintian","person","广西金田 · 起义地点","金田在今广西桂平一带。","广西金田起事",3200),
        route(["jintian","qingWuchang","tianjing"],"march","由广西北上再沿江东下 · 部分节点示意",at("从广西北上",6000),{traveler:"column",travelMs:4200,until:"城中缺粮",untilAt:14800}),
        site("tianjing","fort","南京易手 · 太平天国定都天京","1853年改南京为天京。","改名天京",11800),
        {type:"route",rings:["tianjing"],tone:"army",...at("后来围攻天京",13800),until:"天京城破",untilAt:20100},
        site("tianjing","grain","天京被围 · 留在城里的人缺粮","1864年城陷。几份亲历记录写到平民处境，人数难以逐一核实。","城中缺粮",15400,"civilian"),
      ],sources:[taipingMuseum,tianjing],related:[stories.taiping],
    }),
    shot({
      map:"amur-before",next_map:"amur",nextSegment:2,cutCue:"东北大片土地划归俄国",cutAfter:20200,
      heading:"圆明园遭劫焚，同一时期东北边界也变了",when:"1858—1860年 · 第二次鸦片战争期间",area:"天津大沽 → 北京 · 黑龙江与乌苏里江",bounds:[108,32,143,54],start:[123.0,42.3,1.17],
      caption:"1855年例 · 划界前的北方、东北",afterCaption:"1870年例 · 对照1858—1860年条约后的东北边界",
      lines:[
        "天京还在打仗的那几年，另一场战争打到北方。英法联军从天津方向进北京，圆明园遭到劫掠，后来又被英军焚毁。",
        "同一时期再看东北。俄国通过《瑷珲条约》和《北京条约》，迫使清廷调整边界。黑龙江以北、乌苏里江以东的东北大片土地划归俄国。",
      ],
      actions:[
        route(["dagu","gardenRuins"],"army","英法联军由天津方向入京 · 方向示意",at("从天津方向进北京",5500),{traveler:"column",until:"同一时期再看东北",untilAt:11800}),
        site("gardenRuins","fort","北京圆明园 · 1860年遭劫掠、焚毁","今遗址所见是园林受损后留下的一部分。","圆明园遭到劫掠",7600,"blocked"),
        slide("把地图向东北移，找黑龙江和乌苏里江。",[130.2,47.0,1.20],"同一时期再看东北",11800),
        named(["aigun"],"瑷珲条约",13900),
        named(["ussuri"],"乌苏里江以东",18200),
        site("ussuri","book","东北边界 · 条约改变管辖范围","《瑷珲条约》与《北京条约》约定的界段需分开看。","东北大片土地划归俄国",20200,"message"),
      ],sources:[garden,northeast],related:[stories.garden],
    }),
    shot({
      map:"northwest-occupied",segment:2,next_map:"northwest",nextSegment:1,cutCue:"清方接收伊犁主要地区",cutAfter:21100,
      heading:"从河西往西运粮，伊犁还要另行交涉",when:"1871—1882年 · 西征与伊犁交涉",area:"河西肃州 → 哈密 → 迪化、伊犁",bounds:[73,32,109,51],start:[88.4,41.9,1.15],
      caption:"1860年底图叠加1871年伊犁占领范围",afterCaption:"1885年例 · 伊犁接收和勘界后的结果",
      lines:[
        "西北也在变。阿古柏进入新疆、建立政权，俄军又占了伊犁。左宗棠督办西征，先在肃州备好粮台。河西的运夫得把口粮和车马接到出关以后。",
        "刘锦棠等军向西，进了迪化，清廷后来恢复对新疆大部的管辖。伊犁另经交涉，到一八八二年，清方接收伊犁主要地区。",
      ],
      actions:[
        named(["ili"],"俄军又占了伊犁",5200),
        site("suzhouGansu","grain","肃州 · 西征粮台","今甘肃酒泉。运输开支中列有运夫口粮和工钱。","在肃州备好粮台",9000,"civilian"),
        route(["suzhouGansu","hamipass","gumudi"],"march","肃州经哈密向西 · 补给及进军大方向",at("把口粮和车马接到",11100),{traveler:"supply",travelMs:4300,until:"伊犁另经交涉",untilAt:18900}),
        site("gumudi","fort","古牧地 · 迪化附近的战事","今乌鲁木齐米东一带。刘锦棠等部1876年破古牧地后进迪化。","进了迪化",15200),
        site("ili","book","伊犁 · 签约后接收主要地区","1881年订约，1882年接收；西面部分地区仍归俄方。","清方接收伊犁主要地区",21100,"message"),
      ],sources:[zuoSources,iliTreaty],related:[stories.zuo],
    }),
    shot({
      map:"amur",physical_map:true,
      heading:"北方有人逃荒，江南有人印图筹粮",when:"1876—1879年 · 丁戊奇荒与民间募赈",area:"晋、豫灾区 · 江南苏州",bounds:[103,26,128,47],start:[115.8,34.8,1.24],
      caption:"地形供定位 · 灾区点是区域示意",
      lines:[
        "差不多同一时期，华北连续旱荒。山西、河南等地，粮食歉收，有人卖掉家里能卖的东西，还有人离乡寻找活路。",
        "江南的谢家福等人把灾情画成《铁泪图》，从苏州刊印用来募赈。有了图，没到过灾区的人也能知道，北边的灾民到了怎样的处境。",
      ],
      actions:[
        site("famineShanxi","grain","晋南及邻省 · 旱荒与逃难","定位范围用来示意受灾区域，未描绘家庭路线。","华北连续旱荒",4100,"blocked"),
        slide("从北方灾区移到江南募赈的苏州。",[117.9,33.5,1.21],"江南的谢家福",11000),
        site("printTaohuawu","book","苏州桃花坞 · 刊印《铁泪图》","图与文字用于传播灾情、筹措民间赈款。","从苏州刊印用来募赈",15000,"civilian"),
      ],sources:[dingwu],related:[stories.famine],
    }),
    shot({
      map:"taiwan-before",heading:"从朝鲜半岛打到黄海，致远舰沉在大东沟近海",when:"1894—1895年 · 甲午战争",area:"平壤 · 黄海 · 威海刘公岛",bounds:[114,33,132,44.5],start:[122.8,38.9,1.24],
      caption:"1894年例 · 海域和港口按现有地望定位",
      lines:[
        "转到东海岸外的朝鲜半岛。清、日因朝鲜局势交战。平壤的守军打过一场陆战，随后，两国舰队又在黄海交战。",
        "邓世昌所在的致远舰沉没，许多舰上官兵没有回来。次年，日军从海陆两面围威海，北洋舰队的剩余舰船失去了最后的基地。",
      ],
      actions:[
        named(["qingPyeongyang"],"清、日因朝鲜局势交战",3500),
        site("qingPyeongyang","fort","平壤 · 清日陆战","1894年九月，清军退出平壤。","平壤的守军",6200),
        slide("从朝鲜半岛移到黄海北部的大东沟一带。",[124.05,39.4,1.51],"在黄海交战",9500),
        site("dadonggou","boat","黄海大东沟近海 · 致远舰沉没","战场只标区域。后来的水下考古确认了致远舰遗址。","致远舰沉没",13800,"blocked"),
        slide("从黄海战场向西南看威海湾。",[122.65,38.1,1.46],"从海陆两面围威海",17800),
        site("liugong","fort","威海刘公岛 · 被围的基地","1895年日军海陆合攻，北洋舰队告败。","围威海",19200,"blocked"),
      ],sources:[zhiyuan,taiwanChange],related:[stories.deng,stories.liugong],
    }),
    shot({
      map:"taiwan-before",segment:1,next_map:"taiwan",nextSegment:1,cutCue:"把台湾和澎湖割让给日本",cutAfter:5600,
      heading:"条约签了，台湾军民仍在岛上抵抗",when:"1895年 · 海峡两侧管辖变化",area:"福建 · 台北 → 彰化",bounds:[115,20.1,125.8,28.0],start:[120.12,24.36,1.26],
      caption:"1894年例 · 台湾与澎湖仍属清",afterCaption:"1900年例 · 台湾、澎湖已处日本殖民管治下",
      lines:[
        "甲午战败后，清廷在《马关条约》中把台湾和澎湖割让给日本。地图换色的时候，岛上的抵抗仍在继续。",
        "从台北向南到彰化，吴汤兴等人带义军守八卦山，最后战败。当地后人在八卦山设了纪念地，还会祭奠这些守土的人。",
      ],
      actions:[
        named(["qingFujian","penghu","taipei"],"甲午战败后",950),
        route(["taipei","zhanghua"],"army","战事自台北向彰化延伸 · 只示方向",at("从台北向南到彰化",10300),{traveler:"column"}),
        site("zhanghua","fort","彰化八卦山 · 吴汤兴等抵抗日军","1895年八卦山之战。后世纪念地设在山上。","守八卦山",14600,"blocked"),
      ],sources:[taiwanChange,bagua],related:[stories.taiwan],
    }),
    shot({
      map:"qing-ending",heading:"有人在北京推变法，也有人把铁路修过关沟",when:"1898—1909年 · 变法与新工程",area:"北京 · 南口 → 张家口",bounds:[108,34,124,45],start:[116.1,39.7,1.32],
      caption:"1910年例供定位 · 铁路为主要节点走向",
      lines:[
        "甲午战后，朝廷有人主张变法。光绪帝下诏推行新政，几个月后发生政变，谭嗣同等六人在北京遇害。",
        "清末还有人做别的事。詹天佑主持修京张铁路，工人从南口往山里开工，穿过关沟山地，一九零九年铁路通车。",
      ],
      actions:[
        named(["qingBeijing"],"朝廷有人主张变法",2200),
        site("qingXuannan","person","北京宣南 · 谭嗣同等六人被杀","1898年政变后在菜市口一带处决。","谭嗣同等六人",7900,"blocked"),
        route(["qingBeijing","qingNankou","qingZhangjiakou"],"march","京张铁路 · 仅示主要节点走向",at("主持修京张铁路",12800),{traveler:"rail"}),
        site("qingNankou","rail","南口 · 开工向关沟山区推进","工人和工程人员参与修筑。1909年京张铁路全线通车。","从南口往山里开工",15300),
      ],sources:[tanSources,zhanRail,republicChronology],related:[stories.tan,stories.zhan],
    }),
    shot({
      map:"qing-ending",next_map:"wuchang-turn",nextSegment:0,cutCue:"武昌起义爆发",cutAfter:22900,
      heading:"一封信回到福州，起义从广州接到武昌",when:"1911年 · 广州起义与武昌起义",area:"福州 → 香港 → 广州 · 武昌",bounds:[106,19.0,126,35.5],start:[116.0,24.85,1.24],
      caption:"1910年例 · 福州、香港与广州的往来走向示意",afterCaption:"1911年十月 · 武昌先起，各省先后响应",
      lines:[
        "清末有人尝试改朝廷，也有人决定推翻清朝。一九一一年春，福州的林觉民为广州起义来到香港，在那里给陈意映写了《与妻书》。",
        "他在广州起义后被捕遇害，信辗转回到福州，后来由儿子林仲新捐出。再沿地图转到长江中游，十月武昌起义爆发。下一段去南京，看民国怎样开始。",
      ],
      actions:[
        route(["linFuzhou","linHongkong"],"journey","从福州赴港 · 只示方向",at("福州的林觉民",6300),{traveler:"boat",until:"在广州起义后",untilAt:13400}),
        site("linHongkong","letter","香港 · 写给妻子陈意映","林觉民在香港留下《与妻书》和《禀父书》。","写了《与妻书》",10400,"message"),
        route(["linHongkong","linGuangzhou"],"march","由香港赴广州 · 只示方向",at("在广州起义后",12900),{traveler:"party",until:"信辗转回到福州",untilAt:15100}),
        site("linGuangzhou","person","广州 · 起义后被捕遇害","1911年4月，广州起义失利，林觉民被捕后遇害。","被捕遇害",14500,"blocked"),
        route(["linGuangzhou","linFuzhou"],"message","《与妻书》传回福州 · 方向示意",at("信辗转回到福州",15500),{traveler:"letter",until:"长江中游",untilAt:21300}),
        site("linFuzhou","letter","福州 · 林家留下这封信","次子林仲新后来捐出遗书，今藏福建博物院。","由儿子林仲新捐出",17600,"memory"),
        slide("从东南沿海移向长江中游的武昌。",[115.2,29.4,1.17],"长江中游",20700),
        site("qingWuchang","fort","武昌 · 1911年十月起义","武昌起义发生后，多省先后响应。","武昌起义爆发",22900),
      ],sources:[linJuemin,republicChronology],related:[stories.linJuemin],
    }),
  ]},
  {key:"summary-republic",era:"republic",frames:[
    shot({
      map:"wuchang-turn",segment:0,next_map:"republic-formed",nextSegment:0,cutCue:"孙中山在南京就任",cutAfter:7900,
      heading:"武昌之后是南京，北京则走向退位",when:"1911—1912年 · 政体交替",area:"武昌 → 南京 · 北京",bounds:[104,25,127,45],start:[116.3,33.8,1.26],
      caption:"1910年格局作前情 · 武昌起义后各省先后响应",afterCaption:"1912年例 · 南京成立临时政府、北京清帝退位",
      lines:[
        "接着看武昌。起义之后多省先后宣布独立。一九一二年元旦，孙中山在南京就任临时大总统，中华民国临时政府成立。",
        "北京的清廷在南北议和后宣布退位。袁世凯随后在北京就任临时大总统。两处都变了，但各省军政力量并没有一并归于同一种秩序。",
      ],
      actions:[
        site("qingWuchang","fort","武昌 · 起义地点","1911年十月，新军起义，各省随后先后响应。","接着看武昌",100),
        named(["republicanNanjing"],"一九一二年元旦",5200),
        site("republicanNanjing","official","南京 · 中华民国临时政府成立","1912年1月1日，孙中山就任临时大总统。","孙中山在南京就任",7900),
        slide("从长江下游的南京转向北京。",[116.4,37.3,1.28],"北京的清廷",11700),
        site("republicBeijing","book","北京 · 退位和接任先后发生","1912年2月清帝退位，3月袁世凯就任临时大总统。","宣布退位",14800,"message"),
      ],sources:[republicChronology,earlyRepublicMap],
    }),
    shot({
      map:"republic-jurisdiction",heading:"国会刚要开，宋教仁在上海遇刺",when:"1912—1913年 · 国会选举与刺宋案",area:"北京国会 · 上海北站",bounds:[105,25,131,51],start:[116.2,36.9,1.17],
      caption:"1912年图概示实际管辖 · 国会和遇刺地点另标",
      lines:[
        "新政府建立时，北面的库伦方面已宣布自立，民国政府没有承认；台湾、澎湖仍在日本殖民管治下。北京这一边，则在筹备国会。",
        "宋教仁组织国民党参加选举，希望由国会多数党组织内阁。一九一三年春，他在上海北站准备北上时遇刺，随后去世。案件的幕后责任仍有争议。",
      ],
      actions:[
        named(["kulun","taipei"],"库伦方面已宣布自立",2200),
        site("republicBeijing","book","北京 · 国会与新内阁的争论","宋教仁主张通过国会选举取得多数，组织内阁。","在筹备国会",9800,"message"),
        slide("向南到上海，找宋教仁准备乘车的地方。",[119.0,33.9,1.34],"在上海北站准备北上",18400),
        site("songNorthStation","rail","上海北站 · 宋教仁遇刺","1913年宋教仁在车站遇刺。政治责任的具体认定仍有争议。","准备北上时遇刺",18800,"blocked"),
      ],sources:[earlyRepublicMap,songJiaoren,songCase],related:[stories.songJiaoren],
    }),
    shot({
      map:"republic-jurisdiction",physical_map:true,
      heading:"南通办起女工传习所，北京和上海也有了新运动",when:"1914—1921年 · 实业教育与社会运动",area:"南通 · 北京 · 山东 · 上海",bounds:[106,27,129,44],start:[117.4,34.4,1.32],
      caption:"地形供定位 · 各地发生的是不同的事",
      lines:[
        "在江边的南通，沈寿教女工学刺绣。她后来口述绣法，张謇把这些手艺记成书。往北则有另一场变化。",
        "一九一九年，巴黎和会拟将德国在山东的权益转给日本。北京学生上街抗议，上海工人后来罢工声援。一九二一年，中国共产党在上海成立。",
      ],
      actions:[
        site("republicNantong","loom","南通 · 沈寿教女工刺绣","女工传习所创办后留下授绣与口述绣谱的记录。","沈寿教女工",3200,"civilian"),
        named(["republicQingdao"],"德国在山东的权益",12900),
        site("mayBeijing","person","北京 · 五四当天学生集会","1919年5月，北京学生抗议巴黎和会处理山东问题。","北京学生上街抗议",15000),
        site("republicShanghai","person","上海 · 工人罢工声援","五四运动由北京扩展，上海工人参与罢工。","上海工人后来罢工",18100,"civilian"),
        site("republicShanghai","book","上海 · 中国共产党创立","1921年，中共一大在上海开会，最后阶段转到嘉兴。","共产党在上海成立",22700),
      ],sources:[shenShou,mayFourth,republicanMovements],related:[stories.shen],
    }),
    shot({
      map:"republic-formed",physical_map:true,heading:"北伐从广州出发，南京成为国民政府的中心",when:"1926—1928年 · 北伐与东北易帜",area:"广州 → 武汉、南京 → 华北、东北",bounds:[103,18,133,47],start:[116,32.1,1.09],
      caption:"地形供定位 · 各战场按主要节点标示",
      lines:[
        "民国初年，各地军阀仍有自己的地盘。国共第一次合作期间，国民革命军从广州出发北伐，先向湖南、武汉一带推进。",
        "一九二七年国共合作破裂，南京另立国民政府，北伐随后继续。次年张学良在东北改挂南京政府的旗帜，地方军政势力仍然存在。",
      ],
      actions:[
        route(["qingGuangzhou","repChangsha","repWuhan"],"march","北伐由广州经湖南到武汉 · 只示方向",at("从广州出发北伐",6900),{traveler:"column",until:"南京另立国民政府",untilAt:14600}),
        named(["repChangsha","repWuhan"],"向湖南、武汉",10300),
        site("republicanNanjing","fort","南京 · 国民政府成立","1927年南京国民政府成立，随后继续北伐。","南京另立国民政府",14600),
        route(["republicanNanjing","republicBeijing"],"march","北伐进向华北 · 只示方向",at("北伐随后继续",17100),{traveler:"column"}),
        site("repShenyang","fort","东北易帜 · 改挂南京政府旗帜","1928年东北易帜，地方仍保留其原有军政力量。","张学良在东北",20500),
      ],sources:[northernExpedition,republicPhotoHistory],
    }),
    shot({
      map:"wartime-control",segment:0,
      heading:"日军占了东北，赵一曼和帮她的人还在抵抗",when:"1931—1936年 · 东北沦陷与抗日活动",area:"沈阳 · 长春 · 哈尔滨 ↔ 珠河",bounds:[116,35,135,50],start:[125.1,43.3,1.22],
      caption:"1936年例 · 东北日占区与日本扶植的伪满洲国",
      lines:[
        "一九三一年，九一八事变后，日军占领东北多地，以长春为中心扶植伪满洲国。当地仍有人组织抗日。",
        "赵一曼在珠河负伤被俘，送往哈尔滨。护士韩勇义和看守董宪勋帮她逃出医院，后来她再被捕，押回珠河前给孩子写信，随后遇害。",
      ],
      actions:[
        site("repShenyang","fort","沈阳 · 九一八事变","1931年事变后，日军扩大在东北的占领。","九一八事变后",2000,"blocked"),
        site("repChangchun","fort","长春 · 伪满洲国的政治中心","日本扶植伪满洲国，1936年图显示全面抗战之前的东北局势。","以长春为中心扶植",5800),
        route(["zhuhe","repHarbin"],"retreat","赵一曼被送往哈尔滨 · 只示方向",at("负伤被俘，送往哈尔滨",11800),{traveler:"escort",until:"押回珠河",untilAt:20400}),
        site("repHarbin","person","哈尔滨 · 韩勇义、董宪勋相助","护士韩勇义和看守董宪勋帮赵一曼离开医院。","韩勇义和看守董宪勋",15100,"civilian"),
        route(["repHarbin","zhuhe"],"retreat","再度被捕后押回珠河 · 只示方向",at("押回珠河",20500),{traveler:"escort"}),
        site("zhuhe","letter","珠河 · 赵一曼留下遗书","1957年，长大的儿子曾到纪念馆抄下母亲的信。","给孩子写信",22100,"memory"),
      ],sources:[occupationMap,zhaoProtection,zhaoLetter],related:[stories.zhao],
    }),
    shot({
      map:"wartime-control",segment:0,physical_map:true,heading:"故宫文物从北平南迁，后来分三路往西",when:"1933年起 · 南迁与西迁",area:"北平 → 上海、南京 → 西南",bounds:[98,23,128,45],start:[114.0,33.2,1.18],
      caption:"地形供定位 · 南迁与西迁各取主要节点",
      lines:[
        "东北沦陷后，战事逼近山海关。故宫的人把文物装箱，一九三三年从北平启运，经浦口转船到上海，后来转往南京。",
        "全面抗战开始后，箱子从南京分三路西迁。有人运到安顺，有人循长江到重庆、乐山，还有一批经过陕西进四川。文物每走一程，都有人清点、交接和看护。",
      ],
      actions:[
        site("beipingPalace","chest","北平故宫 · 先清点，再装箱","1933年文物开始分批启运。","故宫的人把文物装箱",3700,"civilian"),
        route(["beipingPalace","repZhengzhou","repXuzhou","pukou","republicShanghai"],"march","北平经铁路到浦口，再到上海 · 示意",at("从北平启运",7000),{traveler:"cargo",until:"从南京分三路",untilAt:14700}),
        site("republicanNanjing","chest","南京 · 上海文物转入朝天宫库房","1936年南京分院库房建成后，文物陆续由上海转来。","后来转往南京",10900,"message"),
        route(["republicanNanjing","repChangsha","repAnshun"],"return","南路往安顺 · 主要节点",at("有人运到安顺",16300),{traveler:"cargo"}),
        route(["republicanNanjing","repWuhan","repYichang","repChongqing","repLeshan"],"message","中路沿江而上 · 主要节点",at("循长江到重庆",18100),{traveler:"boat"}),
        route(["republicanNanjing","repXuzhou","repZhengzhou","repXian","repEmei"],"march","北路经陕西入川 · 主要节点",at("经过陕西进四川",20600),{traveler:"cargo"}),
      ],sources:[palaceMove,palaceWest],related:[stories.palace],
    }),
    shot({
      map:"wartime-control",segment:0,next_map:"wartime-control",nextSegment:1,cutCue:"战火又到了上海",cutAfter:8100,physical_map:true,waterDetail:{rings:[],citySchematic:true},
      heading:"卢沟桥事变后战火到上海，守军留在苏州河北岸",when:"1937年 · 全面抗战与四行仓库",area:"北平 → 上海 · 苏州河",bounds:[108,25,130,43],start:[118.8,34.0,1.24],
      caption:"地形供定位 · 占领范围不用于推定租界归属",afterCaption:"上海 · 苏州河走向示意，南岸是公共租界",
      lines:[
        "一九三七年，卢沟桥事变后全面抗战开始。战火又到了上海。淞沪会战后期，大部队撤走，谢晋元等带人留守苏州河北岸的四行仓库。",
        "河对岸就在租界。那里的人看见了仓库楼顶的旗，也有人试着送来物资。守军后来奉命撤入租界，被解除武装，长期住在孤军营。",
      ],
      actions:[
        site("lugou","fort","卢沟桥 · 全面抗战开始","一九三七年7月7日卢沟桥事变。","卢沟桥事变",2700),
        slide("把视线从北平向东南移到上海。",[121.467,31.24,2.05],"战火又到了上海",8100),
        slide("放大苏州河两岸，看清仓库和公共租界的相对位置。",[121.467,31.2408,840],"淞沪会战后期",9400),
        {type:"route",paths:[["creekWest","creekBend","creekEast"]],water:true,...at("大部队撤走",10700)},
        named(["creekLabel","sihang"],"留守苏州河北岸",12800),
        site("sihang","fort","四行仓库 · 留守苏州河北岸","谢晋元率部守在苏州河北岸。","留守苏州河北岸",12800),
        named(["suzhouCreekSouth"],"河对岸就在租界",15900),
        site("suzhouCreekSouth","person","河对岸 · 目击与接济","对岸市民看见了旗，也有人试着接济。","河对岸就在租界",15900,"civilian"),
        site("suzhouCreekSouth","soldier","撤入租界 · 守军被扣留","守军被解除武装，随后关进孤军营。","撤入租界",21900,"blocked"),
      ],sources:[occupationMap,warehouse,warehouseRecords],related:[stories.sihang],
    }),
    shot({
      map:"wartime-control",segment:1,physical_map:true,heading:"南京陷落后，有人把相片悄悄留下来",when:"1937—1938年 · 由占领到保存证据",area:"南京城 · 照相馆与相册",bounds:[114,28,124,35],start:[118.2,32.15,1.33],
      caption:"地形供定位 · 馆址不推定为各照片拍摄处",
      lines:[
        "日军沿着长江下游继续进逼，一九三七年十二月占领南京，杀害大量平民和放下武器的军人。",
        "次年，照相馆的学徒罗瑾替日军冲洗照片时，悄悄多印一套。后来吴旋接手保存。战后这份相册被交出，成为审判时的证据。",
      ],
      actions:[
        route(["republicShanghai","republicanNanjing"],"army","日军由上海向南京 · 只示推进方向",at("沿着长江下游继续进逼",950),{traveler:"column",until:"照相馆的学徒",untilAt:11200}),
        site("republicanNanjing","fort","南京陷落 · 大量军民遇害","地图只标城市，不标个别受难地点。","占领南京",5400,"blocked"),
        site("republicanNanjing","book","南京 · 罗瑾加洗，吴旋保存","日军拍摄的照片经加洗和转藏，战后作为证据提交。","悄悄多印一套",14600,"memory"),
      ],sources:[occupationMap,nanjingAlbum],related:[stories.nanjingAlbum],
    }),
    shot({
      map:"wartime-control",segment:1,physical_map:true,heading:"台儿庄守住了，长江上的撤运还在继续",when:"1938年 · 鲁南作战与宜昌抢运",area:"台儿庄 · 武汉 → 宜昌 → 重庆",bounds:[101,25,127,39],start:[116.0,32.1,1.21],
      caption:"地形供定位 · 标识讲的是1938年的战事",
      lines:[
        "到一九三八年，日军想打通津浦铁路，从鲁南攻向台儿庄。中国守军在那里击退了进攻。再往南，武汉却在当年秋天失守。",
        "大批人和物资等在宜昌码头。卢作孚组织民生公司的船往上游跑。船员、码头工人和搬运者接力，把人员和设备送进四川。",
      ],
      actions:[
        route(["southShandong","repTaierzhuang"],"army","从鲁南方向向台儿庄 · 只示方向",at("从鲁南攻向台儿庄",4500),{traveler:"column",until:"再往南",untilAt:9400}),
        site("repTaierzhuang","fort","台儿庄 · 中国守军击退日军","1938年春，战事发生在鲁南和津浦线附近。","中国守军在那里",6800),
        site("repWuhan","fort","武汉 · 当年秋天失守","战时机构和人员物资向上游内迁。","武汉却在当年秋天失守",10500,"blocked"),
        slide("沿长江向西，从武汉移到宜昌和三峡。",[108.9,30.8,1.48],"等在宜昌码头",14000),
        site("repYichang","boat","宜昌 · 工人、船员接力抢运","民生公司的船参与向四川运送撤离人员和物资。","卢作孚组织",15500,"civilian"),
        route(["repYichang","repYunyang","repChongqing"],"return","由宜昌逆江向四川 · 水运走向示意",at("把人员和设备送进四川",20400),{water:true,traveler:"boat"}),
      ],sources:[taierzhuang,luArchive,yichangArchive],related:[stories.taierzhuang,stories.luZuofu],
    }),
    shot({
      map:"wartime-control",segment:1,physical_map:true,heading:"三所大学搬进昆明，在空袭里继续上课",when:"1937—1938年起 · 长沙临大与西南联大",area:"平津 → 长沙 → 贵州、滇南 → 昆明",bounds:[96,18,126,44],start:[111.1,30,1.19],
      caption:"地形供定位 · 三条入滇线路省略部分节点",
      lines:[
        "同一时期，北大、清华和南开从平津迁到长沙。空袭逼近后，师生分三路到昆明。有人由香港绕到越南，有人从广西入越，还有一队走贵州。",
        "走贵州的队伍在玉屏得到居民和商户接待。到了昆明，警报来了要躲，警报解除又回来上课。三所学校就这样在西南联合办了下去。",
      ],
      actions:[
        route(["beipingPalace","repTianjin","repChangsha"],"retreat","平津高校迁往长沙 · 只示方向",at("从平津迁到长沙",4500),{traveler:"party",until:"由香港绕到越南",untilAt:10400}),
        route(["repChangsha","repHongkong","repHaiphong","repKunming"],"message","经香港、海防入滇 · 示意",at("由香港绕到越南",10400),{traveler:"boat"}),
        route(["repChangsha","guilin","repHanoi","repKunming"],"return","经广西、越南入滇 · 示意",at("有人从广西入越",12400),{traveler:"rail"}),
        route(["repChangsha","repYuping","repGuiyang","repKunming"],"march","湘黔滇旅行团 · 主要步行方向",at("还有一队走贵州",13800),{traveler:"party"}),
        site("repYuping","person","玉屏 · 住户和商户接待旅行团","旅行团途经贵州，玉屏有人提供住处或饮食。","在玉屏得到居民和商户接待",16600,"civilian"),
        site("repKunming","book","昆明 · 躲过空袭后继续上课","西南联大在昆明开课，师生在空袭警报前后设法继续学习。","警报解除又回来上课",23100,"memory"),
      ],sources:[liandaTravel,liandaRoutes,liandaMemories,yupingTravel],related:[stories.lianda],
    }),
    shot({
      map:"wartime-control",segment:1,physical_map:true,
      heading:"滇缅公路靠人修，也靠司机把货送进来",when:"1937—1942年 · 西南交通与南侨机工",area:"缅甸腊戍 → 畹町 → 昆明",bounds:[94.2,20,108.9,29.5],start:[101.25,24.55,1.25],
      caption:"滇缅公路只示主要节点 · 募集地点另见故事",
      lines:[
        "留在昆明再向西看。海上交通越来越难，滇西的民工修出公路，接上缅甸境内的交通线。车从腊戍过畹町，再把货运进昆明。",
        "南洋也有人回来当司机和修理工。陈团圆从海外回来参与运输，后来遇害。留下来的档案，记得那些上路的人和他们家里要等的消息。",
      ],
      actions:[
        site("repTengchong","person","滇西 · 民工修路","滇缅公路开筑要靠各地民工；点位示意滇西区域。","滇西的民工修出公路",6000,"civilian"),
        route(["repLashio","repWanding","repKunming"],"message","腊戍经畹町运到昆明 · 只示路线",at("车从腊戍过畹町",10600),{traveler:"cargo",travelMs:4200}),
        site("repWanding","book","畹町 · 南侨机工在运输线上","陈团圆等机工回来当司机或修理工，档案保存了过去的调派记录。","陈团圆从海外回来",17800,"civilian"),
      ],sources:[nanqiao,nanqiaoChen],related:[stories.burmaRoad,stories.nanqiao],
    }),
    shot({
      map:"wartime-control",segment:1,physical_map:true,heading:"河南闹饥荒，逃难的人往铁路上找出路",when:"1942—1943年 · 河南大饥荒",area:"河南中西部 · 陇海线 → 陕西方向",bounds:[106,29.5,120,38],start:[113.45,34.7,1.40],
      caption:"地形供定位 · 逃荒线只示向西方向",
      lines:[
        "战争把粮运变得艰难。一九四二年，河南又遇旱灾等灾害，征粮和战时封锁加重了粮荒。",
        "在洛阳一带，许多家庭走到陇海铁路沿线等车，想往陕西方向找活路。有人留在车站等，记录里能看见他们，却很难查到每家后来去了哪儿。",
      ],
      actions:[
        site("zhouFamine","grain","河南 · 灾荒中的乡村","灾情在各地轻重不同；标记只示河南中西部。","河南又遇旱灾",5400,"blocked"),
        site("repLuoyang","rail","洛阳一带 · 逃荒的人找火车","史料记录沿陇海铁路找路的人群，个人后续去向多不详。","陇海铁路沿线等车",13200,"civilian"),
        route(["repLuoyang","repXian"],"retreat","陇海铁路向陕西 · 逃荒主要方向",at("往陕西方向找活路",15500),{traveler:"refugees"}),
      ],sources:[henanFamine,henanPeople,henanRail],related:[stories.henanFamine],
    }),
    shot({
      map:"wartime-control",segment:1,physical_map:true,heading:"东极岛渔民出海救人，又把三个人藏了下来",when:"1942年 · 里斯本丸沉没与接应",area:"香港 → 舟山外海 · 东极 → 重庆",bounds:[103,19.5,129.0,34.0],start:[119.25,26.5,1.19],
      caption:"地形供定位 · 船只路线与后续转送只示走向",
      lines:[
        "再看舟山外海。一九四二年，日军征用的里斯本丸从香港押送英国战俘，经浙江外海时被美军潜艇击中，后来沉没。",
        "庙子湖、青浜的渔民划船救人，给获救的人腾住处、送吃的。日军上岛搜捕，三名战俘被岛民藏了下来，后来经接应到重庆讲出这件事。",
      ],
      actions:[
        route(["repHongkong","seaFujian","lisbonWreck"],"retreat","里斯本丸从香港北上 · 只示航向",at("里斯本丸从香港",5100),{traveler:"boat",until:"庙子湖、青浜",untilAt:12400}),
        site("lisbonWreck","boat","舟山外海 · 里斯本丸沉没","船由日军征用，载有英国战俘。","后来沉没",11100,"blocked"),
        slide("把视线移向舟山东极附近岛屿。",[122.5,29.7,1.95],"庙子湖、青浜",12500),
        route(["miaozihu","lisbonWreck"],"return","庙子湖岛渔船出海 · 走向示意",at("渔民划船救人",13400),{traveler:"boat"}),
        route(["qingbang","lisbonWreck"],"return","青浜岛渔船出海 · 走向示意",at("划船救人",13700),{traveler:"boat"}),
        site("qingbang","person","青浜 · 三名英俘被藏护","唐如良、翁阿川等人与家人帮助藏护。","被岛民藏了下来",20600,"civilian"),
        slide("拉回沿海到内陆，跟到接应地。",[114.4,29.1,1.15],"后来经接应到重庆",22700),
        route(["qingbang","repGuoju","repChongqing"],"message","由东极经转运到重庆 · 省略节点",at("后来经接应到重庆",23000),{traveler:"party"}),
      ],sources:[dongjiArchive,dongjiResearch],related:[stories.dongji],
    }),
    shot({
      map:"postwar-surrender",segment:0,next_map:"taiwan-1946",nextSegment:1,cutCue:"随后接收台湾和澎湖",cutAfter:18000,
      heading:"日本投降以后，各地受降与接收有先后",when:"1945—1946年 · 东北、南京与台北",area:"东北 · 南京 · 台湾及澎湖",bounds:[102,20,134,49],start:[121.2,36.7,1.10],
      caption:"保留日军旧占领范围 · 用点标受降地点",afterCaption:"1946年例 · 台澎由中华民国政府行政",
      lines:[
        "一九四五年，日本投降。东北的关东军向苏军投降。南京则举行中国战区的受降仪式，随后各地分区接收。",
        "再看台湾海峡，十月，国民政府在台北受降，随后接收台湾和澎湖。此时政府的主要机构还在大陆，迁台是四年以后的事。",
      ],
      actions:[
        site("repShenyang","book","东北 · 关东军向苏军投降","苏联对日参战后，苏军进入东北并受降。","东北的关东军向苏军投降",5400,"message"),
        site("republicanNanjing","book","南京 · 中国战区受降仪式","1945年9月9日，何应钦代表中国战区受降。","举行中国战区的受降仪式",9300,"message"),
        slide("再往东南看到台湾海峡。",[121.2,27.4,1.14],"再看台湾海峡",12600),
        site("taipei","book","台北 · 受降与接收","1945年10月25日台北受降，其后接收台湾、澎湖机关与设施。","国民政府在台北受降",15700,"message"),
        named(["penghu","qingFujian"],"随后接收台湾和澎湖",18000),
      ],sources:[occupationMap,taiwanSurrender],
    }),
    shot({
      map:"postwar-northeast",segment:1,physical_map:true,heading:"战后有人复课，有人讲和平，内战还是打了起来",when:"1946年 · 从北返到再次交战",area:"昆明 → 平津 · 东北",bounds:[96,21,136,50],start:[112.3,33.9,1.15],
      caption:"地形供定位 · 北返线为方向示意",
      lines:[
        "抗战胜利后，西南联大的三校分批北返平津，师范学院留在昆明。校园在告别，城里也有人要求和平。",
        "闻一多在昆明追悼李公朴，讲完那次演说，当天遇害。这一年，国共全面内战爆发，东北和其他地方重新成为战场。",
      ],
      actions:[
        named(["repKunming","repTianjin"],"西南联大的三校",2900),
        route(["repKunming","republicBeijing","repTianjin"],"return","昆明师生分批北返平津 · 示意",at("分批北返平津",4500),{traveler:"party",until:"在昆明追悼",untilAt:11300}),
        site("repKunming","book","昆明 · 师范学院留了下来","西南联大于1946年结束，北大、清华、南开复员北返。","师范学院留在昆明",6900,"memory"),
        site("repKunming","person","昆明 · 闻一多作最后一次讲演","他参加悼念李公朴的活动，讲演后当天遇害。","讲完那次演说",15100,"blocked"),
        named(["repHarbin","repShenyang"],"东北和其他地方重新成为战场",19600),
      ],sources:[occupationMap,liandaTravel,wenYiduo],related:[stories.lianda,stories.wenYiduo],
    }),
    shot({
      map:"civil-war-advance",segment:0,next_map:"civil-war-advance",nextSegment:2,cutCue:"人民解放军进入南京",cutAfter:19400,
      heading:"淮海战场靠百姓送粮，随后南京易手",when:"1948—1949年 · 内战后期",area:"沈阳 · 淮海战场 · 南京",bounds:[107,26,134,46],start:[119.5,36.5,1.23],
      caption:"1948年沈阳易手 · 浅色保留较早格局",afterCaption:"1949年4月 · 南京改属以城点表示",
      lines:[
        "到一九四八年，辽沈战役改变东北局势，人民解放军进入沈阳。再往南，徐州周围的淮海战场，也要靠百姓不断把粮食和物资送过去。",
        "赣榆的董力生推独轮车参加支前。那辆车今天还在。战事继续向南，一九四九年四月，人民解放军进入南京。",
      ],
      actions:[
        site("repShenyang","fort","沈阳 · 人民解放军进入沈阳","1948年11月，辽沈战役后沈阳易手。","进入沈阳",5500),
        slide("由东北向南，认出徐州和周边的淮海战场。",[118.2,34.2,1.50],"徐州周围的淮海战场",9200),
        named(["repXuzhou","ganyu"],"徐州周围的淮海战场",9500),
        route(["ganyu","huaihaiCenter"],"return","赣榆支前往淮海战场 · 只示方向",at("推独轮车参加支前",14900),{traveler:"cart"}),
        site("ganyu","grain","赣榆 · 董力生推车参加支前","国博藏她使用过的独轮车。","那辆车今天还在",16500,"civilian"),
        site("republicanNanjing","fort","南京 · 人民解放军进城","1949年4月23日，南京易手。","人民解放军进入南京",19400),
      ],sources:[foundingMap,huaihai,dongCart],related:[stories.dongCart],
    }),
    shot({
      map:"strait",segment:0,next_map:"strait",nextSegment:1,cutCue:"中华民国政府迁到台北",cutAfter:14600,
      heading:"一九四九年的北京与台北，接到两岸新的处境",when:"1949年10—12月 · 建国与迁台",area:"南京 → 北京 · 台湾海峡与台北",bounds:[103,18,135,46],start:[118.0,33.7,1.12],
      caption:"1949年建国节点以城点标明",afterCaption:"1950年初例 · 海峡两岸实际管辖格局",
      lines:[
        "南京易手以后，内战中的控制范围继续变化。一九四九年十月一日，中华人民共和国在北京成立。",
        "同年十二月，中华民国政府迁到台北。把视线留在海峡，沿岸的岛屿还会遇到新的变化。下一段从大陈岛讲起，看一群人怎样离岛，再怎样安新家。",
      ],
      actions:[
        named(["republicanNanjing"],"南京易手以后",600),
        site("republicBeijing","fort","北京 · 中华人民共和国成立","1949年10月1日开国大典在北京举行。","中华人民共和国在北京成立",9500),
        slide("视线从北京移向东南沿海和台北。",[119.5,25.3,1.24],"中华民国政府迁到台北",14600),
        site("taipei","fort","台北 · 1949年中央机构迁台","台湾、澎湖在1945年已由国民政府接收。","中华民国政府迁到台北",14600),
        named(["qingFujian","penghu"],"把视线留在海峡",16800),
      ],sources:[foundingMap,taiwanSurrender],
    }),
  ]},
  {key:"summary-modern",era:"modern",frames:[
    shot({
      map:"strait",segment:1,next_map:"postwar-islands-ports",nextSegment:0,cutCue:"海南全岛改由",cutAfter:8000,
      heading:"从海峡两边，看战后沿岸的变化",when:"1950—1955年 · 海南、台湾海峡和大陈",area:"琼州海峡 → 浙江台州外海",bounds:[104,15,129,34],start:[117,24.5,1.06],
      caption:"1950年初例 · 大陆、海南与台澎的实际管辖取样",afterCaption:"海南以1950年5月为例 · 近岸各岛另标",
      lines:[
        "沿着海峡往南看。琼州海峡隔开雷州半岛和海南。一九五零年五月，海南全岛改由中华人民共和国管辖。台湾、澎湖仍由台北方面实际管辖。",
        "再往北，到浙江台州外海。那时一江山岛和大陈仍有国民党军队驻守。后来大陈岛民离家，就是从这片海上开始的。",
      ],
      actions:[
        named(["modernHainan","taipei","penghu"],"琼州海峡",1900),
        site("modernHainan","fort","海南 · 琼州海峡以南","1950年5月，海南全岛进入中华人民共和国管辖。","海南全岛改由",7200),
        slide("从琼州海峡向东北，到浙江台州外海。",[120.1,27.7,1.62],"到浙江台州外海",16300),
        named(["modernTaizhou","dachenIslands"],"到浙江台州外海",16300),
        site("dachenIslands","boat","大陈 · 台州以东的岛群","一江山岛在它的西北，1955年两地相继发生变化。","一江山岛和大陈",19100),
      ],sources:[foundingMap,islandHistory],
    }),
    shot({
      map:"postwar-islands-ports",segment:2,waterDetail:dachenIslandDetail,
      heading:"从大陈到基隆，岛民在台湾沿岸重新安家",when:"1955年 · 大陈军民撤离与接待安置",area:"一江山 · 大陈 → 基隆、花莲、台东",bounds:[116,21,125,31],start:[121.62,28.55,7.2],
      caption:"1955年例 · 撤离和安置仅标选取的地点",
      lines:[
        "一九五五年一月，一江山岛被人民解放军攻占，大陈更难防守。二月，国民党当局在美方协助下撤离大陈军民，一批岛民在基隆上岸。",
        "随后人们被陆续安置到台湾各地。有人到花莲，有渔民住进台东富冈的新村，继续出海打鱼。搬走的人在另一片海边重新过起日子。",
      ],
      actions:[
        named(["modernTaizhou","dachenIslands"],"一九五五年一月",300),
        site("yijiangshan","fort","一江山岛 · 大陈西北","一江山岛失守以后，附近大陈成了撤离的重点。","一江山岛被人民解放军攻占",2300,"blocked"),
        slide("把大陈到基隆的海面一起收入图中。",[121.5,26.65,1.68],"撤离大陈军民",8900),
        route(["dachenIslands","dachenSea","keelung"],"retreat","大陈往基隆 · 撤离航向示意",at("撤离大陈军民",9000),{water:true,traveler:"transport"}),
        site("keelung","boat","基隆港 · 大陈居民上岸","新闻影像记录了上岸和接待。","在基隆上岸",12000,"civilian"),
        slide("从基隆沿台湾东岸下移，辨认花莲和台东。",[121.3,24.08,1.8],"有人到花莲",17000),
        named(["hualienVisit"],"有人到花莲",17000),
        site("fugangVisit","skiff","台东富冈 · 新村里的渔民","渔山新村是大陈渔民安家的地点之一。","台东富冈的新村",19200,"civilian"),
      ],sources:[islandHistory,islandLanding,islandSettlement,islandVillages],related:[stories.dachen],
    }),
    shot({
      map:"today",physical_map:true,
      heading:"从海边转向北京，邓稼先进入保密科研",when:"1958年起 · 北京与西北",area:"北京 ↔ 西北大致范围",bounds:[85,28,126,47],start:[109,36.5,1.19],
      caption:"现代地形供定位 · 西北只标大致范围",
      lines:[
        "离开海边，把地图往北移到北京。抗战时读过西南联大的邓稼先，一九五八年被调去参加保密科研。妻子许鹿希知道他要换工作，却不知道要去哪里。",
        "后来他常到西北，和同事一起做研究。许鹿希一边教书，一边照顾两个孩子。多年以后，她访谈丈夫的同事，把他们记得的往事整理成文。",
      ],
      actions:[
        site("republicBeijing","person","北京 · 邓稼先被调去做保密科研","许鹿希只知道他要调动工作。","一九五八年被调去",4700),
        route(["republicBeijing","modernNorthwest"],"planned","北京往西北 · 只示两地联系",at("他常到西北",13200),{until:"许鹿希一边教书",untilAt:16700}),
        named(["modernNorthwest"],"他常到西北",13200),
        site("republicBeijing","book","北京 · 许鹿希教书、照料家人","后来她访问多位同事，整理他们留下的记忆。","许鹿希一边教书",16700,"civilian"),
      ],sources:[dengBiography,dengFamily,dengMemory],related:[stories.dengJX],
    }),
    shot({
      map:"today",physical_map:true,
      heading:"从南方来的孩子，在四子王旗有人接过来照料",when:"1960年代初 · 粮食困难与牧区保育",area:"南方 → 内蒙古四子王旗",bounds:[102,24,126,46],start:[116.15,35.0,1.21],
      caption:"只标上海和四子王旗 · 不推定每个孩子的起点",
      lines:[
        "六十年代初，粮食紧张，南方一些保育机构难以继续照料孩子。一些孩子从上海等地北上，到了内蒙古。",
        "四子王旗的保育员都贵玛照料其中二十八个。她把小床围成一圈，自己睡在中间。后来孩子们陆续有了寄养的家，有人长大后还回来找她。",
      ],
      actions:[
        named(["shanghaiWelfare"],"一些孩子从上海",7300),
        route(["shanghaiWelfare","grasslandNursery"],"return","由南往北 · 部分孩子迁移的方向",at("一些孩子从上海",7300),{traveler:"party"}),
        site("grasslandNursery","person","四子王旗 · 都贵玛照料28名孩子","出发地有多处。这里标的是保育院所在的旗。","都贵玛照料其中二十八个",14100,"civilian"),
      ],sources:[duGuima,duInterview],related:[stories.du],
    }),
    shot({
      map:"today",physical_map:true,
      heading:"太行山开渠引水，兰考的村民治理风沙",when:"1960—1965年 · 北方乡村建设",area:"山西平顺 → 河南林县 · 兰考",bounds:[109,32,119,39.7],start:[114,35.8,1.38],
      caption:"按主要地点定位 · 渠段只示引水方向",
      lines:[
        "太行山东麓的林县常年缺水。一九六零年，林县组织人到山里开渠，把山西平顺的漳河水往林县引。总干渠在一九六五年通水。",
        "往东南是兰考。当地有风沙、盐碱和内涝。焦裕禄到村里查灾情，和当地干部、村民一起找治理的办法。县里后来继续治沙治碱。",
      ],
      actions:[
        site("linxian","grain","林县 · 缺水的乡村开凿红旗渠","林县即今河南林州，渠首在山西平顺石城一带。","林县组织人到山里开渠",3600),
        named(["canalHead","linxian"],"山西平顺的漳河水",8200),
        route(["canalHead","linxian"],"water","从平顺引水到林县 · 示意",at("山西平顺的漳河水",8200),{water:true,compact:true}),
        slide("从太行山麓移向东南面的兰考。",[114.4,35.25,1.58],"往东南是兰考",12800),
        site("lankao","person","兰考 · 焦裕禄随村民查灾","治理的对象包括风沙、盐碱与内涝。","焦裕禄到村里查灾情",17800,"civilian"),
      ],sources:[canalArchive,canalWork,lankao],related:[stories.canal,stories.jiao],
    }),
    shot({
      map:"today",physical_map:true,
      heading:"唐山地震后，先救人，再重建家园",when:"1976年 · 唐山地震",area:"冀东 · 唐山",bounds:[112,36,125,43],start:[117.9,39.5,1.43],
      caption:"按现代地形定位唐山市区 · 点位不代表受灾边界",
      lines:[
        "把地图移到河北东部。一九七六年七月，唐山发生大地震，许多房屋在凌晨倒塌，城市里的交通和通信受损。",
        "幸存居民先从附近找人，外来的救援力量随后赶到。伤员被转送救治，安顿下来的居民再恢复生产、重建家园。救灾和重建都留下了档案。",
      ],
      actions:[
        named(["republicBeijing","tangshan"],"把地图移到河北东部",300),
        site("tangshan","house","唐山 · 房屋倒塌、通信受损","地震发生在凌晨，地图只标唐山市区。","唐山发生大地震",6200,"blocked"),
        site("tangshan","medical","唐山 · 居民搜救，伤员转运","居民与各地救援人员参加救灾，后续还要重建家园。","幸存居民先从附近找人",12600,"civilian"),
      ],sources:[tangshan],related:[stories.tangshan],
    }),
    shot({
      map:"today",physical_map:true,
      heading:"考场重新打开，东南沿海开始试办经济特区",when:"1977—1980年 · 恢复高考与改革开放",area:"龙岩 → 厦门 · 深圳、珠海、汕头",bounds:[105,18.5,124,31],start:[115.9,24.0,1.33],
      caption:"现代地形供定位 · 四个城市标首批经济特区",
      lines:[
        "一九七七年，高考恢复了。在福建龙岩下乡的刘海峰报名参加，后来被厦门大学录取。原先已经断掉的一条求学路，又能走了。",
        "一九七八年，改革开放起步。到一九八零年，深圳、珠海、汕头和厦门成为首批经济特区，先在沿海试行新的经济政策。",
      ],
      actions:[
        site("longyan","book","龙岩 · 下乡青年刘海峰报名高考","恢复高考后，他从农村考入大学。","在福建龙岩下乡",2600),
        route(["longyan","modernXiamen"],"return","龙岩到厦门 · 求学方向",at("厦门大学录取",5900),{traveler:"party",until:"改革开放起步",untilAt:13100}),
        named(["modernXiamen","shenzhen","zhuhai","shantou"],"深圳、珠海、汕头和厦门",17000),
        site("shenzhen","fort","东南沿海 · 四处试办经济特区","深圳、珠海、汕头、厦门四地于1980年设立经济特区。","首批经济特区",20000),
      ],sources:[liuExam,specialZones],related:[stories.exam],
    }),
    shot({
      map:"today",physical_map:true,
      heading:"沿海有了新路，山里还有人骑马送信",when:"1985年起 · 四川木里马班邮路",area:"四川西南 · 木里山乡",bounds:[96,24,108,33],start:[102,28.2,1.4],
      caption:"山乡位置及投递方向示意",
      lines:[
        "回到四川西南部的木里。这里有些乡村还不通公路。一九八五年，王顺友从父亲手里接过马班邮路。",
        "他带着乡亲的信和报纸在山里走，把各村要寄的东西再带回去。多年以后，一些路段改用摩托车和汽车投递，依然有人把信送进山里。",
      ],
      actions:[
        site("muli","letter","木里 · 王顺友接过父亲的邮路","马班邮路把分散的山村接进邮政网络。","接过马班邮路",8500,"civilian"),
        slide("从四川西南移近木里的山地。",[101.18,27.98,6.1],"在山里走",12600),
        route(["muli","muliHills"],"message","翻山送信 · 仅示山地投递方向",at("在山里走",12600),{traveler:"party"}),
        named(["muliHills"],"把信送进山里",20300),
      ],sources:[postRider,postToday],related:[stories.mail],
    }),
    shot({
      map:"today",physical_map:true,
      heading:"1987年开放探亲，有人绕香港回去见父亲",when:"1987年 · 台湾开放赴大陆探亲",area:"台北 → 香港 → 上海虹桥 · 常州",bounds:[108,18,128,36.5],start:[119,26.5,1.19],
      caption:"香港为当时的中转点 · 上海虹桥是周家重逢处",
      lines:[
        "再看海峡。隔了几十年，何文德等老兵公开争取回家。一九八七年，台湾开放赴大陆探亲，初期多经香港转行。",
        "常州人周纯娟办了手续，由香港到上海。分别几十年的父亲在虹桥机场等她。等到的人抱在一起，也有人回去时只见到亲人的坟。",
      ],
      actions:[
        site("taipei","person","台北 · 何文德等人争取返乡","老兵等人公开集会，表达探亲诉求。","何文德等老兵公开争取回家",2100,"civilian"),
        named(["taipei","modernHongKong"],"初期多经香港转行",8800),
        route(["taipei","modernHongKong","hongqiaoVisit"],"return","周纯娟经香港到上海 · 只示中转",at("由香港到上海",12900),{traveler:"party"}),
        named(["changzhouHometown"],"分别几十年的父亲",14400),
        site("hongqiaoVisit","person","上海虹桥 · 周纯娟与父亲重逢","周纯娟的家乡在常州，父女见面的地点在上海。","在虹桥机场等她",15000,"civilian"),
      ],sources:[returnArchives,returnCampaign,returnFamily,returnViaHK],related:[stories.veterans],
    }),
    shot({
      map:"today",physical_map:true,
      heading:"南仁东在贵州山里找望远镜的落脚处",when:"1990年代起 · 大射电望远镜选址",area:"贵州 · 平塘大窝凼",bounds:[99,20,112,32],start:[106.25,27,1.32],
      caption:"现代地形 · 大窝凼为最终台址",
      lines:[
        "离开海峡往西，到贵州。九十年代，南仁东和同事为大型射电望远镜找地方。他们在山里看了许多低洼的地形，最后定在平塘的大窝凼。",
        "后来工程建起来，把藏在群山里的这个地方变成了观测台。二零一六年，望远镜建成，接着还要靠团队反复调试。",
      ],
      actions:[
        slide("从海峡向西，把地图移到贵州平塘。",[106.85,25.66,2.2],"到贵州",1400),
        site("pVisitors","survey","贵州平塘 · 大窝凼","天然洼地是团队实地踏查后选定的台址。","最后定在平塘",10600),
        site("pVisitors","survey","平塘 · 望远镜建成、开始调试","中国天眼在2016年建成，团队随后继续进行调试。","望远镜建成",17900,"memory"),
      ],sources:[fastSite],related:[stories.nan],
    }),
    shot({
      map:"estuary-before",next_map:"estuary-hong-kong",nextSegment:0,cutCue:"香港回归",cutAfter:6700,
      heading:"珠江口东侧先交接，西侧澳门仍在等",when:"1996—1997年 · 香港回归",area:"珠江口 · 香港、澳门",bounds:[109,18.8,119,26.5],start:[114.0,22.43,2.2],
      caption:"1996年例 · 交接以前",afterCaption:"1998年例 · 香港已交接，澳门尚未交接",
      lines:[
        "再看东南的珠江口，香港在东侧，澳门在西侧。一九九七年七月一日，香港回归，中国恢复对香港行使主权。",
        "在这张一九九八年的图上，香港已设特别行政区，珠江口另一侧的澳门当时还由葡萄牙管治。",
      ],
      actions:[
        named(["modernHongKong","modernMacao"],"香港在东侧",2800),
        site("modernHongKong","fort","香港 · 1997年完成交接","中国恢复对香港行使主权，香港特别行政区成立。","香港回归",7200),
        site("modernMacao","fort","澳门 · 此时尚未交接","香港与澳门的交接分别在1997年和1999年。","另一侧的澳门",13300),
      ],sources:[pearlMap],
    }),
    shot({
      map:"estuary",segment:0,
      heading:"澳门交接后，再沿珠江往北看广州",when:"1999年、2003年 · 澳门回归与广州收容案",area:"澳门 → 广州",bounds:[110,19.5,117.5,25.8],start:[113.58,22.22,2.11],
      caption:"2000年例 · 港澳均已交接",
      lines:[
        "一九九九年十二月，澳门回归，中国恢复对澳门行使主权。接着沿珠江往北，到广州。",
        "二零零三年，到广州工作的孙志刚被错误收容，在收容期间遭殴打死亡。同年，旧的收容遣送办法废止，新的救助管理办法施行。",
      ],
      actions:[
        site("modernMacao","fort","澳门 · 1999年完成交接","澳门特别行政区成立。","澳门回归",3400),
        slide("沿珠江口往北移到广州。",[113.35,23.03,2.22],"到广州",7000),
        site("sunGuangzhou","person","广州 · 孙志刚在收容期间遇害","审判经过见《广州市天河区志》，点位只标广州。","孙志刚被错误收容",11000,"blocked"),
        site("sunGuangzhou","book","2003年 · 收容遣送办法废止","同年8月，新的救助管理办法开始施行。","旧的收容遣送办法废止",16000,"memory"),
      ],sources:[pearlMap,sunCase,rescueRule],related:[stories.sun],
    }),
    shot({
      map:"today",physical_map:true,
      heading:"映秀的路被震断，救援的人改道进山",when:"2008年5月 · 汶川地震与映秀救援",area:"成都 → 都江堰、紫坪铺 → 映秀",bounds:[102.6,29.6,106.4,32.8],start:[103.75,30.9,1.32],
      caption:"震中与映秀镇分别标记 · 进山路线为示意",
      lines:[
        "二零零八年五月十二日，地震发生在四川汶川，映秀就在震中附近。沿岷江的公路和桥梁受损，进镇的一些路走不通了。",
        "当地人先找邻居和孩子，救援队有的徒步进山，有的从紫坪铺走水路。倒塌的映秀湾水电总厂办公楼里，救援人员先后救出了九个人。",
      ],
      actions:[
        named(["modernChengdu","dujiangyan","yingxiuTown"],"地震发生在四川汶川",3000),
        site("quakeEpicenter","house","汶川地震 · 震中在映秀附近","台网测定的震中和映秀镇分开标。","映秀就在震中附近",5000,"blocked"),
        {type:"break",paths:[["dujiangyan","zipingpu","yingxiuTown"]],fragment:true,tone:"army",...at("公路和桥梁受损",8700)},
        route(["dujiangyan","yingxiuTown"],"return","徒步进山 · 只示接近方向",at("有的徒步进山",14600),{traveler:"party"}),
        route(["zipingpu","yingxiuTown"],"message","紫坪铺往映秀 · 水上救援方向",at("从紫坪铺走水路",16200),{water:true,traveler:"skiff"}),
        site("yingxiuTown","medical","映秀湾办公楼 · 先后救出9人","获救人数按新华社当时的报道，图点取映秀镇约位。","先后救出了九个人",20800,"civilian"),
      ],sources:[quakeSurvey,quakeRoad,quakeAid,quakeLocals],related:[stories.yingxiu],
    }),
    shot({
      map:"today",physical_map:true,
      heading:"华坪的女高办起来，有学生学成又回到讲台",when:"2008年9月起 · 华坪女子高中",area:"云南丽江 · 华坪山村 → 县城",bounds:[97,23,106,31],start:[101.45,27.35,1.48],
      caption:"山村点为走访区域示意 · 学校标县城",
      lines:[
        "同一年的秋天，把地图转到云南华坪。张桂梅家访时见过女孩因为家里困难停学。她四处筹办的免费女子高中，在九月开学。",
        "周云丽和妹妹周云翠进了第一届。两人后来都上了大学。周云丽毕业时听说母校缺数学老师，就回到华坪女高教书。",
      ],
      actions:[
        site("huapingHills","person","华坪山村 · 张桂梅走访学生家庭","贫困等原因让一些女孩难以继续上学。","张桂梅家访时",4800,"civilian"),
        slide("把华坪山村和县城放进同一片取景。",[101.19,26.69,5.6],"免费女子高中",8200),
        route(["huapingHills","huaping"],"return","从山村去县城上学 · 示意",at("在九月开学",10400),{traveler:"party"}),
        site("huaping","book","华坪女高 · 2008年开学","周云丽和妹妹在第一届学生中。","进了第一届",14700,"civilian"),
        site("huaping","person","华坪女高 · 周云丽回校教数学","她在大学毕业后，回到母校任教。","回到华坪女高教书",21000,"memory"),
      ],sources:[huapingSchool,huapingReturn],related:[stories.huaping],
    }),
    shot({
      map:"today",physical_map:true,
      heading:"从英国回到长春，地质宫的工作还有人接着做",when:"2009年起 · 黄大年与吉林大学",area:"吉林长春 · 英国方向",bounds:[101,24,139,50],start:[118.5,37.6,1.17],
      caption:"跨洲小图 · 只示求学与归国方向",insetAtlas:eurasiaInset,
      lines:[
        "沿陆地一路向东北，到吉林长春。黄大年从这里出去，先到英国念书，后来留在那里工作。二零零九年，他回到吉林大学。",
        "他和同事组织队伍，用仪器从空中探测地下，再把这些办法教给学生。他去世以后，有学生回到地质宫教书，同事也接着做研究。",
      ],
      actions:[
        slide("从西南向东北，找到吉林长春。",[124,46.6,1.57],"到吉林长春",3100),
        named(["visit-changchun"],"到吉林长春",3100),
        {type:"journey-inset",from:"visit-changchun",to:"modernLeeds",title:"长春 → 英国利兹 · 求学",traveler:"plane",travelMs:3100,...at("到英国念书",6900)},
        {type:"journey-inset",from:"modernCambridge",to:"visit-changchun",title:"英国剑桥一带 → 长春 · 回国",traveler:"plane",travelMs:3100,tone:"return",...at("回到吉林大学",12600)},
        site("visit-changchun","book","长春地质宫 · 黄大年回吉林大学","2009年回国后组建团队，继续研究与教学。","回到吉林大学",12600,"memory"),
        site("visit-changchun","person","长春 · 同事和学生接续研究与教学","近年的校方资料记录了继续开展相关研究和任教的人。","回到地质宫教书",22100,"civilian"),
      ],sources:[huangCareer,huangLab],related:[stories.huangDN],
    }),
    shot({
      map:"today",physical_map:true,
      heading:"从长春拉回全图，看看故事在今天留下什么",when:"今天 · 沿线寻迹",area:"长春 → 安阳、敦煌、合川、福州、映秀",bounds:full,start:[121.0,40.2,1.64],
      caption:"今日位置 · 以下地点可通过故事进一步了解",
      lines:[
        "从长春地质宫拉回全图。沿着来时的年代再认几处：安阳的殷墟博物馆、敦煌的莫高窟、合川的钓鱼城。",
        "往后，是福州的林觉民故居、四川映秀的地震遗址。长春地质宫也有黄大年纪念馆。这些地方今天还有人去看、去讲。",
      ],
      actions:[
        named(["visit-changchun"],"从长春地质宫",100),
        slide("由长春拉回全图，按讲过的年代再看几个地点。",[106.5,32.5,1],"拉回全图",2150),
        named(["visit-anyang"],"安阳的殷墟博物馆",5450),
        named(["visit-dunhuang"],"敦煌的莫高窟",7600),
        named(["visit-hechuan"],"合川的钓鱼城",9750),
        named(["visit-fuzhou"],"福州的林觉民故居",12600),
        named(["visit-yingxiu"],"四川映秀的地震遗址",15000),
      ],sources:epilogueSites.filter(site=>["anyang","dunhuang","hechuan","fuzhou","yingxiu","changchun"].includes(site.id)).map(site=>site.source),
      related:[stories.fishCastle,stories.linJuemin,stories.yingxiu,stories.huangDN],
    }),
  ]},
  {key:"summary-stories",era:"epilogue",frames:[
    shot({
      map:"today",heading:"沿故事继续走",area:"从地图进入全部故事",bounds:full,start:[106.5,32.5,1],physical_map:true,catalogMap:true,
      caption:"故事地点 · 数字为附近篇数",
      lines:[
        "从洹河边的都城到长春的地质宫，地图上留下的是走过的地方。点一个地点，可以回到那里听故事。点带数字的圆，可以看附近有哪些篇，也可以只选一个时代慢慢听。",
      ],
    }),
  ]},
];

export function chronologyPreview(chapters) {
  const byId = new Map(chapters.map(chapter=>[chapter.id,chapter]));
  return sections.flatMap(({key,era,frames})=>{
    const unit = {key,size:frames.length,kind:"summary",chapter:byId.get(era)};
    return frames.map(({shot},order)=>({unit,shot,order}));
  });
}

const quickTransitions = {
  easternHan: shot({
    map:"hexi",next_map:"eastern-han-founded",cutCue:"随后定都洛阳",
    heading:"长安的新朝覆亡，汉廷在洛阳重建",when:"9—25年 · 西汉、新、东汉",area:"长安 → 河北 → 洛阳 · 西域",
    bounds:[85,29,122,46],start:[107,36.5,1.36],
    caption:"西汉河西年例 · 用于寻找长安和通向西域的旧路",
    afterCaption:"东汉初年格局 · 后来耿恭在西域守城",
    lines:[
      "西汉末年，王莽在长安建立新朝。新朝覆亡后，刘秀在河北即位，随后定都洛阳。东汉的政治中心从关中移到了洛阳。",
      "东汉也经营西域。耿恭守疏勒，等到范羌带援军赶来。出城二十六人，走到玉门关只剩十三人。",
    ],
    actions:[
      site("changan","fort","长安 · 王莽建立新朝","西汉旧都仍是新朝的中心。","王莽在长安"),
      named(["changan","luoyang"],"随后定都洛阳"),
      slide("从洛阳往西，看疏勒和玉门关。",[94.5,41.9,1.65],"东汉也经营西域"),
      site("shule","fort","疏勒 · 耿恭与守军","城址地望约示。","耿恭守疏勒"),
      route(["shule","yumen"],"return","往玉门关退回 · 方向示意",at("出城二十六人"),{traveler:"party"}),
      site("yumen","person","走到玉门关 · 十三人","《后汉书》记抵关时只剩十三人。","走到玉门关"),
    ],
    sources:[["《汉书》卷九十九下 · 王莽败亡","https://zh.wikisource.org/zh-hans/漢書/卷099下"],
      ["《后汉书》卷一上 · 光武帝即位、定都洛阳","https://zh.wikisource.org/zh-hans/後漢書/卷1上"],defense],
    related:[stories.defense],
  }),
  feishui: shot({
    map:"yongjia",physical_map:true,heading:"前秦统一北方，东晋守住江淮",
    when:"376—383年 · 前秦与东晋",area:"长安 → 淮河 · 建康",bounds:[99,24,125,44],start:[112,34.1,1.05],
    caption:"383年战前概形 · 淮河两岸为战事方位",
    contextMap:{
      replaceTerritories:true,territories:feishuiTerritories,principal:"qinBattle",
      references:[
        {place:"qinBattle",coords:[112.28,37.55],name:"前秦",color:"#b16348"},
        {place:"jinBattle",coords:[114.97,28.65],name:"东晋",color:"#497e88"},
      ],
    },
    lines:[
      "东晋据守江南，北方几个主要政权陆续被苻坚的前秦兼并。三八三年，秦军由北向江淮进兵。",
      "看今天安徽寿县一带的淝水。谢玄等率晋军渡河，秦军在退阵时溃败。东晋守住了建康和江南，前秦此后迅速瓦解。",
    ],
    actions:[
      named(["changan","jiankang"],"东晋据守江南"),
      route(["changan","feishui"],"army","秦军南下 · 只示方向",at("秦军由北向江淮进兵"),{traveler:"column"}),
      site("feishui","fort","淝水 · 谢玄等率晋军渡河","战场与渡口仅标寿县一带方位。","谢玄等率晋军渡河"),
      named(["jiankang"],"东晋守住了建康"),
    ],
    sources:[["《资治通鉴》卷一〇五 · 淝水之战","https://zh.wikisource.org/wiki/資治通鑑/卷105"],feishuiMapCredit],
    related:[["guard-ancient-feishui","淝水两岸"]],
  }),
  northSplit: shot({
    map:"northern-zhou-qi",segment:0,next_map:"northern-zhou-qi",nextSegment:1,cutCue:"北周灭北齐",
    heading:"东魏与西魏之后，北周先合并北方",when:"534—577年 · 由东西对峙到北方合并",
    area:"关中 · 邺城 · 建康",bounds:heartland,start:[113.6,35.2,1.2],
    caption:"底色是576年北周、北齐与陈 · 东西魏只标各自所在方向",
    afterCaption:"577年 · 北周灭北齐，南陈仍都建康",
    lines:[
      "北魏裂成两边，东魏以邺城为都，西魏以关中的长安为都。此后，东边改朝为北齐，西边改朝为北周。",
      "北齐将领斛律光曾在西边守边。他被杀后没过几年，北周灭北齐。向南看，陈还在，朝廷仍在建康。",
    ],
    actions:[
      site("ye","fort","邺城 · 东魏、北齐先后建都","东侧的政权中心沿用邺城。","东魏以邺城为都"),
      site("guanzhong","fort","关中 · 西魏、北周的中心","西侧的政权中心在长安一带。","西魏以关中的长安为都"),
      site("ye","person","邺城 · 斛律光被召回后遇害","斛律光曾领兵守卫北齐西边，后来被召回邺城。","北齐将领斛律光"),
      slide("关中向东，北周合并北齐。",[113.6,35.2,1.2],"北周灭北齐"),
      named(["jiankang"],"朝廷仍在建康"),
    ],
    sources:[weiAnnals,zhouAnnals,["《北齐书》卷十七 · 斛律光","https://zh.wikisource.org/wiki/北齊書/卷17"],
      ["北魏分裂与南北政权 · 兴衰更替","../transitions/index.html#handover-northern-wei-divides"]],
    related:[["emotion-hero-hulu-guang","斛律光守边与遇害"]],
  }),
  tangWest: shot({
    map:"tang-reunites",next_map:"tang-west",cutCue:"再看天宝年间",
    heading:"从长安到西域，盛唐沿绿洲经营西边",when:"唐初至天宝年间",area:"长安 · 河西 · 高昌 · 龟兹",
    bounds:[76,28,114,48],start:[96.7,38,1.25],
    caption:"唐初格局 · 玄奘沿河西、西域向西求法",
    afterCaption:"750年例 · 只标河西与安西的交通节点",
    lines:[
      "唐初，玄奘从长安向西，经河西与高昌去天竺，后来把佛典带回长安。",
      "再看天宝年间。沿河西到敦煌，再经高昌旧地的西州往西，就是安西驻军所在的龟兹。唐把这条路上的军镇和绿洲连了起来。",
    ],
    actions:[
      named(["changan","gaochang"],"玄奘从长安向西"),
      route(["changan","wuwei","dunhuang","gaochang"],"journey","玄奘西行 · 这里只示长安至高昌",at("向西，经河西"),{traveler:"party",until:"再看天宝年间"}),
      named(["dunhuang","gaochang","anxi"],"沿河西到敦煌"),
      route(["dunhuang","gaochang","anxi"],"message","从河西经西州到龟兹 · 交通节点示意",at("西州往西")),
      site("anxi","fort","龟兹 · 安西驻军","地图用750年例看盛唐西域的交通节点。","安西驻军所在的龟兹"),
    ],
    sources:[xuanzang,["中国疆域变迁 · 唐经营西域","../geography/#chapter/tang-west"]],related:[stories.xuanzang],
  }),
  fiveDynasties: shot({
    map:"five-dynasties",segment:1,next_map:"yanyun-transfer",nextSegment:1,cutCue:"燕云诸州转入契丹",
    heading:"中原先后五朝，燕云此后留在辽手",when:"923—959年 · 从后唐到后周",area:"洛阳 · 开封 · 幽州 · 云州",
    bounds:[101,28,124,46],start:[113.2,37.0,1.18],
    caption:"923年 · 后唐接替后梁，南方仍分立",
    afterCaption:"以960年例对照燕云归属 · 后汉、后周仅标开封",
    lines:[
      "后梁之后是后唐。石敬瑭借契丹兵力建立后晋，幽州、云州等燕云诸州转入契丹。它们在开封的北面。",
      "后晋亡后，开封先归后汉，再归后周。周世宗柴荣北上取了几处关城，仍未打到幽州。",
    ],
    actions:[
      named(["tangLuoyang","bianjing"],"后梁之后是后唐"),
      named(["youzhou","yunzhou"],"燕云诸州转入契丹"),
      site("bianjing","fort","开封 · 先后为后汉、后周都城","沿用燕云交割后的地图年例，开封点标示都城接替。","开封先归后汉"),
      route(["bianjing","waqiao"],"army","后周北进至瓦桥关 · 方向示意",at("柴荣北上"),{traveler:"column"}),
      site("youzhou","fort","幽州 · 仍在辽手","后周世宗没有攻到这里。","仍未打到幽州"),
    ],
    sources:[fiveStates,yanYun,["《资治通鉴》卷二九四 · 柴荣北进","https://zh.wikisource.org/wiki/資治通鑑/卷294"],
      ["后周取代后汉 · 兴衰更替","../transitions/index.html#handover-later-han-to-zhou-handover"]],
    related:[["emotion-horizon-chai-rong","柴荣北进，守到哪里"]],
  }),
  songNeighbors: shot({
    map:"kaifeng",heading:"北宋的西北还有西夏，江南仍能置田办义庄",
    when:"北宋中期 · 宋、辽、西夏并立",area:"兴庆 · 燕京 · 开封 · 苏州",
    bounds:[101,27,125,44],start:[113.7,35.6,1.15],
    caption:"1100年例 · 西北是西夏，北面是辽",
    lines:[
      "北宋以开封为都。北面燕云归辽，西北的党项人建立西夏，以兴庆为都。兴庆在今天的银川。",
      "沿地图往东南看苏州。范仲淹在家乡置田，用田租接济族人，这处义庄后来由子孙接着管。",
    ],
    actions:[
      named(["bianjing"],"北宋以开封为都"),named(["youzhou"],"北面燕云归辽"),
      site("xingqing","fort","兴庆 · 西夏都城","今银川一带。","以兴庆为都"),
      slide("离开西北边地，沿图往江南看。",[117.4,33.6,1.25],"往东南看苏州"),
      site("suzhou","grain","苏州 · 范氏义庄","田租用来接济族人，子孙继续管理。","范仲淹在家乡置田"),
    ],
    sources:[southernSongMap,fanSources],related:[stories.fan],
  }),
};

// Numbers refer to the existing overview frames in each era, starting at 1.
// Named transitions fill gaps in those recordings without changing the overview.
const quickSequence = {
  "pre-qin":[1,2,3,4],
  "qin-han":[1,2,3,"easternHan",5],
  "wei-jin":[1,2,3,4,"feishui",5,"northSplit",7],
  "sui-tang-five":[1,2,"tangWest",4,5,6,7,"fiveDynasties",8],
  "song-liao-jin-yuan":[1,2,"songNeighbors",4,5,6,7,8,9,10,12],
  ming:[1,2,3,4,8,11,12,13],
  qing:[1,2,3,4,6,8,9,10,11,12,14,15,17],
  republic:[1,4,5,7,14,16,17],
  modern:[1,2,5,7,9,11,12,13,15,16],
};

export function chronologyQuickPreview(chapters, overview = chronologyPreview(chapters)) {
  return chapters.filter(chapter=>chapter.eras).flatMap(chapter=>{
    const originals = overview.filter(({unit})=>unit.chapter.id===chapter.id);
    const selection = quickSequence[chapter.id];
    const unit = {key:"quick-"+chapter.id, size:selection.length, kind:"summary", chapter};
    return selection.map((entry,order)=>{
      if (typeof entry === "string") return {unit,order,shot:quickTransitions[entry].shot};
      const {unit:original,order:originalOrder,shot} = originals[entry-1];
      const mapShot = chapter.id==="republic" && entry===4 ? {
        ...shot,physical_map:true,caption:"地理底图 · 箭头标示北伐方向，色块不用于表示1926—1928年各方实控范围",
      } : shot;
      return {unit,order,shot:mapShot,recordedAs:{key:original.key,shot:originalOrder}};
    });
  });
}
