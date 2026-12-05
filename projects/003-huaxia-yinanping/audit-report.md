# 华夏意难平第二轮准确性核查报告

基线为 `477d9f0`。252 篇、193 则原声和全部篇目编号均保留。四项优先修正已完成，两项常规校验通过。

出处、原声和正文均已进入核查清单。已找到原文依据的修正可以逐项核对。全量准确性验收尚未完成，表中的待核记录保留给后续复查。

## 1. 核查统计

| 任务 | 进度与结果 |
| --- | --- |
| T1 出处可达性 | 已运行全量探测，1,074 个故事实际引用键，对应 1,060 个网络文档。17 个已查实的替代网址已登记。剩余低相似、超时、拒绝访问及失链需复核。[链接清单](../../docs/003-huaxia-yinanping/yinanping/audit/links.csv) |
| T2 原声 | 193 则均进清单，160 则匹配，33 则待核。[引文清单](../../docs/003-huaxia-yinanping/yinanping/audit/quotes.csv) |
| T3 关键事实 | 从全部篇目的三节正文、后世回响和时间字段提取 5,561 条待核句，先列 53 篇新增篇目。已人工对读 88 条。[事实清单](../../docs/003-huaxia-yinanping/yinanping/audit/claims.csv) |
| T4 出处结构 | 完成结构扫描。基线查出 18 组同网址多键，已合并。[结构清单](../../docs/003-huaxia-yinanping/yinanping/audit/sources-structure.csv) |
| T5 四项优先修正 | 完成。老兵返乡采用中研院典藏传单并核对两位当事人；《望大陆》采用监察档案展特辑；封常清引文经《旧唐书》和《全唐文》对读；《心史》碑阴记按落款归陈宗之。 |
| T6 分级修正 | 已归档 13 条 P0 改动，另有 P1、P2 订正。待核事实、引文和链接仍有缺口。[逐项改动](../../docs/003-huaxia-yinanping/yinanping/audit/changes.csv) |
| T7 补强出处 | 指定的 8 篇各补 1 个已打开的机构或原始来源。少于三份直接引用文档的篇目由 53 篇降至 23 篇。解释性句子的学术依据仍需核查。 |
| T8 寻迹 | 252 个点均已与海岸线数据初筛比对。5 点订正坐标、3 点完成精确位置复核、1 点明确为海战参考点、224 点保留约位、19 点待定位。[寻迹清单](../../docs/003-huaxia-yinanping/yinanping/audit/visit.csv) |
| T9 纠错机制 | 已增加 Issue 模板、页脚入口、说明、重复网址及临时链接校验。三文档门槛可用 `--strict-sources` 检查，现有篇目达标后才能启用为常规门槛。 |

- 链接初查（基线 1,054 个引用键）。`ok` 378、`moved` 9、`mismatch` 319、`dead` 346、`session` 2。
- 链接现状。`ok` 420、`moved` 5、`mismatch` 313、`dead` 336、`session` 0。按当前规则可用率 425/1074（39.6%）。`mismatch` 含标题短写、卷名或无可提取标题，`dead` 含 404、超时、TLS 与拒绝访问。原登记网址和当前登记网址分列，便于复核替换。
- 原声初查。`exact` 93、`variant` 46、`paraphrase` 0、`not-found` 0、`pending` 54。
- 原声现状。`exact` 104、`variant` 56、`paraphrase` 0、`not-found` 0、`pending` 33。已人工对读 23 则，其余有匹配的记录来自原登记页面的文字检索；部分扫描件需再查图像。
- 事实现状。`consistent` 87、`minor` 0、`conflict` 0、`unverifiable` 0、`disputed` 1、`pending` 5,473。`pending` 表示未完成对读，验收所要求的冲突率和无法核实率仍无法确定。

### 两项常规校验

- `verify-emotions.cjs` 通过。252 篇、193 则原声、13 条路线、252 个寻迹点。
- `transitions/verify.js` 通过。核查分支快照覆盖 149 篇、44 个更替或开端、11 个时期、7 条路线、15 项判断、10 个示例年。与届时的 `main` 合并后复验通过，覆盖 166 篇、49 个更替或开端、11 个时期、11 条路线、28 项判断、10 个示例年。
- `verify-emotions.cjs --strict-sources` 列出 23 篇少于三份文档的篇目。

## 2. P0 修正清单

每项原文、改后、标题及网址见 [完整修正表](../../docs/003-huaxia-yinanping/yinanping/audit/changes.csv)。同一错误在正文与字段出现时逐项列出。

| 篇目 id / 字段 | 原文 | 改后 | 依据 |
| --- | --- | --- | --- |
| `emotion-v4-veterans-return` / `quote` | quote: {"text":"我要回家看娘","by":"返乡探亲运动口号，见福建台港澳部门资料","source":"v4HomeVoice"} | quote: {"text":"想回家，怎么办？","by":"1987年返乡探亲促进会传单标题，中央研究院典藏","source":"v4HomeVoice"} | [中央研究院 · 「想回家，怎麼辦？」傳單（1987 年 6 月）](https://ndweb.iis.sinica.edu.tw/TWM/Public/content/story/collectable.jsp?pk=187) |
| `emotion-v4-zheng-sixiao` / `v4XinMing` | ["姚宗典《承天寺藏书并碑阴记》","https://zh.wikisource.org/wiki/承天寺藏書并碑陰記"] | ["陈宗之《承天寺藏书并碑阴记》","https://zh.wikisource.org/zh-hans/承天寺藏書並碑陰記"] | [陈宗之《承天寺藏书并碑阴记》](https://zh.wikisource.org/zh-hans/%E6%89%BF%E5%A4%A9%E5%AF%BA%E8%97%8F%E6%9B%B8%E4%B8%A6%E7%A2%91%E9%99%B0%E8%A8%98) |
| `emotion-v4-zheng-sixiao` / `section.2` | 姚宗典的记事把所见题签与取书、议刻的经过记下。 | 陈宗之在1640年所作碑阴记中记下题签及取书、议刻的经过。 | [陈宗之《承天寺藏书并碑阴记》](https://zh.wikisource.org/zh-hans/%E6%89%BF%E5%A4%A9%E5%AF%BA%E8%97%8F%E6%9B%B8%E4%B8%A6%E7%A2%91%E9%99%B0%E8%A8%98) |
| `emotion-v4-zheng-sixiao` / `legacy.laterVoices` | 晚明姚宗典记启函、题签与刊刻缘起。 | 晚明陈宗之记启函、题签与刊刻缘起。 | [陈宗之《承天寺藏书并碑阴记》](https://zh.wikisource.org/zh-hans/%E6%89%BF%E5%A4%A9%E5%AF%BA%E8%97%8F%E6%9B%B8%E4%B8%A6%E7%A2%91%E9%99%B0%E8%A8%98) |
| `emotion-v4-zheng-sixiao` / `people` | people: ["郑思肖","姚宗典"], | people: ["郑思肖","陈宗之"], | [陈宗之《承天寺藏书并碑阴记》](https://zh.wikisource.org/zh-hans/%E6%89%BF%E5%A4%A9%E5%AF%BA%E8%97%8F%E6%9B%B8%E4%B8%A6%E7%A2%91%E9%99%B0%E8%A8%98) |
| `emotion-v4-zheng-sixiao` / `protagonists` | {"name":"姚宗典","role":"文人","gender":"male","group":"明"} | {"name":"陈宗之","role":"文人","gender":"male","group":"明"} | [陈宗之《承天寺藏书并碑阴记》](https://zh.wikisource.org/zh-hans/%E6%89%BF%E5%A4%A9%E5%AF%BA%E8%97%8F%E6%9B%B8%E4%B8%A6%E7%A2%91%E9%99%B0%E8%A8%98) |
| `emotion-v4-zheng-sixiao` / `keywords` | keywords: ["郑思肖","姚宗典","苏州承天寺故址区域"], | keywords: ["郑思肖","陈宗之","苏州承天寺故址区域"], | [陈宗之《承天寺藏书并碑阴记》](https://zh.wikisource.org/zh-hans/%E6%89%BF%E5%A4%A9%E5%AF%BA%E8%97%8F%E6%9B%B8%E4%B8%A6%E7%A2%91%E9%99%B0%E8%A8%98) |
| `emotion-v4-jiang-zhuyun` / `quote` | "text":"筷子是竹做的，共产党员的意志是钢的。","by":"重庆市档案馆所载江竹筠请难友代笔的回信节录","source":"v4JiangArchive" | "text":"假若不幸的话，云儿就送给你了","by":"江竹筠1949年8月26日写给谭竹安的托孤信","source":"v4JiangLetter" | [新华网《托孤绝笔中的牵挂》· 江竹筠狱中信原件及释文](https://www.xinhuanet.com/2023-11/27/c_1129995271.htm) |
| `emotion-modern-deng-jiaxian` / `v33DengAward` | ["中国科学院 · 邓稼先1999年获追授「两弹一星功勋奖章」","https://www.cas.cn/xzfc/202109/t20210929_4807592.shtml"] | ["中国科学院科学家精神网 · 邓稼先生平及获奖","https://kyff.cas.cn/ff/ldyxyxgs/202505/t20250514_5068233.html"] | [中国科学院科学家精神网 · 邓稼先生平及获奖](https://kyff.cas.cn/ff/ldyxyxgs/202505/t20250514_5068233.html) |
| `guard-medieval-yashan` / `medievalYashanWater` | ["《御批历代通鉴辑览》卷九十五 · 崖山宋军取水受阻", "https://zh.wikisource.org/zh-hans/御批歷代通鑑輯覽_(四庫全書本)/卷095"] | ["识典古籍《宋元资治通鉴·宋资治通鉴卷第五十二》","https://www.shidianguji.com/zh/book/CADAL02040611/chapter/1l7kffgb8fcc4"] | [识典古籍《宋元资治通鉴·宋资治通鉴卷第五十二》](https://www.shidianguji.com/zh/book/CADAL02040611/chapter/1l7kffgb8fcc4) |
| `emotion-ed-northern-forts` / `edFortKao` | ["吴士鉴《晋书斠注》卷八十八 · 家谱、史书异同与《保聚图》著录", "https://zh.wikisource.org/zh-hans/晉書新注/卷088"] | ["吴士鉴《晋书斠注》卷八十八 · 庾衮传与《保聚图》著录","https://zh.wikisource.org/zh-hans/晉書斠注/卷088"] | [吴士鉴《晋书斠注》卷八十八 · 庾衮传与《保聚图》著录](https://zh.wikisource.org/zh-hans/%E6%99%89%E6%9B%B8%E6%96%A0%E6%B3%A8/%E5%8D%B7088) |
| `emotion-ed-taiwan-1895` / `edTaiwanPoem` | ["国立台湾大学课程资料 · 丘逢甲《春愁》及写作背景", "https://oge.ntu.edu.tw/storage/file/textbook/679648a16f281_%E5%BE%9E%E6%9D%B1%E4%BA%9E%E8%A7%80%E9%BB%9E%E7%9C%8B%E5%85%A8%E7%90%83%E5%8C%96%E6%99%82%E4%BB%A3%E7%9A%84%E3%80%8C%E6%96%87%E5%8C%96%E9%9C%B8%E6%AC%8A%E3%80%8D%EF%BC%88%E4%B8%80%EF%BC%89.pdf#page=12"] | ["丘逢甲《春愁》·《岭云海日楼诗钞》","https://zh.wikisource.org/wiki/春愁_(丘逢甲)"] | [丘逢甲《春愁》·《岭云海日楼诗钞》](https://zh.wikisource.org/wiki/%E6%98%A5%E6%84%81_%28%E4%B8%98%E9%80%A2%E7%94%B2%29) |
| `emotion-treachery-duomen` / `emPowerYing` | https://zh.wikisource.org/zh-hans/明史/卷012 | https://zh.wikisource.org/zh-hans/明史/卷12 | [《明史》卷十二 · 英宗本纪后纪](https://zh.wikisource.org/zh-hans/%E6%98%8E%E5%8F%B2/%E5%8D%B712) |

## 3. 降级表述

- `emotion-v4-veterans-return` 删去家人如何照料的未证细节。正文明确周纯娟于 1987 年提出申请，王灿金于 1988 年实际抵达常州。 [常州市台办《两岸亲情跨海来》](https://tb.changzhou.gov.cn/content/suitable/show?catid=1284&id=6189)
- `emotion-v4-zhang-huangyan` 保留后出纪念文献所载拒降语，署明引语流传层次。 [农业部门户转载《西湖三杰》](https://jcj.moa.gov.cn/xcjy/201606/t20160616_5174331.htm)
- `emotion-exp-hai-rui` 把近义改写换成海瑞奏疏的字句。 [《治安疏》](https://zh.wikisource.org/zh-hans/治安疏)

## 4. 有争议的史事

- `emotion-v4-zheng-sixiao` 区分旧籍启封、1640 年碑记署名与《心史》作者和成书年代之争。正文说明归属有争议。 [陈宗之《承天寺藏书并碑阴记》](https://zh.wikisource.org/zh-hans/承天寺藏書並碑陰記) [《出版史上的“另类”图书》](https://cbkx.whu.edu.cn/jwk3/cbkx/CN/article/downloadArticleFile.do?attachType=PDF&id=106#page=3)

## 5. 出处变化

以下按域名、载体和题名初分类型，数量为故事实际引用的出处键。学术类别含候选，研究论文的比例需对文章类型逐条复核。

| 来源类型 | 基线 | 当前 |
| --- | ---: | ---: |
| 古籍及原始文献 | 374 | 378 |
| 政府、档案或馆藏候选 | 362 | 370 |
| 院校或学术出版候选 | 110 | 113 |
| 其他 | 170 | 173 |
| 维基共享扫描件 | 17 | 17 |
| 官方媒体候选 | 15 | 17 |
| 商业平台 | 6 | 6 |
| 百科及问答 | 0 | 0 |
| 合计 | 1,054 | 1,074 |

## 6. 人工复查样本

从 252 个篇目 id 使用固定种子 `0x477d9f0` 随机抽取 25 篇。行号包含表头，自 1 起计，文件为 [claims.csv](../../docs/003-huaxia-yinanping/yinanping/audit/claims.csv)。

| 篇目 id | CSV 行号 |
| --- | --- |
| `emotion-horizon-qin-liangyu` | 2353–2375 |
| `emotion-v4-zhao-orphan` | 1025–1042 |
| `civilian-dunhuang-womens-association` | 4556–4580 |
| `emotion-hero-guan-chen` | 1628–1651 |
| `emotion-sent-chongzhen` | 3276–3295 |
| `emotion-v3-wu-liande` | 2421–2438 |
| `emotion-horizon-chao-cuo` | 2121–2146 |
| `garrison-ban-chao-return` | 4437–4459 |
| `civilian-republic-nanjing-evidence-album` | 4700–4720 |
| `emotion-horizon-sichuan-army` | 2332–2352 |
| `emotion-exp-lianpo` | 2536–2559 |
| `emotion-qing-xie-hailu` | 1467–1483 |
| `emotion-ed-nan-jiyun` | 3760–3780 |
| `emotion-sent-song-yingxing` | 3256–3275 |
| `emotion-modern-guo-yonghuai` | 1888–1913 |
| `emotion-v3-tang-feifan` | 2439–2459 |
| `emotion-v4-gao-feng-tongguan` | 227–247 |
| `perspective-dujiangyan` | 4322–4350 |
| `emotion-hero-deng-shichang` | 1652–1679 |
| `emotion-folk-mulan-fubing` | 4069–4094 |
| `emotion-hero-chen-tang` | 1218–1245 |
| `emotion-ed-bazi-army` | 3717–3737 |
| `emotion-exp-zuo-baogui` | 2900–2925 |
| `su-shi-huangzhou-writing` | 4376–4393 |
| `emotion-hero-chen-huaimin` | 1731–1750 |

## 7. 需要负责人决定的事项

- [现代候选](modern-candidates.md)的 4 篇候选仍由负责人决定是否收录。
- 当前 649 个链接需进一步检查跳转、正文或替代版本，33 则原声和 5,473 条提取语句仍待原文对读。结构校验通过可用于审阅改动。已核实的修正和本报告随核查分支合入 `main`，待核项仍按各清单标记。
- 地图保留目前有据的区域约位。对其余难以定位的点，继续寻找文保名录、纪念馆、地方志或馆藏记录后再决定是否替换。

## 8. 后续复查的优先顺序

| 优先核对 | 应查清的内容 |
| --- | --- |
| 原声与关键事实 | 优先核对 33 则待核原声，以及姓名、纪年、地点和改变故事结局的关键行动。涉及生死、责任和追认的断言，打开所引原文逐条查证。 |
| 处境和后世记忆 | 确认当事人当时面对哪些选择、后果落在谁身上。交代立碑、立祠、采访或口述的记录时间和来源，保留有依据的异说。 |
| 背景和出处 | 对背景和解释性句子分批抽查。有争议时优先找独立来源。三出处检查用来定位证据较少的篇目，标题和网络状态用来安排链接复查。 |

自动探测结果反映执行时的网络和标题匹配情况。打开页面能查到相关正文后，再判定该链接是否支持故事中的说法。
