# 华夏意难平 · 全史地图导览

全史入口为 `docs/003-huaxia-yinanping/yinanping/tour.html`。页面复用 003 原滚动导览的固定地图、讲解卡、底部年代条和 015 SVG 底图。主线从先秦走到当代，分九个时代、35 个主题。每一站先从图上读出变化，再演一个代表故事，最后回到地图说明人受到的影响和下一站要观察的变化。滚动切换地图和讲解，也可从目录跳到任一主题。

序章列出九个时代的转折和代表人物经历，点选一行即可进入该时代。在主线上点「连续播放」，旁白从当前一幕接着往下走，跨过篇末和时代收尾，直到尾声。主线串联 35 篇代表故事。每篇故事在主线都有唯一归属。主题目录和地图地点进入故事支线，读者可以查看原有分镜和全文，播放该篇，再回到刚才的地图主线。尾声保留纪念地与四条跨时代的主题回看路线。完整讲述稿见 [地图主线讲述稿](guide-script.md)。逐幕地图和配音的覆盖率见 [精修进度与待做篇目](refinement-status.md)。

探索版可以滚动浏览，也可以点底部「播放讲解」自动推进。每个主题先提出一个能从地图和人物经历里回答的问题，随后的前情交代谁遇到了什么难题。代表场面接着演这个人的选择，结尾交代事情的结果。面板同步标出本镜范围。主线和故事支线均使用同 015 的 MiniMax 中文音色。字幕、地图切换和路线动作读取音轨时间。纸本播放器 `tour-paper.html?mode=stories` 和宋辽金元 MiniMax 样板 `tour-song.html` 仍可独立访问。

地图读取 015 疆域分镜。年份、锚点和概述取自 `data/tour/`，道路和人物队形是示意。远行使用逐段展开的路线和移动剪影，守城使用围圈，隔绝使用断线，退守沿用原有地图色块变化。民国和当代的部分路线使用通用剪影。

## 故事地图的画法

- 开场先用同一时期的疆域和地名交代故事环境。选用有出处的连片色块，让人看得出主要政权的位置和彼此关系。概略疆域注明覆盖年代，争夺地区和约位单独标示。
- 讲到人物时沿地图平移、推近，周边政权和关键地名以淡色保留。旁白讲到哪处，才加强对应的地点、路线或变化。「时代总图」与故事开场沿用同一套疆域资料。
- 浏览时可以拖动地图，点加减按钮或按 Ctrl 滚轮缩放。普通滚动继续切换讲解，换幕时镜头回到本幕的自动取景。

## 从序章进入先秦

从序章点「从先秦读起」。第一篇《商周换了天下》先用殷都和丰镐说明商、周所处的位置，再进入比干的选择。讲到西边的周强盛时，地图上保留两处都邑的对照。牧野一幕沿东进方向推进再换到西周图。纪念一幕说明今天还能在哪里见到碑，随后回到王室东迁，接上伍子胥的吴越处境。殷都、丰镐、牧野、比干庙和洛邑的图上按钮提供简述与出处。

后续精修按主线次序推进。每篇开场用地图说明那里当时是谁的地方、与周边是什么关系。讲到迁徙、攻守或领地变化时，地图随旁白呈现地点、方向与前后范围。篇末讲清人物和百姓的后续，再回到那个时代接入下一篇。

## 资料及验收

- `series-themes.mjs` 用篇目 ID 固定各时代线索的起点。移动线索时先核对该时代的篇目次序。
- `spine-script.mjs` 是地图主线的讲述稿数据，含 015 底图、代表场面、地图回扣和段间过渡。运行 `node projects/003-huaxia-yinanping/overview/verify-spine.mjs --write-guide` 校验并生成读稿。
- `spine-storytelling.mjs` 维护序章、时代、主题问题和结局的口语讲稿。`spine-context.mjs` 记录每个主题的时间、区域和故事支线背景。镜头按故事中已有的坐标取景，尽量在同一画面保留路线两端。人物、物件和路线的配置在 `spine-visuals.mjs`。主线音轨位于 `overview/spine-voice/`。重新合成时，在制作命令后添加 `--spine`，再运行 `verify-spine.mjs` 核对背景旁白和画面对齐。
- `overview/catalog.json` 来自故事库中的标题、人物、证据类别、原声和寻迹资料。252 篇独立故事都有当时的处境、经过、结局和后续记忆，摘编依据记录在同一目录的索引里。正文或地图数据更新后，运行 `node projects/003-huaxia-yinanping/overview/prepare-series.mjs` 刷新索引。
- 《商周换了天下》的主线和独立故事共用 `overview/bigan-episode.mjs` 的分镜。地图将殷墟与丰镐并列，标明牧野的区域约位，另用今址说明卫辉的北魏吊文及北宋重刻。篇末随周室东迁转入伍子胥。
- 《伍子胥》在七幕中保留周、晋、齐、楚、吴、越的底图标识。旁白讲到的列国在开场加强显示，正文沿同一张底图推近吴越。角落的小图同时提供今天的地理位置和近景下的列国方位。MiniMax 音轨逐幕之间留 310 毫秒。「时代总图」默认显示史事，可切换到传说与文学。
- 《商鞅》从战国格局和秦魏河西讲起。导览及时代总图复用 015 的地形，叠加《江山时序》前403至前331年分镜的七国和东周疆域示意。雍城、栎阳、咸阳均落在秦的关中范围内，河西在旁白提到时标为秦魏争地。色块表示分镜覆盖时期的大致范围，每幕标题给出故事年份。入秦、迁都、返封地路线为走向示意，篇末以商鞅方升接李牧。[江山时序分镜原始数据](https://github.com/DeanChensj/jiangshan-map/blob/660216d9f6fd826f90a33d79109c54d88e1e9be9/data/atlas/zhanguo/s_zhanguo_a.geojson)
- 《苏武和李陵》排在秦代家书之后。地图先交代长安、匈奴、河西四郡方位和居延塞，再用青绿画苏武使团的走向，赭红画李陵进军与南退。只按大致方位标记匈奴王庭、浚稽山和北海，北海采用贝加尔湖说示意并标明争议。常惠夜见汉使单独讲解，最后接到东汉疏勒守军。[《汉书》李陵、苏武传](https://zh.wikisource.org/zh-hans/漢書/卷054)
- 《耿恭和范羌》接续《苏武和李陵》。东汉底色沿用 015 的 37 年例；北匈奴、南匈奴和车师以区域标记提示方位。金蒲、柳中、疏勒的定位参考考古报告；疏勒用奇台石城子遗址，渡过天山和走回玉门关的虚线只示意方向。守城图依次显示截断的涧水和城中井；点阵只统计耿恭部出发的二十六人与到关的十三人。[《后汉书·耿恭传》](https://zh.wikisource.org/zh-hant/後漢書/卷19) · [奇台石城子考古](https://atics.shu.edu.cn/info/1005/1763.htm)
- 《嵇康》从 015 江陵易手的分镜切到 250 年例的三国地图，再把镜头落在魏末洛阳与河内山阳。曹奂与司马昭分别标为皇帝和主政者。吕安案依次展示指控、作证、收押和用案处置两人的过程。东市的刑场、山阳的旧居和向秀所经渡口均无确址，图上使用都城和古县范围。《广陵散》的曲名按后出史传归属，向秀经过故居则取自《思旧赋》。[《三国志》嵇康附传及裴注](https://zh.wikisource.org/zh-hant/三國志/卷21) · [向秀《思旧赋》](https://zh.wikisource.org/zh-hant/思舊賦)
- 《祖逖》接续嵇康篇的西晋建立，依 015 分镜显示灭吴统一、宗室内战后分裂、建康成立东晋。区分避难数百家、随部曲渡江百余家、后来募集两千余人三个口径。标出淮泗、京口、谯城、雍丘、封丘、武牢等，渡口和沿途路线按方向示意；《晋书》江阴与《资治通鉴》淮阴的异文一并注明。方向签随旁白标进兵、南逃、过江和退军。拟渡黄河用方位箭头提示计划，地形底图用今地帮助识别。[《晋书·祖逖传》](https://zh.wikisource.org/zh-hant/晉書/卷062) · [《资治通鉴》卷八十八](https://zh.wikisource.org/zh-hant/資治通鑑/卷088)
- 《商鞅》开场先显示 015 约前460年的晋国概略轮廓，以晋都新田定位。旁白讲到分地立国时，晋国退成虚线，韩、赵、魏依次亮起并保留在图上。这里用两个时期的范围概览分立过程。[015 疆域来源](../../../docs/003-huaxia-yinanping/geography/territory-data.md) · [《资治通鉴·周纪一》](https://www.shidianguji.com/ens/book/SBCK029/chapter/SBCK029_2)
- 商鞅疆域数据署名《江山时序》，Copyright © 2026 DeanChensj。上游注明列国轮廓最初参照 Historical Basemaps，随后依据史料重绘。导览只提取政权轮廓、整理多边形环及修复自交，衍生数据随源码发布，采用 GPL-3.0。[江山时序许可说明](https://github.com/DeanChensj/jiangshan-map#data-sources--license) · [Historical Basemaps](https://github.com/aourednik/historical-basemaps) · [随附许可](../../../docs/003-huaxia-yinanping/yinanping/overview/warring-states-license.txt)
- 伊州独立故事的样板分镜在 `overview/yizhou-episode.mjs`，复用已核对的 MiniMax 录音片段。地图按补给、受阻、使者入朝区分线色，路线均为走向示意，刺史任职及追赠来自已有故事资料。
- 主导览所有时代用同一组现代陆地外缘虚线，复用 015 的 Natural Earth 数据。现代城市层选自 Natural Earth 1:10m Populated Places v5.1.2，酒泉参考 015 的肃州今地。历史疆域和控制变化沿用各分镜年例，左上图注与「图层」的颜色图例说明口径。右下小地图显示主图取景，城市近景仍可从小地图打开时代总图。 [现代轮廓数据说明](../../../docs/003-huaxia-yinanping/geography/territory-data.md) · [Natural Earth 城市数据](https://www.naturalearthdata.com/downloads/10m-cultural-vectors/10m-populated-places/)
- 崖门近景水域截取自 WorldCover 2021 v200 的永久水体，降采样并简化成离线边界，用于辨认今天的银洲湖和崖门水道。船阵、取水点与战船走向均作示意。© ESA WorldCover project 2021 / Contains modified Copernicus Sentinel data (2021) processed by ESA WorldCover consortium。[ESA WorldCover 10 m 2021 v200](https://doi.org/10.5281/zenodo.7254221) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- 东极近景从 WorldCover 2021 v200 的 N27E120、N30E120 两块中提取海岛轮廓，在所见水域补绘今日岛岸。庙子湖、青浜、葫芦岛以海岛名录定位。图中航路连接史料所记地点，渔船与落水者的具体位置为示意。© ESA WorldCover project 2021 / Contains modified Copernicus Sentinel data (2021) processed by ESA WorldCover consortium。[数据及 CC BY 4.0 许可](https://doi.org/10.5281/zenodo.7254221)
- 大陈近景用 WorldCover 2021 v200 的 N27E120 永久水体分类提取现代岛岸。上、下大陈和北一江山用地方志地望，南一江山按现代岸线将图点置于岛内。接驳、跨海路线和新村乡镇图点为示意。© ESA WorldCover project 2021 / Contains modified Copernicus Sentinel data (2021) processed by ESA WorldCover consortium。[数据及 CC BY 4.0 许可](https://doi.org/10.5281/zenodo.7254221) · [台州地方志岛屿资料](https://tzsz.zjtz.gov.cn/art/2019/4/22/art_1229207646_54437610.html)
- 《大陈迁居》可查看美国海军档案照片 80-G-654920（公共领域，缩小并转码）。照片展示1955年2月岛岸撤离，未为画面指定具体沙滩。基隆上岸过程另依据2月9日的馆藏影片。[照片及版权](https://commons.wikimedia.org/wiki/File:80-G-654920_Tachen_Islands_evacuation,_February_1955.png) · [国家电影及视听文化中心藏影片](https://tcmb.culture.tw/zh-tw/detail?id=753711&indexCode=Culture_Media)
- 《邓稼先》以史料标出北京和上海的书信往来。公开回忆支持青海、新疆一带的工作范围，图上淡色标识为约域，虚线箭头只指西北方向。原声沿用故事库引用的新华社转录，收信人姓名按手信抬头和本人署名回忆校正为胡思得。[西北工作回忆](https://www.sastind.gov.cn/n10086200/n10086361/n10615800/n10615847/c10621784/content.html) · [病中信与胡思得署名回忆](https://www.cas.cn/cm/202405/t20240521_5015311.shtml)
- 《两岸老兵返乡》的图线连接历史材料可确认的城市与港口。姜思章返乡用《舟山乡讯》所载自述，周纯娟路线用常州旧记录，何文德依同期探亲团报道和同行者陈春全的回忆。陈春全本人赴大陆的起程路线，两次访谈记法有别，导览只用可互证的房县重逢和说明有出处的湖北换乘，不将他的起程画成何文德的航迹。[姜思章自述](https://joushan.org/wp-content/uploads/2020/11/%E8%88%9F%E5%B1%B1%E9%84%89%E8%A8%8A201%E6%9C%9F%E5%85%A7%E6%96%87%E7%B6%B2%E8%B7%AF%E7%89%88%E5%B0%8F%E6%AA%94.pdf#page=47) · [常州探亲工作回忆](https://tb.changzhou.gov.cn/html/twsw/2012/QJMQNMHL_0731/6189.html) · [陈春全访谈](https://news.cnyes.com/news/id/3956369)
- 《文天祥》从崖山回到五坡岭。写《过零丁洋》和后来交诗拒写招降信分别呈现。押解路线沿《指南后录》标广州、南安军、吉州、建康、淮安、河间和大都等节点，虚线表示大致走向。兵马司狱和柴市按今天府学胡同一带定位，后世纪念另标北京文天祥祠和海丰方饭亭。[《过零丁洋》及诗后自记](https://www.shidianguji.com/zh/book/SBCK233/chapter/SBCK233_1025) · [《指南后录》卷二](https://zh.wikisource.org/wiki/指南後錄/卷2) · [北京市文物局](https://wwj.beijing.gov.cn/bjww/362771/362779/dqpqgzdwwbhdw/523529/index.html)
- 《黄道婆》从大都移到松江乌泥泾和海南崖州。沿海虚线表示返乡方向，地图不设具体停靠港。棉纺工具示意参考《王祯农书》，逐幕显示去籽、弹棉、纺纱和织花。织户及外郡买卖画为关系示意。记述末尾接到乌泥泾乡亲共葬、元末迁祠以及华泾近现代传艺。[《梧溪集》卷三](https://zh.wikisource.org/zh-hant/梧溪集_(四庫全書本)/卷3) · [《南村辍耕录》· 黄道婆](https://www.shidianguji.com/book/HY1347/chapter/1kkxj444o7uvd) · [《王祯农书》农器图谱](https://zh.wikisource.org/zh-hans/王祯农书/卷二十一)
- 城市标注、资料图开关与旁白速度保存在本机。旁白速度用播放器的原生倍速，字幕、移动路线和地图切换读取同一条媒体时间轴。
- 随讲资料图按分镜动作定位。图像、出处、作者、许可和辅助阅读依据记在 [tour-materials.mjs](../../../docs/003-huaxia-yinanping/yinanping/overview/tour-materials.mjs)。照片、馆藏文物和遗址保护展示分别标注，现代建筑外观用于辨认今日地点。
- 《方孝孺》从乌泥泾沿长江回到元末，接上明朝建立、建文削藩和燕军从北平到南京的战事。北伐、元廷撤往上都、燕军渡江分别画出方向。削藩与两军争夺以城点和路线表示。后半篇区分官修记录、后出的拒草诏叙事及「十族」说，也把抄没所录人口和后出史书所记的死者数分开。末章经聚宝门、雨花台和文集接到北京。早明与北元疆域取 Bennett 等人 [Cliopatria v0.2.1](https://github.com/Seshat-Global-History-Databank/cliopatria/releases/tag/v0.2.1) 的 1375—1384、1385—1401 年区间样本，裁至东亚视窗，按 0.045° 简化并去除极小面，授权为 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。[《明史》卷五](https://zh.wikisource.org/wiki/明史/卷5) · [《明史·方孝孺传》](https://www.shidianguji.com/book/LS0024/chapter/LS0024_311) · [杨永康《方孝孺拒为朱棣草诏叙事的演变及考辨》](https://www.aisixiang.com/data/184313.html)
- 《于谦》从迁都北京接到土木堡之败，按出关、回撤、瓦剌自紫荆关入京畿的顺序画图。守城时放大通州运粮与内城九门，突出德胜门、西直门和旧彰义门一带，近景轮廓和交战地点为示意。夺门另放大宫城，标出南宫、东华门、奉天门朝会区域。纪念部分分开讲朵儿哭祭、陈逵收殓、朱骥送葬、于冕诉冤和两地墓祠。明、瓦剌和朝鲜的疆域用 Bennett 等人 [Cliopatria v0.2.1](https://github.com/Seshat-Global-History-Databank/cliopatria/releases/tag/v0.2.1) 区间样本，裁至东亚，按 0.045° 简化并去除极小面，授权为 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。[《明史·于谦传》](https://zh.wikisource.org/wiki/明史/卷170) · [《明史·景帝纪》](https://zh.wikisource.org/wiki/明史/卷11)
- 《潘季驯》以不同线色区分明代黄河、淮水和漕路，将飞云桥决口后的南阳新河与后来清口筑堰分开讲。堤防剖面示意跟随旁白切换平水、近远两道堤和洪水越过近堤三个状态。河道、古地和受灾方向按史料节点约绘，湖面沿用现代地理底座定位。明朝全图从 [Cliopatria v0.2.1](https://github.com/Seshat-Global-History-Databank/cliopatria/releases/tag/v0.2.1) 裁取两个年份区间，按 0.045° 简化，使用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。阅读页的[泗州与明祖陵古图](https://commons.wikimedia.org/wiki/File:Ming_Zuling_1590.jpg)取公共领域《河防一览》图像，未用于定位和计算河道。[《明史·潘季驯传》](https://www.shidianguji.com/zh/book/LS0024/chapter/LS0024_1126)
- 完整故事录音在 `overview/episode-voice/`，制作命令添加 `--episodes`，校验命令使用 `verify-series-audio.mjs --episodes`。只有全部旁白均到齐的故事进完整配音清单，可以使用 `--episodes --cached-only` 复用已经合成的 MiniMax 片段。页面将暂未合成的镜头标为配音待补，原有场面的旁白仍可播放。
- 逐篇更新时，用 `--episodes --story <篇目 ID>` 更新独立故事，用 `--spine --chapter <时代 ID>` 更新主线所属时代。文稿和时长符合要求的旧镜头会复用原录音。
- 独立故事在指定的 `--cache` 目录下按时代保存一份 `episode-masters` 无损 FLAC 母带和校验信息。后续沿用同一缓存目录，文件名和母带摘要匹配才复用，避免逐篇追加时反复转码。首次遇到只有 MP3 的旧录音，会按幕检查人声电平，补偿偏低的音量。缓存留在本地，网页只加载成品 MP3。
- 运行 `node projects/003-huaxia-yinanping/overview/verify-series.mjs` 核对 252 篇覆盖、时代线索、分镜底图和派生索引。
- 运行 `node projects/003-huaxia-yinanping/overview/verify-series-audio.mjs` 核对音轨、实际录音时长、字幕与声音覆盖。音轨与配音清单在 `overview/voice/`。改稿后用 `python projects/003-huaxia-yinanping/overview/build_series_audio.py --provider minimax --env-file <现有配置> --cache <缓存目录> --batch 6` 合成。批次使用 MiniMax 的停顿标记，再按测得的音频组装字幕时间。旁白和可选原声从现有导览与故事资料派生。[MiniMax 合成接口](https://platform.minimax.io/docs/api-reference/speech-t2a-http)
- 历史主线速览的选幕和补叙在 `yinanping/overview/chronology-preview.mjs`。语音构建命令加 `--quick` 会沿用完整概览的已录段落，合成补叙并组装为一条独立的音轨，输出至 `yinanping/overview/quick-voice/`。`verify-spine.mjs` 核对九个时代的地图节点顺序、语音连续性及地图动作的旁白提示。
