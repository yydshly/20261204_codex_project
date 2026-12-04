# 衣着的来路

GitHub 开源项目研究库子项目 011。沿时间线对读中外服饰，从史前防护读到当代日常。用衣料、剪裁、鞋帽与穿法看普通人、儿童、工匠、官员和宫廷怎样穿衣，以及劳动、礼制、贸易和技术怎样改变这些选择。

[在线时间线](https://yydshly.github.io/20261204_codex_project/011-attire-timeline/#timeline) · [我们的理解与关联阅读](https://yydshly.github.io/20261204_codex_project/011-attire-timeline/#approach) · [研究库索引](https://yydshly.github.io/20261204_codex_project/#project-011)

用浏览器打开本目录的 `index.html`。正文、人物复原、史料图片、年代导航、筛选和专题可离线使用。打开外部原文需要联网。

## 阅读方式

- **首页时间线**从衣着起点未定、皮毛加工与骨针缝合读到2025年的活态传承，共13个阶段、223条记录。左侧年代目录跟随滚动。主页可展开阶段全部条目，也可切换“全部记录”或“中外并读”。棉布串读从印度外销印花一直读到卡迪布运动。
- **史前导览**用六组图文串起起点、披裹、缝合、早期鞋履、植物纤维织物和聚落纺线。足迹只是环境示意。衣虱研究是模型推断，考古工具和衣物实物是不同证据。各地技术存在重叠。
- **图片模式**优先显示拟真复原，只有馆藏图时显示并标注“原始史料图”。切换到“原始史料图”后，缩略图使用有出处的实物、画作和照片。可组合勾选“只看有图条目”。
- **筛选**可组合地区、身份、活动、衣料、部件与关键词，也可只看关键条目。筛选和视图随网址保存，刷新后可恢复。衣料与部件优先依据条目记录和确认过的标签。按 `/` 聚焦搜索。
- **逐条细读**可在详情里用按钮或左右方向键连续浏览，遇到有虚线下划线的术语可展开释义。六幅图解可从所属章节打开，展示奥茨的分层鞋、洋海宽裆裤、马王堆直裾与曲裾、赵伯澐的入殓衣裤、法式礼服裙撑与纱丽围裹。
- **全身着装对照**共26组、103位人物，可在各阶段直接展开，也可在页面下方按年代集中浏览。战后章节可以跨地区对读1960年代上海和1970年代初美国。点按人物可放大，阅读时地、场合、衣料、穿法、鞋帽和依据，并在同组连续切换。
- **儿童着装**从首页时间线的年代入口展开埃及、宋代、17世纪中叶荷兰、晚清四组拟真图。“儿童与成长”可筛出这些条目，也可继续读格陵兰因纽特童衣和上海中学校服的相关记录。
- **专题对照**分析相近年代或同类衣服为何有不同穿法。跨地或跨时期的对照会注明比较条件。
- **衣着与社会**以九个主题串起关键案例。“安第斯纺织”从秘鲁北海岸的染色棉织物，读到高地礼服、殖民时期束衣和塔基莱岛的活态纺织。参考资料汇总案例出处以及策展和页面结构参考。

时间线沿用《钱的来路》的阶段导读、《自行车的来路》的组合筛选以及《天灾与治理》的专题串读方法，并参考 FIT 服饰时间线和大都会艺术博物馆的成对展陈。中国、东亚其他地区、南亚、东南亚、西亚、欧洲、非洲、美洲和大洋洲的收录深度随可核实证据而异。出土实物、画像、摄影和政策档案各自能回答不同问题。

## 内容维护

`data.js` 定义时期、地区、身份及场合和原有条目。各地和阶段的补充条目保存在 `data-*.js`。本版过渡时期的补条分别在 `data-china-bridges.js`、`data-world-bridges.js`、`data-modern-bridges.js`。`guides.js` 还保存首页取景及各期着装节点。一条记录可有多个身份或场合标签。

每条的 `id` 用于直达地址，更新时保留既有 ID。`year` 用于排序和归入时期，公元前用负数。史前以原报告记录的年代按近似次序归档，未定年的导入卡固定排在首位。年代原有范围、推定和约数保留在 `date` 或正文。跨期材料按代表年份归档。条目直达地址为 `#entry/条目ID`，时期直达地址为 `#时期ID`。

`assets/` 保存本地 WebP 图片。人物年代、地点、场合与证据直接写在各组人物资料里。`wardrobes.js` 设置章节入口和单人放大的取景范围。`wearing-diagrams.js` 保存穿法图解与棉布专题顺序。`taxonomy.js` 维护衣料与部件分类，`glossary.js` 维护术语与相关条目。生成方法和提示词见 [配图说明](reconstruction-prompts.md)。史料图片的出处和权利信息见条目。

修改数据后，在本目录执行 `node scripts/validate-data.mjs`。脚本按页面顺序加载数据，核对必填字段、年代归属、ID 和本地图片，并打印时期与地区分布。

## 本轮新增历史节点

| 条目 ID | 年代 | 首页时期 | 核心出处 |
| --- | --- | --- | --- |
| `greek-chiton-peplos` | 约公元前450—前440年 | 青铜时代与列国衣冠 | [大都会古希腊女孩墓碑](https://www.metmuseum.org/art/collection/search/252890)保留衣褶与侧边开口 |
| `southern-northern-dynasties-dress` | 5—6世纪 | 骑乘、迁徙与丝路 | [南京博物院砖画](https://www.njmuseum.com/en/collectionDetails?id=465)与[国家博物馆元邵墓俑](https://www.chnmuseum.cn/zp/zpml/kgfjp/202111/t20211111_252106.shtml)表现不同角色 |
| `renaissance-tailored-doublet` | 约1580年 | 服章、工艺与权力 | [大都会夹衬上衣](https://www.metmuseum.org/art/collection/search/23241)和[V&A 馆藏研究](https://doi.org/10.1080/00404969.2024.2374924)提供用料与裁片证据 |
| `elizabethan-farthingale-ruff` | 约1592年 | 服章、工艺与权力 | [英国国家肖像馆《迪奇利肖像》](https://www.npg.org.uk/collections/search/portrait/mw02079/Queen-Elizabeth-I-The-Ditchley-portrait)显示礼裙与领袖轮廓 |
| `early-qing-gendered-dress` | 1645年政令及1672年墓葬 | 宫廷礼制与全球贸易 | [清初实录](https://zh.wikisource.org/zh-hans/清實錄/世祖章皇帝實錄/卷十七)与[中国丝绸博物馆墓葬衣物研究](https://www.chinasilkmuseum.com/gskt/info_319.aspx?itemid=27787)对应不同证据 |
| `nineteenth-century-mens-suit` | 约1805—1815年 | 劳动、机器与近代城市 | [殖民地威廉斯堡博物馆羊毛三件套](https://emuseum.colonialwilliamsburg.org/objects/100776/suit)保留及膝裤与套装结构 |
| `singer-lockstitch-machine` | 1851年专利 | 劳动、机器与近代城市 | [史密森尼胜家专利模型](https://americanhistory.si.edu/collections/object/nmah_1071133)与家用机资料可对读 |
| `perkin-mauveine` | 1856年专利及1862—1863年成衣 | 劳动、机器与近代城市 | [英国科学博物馆集团丝裙和上衣](https://collection.sciencemuseumgroup.org.uk/objects/co67835/silk-skirt-and-blouse-dyed-with-perkins-mauve-aniline-dye)保存染色实物 |
| `gandhi-khadi` | 1921年 | 都市时装与战时生产 | [印度官方档案](https://www.pib.gov.in/Pressreleaseshare.aspx?PRID=1661264&lang=2&reg=48)记录甘地的穿衣选择 |
