# 地图导览 · 样板审片

三个样板依次为崖山、林觉民和佘家守墓。可在地图导览页点击「播放导览」进入样板播放，暂停后可以拖动进度或切回浏览。章节下的其余场景采用相同的夜色舆图样式。

## 地图与图像来源

- 远景政权、海岸和河流沿用 015 的年例与矢量。画幅边缘的陆地填充采用 Natural Earth 的简化矢量，避免裁切边缘像海岸线。近景海岸采用同源 [Natural Earth 1:10m Land v5.1.1](https://www.naturalearthdata.com/downloads/10m-physical-vectors/10m-land/)，按经纬度裁取东亚区域并简化为浏览器矢量。其许可为 [公有领域](https://www.naturalearthdata.com/about/terms-of-use/)。
- 自然岸线使用现代地理作定位。近景常规缩放下限为约 50 公里。上海仓库使用原场景所给的苏州河与公共租界示意，可放大到城市尺度。
- 九层剪影、两张地图质感、三张物证底纹和三张水墨遮罩由 ImageGen 生成。[图像登记](../../../docs/003-huaxia-yinanping/yinanping/data/tour/tour-images.json)保留完整提示词。
- 中文字体为 [Noto Serif SC](https://github.com/google/fonts/tree/main/ofl/notoserifsc) 和 [Noto Sans SC](https://github.com/google/fonts/tree/main/ofl/notosanssc)，以 OFL 授权本地分发页面用到的字形子集。

## 时间轴和审片

使用 MiniMax 的 Mandarin Radio Host 音色。每个段落取自场景旁白或现有章节背景，原声调用故事库的原句。静态录音按测量时长记录字幕。背景风声由低通粉红噪声合成，并在念白时再降低。每条样板开篇读所在时代的三行背景，片头 2 秒、剪影 3 秒、片尾 3 秒。渲染同一个网页，按时间轴截图并用 ffmpeg 混合声音。

从仓库根目录运行：

```powershell
python projects/003-huaxia-yinanping/tour-tools/build_audio.py --env-file <已有的MiniMax配置> --cache <缓存目录>
node projects/003-huaxia-yinanping/tour-tools/build_timeline.mjs
node docs/003-huaxia-yinanping/yinanping/verify-tour-production.mjs
python projects/003-huaxia-yinanping/tour-tools/render.py --output <输出目录> --format vertical
```

视频脚本也支持 `--format horizontal`。所需工具为 Python、NumPy、Playwright、Chrome、ffmpeg 和 Node。视频只提交到 `review/pilot-3`。

## 待审事项

- 015 武昌分镜的现有日期精确到 1911 年 10 月。林觉民的刻度按已有分镜显示到月份，跨度用故事原句「五个多月」。
- 原稿中「伊州、北庭、安西多次派出使者」、福州旧宅婚礼地点两处仍沿用现有旁白。史料核对意见留给审片阶段决定措辞。
- iPad 实机播放和 Claude 导演验收由项目负责人安排。
