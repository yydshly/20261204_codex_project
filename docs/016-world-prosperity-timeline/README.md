# 世界兴盛史

世界兴盛史是 [GitHub 开源项目研究库](https://yydshly.github.io/20261204_codex_project/#project-016)的 **016 号自建专题**。它沿世界时间线追问土地、人口、市场、技术和治理怎样形成持续的生产与财政能力，再从兵员、后勤、指挥与地形解释军队为何能打、能维持多久，以及制度的成本和失效条件。

[世界历史时间线](https://yydshly.github.io/20261204_codex_project/016-world-prosperity-timeline/) · [中国历代强军](https://yydshly.github.io/20261204_codex_project/016-world-prosperity-timeline/chinese-armies.html) · [我们的理解](https://yydshly.github.io/20261204_codex_project/016-world-prosperity-timeline/#approach) · [影像导读](https://yydshly.github.io/20261204_codex_project/016-world-prosperity-timeline/#films) · [项目整理说明](https://github.com/yydshly/20261204_codex_project/tree/main/projects/016-world-prosperity-timeline)

在浏览器中打开 `index.html`。页面使用本地静态文件，正文、图片、筛选与对读可离线使用。打开引用的外部原文需要联网。

两页的案例先展示时间、主体、地点与结果，再用一件事讲明原因，最后用一句话总结。「语音讲解」可以从当前时间线开始，也可以在任一案例点「听讲解」。播放器显示当前讲解文字和语音来源，并按实际时间标出对应正文。连续播放时，MiniMax 转场与案例录音分开，转场后的条目始终取自当前时间线及筛选结果。57 个世界案例和 30 个强军案例均配有 MiniMax 普通话讲解。音频均随项目离线使用。

## 阅读入口

- `#timeline` 从早期城市读到现代工业化，按代表案例的起始年代排列 57 个案例。时期、地区、主题和搜索条件可以组合使用，按 `/` 聚焦搜索。
- `#huaxia` 在世界时间线上单独查看从良渚、二里头到改革开放的 20 个华夏案例。通过范围按钮切换后，地址和本标签页的阅读范围同时更新。秦汉、晚明、洋务等案例和强军专题互相链接。
- `#case-条目ID` 直达案例，例如 `#case-han`。展开后可读既有条件、关键变化和持续机制，还能进入关联对读。
- `#military-cases` 按年代筛出军事案例。专题分开讨论兵员与指挥、军费与补给、优势发挥的场景和能力边界。有些案例保留史料能够回答的范围。
- `chinese-armies.html` 按五个时期展示 30 组代表性军队。各例直接展示战力来源、具体战绩及局限，并附史料出处。可组合搜索人名、战役、地点和能力线索，按 `/` 聚焦搜索。直达地址如 `chinese-armies.html#army-yue`，跨案例的链接会在目标被隐藏时清除筛选。
- `chinese-armies.html#army-reading` 围绕远征、守备、水战和抗日战争对读有关部队。
- `chinese-armies.html#huo-qubing-film` 在西汉骑兵案例内播放霍去病的一分钟样片。分镜和字幕切点见 `episodes/huo-qubing/`。
- `#compare` 可自选两例，或用良渚与乌鲁克、晚明与基尔瓦、洋务与明治、美苏二战动员等预设对读。对读表直接并列两例的具体例证和总结。
- `#sources` 按案例汇总出处。

- `#approach` 说明案例选择、比较方法和证据边界，并关联华夏纪事、华夏对抗史和钱的来路。
- `#films` 播放宋朝 30 秒有声开场和 75 秒专题短片，并回到宋朝案例核对账目口径。

## 文件与资料

`history.js` 保存年代与案例概要，`case-analysis.js` 按案例 ID 存放兴盛的三个环节、军事条件与补充来源。`huaxia-cases.js` 保存新增华夏案例与主线选例。`app.js` 管理时间线和对读交互，`styles.css` 控制排版。增补条目时使用唯一 ID，按 `year` 从早到晚排列，并填入对应的分析。

`chinese-armies-data.js` 保存中国军队专题的选例、能力线索和史料，`parent` 可引用总时间线的案例 ID。新条目按 `year` 排列，`era` 指向页面现有年代分组，`topics` 使用 `armyTopics` 内的键。

`voice-guide-data.js` 保存讲解文字和对应段落的链接，`voice-guide-audio.js` 将讲解 ID 对接到 `assets/voice-guide/` 内的 MP3。改稿后可用配置了 `MINIMAX_API_KEY` 的本地环境执行 `python scripts/build-voice-guide.py`，或通过 `--env-file` 指定项目外的配置文件。脚本会复用已有的同版本音频。

`case-overview-data.js` 保存总览。`case-classroom-data.js` 保存每例的背景、具体例证和一句话总结，网页也直接使用其中的例证和总结。修改后执行 `python scripts/build-voice-guide.py --classroom`，可加 `--env-file` 指定本地配置。脚本复用匹配的 MiniMax 录音，并尝试将标注「本机普通话」的临时录音替换为 MiniMax；请求失败时保留已有录音。三段时间点、语音来源和公用转场存于 `case-classroom-audio.js`。

`case-evidence-data.js` 将每个案例的结果、成因、局限及适用时的军事结论绑定到具体资料。资料名与该案例的来源列表对应，同一资料可用于多条结论，每条都附有它的证明范围。补写新案例后，即使录音暂缺也可阅读完整案例和证据。

页面组织参考本目录旁《天灾与治理》的年代导航与治理成因，《衣着的来路》的组合筛选与跨地对读。史实来源直接列于案例中。封面为托马斯·科尔 1836 年的寓意画《帝国的历程：鼎盛》，由纽约历史学会收藏，图片来自 [Wikimedia Commons 公有领域版本](https://commons.wikimedia.org/wiki/File:Thomas_Cole_-_The_Consummation_of_the_Empire_-_WGA05143.jpg)。
