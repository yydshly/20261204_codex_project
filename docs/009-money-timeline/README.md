# 钱的来路 · 中外货币史

从早期计价到当代数字支付的中外货币史。用浏览器打开本目录的 `index.html` 即可阅读。时间线、图像和史料索引均可离线使用，查阅外部原文时需要联网。

研究库子项目 009。[在线时间线](https://yydshly.github.io/20261204_codex_project/009-money-timeline/#timeline) · [我们的理解与关联阅读](https://yydshly.github.io/20261204_codex_project/009-money-timeline/#approach) · [研究库索引](https://yydshly.github.io/20261204_codex_project/#project-009)

沿一条纵向时间线读完七个阶段，共 142 个中外节点。每期横幅交代上期留下的问题，并提示信任、货币形态与流通范围。每期一张主图，从实物或形态示意出发，用箭头连接用途、变革缘由及普通人的用钱变化。每条路径可展开「中外对照与出处」，全量形态和变革记录可独立展开。「发行、管理、防伪与流通」图解可查看实物与交接。九组同期换币对照记录商家和居民的反应、缺钱或拒收的原因、后来如何调整，并附新旧币交接、找零、逾期兑换和旧钞处置的细节。案例注明数据范围和史料缺口。

近代篇可展开银钱短缺时的纸票、白银从过秤到按枚收付、钱庄票号与银行、战时的地方货币。现代篇提供五个日期入口，串起现金换版、国际兑金安排的终结、银行存款与电子支付。1929 年大萧条节点连到各地不同的换币原因。100 元贷款演示还说明跨行结算、资本和利率如何约束银行放贷。汇款流程图带有转账退回分支，跨境汇款专题可查同一采价窗口的两份历史报价。桌面左侧年代目录和手机吸顶菜单可直达各阶段和专题。最早的证据是约公元前 7500 年的近东泥筹。资料整理至 2026 年 12 月 3 日。

## 内容维护

七期全景图数据在 `data-money-diagram-*.js`，可用 `#landscape-阶段ID` 直达。完整资料在 `data-money-landscape-*.js`，对应 `#landscape-阶段ID-forms` 和 `#landscape-阶段ID-changes`。实物与交接图解可通过 `#circulation-阶段ID` 直达。可用键盘方向键或点击切换四个环节，沿流程箭头读取交接步骤，或用同一张馆藏图查看不同位置。图解内容和照片标注坐标在 `data-circulation.js`。

七个时期各有一张 AI 情景复原图，放在 `assets/scenes/`。图注、动作步骤及史料跳转在 `data-money-scenes.js`。从相应的全景图可跳到 `#scene-阶段ID`。生图提示词见该素材目录的 `README.md`。

实物图放入 `assets/exhibits/`，在 `data-exhibits.js` 加一项。通常用事件 ID 作键，填写 `kind: "real"`、`file`、`caption`、`alt`、`credit`、`url`，需要单独标授权时填写 `license` 与 `licenseLabel`。同一事件有多件展品时可以另起键，用 `event` 指向事件 ID。时间线会显示缩略图，展开后可看大图和出处。全景图中指向该键的 `exhibit` 会自动使用实物图。一张卡展示一组实物时，`exhibits` 中的图片齐备后才替换组合示意。全景图的 SVG 轮廓在 `data-money-shapes.js`。

`data-china.js` 与 `data-world.js` 保存各地历史节点、显示日期、排序年份与来源。带 `origin: true` 的节点放在「铸币以前」。时期链接为 `#origins` 和 `#era-1` 至 `#era-6`，事件链接为 `#event-节点ID`，旧的 `#read-…` 链接也可定位。`app.js` 保存阶段提要、配对和专题插入位置。`data-circulation.js` 保存各阶段发行、管理、防伪和流通的史例与出处，可用 `#circulation-阶段ID` 打开。`data-exchanges.js` 保存换币对照、各案例的原始出处和对应的时间线插入节点。给换币链接加 `-reaction` 可直达市场反应和后续调整，加 `-followup` 可直达收款、逾期与处置，如 `#exchange-renminbi-euro-reaction` 和 `#exchange-renminbi-euro-followup`。`research.js` 保存专题解读及数据口径。`transfer.js` 保存汇款流程图的三个中外对照与逐步出处，跨境专题注明历史报价与条件性到账估算。`data-exhibits.js` 保存实物照片的图注、来源与许可。首页钱币图为 AI 生成的形制示意，100 元贷款演示使用示例金额。
