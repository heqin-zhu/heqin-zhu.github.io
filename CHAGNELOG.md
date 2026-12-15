---
published: false
---

# Heqin Zhu 学术主页维护记录

## Handover

[个人主页](https://heqin-zhu.github.io/) 由 GitHub Pages 发布，使用 Jekyll、Liquid 和 SCSS。[源码仓库](https://github.com/heqin-zhu/heqin-zhu.github.io) 的主分支为 `master`。站点正文以英文为主，报告的机构名可在英文后附中文。接手时先用 `git status --short --branch` 和 `git log -5 --oneline` 核对当前版本及本地改动。

**每次提交前都要更新并暂存本文件。**

1. 用 `git log --format="%cs %h %H"` 核对最近的[提交记录](#提交记录)，为上一条标为「本次」的记录补上实际提交链接。若有遗漏，按提交逐条补齐。
2. 在对应年份的列表顶部写入本次提交的日期和一句摘要。提交号暂写「本次」，下次提交前再补齐。页面分工、数据来源或发布流程变化时，同步修订 Handover。
3. 执行 `git add -- CHAGNELOG.md`，再用 `git diff --cached --stat` 和 `git diff --cached --check` 检查提交范围与格式。

### 页面分工

| 导航入口 | 源文件 | 维护内容 |
| --- | --- | --- |
| [Home](https://heqin-zhu.github.io/) | `_pages/home.md` | Biography、News、精选 Publications 和 Invited Talks。Biography 仅在首页展示，研究方法通过 `#pub-…` 定位到同页精选论文。 |
| [About](https://heqin-zhu.github.io/about/) | `_pages/about.md` | 标题下的 CV 和简历链接，以及 Educations、Work Experiences、Honors and Awards、Professional Services。 |
| [Publication List](https://heqin-zhu.github.io/publications/) | `_pages/publications.html` | 从 `_data/publications.yml` 读取完整列表，保留论文资源链接和 BibTeX 复制功能。 |

- 顶栏由 `_data/navigation.yml` 和 `_includes/masthead.html` 控制。背景和当前页样式见 `_sass/_masthead.scss`、`_sass/_navigation.scss` 和 `_sass/_variables.scss`。
- 三页共用作者侧栏。编辑 `_config.yml` 中的 `author.sidebar_text` 可使用 Markdown 链接。邮箱和社交账号也在 `author` 下配置。侧栏与 About 共用 `author.CV` 和 `author.CV_zh`，分别指向 `files/CV/ZHU_Heqin_CV.pdf` 和 `files/CV/朱河勤_简历.pdf`。
- 新闻按 `_data/news.yml` 的文件顺序显示，新条目放在顶部。Home 默认显示前 8 条（`news_limit`），点击 Earlier news 可展开其余条目。邀请报告直接在 Home 按日期倒序维护。

### 论文更新

**首页精选和完整列表分别维护。** 仅调整布局、简介、新闻或报告时，无需重新生成论文数据。论文接收或发表时，对照更新首页精选、完整列表和相关新闻，保留已有方法锚点。

1. 在 `_data/publications.bib` 中维护原始引用。保留已有的 BibTeX 键，以便继续匹配补充信息。
2. 在 `_data/publications_extra.yml` 按同一键维护 `topic`、`submission`、`url`、`links` 和 `authors_annotation`。共同贡献用 `first_author`（`#`），通讯作者用 `corresponding`（`*`）。导出时作者被截断可用 `full_author_list` 补全，引用文本可用 `bibtex` 覆盖。
3. 在装有 `bibtexparser==1.4.3` 和 `PyYAML` 的 Python 环境中，从仓库根目录运行 `python3 scripts/bib_to_yaml.py`。用 `git diff -- _data/publications.yml` 检查生成结果。手工修订写回前两处输入文件，生成结果会在下次运行时被覆盖。
4. 筛选逻辑在 `assets/js/publication-filters.js`。年份和研究方向从生成数据提取，缺少 `topic` 时归入 Other。可用 [ReTIF 组合筛选](https://heqin-zhu.github.io/publications/?q=ReTIF&year=2027&topic=molecular-interaction-and-scoring) 检查关键词、年份和研究方向能否随网址恢复。

截至 2026-12-15，完整列表含 31 篇论文和 8 个研究方向。structRFM 已发表于 Nature，ReTIF（`chang2026retif`）获 AAAI 2027 接收。LncRFM 和 LigRNA 仍保留 bioRxiv 来源，投稿状态分别为 Nature, Submitted 和 Bioinformatics, Submitted。

有两处内容待核对。ADMET-EvO 的首页徽章为 2025 年，完整列表为 2026 年。NACraft 新闻中的仓库名为 `OTeam-AI4S-AI4S/NACraft`，首页精选使用 `OTeam-AI4S/NACraft`。

### 构建和发布检查

首次准备 Ruby 环境时，按 `Gemfile.lock` 安装 Bundler 2.2.19 并运行 `bundle _2.2.19_ install`。运行 `bundle _2.2.19_ exec jekyll build --safe` 构建站点，或运行 `bash run_server.sh` 后打开[本地预览](http://127.0.0.1:4000/)。修改 `_config.yml` 后重启预览服务。

- **全站**　在桌面和手机上检查三个导航入口、当前页高亮和侧栏。确认 `/about.html` 跳至 `/about/`，旧首页书签 `#educations`、`#work-experiences`、`#honors-and-awards`、`#professional-services` 跳至 About 对应段落。
- **Home**　点击研究方法，检查同页定位、新闻展开与收起、报告链接。
- **About**　确认履历四个栏目齐全，标题下与侧栏中的中英文简历均能打开正确的 PDF。
- **Publication List**　检查组合筛选、空结果、清空与刷新，核对作者标记、论文链接和复制出的 BibTeX。
- **发布后**　核对远端 `master` 的提交号，在 [GitHub Actions](https://github.com/heqin-zhu/heqin-zhu.github.io/actions) 查看对应的 Pages 部署结果，再检查线上改动。

## 提交记录

按年份倒序列出 `master` 的提交历史，包含合并提交及合入的提交。点击短哈希可查看对应差异。

[2026](#2026) · [2025](#2025) · [2024](#2024) · [2023](#2023) · [2021](#2021)

### 2026

- 2026-12-15 **本次** 在 Home 和 Publication List 的 structRFM 条目中加入[项目主页](https://heqin-zhu-structrfm-demo.hf.space/)链接，将交接说明和历次提交摘要整理到 `CHAGNELOG.md`。
- 2026-12-15 [`e0fb859`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/e0fb8595d0348ee82e78c1fa2c3caeaa195f99ce) 为顶栏添加浅蓝灰底色和当前页下划线，改写 Biography 的合作经历，在 About 标题下加入双语简历链接。
- 2026-12-15 [`6a30343`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/6a30343aefcb1b27ec1cd1d5de3cbe0c68855e47) 将原首页拆分为 Home 和 About，导航精简为三项，保留旧版履历书签和 `/about.html` 跳转。
- 2026-12-15 [`656ae7a`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/656ae7a06cffb1fb64a364f2e480cce612c3d03e) 在作者侧栏启用 LinkedIn 个人主页链接。
- 2026-12-15 [`6488a5c`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/6488a5cc70f7bb6d8867d5fc17e35dd36d0a9f7e) 为完整论文列表加入关键词、年份和研究方向筛选，补齐论文分类，并支持分享筛选后的网址。
- 2026-12-14 [`d74c2ec`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/d74c2ec74f589ef686a523521413bae2d9ba2ae7) 将新闻移到 `_data/news.yml`，默认显示前 8 条，用 Earlier news 展开和收起更早的条目。
- 2026-12-14 [`2c0d8a3`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/2c0d8a3e7bd4ba89b54b4094db393fd658e74636) 在当时的 About 首页为 9 个研究方法添加精选论文锚点，调整跳转后的定位。
- 2026-12-14 [`07c67f4`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/07c67f48cd304d649e6a78841a326fc36e2cf643) 更新 ORCID 链接，并替换中英文简历 PDF。
- 2026-12-14 [`d9d1dd2`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/d9d1dd2a66d052f39cbacc1376cbf8bd79711159) 发布 ReTIF 获 AAAI 2027 接收的新闻，在精选论文和完整列表中同步状态与 GitHub 链接。
- 2026-11-28 [`61b266b`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/61b266bbca2400e64141485f7af4d1987ec53f72) 让侧栏简介支持 Markdown，加入邮箱和双语简历入口，更新两份 PDF。
- 2026-11-28 [`e7162c7`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/e7162c7bdbbd467053a4ca6c8877ef93165d7a05) 补充 11 月的三场邀请报告，新增 LncRFM、更新 LigRNA，并支持单独配置投稿状态和论文链接。
- 2026-11-08 [`2a45df0`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/2a45df0bb15ff4c5abaec03235f6fe5901b8c02b) 在双语简历中统一 S. Kevin Zhou 的署名，补充联合导师信息。
- 2026-11-08 [`3341d38`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/3341d38b07a439f5912b449ec27ea866aa3a5596) 将 structRFM 的 BibTeX 键改为 `zhu2026open`，将首页预印本徽章改为灰色。
- 2026-11-05 [`d2731bf`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/d2731bf0305518df41d964c36d6b6584df7ff21d) 修复侧栏和顶栏简历链接中缺少的 `CV/` 目录。
- 2026-11-05 [`7f143a0`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/7f143a0a4f81803475fffb4bbb22c6a28650a640) 更新中英文简历，恢复侧栏 CV 入口，并在顶栏和简介中提供双语简历链接。
- 2026-11-05 [`db146c1`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/db146c12ada4196f4af5a5f9b47444f5a924ec51) 在首页、论文数据和生成脚本中统一使用 S. Kevin Zhou 的署名。
- 2026-11-05 [`41bf9b7`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/41bf9b76e407e4f5747dee391cb13535f874f3dd) 将精选论文和完整列表的徽章顺序改为年份在前、期刊或会议名在后。
- 2026-11-05 [`9804093`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/98040937bea762758ea044350416b393da166580) 将 structRFM 更新为 Nature 正式发表版本，同步标题、DOI、新闻和论文数据。
- 2026-10-31 [`ed7b395`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/ed7b395b13bf467a2a3638c43deae83cf7e9e338) 将香港中文大学的博士后职称改为 Postdoc fellow，调整首页自我介绍。
- 2026-10-25 [`110acd9`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/110acd930e2d806e1850a1f2668f377c17343d6a) 将 BibTeX 源文件移至 `_data/`，支持覆盖作者全名单、标题、年份和引用，减少重新导出时的信息丢失。
- 2026-10-20 [`1bc5f6c`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/1bc5f6c9ad2a7a2d4c3d8dd1c8ef120e987158e7) 将 OFAntibody 和 OFoldNA 两篇 arXiv 预印本加入完整论文列表。
- 2026-10-17 [`08f80bd`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/08f80bd0e45605cf041a200df6c868f11ea84aea) 更新双语简历并补充 ORCID，将中文版文件改名为 `朱河勤_简历.pdf`，同步页面路径。
- 2026-10-17 [`55a7c6e`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/55a7c6e093f444b81bfa23089ea2d48485bb906d) 在侧栏和个人介绍中更新香港中文大学计算机科学与工程系博士后任职信息。
- 2026-09-28 [`8857804`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/8857804148f8b7d5537cc44c5f37e47ea9b40bd9) 在双语简历中更新 U-Bench 的 NeurIPS 会议引用，并调整英文版的博士后经历。
- 2026-09-28 [`93afdd4`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/93afdd4a1c29caba5a0bd667cd8cb26ebf18d781) 暂时隐藏即将入职的博士后信息，在侧栏显示中国科学技术大学博士身份。
- 2026-09-26 [`e0e6e64`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/e0e6e64834fe6a86f9ac78161aaec8058856256f) 更新双语简历的研究方向和代表作，加入多模态基础模型与自我改进系统。
- 2026-09-26 [`1a81c8d`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/1a81c8d68d69e11852aa0d16cc728f13e1ffdca5) 在 Professional Services 中增加 ICLR 审稿经历。
- 2026-09-26 [`3ed8e1d`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/3ed8e1df5f98b05e9bc73edf80d6002b354dc416) 将 U-Bench 更新为 NeurIPS 2026 已接收，并同步会议类型和引用。
- 2026-09-15 [`2b57649`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/2b57649a356d3a5aa9b54bbb6a8a6106839aa1db) 重写 AI for Biology 研究简介，调整五个研究方向的顺序和标题。
- 2026-09-14 [`56966e9`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/56966e93e56fe6a7e4d03707ca28a799d47df624) 在个人介绍中补充香港中文大学及计算机科学与工程系的官网链接。
- 2026-09-14 [`6931d0b`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/6931d0b4c7ed1fcf755e351d1fdd130d9264af87) 统一 arXiv 预印本的来源名称，补充对应论文网址。
- 2026-09-14 [`c8a3f83`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/c8a3f83d922f9ad7b727100bb1efe4d15b103e99) 在首页新增 Recursive Self-Improvement 分类和 ADMET-EvO，更新相关论文键与作者标注。
- 2026-09-14 [`816037e`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/816037e2dab87cc63930946aafd225367b7eb60e) 调整 Pheng Ann Heng 的个人主页链接，使链接仅覆盖姓名。
- 2026-09-14 [`43d0099`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/43d009946311c416c41f04ee4d51bac3479c5310) 精简侧栏中即将赴香港中文大学担任博士后的介绍。
- 2026-09-14 [`e652a86`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/e652a8620b2291e08a6f5634391136ff2ea4a6ae) 更新博士后入职计划和 structRFM 接收状态，补充 ReTIF、MARR 和 ADMET-EvO 的论文数据。
- 2026-08-30 [`9a77ec4`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/9a77ec47529e129ef1dbbf1a9f431cac3b66d73e) 更新并重命名 `files/CV/` 下的两份简历，同步修改首页中的文件路径。
- 2026-08-23 [`818458a`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/818458a6ddeb3fea8e07b7d3da42ede1b89f153a) 将 NACraft 的首页徽章更正为 bioRxiv 2026。
- 2026-08-21 [`b7a1d32`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/b7a1d321849633991a7ecbcc73b7d5019f4c3797) 将 NACraft 精选论文的代码链接和星标徽章指向 `OTeam-AI4S/NACraft`。
- 2026-08-21 [`5b02004`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/5b0200482e6fe9e29ec5be5a1798959c33fa447b) 发布 NACraft 新闻，在首页增加 Molecular Design 分组，并更新完整论文列表和英文简历。
- 2026-08-08 [`7dfcfdd`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/7dfcfdd456d58cae9d3fe3cfb6d0e78f43d40c7b) 暂时隐藏博士后任职介绍，改为展示中国科学技术大学博士学位。
- 2026-07-13 [`cbadef6`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/cbadef63a0cd2fac957b257e1207478b896c7993) 更新三份邀请报告幻灯片的 Google Drive 分享链接。
- 2026-06-28 [`0ee3513`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/0ee3513f65463b97858232494b3f09e3675aeb39) 将精选论文的 arXiv 徽章从红色改为白色。
- 2026-06-16 [`aa00605`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/aa00605822626c6f769a87f2af5db72ce17a22d9) 将页底访客地图从 ClustrMaps 切换为 MapMyVisitors，宽度设为 400 像素。
- 2026-06-15 [`fe870ce`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/fe870cec2b044d63f9e5da83acb7203828cf7f13) 将两场学术报告的获奖信息改用粗体突出显示。
- 2026-06-15 [`431ccd2`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/431ccd279d835144a60bbd1ae4df091400c49f66) 补充邀请报告的日期、地点、幻灯片和获奖情况，为奖项增加中文说明，并更新双语简历。
- 2026-06-11 [`9a08126`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/9a0812680ac8b19face0449b05b8bd2cb4c18905) 将导航和精选论文区通往完整列表的链接统一命名为 Publication List。
- 2026-06-11 [`0f15412`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/0f15412fe47dde5bb29e2ae5f43297e7dd966721) 将顶栏 Homepage 的锚点从 `#about-me` 改为 `#about`。
- 2026-06-11 [`1aeff8f`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/1aeff8fa080a18b4642a973befb7f5ddbe22d135) 将头像地址改为站点根路径，修复子页面的头像显示。
- 2026-06-11 [`c093a04`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/c093a04f47cb80ff7b31958e6d5da771c1865313) 用 JavaScript 识别站外链接并在新标签页打开。
- 2026-06-11 [`d554a8d`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/d554a8d5040318e330756e581e5fc65217f2eb4f) 从 BibTeX 源文件保留原始引用，在完整论文列表中加入复制按钮。
- 2026-06-11 [`e1cba3d`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/e1cba3d11d40cc1913ffaee75bfa65937a29a320) 将精选论文和完整列表分设导航入口，统一 bioRxiv 链接字段及其显示方式。
- 2026-06-11 [`74d90db`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/74d90db8298bc8e125bbf7a0627503e01af9ff57) 移除全站统一的新标签页设置，使站内链接在当前页打开。
- 2026-06-11 [`97247a8`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/97247a89591064104392aac1ed23c6bf7ec3b87e) 补充论文和预印本链接，取消按作者首尾位置自动标注共同贡献与通讯作者。
- 2026-06-11 [`76b8ed1`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/76b8ed11059cff477e624fcb203492ea42fb56f2) 将论文列表模板从 Markdown 改为 HTML，避免 Kramdown 转义页面内容。
- 2026-06-11 [`3dbbd49`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/3dbbd49991b932d3effeec492d97c5821b4426c4) 修复子页面加载样式、脚本和站点图标时的相对路径问题。
- 2026-06-11 [`4fc6936`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/4fc69364c73dce02f9c9b7427af1f343cbbd543a) 新建 `/publications/` 完整论文页，加入 BibTeX 转 YAML 脚本、补充数据和导航入口。
- 2026-06-11 [`370358c`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/370358c83d32e5b9797f3402d27b80e66f7d7607) 更新中科院院长奖的新闻和奖项名称，调整分子设计与药物发现的研究介绍。
- 2026-06-03 [`3362bf9`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/3362bf9027970839e3171c8fae409e052f6ffb75) 统一奖项、教学、志愿服务与邀请报告的日期格式，移除日期斜体。
- 2026-06-03 [`3e1487a`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/3e1487a4e22d14ae3685ecaffcd24a10a5d7475d) 将站点描述精简为 AI biology，并在侧栏更新香港中文大学博士后信息。
- 2026-06-02 [`e071fa0`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/e071fa07e621e0a882b2ee6197b3137efd43c86d) 添加 NC-Bench 海报和论文区下载入口，更新中文简历。
- 2026-05-30 [`7e78ee9`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/7e78ee9852a5293a1e14bcc2a48cefc51d14ee9e) 更新个人介绍、单位及研究方向，将简历和海报分别整理到 `files/CV/` 和 `files/poster/`。
- 2026-05-30 [`4b1c9ff`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/4b1c9ffd223e5d3e66a7980c30df034fc2894b0b) 新增 NeurIPS 审稿经历，统一期刊与会议审稿条目的简称格式。
- 2026-04-14 [`7a016ee`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/7a016ee1407a4afe7fbf853c3abf63fe8ea22f29) 调整 arXiv 徽章在论文条目中的位置，统一共同贡献和通讯作者的标记说明。
- 2026-04-14 [`3173b6f`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/3173b6f5e36ee0e3e1ae8bdda8c157a54c63ecf7) 精简站点描述，为 UOD 和 You Only Learn Once 补充 arXiv 徽章。
- 2026-04-14 [`c683770`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/c6837708403a7a35ba744ce9e27f515ac7611dd1) 隐藏较早的新闻和部分论文，改用论文标题链接原文，保留代码等资源入口。
- 2026-04-11 [`f39845a`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/f39845adf254dbe3ba40ba1fa4aeb7e24e4a81d0) 修复 Medical Image Analysis 论文标题的 Markdown 加粗格式。
- 2026-03-22 [`1501228`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/1501228bd09e30936f38643d9523c0f35d317bd9) 加粗精选论文标题，更新硕士专业名称和双语简历。
- 2026-03-22 [`5e6fec2`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/5e6fec210530550ffc31f74e1e89070fc1eabc79) 重排首页导航与论文资源链接，将教学和志愿经历归入 Professional Services。
- 2026-03-21 [`00b8303`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/00b8303ca659c5f1039a352ab197064f11ca9a4c) 修正工作经历锚点的大小写，在首页求职说明的注释前补上空行。
- 2026-03-21 [`2a2777d`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/2a2777d0f4d1052a3593b56b75b054ca57b7b177) 暂时隐藏简历入口，更新个人简介，在导航中加入教育、工作经历和邀请报告。
- 2026-03-11 [`d44444b`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/d44444b67e2e95e884176a96071b8c43d1778c3e) 修复优秀毕业生新闻中的空格实体，调整获奖条目的强调样式和措辞。
- 2026-03-11 [`a543f97`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/a543f979db624da13c56b51312f1f5a840447963) 在新闻、荣誉和双语简历中补充中国科大与安徽省优秀毕业生荣誉。
- 2026-01-28 [`cb49e4c`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/cb49e4c1a50f39abdec7263824f65b54cfbee778) 将 NC-Bench 和 NCfold 更新为 ICLR 2026 已接收，同步新闻和双语简历。
- 2026-01-19 [`a4ef1ef`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/a4ef1efca523c2835c8ddb33ce0fa0b5e0fb4aa6) 用 RenderCV 重新制作英文简历，并为 IRESeek 补充正式期刊信息和论文链接。

### 2025

- 2025-12-31 [`32e9e14`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/32e9e14c88e178647d8b6daeaef3206752e549fc) 按报告标题、时间与主办方重排邀请报告，将求职起始时间更新为 2026 年 7 月。
- 2025-12-21 [`0a96634`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/0a96634501ffe9a4e93c85519c83f1e4267f0630) 更新双语简历和导师联系方式，将 IRESeek 标为 In Press，并补充报告与助教经历。
- 2025-12-11 [`d15968a`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/d15968a01ff10d6d3e93a0d8d6b0fe8c139daabe) 将新闻和经历中的年月分隔符从点改为短横线，在两份简历中更新 NC-Bench 和 NCfold 的论文题名。
- 2025-12-08 [`2330582`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/2330582d2172e56cc4aac24f929672f2c5891c20) 更新中英文简历中 NC-Bench 和 IRESeek 的状态及资源链接。
- 2025-12-08 [`e6464ec`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/e6464ece17329674bd686c466dd9f8c5809527cd) 清理两套停用的头像、站点图标和清单文件。
- 2025-11-10 [`a80a3dd`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/a80a3dd7a6f9fe0a360715458ca95155cfa38fe5) 改写研究方向，澄清奖项说明，同步调整英文简历中的国家奖学金描述。
- 2025-10-23 [`9c27d6b`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/9c27d6b92b1bd73552d51fd905593956ad8c98a3) 重命名中文简历并更新首页链接，在两份简历中细化研究方向与导师信息。
- 2025-10-16 [`a5f7208`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/a5f720830ea3a299489191f3a3c92bab21060efb) 为 Hua Xia Talent Program 添加背景高亮，更新中英文简历。
- 2025-10-16 [`5cc6192`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/5cc61921ff56c1aee72a165068d70117be1d49a1) 加入国家奖学金、邀请报告和第二份 BPfold 海报，同步更新简历。
- 2025-10-04 [`edf51d8`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/edf51d8d5b93feeff0da20f4aeb4653176f5e697) 在论文标题末尾显式换行，将作者列表放在下一行。
- 2025-10-04 [`ecf6603`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/ecf660301101328554c04061cd88d190e00c3f3c) 用空行分隔论文标题与作者信息，调整多篇论文的排版。
- 2025-10-04 [`15efe62`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/15efe6277669982ff6ab4887a7beef6f82c7988e) 用徽章统一展示论文年份、发表来源和投稿状态，补充 BPfold 预印本链接。
- 2025-09-29 [`9e676f0`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/9e676f086ec179c0b63db3878b9784e726d50e1b) 增加 RNA 非经典碱基对预测论文，更新 structRFM、IRESeek 的审稿进展和双语简历。
- 2025-09-12 [`5ce0423`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/5ce0423915e7266fe0dc3a376cec0cdde4908a04) 精简双语简历中的研究项目介绍，更新论文引用与审稿状态。
- 2025-09-05 [`52ff6df`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/52ff6dfd4a72ba190047bb56482e5add8ca0e044) 修正简历中的拼写错误，补充 C++、Git 和 Vim 等技能。
- 2025-09-05 [`5bd9234`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/5bd9234de8fcb6ca3693ce9b211468dad8f53e37) 在双语简历中调整 Nature Portfolio 的写法，更新中文版的论文信息。
- 2025-08-31 [`de2b96e`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/de2b96e604588d5b5f77f5fd476b0c326370f6d7) 更新微信二维码和首页联系方式，同步简历中的论文在审状态。
- 2025-08-27 [`230d6eb`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/230d6ebd849406c71a5eb4a47d1ab3b034a8f8cb) 在中英文简历中补充 IRESeek、领域适应和小样本学习等研究内容。
- 2025-08-20 [`91538f5`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/91538f5999d3dc211819f8793bfab0a0faff5a10) 在英文简历中增加指向最新版 CV 的链接。
- 2025-08-20 [`dc21596`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/dc2159638d3606f90bdb6d81f78d9f2d462faeb7) 在中文简历中补充博士研究生身份和最新版简历入口。
- 2025-08-20 [`45b141b`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/45b141b927ea5f0c77c7bb74ada88d000803eeb0) 重写双语简历中的研究概述，突出 structRFM、BPfold 和代表性论文。
- 2025-08-18 [`46b67b5`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/46b67b525d0c8dacf2493448e59f5d22b3527ee1) 完善双语简历中的研究成果和导师介绍，更新中文简历文件名及首页入口。
- 2025-08-14 [`d9c9214`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/d9c9214b9423fb184b917b2cff670fcd3be93b01) 修正 MICCAI 2024 两篇论文接收新闻中的主谓一致问题。
- 2025-08-13 [`e802404`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/e802404df798f57849a59e6ba14bd5e19ac8bf71) 在新闻中加粗期刊和会议名称。
- 2025-08-13 [`19aa8c2`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/19aa8c2ae6efb32736dea892c42879adcf220eba) 在导航中加入 CV，调整 Publications 的位置，并整理新闻中的论文链接。
- 2025-08-13 [`6986205`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/6986205fb02b4e18ccec9d1f5a81de6a471b8e05) 增加 structRFM 和 BPfold 相关动态，调整导航及教学、志愿服务经历。
- 2025-08-08 [`87d74d4`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/87d74d45b95ef3c75e76c6bdea678c21ad15e2c7) 在首页加入 structRFM 预印本和代码链接，更新研究简介与双语简历。
- 2025-07-23 [`cb2b6fa`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/cb2b6faa69e30510364e10d1cf477cdffad90226) 将 Google Scholar 引用抓取的触发条件设为发布 Release 或推送版本标签。
- 2025-07-23 [`bbbf56b`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/bbbf56b5a5d42c563300196edf29128dc929bc23) 更新双语简历中的论文作者和投稿状态，重命名中文简历并调整首页链接。
- 2025-07-11 [`ef0022c`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/ef0022c468aad96099619296203475d7fe57d5ae) 关闭页面构建时触发的 Google Scholar 抓取，调整 BPfold 发表新闻的链接。
- 2025-07-11 [`f5e470f`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/f5e470fe9e12b52b1dea4fb2b4b053fa6548e955) 替换中英文简历 PDF，保留原有文件名和链接。
- 2025-07-11 [`5636af6`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/5636af668544f9d001bfe6cafabcd62f0f25864e) 更新英文简历，将 UOD 的提前接收说明从作者行移至论文标题行。
- 2025-07-04 [`4e67d66`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/4e67d66f97bf807c9d84afe70d2fdbf47084bb6b) 将中国科学院大学和计算技术研究所的两条硕士教育经历合并为一条。
- 2025-07-04 [`4c1674b`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/4c1674b354234274b83dbee021388800c3f18408) 在首页发布博士后和研究岗位求职信息，附上中英文简历。
- 2025-07-02 [`fd108d8`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/fd108d84908d28ee026a60bb58d06e4796a5d484) 将 BPfold 的精选论文标签改为 Nat. Commun. 2025，更新两份简历文件。
- 2025-07-02 [`bc26a26`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/bc26a26b6ecdc0f985935a4f054b0b9d2b4b019f) 发布 BPfold 在 Nature Communications 上线的新闻，更新论文链接和简历中的卷号、文章编号。
- 2025-06-25 [`e805ed5`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/e805ed5cc38178829b04b6f7c63b13a52bb27a99) 在中英文简历中补充 IRESeek 的作者，将论文状态由准备中改为已投稿。
- 2025-06-18 [`2512108`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/2512108ce9f9d4f6b7c2f92ce6ad143dc9c025fc) 在双语简历中扩展 RNA 序列理解、功能预测和药物发现的研究介绍。
- 2025-06-08 [`27b1681`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/27b16819b85e2b553aa1feef6d6bd3c1e360d5b8) 为 BPfold 海报的图 4 和图 7 补齐坐标轴标签。
- 2025-06-04 [`28b48d0`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/28b48d025998686a622d4726c07a037b114f96f6) 整理中英文简历中的论文编号、硕士教育经历和学位论文信息。
- 2025-06-02 [`9259876`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/9259876d9b0d551672438617eb318b4865d62971) 上传 BPfold 海报，统一 UOD 海报的文件名并更新下载链接。
- 2025-05-30 [`8ca60a7`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/8ca60a7e73a6eb19d261ec28c1d153e47d94e679) 更新计算生物学研究简介、中英文简历和 UOD 海报。
- 2025-05-14 [`830b34b`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/830b34bc9b76c6ae825494bbe7be1567d4ce52f4) 停用 Google Scholar 引用抓取的每日定时任务。
- 2025-05-13 [`d155ac2`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/d155ac223d50d985502ec6c173be5d632aab65c5) 替换站点图标、移动设备图标和应用清单，整理旧版头像资源。
- 2025-05-10 [`7518bd5`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/7518bd52d2120d20cadfd57d23974607dfddccda) 更新 MICCAI 2023 的 UOD 海报，精简精选论文区的作者标记说明。
- 2025-04-30 [`caf0098`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/caf0098201ad0e275affb7f358ced872124b0769) 新增中文简历 PDF，在首页并列提供中文和英文简历入口。
- 2025-03-24 [`aaea34b`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/aaea34bd81c8877c07ffb9312e07eebe30f2be5a) 调整英文简历 PDF 内部链接的跳转目标。
- 2025-03-24 [`ed07eea`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/ed07eead109d10ec718deae5954b603d32100b78) 重写 AI for Science 与计算生物学研究介绍，补充医学影像研究经历并同步英文简历。
- 2025-03-13 [`e16405c`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/e16405c24f5354f110698d87c9663c9b02586cdd) 将博士在读经历的结束时间统一写为 present。
- 2025-03-13 [`94f6490`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/94f6490fb138343b4bc95abc7a2cccddfda8f4d0) 修正 Teaching & Volunteer Experiences 的标题拼写，展开助教职务的英文缩写。
- 2025-03-13 [`00d9707`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/00d97076d572ced684324c7df3c065b427887202) 恢复小屏幕上的 CV 图标，并重新排列 GitHub、CV、ORCID 和 Google Scholar。
- 2025-03-13 [`794a1f0`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/794a1f033d1e83ae6cf4a016921daef0939cca3c) 暂时隐藏小屏幕上的 CV 入口。
- 2025-03-13 [`315d6f4`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/315d6f42972d164278099b1c6c10cfc9438ee49e) 将小屏幕上的 CV 入口简化为图标。
- 2025-03-13 [`212b268`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/212b2681c43fc7eeeeee22ccbbc3ba4ca5201ce2) 调整移动端的个人资料链接，修正 Biomedical Engineering 的拼写。
- 2025-03-13 [`e386e3e`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/e386e3e3563b8f82cc158198a8e5e9c57d43e4e6) 修正英文简历中的论文栏目名称。
- 2025-03-13 [`1275cdd`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/1275cdde45ab232a7e105a32c3c2189f1f888ac7) 调整 CV 图标，统一奖项、教学和志愿服务经历的时间格式。
- 2025-03-13 [`37b2137`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/37b21378cc66b5fd21484391c8063715056648ff) 加入新版英文简历和侧栏入口，调整导航、个人经历与论文展示。
- 2025-03-10 [`aaacbe0`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/aaacbe05be4bb1787a5a37721d2740c4d25ef51f) 将论文署名标记统一为 `#` 表示共同贡献、`*` 表示通讯作者。
- 2025-03-03 [`31093c3`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/31093c34d2183da2e7f7aafb7b973182385df2f2) 将当时的论文署名标记改为 `*` 表示共同贡献、`#` 表示通讯作者。
- 2025-03-01 [`bb3d4b2`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/bb3d4b2d6ec2b538703d2b47f2b5cb03ec850823) 将 About Me 改为 About，同步修正移除表情符号后的导航锚点。
- 2025-03-01 [`07877da`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/07877da310660c66ec7bb4c348560c026d785e4f) 将简介标题调整为 About Me，使用 HTML 注释保存各节原有图标。
- 2025-03-01 [`4f6a3fd`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/4f6a3fdfdbaf1ed6b41a01af8c2c0c4144bd8634) 修正 RNA 研究简介中的语法，改写结构和功能描述。
- 2025-03-01 [`1b0fd67`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/1b0fd67209556907e5084070c702d912848a6f54) 将 Biography 标题改为 About，调整原始标题的注释写法。
- 2025-03-01 [`db87f2a`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/db87f2a87a21283231f73ec01af456ebba2a42c8) 移除各节标题中的表情符号，重写 RNA 计算生物学研究方向并整理论文分类。
- 2025-02-14 [`034ecf3`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/034ecf39f156576cc8cbf2eaf5550702fd1c96b9) 修正论文接收新闻的英文措辞、作者标记说明和实习单位名称。
- 2025-01-14 [`98cfb7c`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/98cfb7cc4b8b8dc74ec40329fa5c2e6e02cb5818) 修正站点描述和作者简介中中国科学技术大学英文名称的拼写。

### 2024

- 2024-12-16 [`6bedafc`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/6bedafc177ae554202e0e311635ece7674459d28) 调整桌面和移动端侧栏中 Google Scholar 的位置，更新维基百科用户页链接格式。
- 2024-12-16 [`cd88321`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/cd883214de54a29f7c0da570c181c397a90057ad) 移除 ResearchGate 入口，修正 GitHub 的大小写和期刊审稿小标题的斜体。
- 2024-12-10 [`951c1d0`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/951c1d0e048c8fdfae8cefd5ecaa661bba669f26) 修正 Journal Reviewers 中 Journal 的拼写。
- 2024-12-09 [`27bd3ca`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/27bd3cab3d9bc75585041de8628af2b03b4c7b26) 为多篇合作论文补充共同贡献作者标记。
- 2024-12-02 [`1525ae8`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/1525ae86cf965523275ea5c1edd84f41f3bf98d1) 更换作者照片及不同尺寸的浏览器和移动端图标。
- 2024-11-30 [`856f891`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/856f891986507dff23c907d821782194c73203eb) 增加 BPfold 发布新闻，更新精选论文、资源链接和教育经历。
- 2024-11-30 [`b5d6622`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/b5d66221b5d6e1f95cfd86cdf38031bd898b2a9c) 为论文补充 GitHub 仓库链接和星标数徽章，调整访客地图宽度。
- 2024-11-25 [`15f7a8d`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/15f7a8d5e6e55468a16e03ae752db79a4c24b56d) 润色站点描述与研究方向，修正论文链接排版和博士学位写法。
- 2024-11-22 [`ed81ef1`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/ed81ef132a6cf39020851f61753c19fadfb87f0b) 统一小样本学习、解剖标志点检测和自监督学习等论文分组标题的大小写。
- 2024-11-21 [`06be15f`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/06be15fe91a754f88b5c3dc61eaeba28afafdc50) 更新个人简介中的导师链接，移除示例内容并启用 ClustrMaps 脚本。
- 2024-11-21 [`cddea19`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/cddea19a6c02f9d6ed90c35010a337c9aed3134d) 在 README 中加入主页网址和标题，删除访客地图下方多余的字符。
- 2024-11-21 [`6a04e51`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/6a04e5197f335295bed5e12948f53a965acdb786) 将手写 HTML 主页迁移到 Jekyll，加入页面模板、作者侧栏、导航、样式和引用统计工作流。
- 2024-03-31 [`02077c7`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/02077c749b002da44c2d81e8dd22902b99797c68) 将研究介绍更新为计算生物学与医学影像分析，突出 RNA 结构建模。
- 2024-02-24 [`bc192d3`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/bc192d33d607bf7e055ca339cc38d2102f047564) 合并两条主页修改分支，保留隐藏 CV 入口的改动，并引入 UOD 海报、引用和新版简介。
- 2024-02-24 [`af30e99`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/af30e993a4d811e7a22b37f266967c7f0038b786) 暂时隐藏首页的 CV 下载链接。
- 2024-01-04 [`40046e1`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/40046e1eb34004bf359c75124a473b709b2e18e9) 将个人简介中熊鹏教授的英文姓名顺序更正为 Peng Xiong。
- 2024-01-04 [`d0f7786`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/d0f7786984878be09e4f73a1542819a9e6190da7) 更新博士阶段个人简介，将 UOD 的预印本引用替换为会议引用，并补充 TCSVT 审稿经历。

### 2023

- 2023-09-10 [`e9e7b2e`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/e9e7b2e5137f69dadc1718914e32719fb975a432) 上传 MICCAI 2023 的 UOD 海报，按会议和年份重命名 UOD 与 YOLO 的 BibTeX 文件。
- 2023-07-25 [`9b05cf5`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/9b05cf5893965107c9c1ae530a91c537f6e86aa1) 将头像、UOD 和 YOLO 图片改为 WebP 格式，更新首页引用。
- 2023-07-15 [`fcbc1d6`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/fcbc1d6ab1c3007ad91a0143e9c5526fd477255b) 将 UOD 引用中的作者姓名改为 BibTeX 的姓在前格式 `Zhou, S. Kevin`。
- 2023-07-14 [`f9c2acd`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/f9c2acd7e2499b9625a3e1c5869134a597ac601b) 优化个人照片、UOD 和 YOLO 论文配图，整理旧版图片。
- 2023-07-12 [`d0ba747`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/d0ba7473a59595c3ba5976f48227dc2f92bd3a2d) 将 ClustrMaps 访客地图宽度固定为 300 像素。
- 2023-07-12 [`78a9c56`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/78a9c569195623cd42ef89d396ee40eee27fa082) 改用 ClustrMaps CDN 脚本，调整访客地图所在的表格布局。
- 2023-07-12 [`1d00734`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/1d00734dc345c6f2c3f58e7e937c4ee09a3e95a6) 移除 `index.html` 末尾的多余空行。
- 2023-07-12 [`272d546`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/272d546d977c8fc487edb1f9b8c06071e6f2591f) 更换个人照片，给浏览器标题加上中文姓名，更新 YOLO 结果图。
- 2023-07-10 [`d5b6acb`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/d5b6acb3944601d1c09ceb34ef3401a78a7a8c3a) 添加大写文件名的 `YOLO.png` 论文配图。
- 2023-07-10 [`69376f4`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/69376f4c022cc8e32dedd25eeec2ec611a729be5) 加入 MICCAI 2023 的 UOD 论文、配图和 BibTeX，更新个人简介与 YOLO 引用。
- 2023-03-26 [`f72ab9e`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/f72ab9e9e812b15074a16174100e6b50db5b7a4b) 在主页增加学术活动栏目，记录 MICCAI 2023 审稿经历。

### 2021

- 2021-12-06 [`57bd6a9`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/57bd6a9d4a3f77a4141490ee1b660cc16d25108f) 将实习经历中的腾讯 JARVIS Lab 地址改为可点击的 HTML 链接。
- 2021-12-05 [`3bf22df`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/3bf22df9e9ca4fd1007e41e6dfe78135649769c7) 更新简历 PDF 和下载入口，补充腾讯 JARVIS Lab 实习的起止日期。
- 2021-10-23 [`1e003cc`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/1e003cc3a8a045735ee02e9b4658db6f6b7ec964) 修正中国科学院计算技术研究所英文名称中 Technology 的拼写。
- 2021-10-13 [`4803622`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/4803622296d515dd6235237dcf6612ef9fee8b6b) 将实习经历改为列表，调整 ClustrMaps 访客地图的表格布局。
- 2021-10-13 [`a401e05`](https://github.com/heqin-zhu/heqin-zhu.github.io/commit/a401e052bb92652d6206d2dd309a04e3022363e2) 建立首版静态学术主页，加入个人简介、头像、简历、论文配图、BibTeX 和样式表。
