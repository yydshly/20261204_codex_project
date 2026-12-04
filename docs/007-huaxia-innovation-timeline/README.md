# 华夏文明｜创新与社会跃迁

以《华夏文明创新与社会跃迁：网页版总指挥统筹方案》为引导制作的本地静态网页。二期收录 77 条展签，覆盖从远古到当代的九个时代。每条展签附有出处，传说、约年与阶段起点在日期或编目说明中标注。

[在线时间线](https://yydshly.github.io/20261204_codex_project/007-huaxia-innovation-timeline/#timeline) · [我们的理解与关联阅读](https://yydshly.github.io/20261204_codex_project/007-huaxia-innovation-timeline/#approach) · [研究库项目索引](https://yydshly.github.io/20261204_codex_project/#project-007)

## 本地预览

在本项目目录打开终端，运行：

```powershell
python -m http.server 8874 --bind 127.0.0.1
```

在浏览器打开 http://127.0.0.1:8874/ 。页面和数据都由本地服务器读取，无需安装前端依赖。

## 更新展签

- 批量更新项目数据时，将按方案编写的各时代 JSON 数组保存至 `data/m1.json` 至 `data/m9.json`。各文件里的 `moduleId` 与时代一致，文件内和文件间的 `id` 均保持唯一。时间线按 `yearSort` 升序显示，实际展示用 `yearLabel`。
- 临时试读时，可从页首或长页快捷操作栏打开导入弹窗，并下载 `data/example.json` 作为模板。通过校验后，文件涉及的时代会替换为该次导入的展签，其余时代保留。导入内容保存在当前浏览器，可在同一弹窗恢复初始展签。
- 可在原协议字段外加 `dateNote`（日期性质）、`note`（编目说明）和 `sources`（`[{ "label": "来源名称", "url": "https://…" }]`）。没有合适引文时可将 `quote` 设为空字符串。
- 时间线筛选同时检查主领域和次领域。同组选择多个领域时，符合任一领域即可，再与关键词搜索叠加。时代分布条形图按主领域统计。
- 详情抽屉的上一节点和下一节点跟随当前搜索及筛选结果，支持键盘左右方向键和 Esc。精简视图将摘要收起，切换设置会保存在当前浏览器。

## 首屏插图

`assets/river-chronicle.webp` 由内置 ImageGen 生成后转换为 WebP。画面是策展概念插图。

生成提示词：

> Use case: historical-scene. Hero artwork for a Chinese civilization museum website. Wide horizontal composition, late dusk cinematic museum diorama inspired by Chinese ink landscape and Song handscroll composition, rendered as tactile realistic photography of a detailed installation. A deep dark teal-black river threads left to right through pale slate mist and terraced foothills; a historic stone arch bridge and compact riverside tiled architecture in the midground on the right; a delicate, distant modern rail viaduct emerges farther right in the hazy mountains, subtle and believable. Sparse warm copper lights and dark pine textures, mineral ink black and oxidized bronze palette. Left two fifths markedly darker and simpler, broad open shadow with only soft low detail, to overlay white Chinese title later. Rich mountain silhouettes and beautiful convincing atmospheric perspective on the right; balanced top and bottom for 2.6:1 browser viewport cropping from the center. Restrained elegant contemporary exhibition editorial art, sophisticated film grain and dark tone, no fantasy, no typography, no seals, no borders, no watermarks.
