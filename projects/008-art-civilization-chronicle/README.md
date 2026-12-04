# 008 · 艺术、思想与发现

这是开源项目研究库自建的中外艺术与文明子项目。长卷用 12 个时期、1000 个节点，把史前器物、诗书礼乐、地方戏、科学仪器、现代影视和数字创作放在同一条年代线上。每到一项，追问它回应了什么生活问题，后来谁接续、怎样改写或采用，以及什么改变可以从实物、文献和机构记录中查证。

[打开年代长卷](https://yydshly.github.io/20261204_codex_project/008-art-civilization-chronicle/#timeline) · [专题追读](https://yydshly.github.io/20261204_codex_project/008-art-civilization-chronicle/#guides) · [项目索引](https://yydshly.github.io/20261204_codex_project/#project-008)

## 我们的理解

- **文明经由具体的人传下去。** 徐光启与利玛窦合译的《几何原本》，经过续译和合刻才有了新的使用场合。从明末译者读到晚清同文馆的教习，就能看到一本书成为课程需要哪些条件。[《几何原本》怎样进入同文馆](https://yydshly.github.io/20261204_codex_project/008-art-civilization-chronicle/#transmission-elements-in-chinese-classrooms)
- **表达变化和公共行动都值得追踪。** 一幅画能给孤独或哀悼一种可分享的形式。漫画刊登、读者响应与义展档案又可以连出一条具体行动的线索。[《三毛流浪记》与三毛义展](https://yydshly.github.io/20261204_codex_project/008-art-civilization-chronicle/#work-61)
- **出处决定能说到哪一步。** 展签区分可查的行动、可查的传播和对作品的阐释。口传传统同时标注可确认的记录时点和较早起源的证据边界。跨文化对读用同一个问题比较经验，传承线索则追踪有记录的接续。[证据与读法](https://yydshly.github.io/20261204_codex_project/008-art-civilization-chronicle/#approach)

## 网页入口与关联阅读

| 入口 | 可以查到什么 |
| --- | --- |
| [年代长卷](https://yydshly.github.io/20261204_codex_project/008-art-civilization-chronicle/#timeline) | 可顺年代阅读，也可按作品、人物、地区、门类或议题检索。展开节点可看纪年、接续方式、出处和证据边界。 |
| [经典作品选读](https://yydshly.github.io/20261204_codex_project/008-art-civilization-chronicle/#classics) · [只看有图的条目](https://yydshly.github.io/20261204_codex_project/008-art-civilization-chronicle/?view=images#timeline) | 138 项经典选读、174 个有图节点。配图附馆藏或摄影署名、出处与许可。 |
| [传递线索](https://yydshly.github.io/20261204_codex_project/008-art-civilization-chronicle/#transmission) · [跨文化对读](https://yydshly.github.io/20261204_codex_project/008-art-civilization-chronicle/#pairs) | 75 条人物、作品与思想的传递线索，以及 10 组围绕哀悼、迁徙、手艺等问题的对读。 |
| [技艺研究室](https://yydshly.github.io/20261204_codex_project/002-craft-timeline/craft/#timeline) · [华夏纪事](https://yydshly.github.io/20261204_codex_project/005-huaxia-chronicle/#reading-paths) | 接读器物的制作与分工，把中国节点放回同时期的社会背景。 |
| [思想经纬](https://yydshly.github.io/20261204_codex_project/006-sixiang-timeline/#timeline) · [华夏文明创新与社会跃迁](https://yydshly.github.io/20261204_codex_project/007-huaxia-innovation-timeline/#insights) | 从思想与原典接读争论，比较技术、制度与教育如何改变公共生活。 |

## 源码与发布

[源码](./source/)包含基础目录、分批考据记录、专题索引、图版许可清单及静态生成器。[网页产物](../../docs/008-art-civilization-chronicle/)由 GitHub Pages 从 `main` 的 `/docs` 发布。网页及图像目录可以离线浏览，移动网页时，将 `index.html` 和 `assets/` 一同保留。

在仓库根目录运行以下命令即可重建并预览。

```sh
python -m pip install Pillow
python projects/008-art-civilization-chronicle/source/build_art_site.py --output docs/008-art-civilization-chronicle --research-home ../
python projects/008-art-civilization-chronicle/source/serve_art_site.py --directory docs
```

本地预览路径为 `http://127.0.0.1:52361/008-art-civilization-chronicle/`。已有作品链接以节点 ID 定位。修改资料时保留既有标题对应的 ID，并同步核对专题双向链接。图片使用各条图注所列许可或公有领域状态。
