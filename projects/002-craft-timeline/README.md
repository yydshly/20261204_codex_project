# 002 · 技艺研究室

这是研究库的第二个子项目。我们以时间线为主线，整理技艺怎样从生活需要中的探索，发展为可传习的手艺、可交接的工序和现代行业。其中既有木作、竹编、纺织和印刷，也有材料、供能、通信、食品加工与公共卫生。技术怎样改变生活、哪些人获得便利、哪些人承担新的工作，是每条线持续追问的问题。

[线上年代总览](https://yydshly.github.io/20261204_codex_project/002-craft-timeline/craft/#timeline) · [项目导读](https://yydshly.github.io/20261204_codex_project/002-craft-timeline/) · [在线项目索引](https://yydshly.github.io/20261204_codex_project/#project-002)

## 我们的理解

- **先按年代找变化。** 从材料探索、储藏与定居读到聚落交换、工坊、工厂和联网维护。同一时期可以并排看不同地区的做法，再根据证据判断是否发生过传播或传承。
- **用同一组问题读节点。** 「需要与做法」回答为什么改和改了什么，「生活与社会」回答效果落到谁身上，「凭什么知道」列出实物、典籍、档案、标准及证据边界。
- **沿着交接看岗位怎样分出来。** 同一件事做得多了、做得远了，就需要有人负责备料、制作、检验、运输或维修。站内用一匹布和一台机组展示今天谁交出什么、下一位怎样验收，也提供木匠学艺、接活、进厂等专题。
- **沉淀能复用的判断。** 看材料、确认尺寸、记录异常和复验结果，都可以从历史案例延伸到自己的观察与手工。站内原型与记录表供读者按需使用。

## 阅读入口

| 页面 | 可以查到什么 |
| --- | --- |
| [首页年代总览](https://yydshly.github.io/20261204_codex_project/002-craft-timeline/craft/#timeline) | 189 个年代节点。可横读各时期，也可进入专题、工艺台账和工种档案。 |
| [技艺与社会总时间线](https://yydshly.github.io/20261204_codex_project/002-craft-timeline/craft/society.html#reader) | 8 个阶段、65 个总线史料节点。按地区、技艺主线与关键词组合筛选。 |
| [时代与技艺矩阵](https://yydshly.github.io/20261204_codex_project/002-craft-timeline/craft/society.html#era-trail-matrix) | 12 条技艺主线与 8 个阶段的交叉索引。点阶段交点即可跳到对应史料。 |
| [能力档案](https://yydshly.github.io/20261204_codex_project/002-craft-timeline/craft/craft-capabilities.html)与[现代技术工](https://yydshly.github.io/20261204_codex_project/002-craft-timeline/craft/modern-trades.html) | 从史料对应关键能力，再看今天的岗位、工位和交付物。 |
| [文化档案选读](https://yydshly.github.io/20261204_codex_project/002-craft-timeline/#culture)与[天灾与治理](https://yydshly.github.io/20261204_codex_project/001-disaster-governance-timeline/#engineering-hub) | 前者与纺织、造纸和印刷专题对读，后者从公共工程与治理的角度补读营造、水利和后续维护。 |

## 本地使用

打开仓库内 [演示首页](../../docs/002-craft-timeline/craft/index.html)。静态网页和筛选可离线使用，馆藏和论文等外部史料需要联网。

在仓库根目录运行 `node docs/002-craft-timeline/craft/check-society.mjs` 校验内部锚点、总线计数、史料三栏和外链格式。更新专题史料后，运行 `python docs/002-craft-timeline/craft/tools/build_home_timeline.py` 同步首页，再用同一命令加 `--check` 复核。
