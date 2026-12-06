# 华夏意难平 · 全史地图导览

全史入口为 `docs/003-huaxia-yinanping/yinanping/tour.html`。页面复用 003 原滚动导览的固定地图、讲解卡、底部年代条和 015 SVG 底图。主线从先秦走到当代，分九个时代、34 个主题。每一站先从图上读出变化，再演一个代表故事，最后回到地图说明人受到的影响和下一站要观察的变化。滚动切换地图和讲解，也可从目录跳到任一主题。

序章列出九个时代的转折和代表人物经历，点选一行即可进入该时代。连续播放沿 34 篇代表故事推进。每篇故事在主线都有唯一归属。主题目录和地图地点进入故事支线，读者可以查看原有分镜和全文，再回到刚才的地图主线。尾声保留纪念地与四条跨时代的主题回看路线。完整讲述稿见 [地图主线讲述稿](guide-script.md)。

探索版可以滚动浏览，也可以点底部「播放讲解」自动推进。每个主题先提出一个能从地图和人物经历里回答的问题，随后的前情交代谁遇到了什么难题。代表场面接着演这个人的选择，结尾交代事情的结果。面板同步标出本镜范围。主线和故事支线均使用同 015 的 MiniMax 中文音色。字幕、地图切换和路线动作读取音轨时间。纸本播放器 `tour-paper.html?mode=stories` 和宋辽金元 MiniMax 样板 `tour-song.html` 仍可独立访问。

地图读取 015 疆域分镜。年份、锚点和概述取自 `data/tour/`，道路和人物队形是示意。远行使用逐段展开的路线和移动剪影，守城使用围圈，隔绝使用断线，退守沿用原有地图色块变化。民国和当代的部分路线使用通用剪影。

## 资料及验收

- `series-themes.mjs` 用篇目 ID 固定各时代线索的起点。移动线索时先核对该时代的篇目次序。
- `spine-script.mjs` 是地图主线的讲述稿数据，含 015 底图、代表场面、地图回扣和段间过渡。运行 `node projects/003-huaxia-yinanping/overview/verify-spine.mjs --write-guide` 校验并生成读稿。
- `spine-storytelling.mjs` 维护序章、时代、主题问题和结局的口语讲稿。`spine-context.mjs` 记录每个主题的时间、区域和故事支线背景。镜头按故事中已有的坐标取景，尽量在同一画面保留路线两端。人物、物件和路线的配置在 `spine-visuals.mjs`。主线音轨位于 `overview/spine-voice/`。重新合成时，在制作命令后添加 `--spine`，再运行 `verify-spine.mjs` 核对背景旁白和画面对齐。
- `overview/catalog.json` 来自故事库中的标题、人物、证据类别、原声和寻迹资料。252 篇独立故事都有当时的处境、经过、结局和后续记忆，摘编依据记录在同一目录的索引里。正文或地图数据更新后，运行 `node projects/003-huaxia-yinanping/overview/prepare-series.mjs` 刷新索引。
- 《商周换了天下》的主线和独立故事共用 `overview/bigan-episode.mjs` 的分镜。地图将殷墟与丰镐并列，标明牧野的区域约位，另用今址说明卫辉的北魏吊文及北宋重刻。篇末随周室东迁转入伍子胥。
- 《伍子胥》在七幕中保留周、晋、齐、楚、吴、越的底图标识。旁白讲到的列国在开场加强显示，正文沿同一张底图推近吴越。角落的小图同时提供今天的地理位置和近景下的列国方位。MiniMax 音轨逐幕之间留 310 毫秒。「时代总图」默认显示史事，可切换到传说与文学。
- 伊州独立故事的样板分镜在 `overview/yizhou-episode.mjs`，复用已核对的 MiniMax 录音片段。地图按补给、受阻、使者入朝区分线色，路线均为走向示意，刺史任职及追赠来自已有故事资料。
- 完整故事录音在 `overview/episode-voice/`，制作命令添加 `--episodes`，校验命令使用 `verify-series-audio.mjs --episodes`。只有全部旁白均到齐的故事进完整配音清单，可以使用 `--episodes --cached-only` 复用已经合成的 MiniMax 片段。页面将暂未合成的镜头标为配音待补，原有场面的旁白仍可播放。
- 逐篇更新时，用 `--episodes --story <篇目 ID>` 更新独立故事，用 `--spine --chapter <时代 ID>` 更新主线所属时代。文稿和时长符合要求的旧镜头会复用原录音。
- 运行 `node projects/003-huaxia-yinanping/overview/verify-series.mjs` 核对 252 篇覆盖、时代线索、分镜底图和派生索引。
- 运行 `node projects/003-huaxia-yinanping/overview/verify-series-audio.mjs` 核对音轨、实际录音时长、字幕与声音覆盖。音轨与配音清单在 `overview/voice/`。改稿后用 `python projects/003-huaxia-yinanping/overview/build_series_audio.py --provider minimax --env-file <现有配置> --cache <缓存目录> --batch 6` 合成。批次使用 MiniMax 的停顿标记，再按测得的音频组装字幕时间。旁白和可选原声从现有导览与故事资料派生。[MiniMax 合成接口](https://platform.minimax.io/docs/api-reference/speech-t2a-http)
