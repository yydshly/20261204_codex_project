# GitHub 开源项目研究库

这里收录我在 GitHub 上遇到的值得深入研究的开源项目。每项研究记录它解决的问题、值得借鉴的设计，以及我实际跑通的功能。点击项目名称可查看上游仓库、研究笔记、复现步骤和配图。

## 项目索引

| 编号 | 项目研究 | 一句话摘要 | 进度 | Web 演示 |
| --- | --- | --- | --- | --- |
| — | 待收录首个项目 | — | — | — |

## 收录新项目

1. 从 `001` 起按收录顺序分配三位编号。目录使用 `projects/编号-项目名/`，项目名采用小写英文和连字符，例如 `projects/001-project-name/`。编号一经分配就保留，方便长期引用。
2. 复制[研究模板](./projects/_template/)，填写上游仓库、研究版本、许可、研究发现和复现步骤。把截图、示意图放在该项目的 `assets/`，配上替代文字和说明。
3. 按编号升序更新索引。项目名称链接到研究页，摘要写清项目的用途或值得研究的机制。演示可访问后，再填入 Web 链接。

## Web 演示

本仓库预留了 `docs/` 作为 GitHub Pages 发布目录。每个演示使用对应研究项目的编号和目录名，例如将静态产物放在 `docs/001-project-name/`，并让 `index.html` 位于该目录的第一层。

首个演示就绪后，在仓库的 **Settings → Pages** 选择 **Deploy from a branch**，发布源选 `main` 的 `/docs`。默认地址格式为 `https://yydshly.github.io/20261204_codex_project/<编号-项目名>/`。构建时使用该站点子路径作为资源基址，或使用能从演示目录正确解析的相对路径。[GitHub Pages 发布源配置](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
