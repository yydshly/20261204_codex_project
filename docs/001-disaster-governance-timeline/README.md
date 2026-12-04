# 天灾与治理

在浏览器中打开本目录的 `index.html`。时间线从约公元前 3100 年延伸至 2026 年，覆盖 5 个时期、407 个节点，其中 84 条在 1500 年及以前。全站以中国为主线，穿插全球代表性事件。默认显示 251 个核心自然灾害与自然触发的复合灾害节点，每个主线节点都在“当时的问题”之前展示自然成因或风险背景。

## 页面入口

| 一级入口 | 阅读内容与地址 |
| --- | --- |
| 整体演变 | `#evolution-overview` 对读五个时期的代表性灾害、主要影响和治理变化 |
| 历史长卷 | `#timeline` 紧接演变总览，按年代读问题、应对、结果与局限，可按主题、地方、沿革和关键词筛选 |
| 地理与灾害链 | `#perspectives` 汇集 7 个自然地理风险带和 6 条四阶段灾害链，地理带覆盖 199 个主线节点 |
| 工程与治水 | `#engineering-hub` 切换工程对读、重大修缮、治水价值、水利现址、坎儿井与水利五个标签页 |
| 治理与史料 | `#governance` 从案例看治理八个环节，向下衔接经典史籍和覆盖盘点 |
| 史料索引 | 打开弹窗，按事件或出处检索 |

- “全部条目与延伸专题”加入人为与技术事故、遗产与基础设施。顶部 SVG 分布图与年代目录按当前结果同步更新。点击时期跳到对应章节，点击灾种即可筛选，再点一次可取消。热浪与寒潮合并计数，同一事件可以计入多个灾种。
- `#event/事件ID` 直达事件。延伸条目及仅含延伸条目的专题链接会临时显示全部条目。按 `/` 打开时间线搜索。
- `#geo/地理带ID`、`#chain/灾害链ID`、`#series/沿革ID` 和 `#place/地方ID` 都以原有年表显示对应案例。带有关联的事件会在卡片底部提供地理带和灾害链标签，可点击返回相应视角的筛选结果。
- `#barriers`、`#repairs`、`#water-legacy`、`#water-sites`、`#water-systems` 会激活相应工程标签页，`#qiantang`、`#hexi` 和 `#water-site/事件ID` 也会打开对应标签页。标签页支持方向键、Home 和 End。
- 风险全景有 8 个领域和 67 条支线，领域和支线可分别通过 `#domain/领域ID`、`#domain/领域ID/支线ID` 跳转。历史盘点中的 20 条原单案支线均已有对照，23 条支线仍列出长期效果或同口径数据的具体缺口。
- 主时间线还有 18 个地方、10 条治理沿革，工程区有 29 处水利现址。新增“储粮、调运与饥荒救济”沿革，对读三国开仓、隋唐义仓、宋代社仓、元代平粜和近现代饥荒。
- 网页正文、筛选、流程图与本地图片可离线使用。需要联网打开外部史料。

## 文件清单

| 文件 | 内容 |
| --- | --- |
| `index.html` | 页面导航、专题框架、工程标签页及静态链接 |
| `styles.css` | 页面样式、布局与移动端适配 |
| `app.js` | 事件渲染、时间线筛选、锚点跳转、标签页与史料索引 |
| `timeline-data.js` | 年代、主题、事件、出处及治理阶段 |
| `era-evolution-data.js` | 五个历史时期的宏观对比 |
| `geo-zones-data.js` | 七个自然地理风险带及关联事件 |
| `disaster-chains-data.js` | 六条灾害链及各阶段的代表事件 |
| `overview-data.js` | 八个风险领域、支线及覆盖盘点依据 |
| `timeline-series.js` | 治理沿革、前后节点及对读链接 |
| `timeline-places.js` | 地方风险、治理与成效摘要 |
| `reading-tracks.js` | 四个主题的串读节点 |
| `water-sites-data.js` | 水利工程现址、留存、现用价值及关联事件 |
| `check-timeline.mjs` | Node.js 数据、引用与静态锚点校验，无需安装依赖 |
| `assets/` | 封面和五张年代章节图 |

## 内容维护

1. 保留现有事件 `id`。新事件使用唯一英文 `id`，按整数 `year` 从早到晚插入，公元前用负数。同年能确定月份时按起始月份排列，`date` 可保留史料中的约数和跨度。
2. `era` 指向既有时期，`hazards` 只使用已定义的主题 ID。每个事件填写一个 `category`。
   - `natural` 主要记录自然灾害及其监测、防护和应对。
   - `compound` 记录自然因素触发并由人为因素或基础设施连锁放大的灾害。
   - `human-tech` 记录人为、工业、技术和公共安全事故及其治理。
   - `heritage-infra` 记录边防类比、遗产修缮及长期运行养护。

   作物病虫害继续使用 `crop-disease` 主题 ID。跨境迁飞虫害也可同时挂入 `pest`。
3. 自然主线用一至两句 `naturalCause` 写清自然触发或放大机制。历史资料只支持灾情描述时，标注推断范围。分别写清观察到的结果、政策目标、事后估算和仍待复核的地方。
4. `sources` 至少保留一项，含可辨认的 `title` 和完整的 HTTP 或 HTTPS `url`。优先使用原始档案、官方报告和研究论文。工程现址涉及相邻工程时，分别写明现址、使用状态及数据口径。
5. 辅助文件统一引用年表的事件 ID。将事件挂到相应的年代总览、地域、支线或灾害链时，核实它在该处所说明的具体问题。已有可信点位时可附 `coords: [经度, 纬度]` 和 `coordsNote`，并保留点位出处。震中、观测站和灾区范围分别记述，跨区域条目可只保留文字地点。
6. 发布前在本目录运行 `node check-timeline.mjs`，检查 JavaScript 语法、年代顺序、事件唯一性、分类、外键、史料字段及 URL 格式。再用浏览器检查旧锚点、标签页、筛选、弹窗与移动端布局，并查阅新增史料页面，核对其内容和可达性。

## 封面和章节图

`assets/river-diversion.webp` 由内置 ImageGen 生成并转为 WebP，以岷江分流为灵感。网页将其标注为 AI 示意。

> Use case: historical-scene. Create a full-bleed wide cinematic 2.6:1 museum website cover for a Chinese-language history of natural disasters and governance. Realistic editorial aerial landscape inspired by Dujiangyan and the foothills of western Sichuan: a swollen muted jade-green river divides around a clearly visible narrow ancient stone diversion embankment, turbulent pale foam tracing the channels, misty mountain ridges in layered distance, sparse riverbank vegetation. Contrasting tactile dark greens and silver-green moving water, subtle film grain and gold overcast dawn highlights. Put the river diversion and most visible details on the right 55%, leave left 45% in deep subdued green riverbank shadow with almost no bright features, for separate HTML title. Reflective, sober view of how people live with rivers, with documentary-grade natural texture. No text, characters, labels, border, modern skyscrapers, or watermark. Artistic geographic interpretation.

五张章节图同样由内置 ImageGen 生成并转为 WebP，均标注为 AI 示意。每条提示词由以下共同描述和对应的画面描述组成。

> Use case: historical-scene. Asset type: horizontal header illustration for a Chinese history publication. One wide landscape image around 2:1; preserve main subject in the central 70% to work as a small chapter thumbnail. Editorial topographic documentary photograph interpretation, restrained pine-green shadows, warm faded paper highlights, soft silver tones, detailed realistic material, subtle 35mm grain, calm overcast illumination. No text, lettering, labels, borders, decorative graphics, watermarks.

> `assets/chapter-seawall.webp`
>
> A preindustrial Chinese coastal stone seawall bordering an estuarine floodplain at low tide, viewed slightly from above. Fine parallel fields and sparse distant roofs lead up to a weathered masonry embankment, river out to the horizon. Timeless historical geography rather than a specific site.

> `assets/chapter-survey.webp`
>
> Turn-of-the-twentieth-century earthquake damage survey as a restrained archival reconstruction: deserted old city street with several damaged masonry buildings, two small surveyors in period attire in the middle distance making notes, clear soft overcast light. No injured people, no spectacular destruction.

> `assets/chapter-barrier.webp`
>
> Aerial documentary-style photograph of late twentieth-century European coastal flood control works, concrete piers and several large movable steel gates spanning an estuary, geometric embankments and muted gray-green tidal water. Plausible generic forms, not a copy or claimed photograph of any named project.

> `assets/chapter-warning.webp`
>
> A single weather radar radome with a lattice tower on a grassy coastal headland above a distant working port and slate green ocean, layers of approaching rain in the distance. Documentary composition with technology small but legible, ample sea and sky.

> `assets/chapter-recovery.webp`
>
> A high-altitude western Chinese river valley framed by mountain ridges, view toward a compact settlement of newly repaired low stone and plaster homes among terraced slopes, morning haze, an unpaved road in the foreground. A grounded view of homes and access restored, no damage spectacle.
