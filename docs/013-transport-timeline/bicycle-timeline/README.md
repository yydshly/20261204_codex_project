# 自行车的来路

用浏览器打开 `index.html`。正文、封面、齿比试算和索引可离线使用，查阅外部出处需要联网。总览项目《交通的来路》的页首也有入口。

## 阅读方式

- **时间线**按八个时期收录 102 个节点。可以组合使用年代、主题、搜索和“只看关键节点”。按 `/` 聚焦搜索框。每条正文交代问题、做法、后续影响与史料。选中事件后，网址末尾的 `#event/事件ID` 可以重开同一节点。
- **部件演进**沿车架、传动、车轮、制动、车型、制造和电助力七条线追踪。齿比试算可比较同样踩一圈时，大轮直驱、现代链传动巡航和爬坡挡分别走多远。
- **车型对照**并列九种产品，查看用途怎样改变车架、轮胎、传动、操纵、载物和收纳的组合。
- **史料索引**合并时间线重复出处，可从专利、馆藏、制造商档案和赛事记录回到引用它的事件。起源传说按证据范围标注。专利、样车、销售、赛事采用和普及各有对应年代和材料。

## 维护

`events-early.js`、`events-middle.js` 和 `events-modern.js` 保存节点。`year` 用于排序，`date` 保留约数、范围或事件性质。每条有唯一英文 `id`，保留旧 ID 可维持直达链接。`app.js` 保存年代、主题、重点节点和阅读交互。`guides.js` 保存部件导读与车型对照，引用已有事件 ID。页面结构参考《华夏纪事》、技艺研究室的木工时间线、《钱的来路》和《思想经纬》。

## 封面

`assets/bicycle-hero.webp` 由内置 ImageGen 生成并转换为 WebP，是跨年代自行车展示的艺术示意。原始提示词如下。

> Use case: historical-scene. A panoramic museum exhibition photograph for a Chinese bicycle history editorial website. Four distinct full side-view bicycle exhibits displayed in one workshop gallery along a slightly receding floor. On the right, the most prominent object is a circa 1888 safety bicycle with nearly equal wheels, chain and pedals. Beyond it in the middle distance are a clearly recognizable penny-farthing with huge front wheel and tiny rear wheel, and a wooden 1817 Drais running machine with no pedals. A subtle contemporary steel gravel bicycle is farther back. All wheel geometry and mechanical parts should look physically plausible. Keep subjects and details concentrated in the right 62%, with the left 38% mostly empty deep desaturated midnight blue workshop shadow for separately added headline. Burnished copper and focused museum spot lighting on the metal, dark teal-blue shadows, tactile aged timber and rubbed metal, richly photographic. Wide 2.4:1 composition, slight headroom and floor margin so wheels are visible. No text, letters, timeline markings, placards, numbers, brand marks, people, interface, borders, or watermark. This is an exhibition-style reconstruction.
