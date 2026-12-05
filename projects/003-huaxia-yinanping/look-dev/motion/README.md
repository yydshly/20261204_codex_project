# 第三轮动态小样

每半秒保留一帧，文件名的末位 `0`、`5` 对应整秒和半秒。[崖山 60 帧](yashan/) · [伊州 50 帧](yizhou/) · [第三轮视频分支](https://github.com/yydshly/20261204_codex_project/tree/review/look-dev/projects/003-huaxia-yinanping/look-dev/videos)

| 小样 | 抬头 | 平视 | 低头 |
| --- | --- | --- | --- |
| 崖山，30 秒 | 10.5–12.5 秒 | 黄昏入夜，船灯次第熄灭，中间灯最后灭 | 26.5–28.5 秒 |
| 伊州，25 秒 | 8–10 秒 | 两次黄昏与夜色循环，最后一夜人物与土城一起暗下 | 21.7–23.7 秒 |

切换时先透视压低地图，再从同一个事件锚点进入平视布景；回程反向。地图按已有 015 数据投影。南宋色块的收缩以原轮廓为约束，是演示变化的转场。船队数目、吃水线、灯列和伊州风物均作舞台示意。伊州采用 800 年格局底图时，三城以唐色描边并附说明。

崖山从现有 MiniMax 源音轨截取第 1、2、4、5 镜，字幕逐句沿用原稿。伊州保留旷野风声。海浪和风声沿用上一轮合成方法；海浪底声以旁白为基准低 18 dB，有旁白时再降低。[录音与时间轴](timeline.json) · [生成素材与提示词](../images.json)

伊州的夯土画法取材于高昌故城的夯筑城墙和交河故城的生土建筑。甲胄借用故宫唐代三彩武士俑的圆护轮廓。这些资料用于造型参考。[高昌故城](https://www.xinjiang.gov.cn/xinjiang/tsxj/201111/34a7200e721e453fa7005ee6bacd4672.shtml) · [交河故城](https://www.tlf.gov.cn/tlfs/c106444/202312/942a338e214949ec9566ffdf6326663b.shtml) · [故宫三彩武士俑](https://www.dpm.org.cn/collection/ceramic/227494.html)

从仓库根目录复现。渲染依赖 Playwright、Chrome 和 ffmpeg。

```powershell
python projects/003-huaxia-yinanping/look-dev/hero/revise.py
python projects/003-huaxia-yinanping/look-dev/motion/render.py --posters --videos <审片视频目录>
python projects/003-huaxia-yinanping/look-dev/motion/verify.py --videos <审片视频目录>
```
