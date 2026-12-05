# 宋辽金元 · 整段样板

[宋辽金元配音样板](../../../../docs/003-huaxia-yinanping/yinanping/tour-song.html)可逐单元浏览、选择五条线索，或从当前画面播放 5 分 33 秒的 MiniMax 配音导览。完成的故事逐步留在图上，甲层的「读全文」通往原条目。意难平首页的「地图导览」进入全史滚动导览。

- [旁白稿](narration.md) · [逐秒审片帧](frames/) · [皮影素材总图](stage-sheet.jpg)
- [审片视频](https://github.com/yydshly/20261204_codex_project/tree/review/overview/projects/003-huaxia-yinanping/overview/song-r1)

## 依据和口径

- 六个时代开篇底图按 015 的分镜顺序推进。岸线、山脊位置、河流和政权面取自 015 与它接入的地理资料。画面只在陆地叠空白纸纹，纸纹本身没有海岸线。人物、布景、道具、阵形及船数为舞台示意。
- 按题单逐篇保留层级，实数为甲 4、乙 10、丙 16。由于甲乙故事隔开了部分丙层，同一线索中的连续丙层尽量按 2–3 篇成组，独立位置的丙层单讲，以保留题单次序。狄青在第一线索，毕昇在第二线索，切换时会从 1053 年回到约 1041 年。
- 时代开篇展示的是 015 年例。第五线索依指令使用大都年例，其地图年份为 1300，文天祥等故事仍标各自的记录年份。
- 《心史》按署名表述；梁祝与窦娥按方志或剧本加以区分。李清照的场面用了风尘和落书，崖山的场面用了船阵、浪、取水中断和涟漪。保留原条目能支持的画面。
- 甲层一字未改，各故事的时长预算优先于统一语速，较密的句子因此会适度加快。段落开篇和线索开场的长音由本项目合成，纸声与环境声也由代码生成。
- 当前会话没有随指令收到三张参考图文件，构图按文字与仓库已通过的主视觉、宋代皮影稿执行。

## 复现

命令从仓库根目录运行。旁白生成使用同一套 MiniMax 配置。美术图谱、三张新画格的提示词与文件索引已登记。[图像登记](../../look-dev/images.json)

```powershell
node projects/003-huaxia-yinanping/overview/song-r1/prepare.mjs
python projects/003-huaxia-yinanping/overview/song-r1/build_audio.py --env-file <已有的MiniMax配置> --cache <缓存>
python projects/003-huaxia-yinanping/overview/song-r1/render.py --video <审片视频路径>
node projects/003-huaxia-yinanping/overview/song-r1/verify.mjs
```
