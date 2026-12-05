# 中国疆域变迁

《华夏纪事》的历史地理子项目 015。把不同时期的地图、城市、河流与文献对在同一地理范围里，阅读政权的并立、接收、划界和实际控制的变化。项目的核心问题和网页互链见[在线导读](../../015-huaxia-geography/index.html)和[研究库索引](../../index.html#project-015)。

## 阅读入口

- [疆域时间线](index.html)可沿六幕浏览 31 个主线节点和 77 张主线快照。图例说明线、点和色块的含义，地图下方标明需要辨认的年例与范围。完整出处可展开查看。
- [一城看两千年](index.html#city/beijing/1300)收录 12 座城市。选择某年可同时查看城名、归属、角色和对应年图。
- [五代十国 923 年图](index.html#chapter/five-dynasties-923)对照四月与旧历岁末。由[同年军政地点](../transitions/rulers.html#map-923)回看接管前后的处境和行动。
- 点击页首「语音导览」可逐段播放。声音由导览文稿经 MiniMax 中文语音合成生成，静态 MP3 与字幕、分镜一起加载。「查看全文」可单独阅读文稿。历史生成工具也可用 Piper 本地合成临时版本。
- [地图出处与再使用条件](territory-data.md)说明底图、古代疆域轮廓、现代参考线与转换脚本。历史地图和当年各地管辖情况应按页面所标材料理解。
- [定稿说明](../../015-huaxia-geography/index.html#updates)汇总主线衔接、周边标注和边界分镜的更新。
- [水系专题](water.html)沿主要流域和运河节点读地理条件。[华夏对抗史](../conflicts/index.html#theme/handover)补充实际易手和地方接管。[华夏意难平](../yinanping/index.html#emotion-map)从事件位置转向当事人和今天的纪念地。

## 维护与校验

在仓库根目录运行 `node docs/003-huaxia-yinanping/geography/verify-territory.cjs`。也可在本目录运行 `node verify-territory.cjs`。校验器按网页顺序在 Node 中加载脚本，检查章节与分镜的 ID、年代、经纬度、章节引用，以及音频清单和文件是否一一对应。

`territory-events.js` 与各时期数据文件登记史事及地图说明。经纬度依 WGS84 顺序写经度、纬度，标明年例与事件所在日期。更新图层应对照 [地图资料说明](territory-data.md) 中相应的数据与转换脚本。

音频清单 `territory-guide-audio.js` 对接 `guide-audio/` 下发布用 MP3。更新导览稿件时，应同步声音、时长和分镜对应关系。当前 90 段音频均有本地文件，旧的 Piper 临时文件已由发布用音频替换。可使用本地静态服务或线上页面测试分段播放和进度拖动。

从仓库根目录运行 `node docs/003-huaxia-yinanping/transitions/verify.js` 核对兴衰页面调用的疆域年图和相对链接。
