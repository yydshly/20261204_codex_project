# 交通的来路

《交通的来路》是研究库的 013 号子项目。总时间线筛选 52 个节点，页内“我们的理解”按运输场景、动力与机械、使用条件串起总览和两个专题。

用浏览器打开 `index.html`，沿同一条年代轴读步行与畜力、轮车、自行车、铁路与船舶、汽车与摩托、航空与航天。年代导航、节点深读和出处的组织方式参考《华夏纪事》《钱的来路》和《思想经纬》。保留 `mobility-exhibit/` 与 `bicycle-timeline/` 两个目录即可离线阅读交通专题。外部出处需要联网。

可以组合使用时代、交通类型、运输效果和关键词筛选。运输效果沿用交通图录的装载、省力、路况、操纵、航程和接驳六个主题。按 `/` 聚焦搜索框，选择事件即可读取正文与史料。使用“展开全部详情”可以沿时间线读完当前筛选结果。网址末尾的 `#event/事件ID` 可以重开同一事件，车轮事件还可以进入零轮到四轮的图文对照。页尾的“技术怎样传下去”串联自行车设计、早期汽车制造和莱特兄弟的飞行试验。

## 内容维护

`events.js` 保存时间线事件和出处。`year` 用于排序，公元前用负数，`date` 保存原有的约数或时间范围。增加条目时给它分配唯一 `id`，保留旧 ID 可维持直达链接。`app.js` 定义交通类型、年代区间和阅读交互。

## 封面

`assets/mobility-hero.webp` 由内置 ImageGen 生成并转换为 WebP，是跨年代的交通工具示意图。原始生成提示词如下。

> Use case: historical-scene. Create a wide, cinematic museum editorial illustration for the hero of a Chinese-language timeline of mobility. Historical montage showing different ages as one atmospheric landscape, rendered with realistic historical artifacts, subtle grain and dark ink-green/antique brass grading. A circa 1885 Rover-style safety bicycle with realistic spokes and chain, large and prominent in the lower right foreground on a dirt road; behind the bicycle show a clearly recognizable small horse-drawn wagon on mid-distance road and an early circa 1886 open three-wheeled motorcar, and a tiny Wright-style biplane high in the distance. The bicycle is the main subject and must occupy at least a third of the right-half composition. Faint amber evening light behind the artifacts. The left 40 percent is spare subdued forest-green shadow and landscape haze for separate HTML type. Set a 2.4:1 editorial website crop if possible, subject near center-right, keep full wheels with some bottom margin. No typography, border, numerals, labels, modern buildings, UI or watermark. This is a deliberately cross-period illustration, not a purported archival photograph.
