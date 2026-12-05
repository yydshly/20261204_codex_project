# 地图小剧场 · 主视觉定格

[审看页](index.html)列出第三轮的修订稿，右上角的 i 展开本图依据。JPEG 成图位于 `proofs/`，OpenRaster 分层源文件位于 `sources/`。第二轮送审稿继续保存在这两个目录。

第三轮定稿以暖宣纸序章、墨青崖山与青灰伊州为底。序章收紧取景，点径减半，数字聚合只用于重叠点和图幅边缘合计。崖山船身、吃水、反光与雾使用两条视频同款画法。伊州切换夯土城墙与唐代皮影。近现代角色重新出稿。[本轮分镜及取材](../motion/README.md)

| 定格 | 甲版 | 乙版 | 其他 |
| --- | --- | --- | --- |
| 三千年的人 | 暖宣纸 | 青墨 | — |
| 崖山 · 夜 | 靛蓝 | 墨青 | iPad 横屏 |
| 伊州 · 守望 | 暖棕 | 青灰 | — |
| 彩色皮影 | 宋代和近现代各六个角色 | — | — |

竖屏为 1080×1920，崖山横屏为 1366×1024。分层源文件可在支持 OpenRaster 的软件中打开，从下到上是准确层、画面层、舞台层、文字层。平视定格的画面层完全覆盖地图，单独隐藏其上图层即可回看准确层。

## 本图依据

- 序章人物和点位来自现有 252 篇导览记录。32 个停靠故事用皮影，其余 220 篇用朱砂点，数字表示该点所包含的故事数。5 篇图幅外故事计入两侧边缘。密集区用细线把人物连回事件锚点。皮影两套服饰在全景是舞台符号。[逐篇落点](prologue-placement.json)
- 崖山采用剧本的事件锚点和 015 已接入的 Natural Earth 岸线。画面中的山体、船只数量、绳索排列和灯都是舞台示意。字幕为第 4 镜的首句。
- 伊州采用已有剧本锚点，土城、戈壁、远处山形和人物为舞台示意。“失联十余年”沿用场景调度用词。
- 山体、山地画面、船阵、城墙、皮影和纸墨来自 ImageGen。真实地理轮廓由代码投影。序章丢弃生成图的岸线位置，只取笔触与纸纹；近景用生成画面作布景。[图像、提示词和参考图](../images.json)

## 复现与验收

在仓库根目录运行。合成依赖本地 Node、Python、Pillow、NumPy、fontTools 和 Brotli，字体取自 003 现有资产。

```powershell
python projects/003-huaxia-yinanping/look-dev/hero/compose.py
python projects/003-huaxia-yinanping/look-dev/hero/revise.py
python projects/003-huaxia-yinanping/look-dev/motion/render.py --posters
python projects/003-huaxia-yinanping/look-dev/hero/verify.py
```

上一轮的两条动态小样位于 [review/look-dev 分支](https://github.com/yydshly/20261204_codex_project/tree/review/look-dev)，用于回看旧版。
