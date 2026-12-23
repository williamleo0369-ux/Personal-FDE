# William Lee 李俊 · AI 数字化转型与 FDE

[中文作品集](https://williamleo0369-ux.github.io/Personal-FDE/?lang=zh) · [English portfolio](https://williamleo0369-ux.github.io/Personal-FDE/?lang=en) · [企业 AI 转型评估](https://williamleo0369-ux.github.io/Personal-FDE/?lang=zh#assess) · [AI assessment](https://williamleo0369-ux.github.io/Personal-FDE/?lang=en#assess)

> 让承担改变的人，也成为改变的受益者。

如果销售报价更快，交付团队却花了更多时间纠错，企业究竟省下了什么？我从这样的业务交接入手，追踪成本、责任和决策权如何变化，再判断哪些环节适合用 AI，哪些用固定规则就能解决。

**企业经营者**可以从[交互评估](https://williamleo0369-ux.github.io/Personal-FDE/?lang=zh#assess)开始。用 3 步、9 个问题梳理业务影响、数据条件和团队意愿，查看优先建议、实施阻力及停止条件。判断规则可以展开查看，答案只在浏览器内处理。

**FDE 团队**可以直接查看案例。每页分别说明现有实现或活动记录、拟议部署设计、验证方法和证据来源。原型、模拟场景和团队活动数据均有标注，不能据此推算企业收益。

## 案例导航 · Case studies

| 中文 | English | 关注点 · Focus |
| --- | --- | --- |
| [小红书内容运营](https://williamleo0369-ux.github.io/Personal-FDE/editorial.html?lang=zh) | [Editorial workflow](https://williamleo0369-ux.github.io/Personal-FDE/editorial.html?lang=en) | 素材采集、选题与编辑交接<br>Feishu workflow and editorial handoffs |
| [LingoRole 跨语言通话](https://williamleo0369-ux.github.io/Personal-FDE/lingorole.html?lang=zh) | [LingoRole](https://williamleo0369-ux.github.io/Personal-FDE/lingorole.html?lang=en) | 通话转写、翻译与答复审核<br>Transcription, translation and human review |
| [健康报告信息整理](https://williamleo0369-ux.github.io/Personal-FDE/reports.html?lang=zh) | [Health reports](https://williamleo0369-ux.github.io/Personal-FDE/reports.html?lang=en) | 合成数据演示与字段复核设计<br>Synthetic examples and field verification |
| [FlowPilot 工作流键盘](https://williamleo0369-ux.github.io/Personal-FDE/flowpilot.html?lang=zh) | [FlowPilot](https://williamleo0369-ux.github.io/Personal-FDE/flowpilot.html?lang=en) | 实体按键与桌面操作映射<br>Physical controls for desktop actions |
| [MOSS 桌面语音助手](https://williamleo0369-ux.github.io/Personal-FDE/moss.html?lang=zh) | [MOSS](https://williamleo0369-ux.github.io/Personal-FDE/moss.html?lang=en) | 语音指令原型与操作边界<br>Voice commands and fallback controls |
| [量化投研看板](https://williamleo0369-ux.github.io/Personal-FDE/research.html?lang=zh) | [Research dashboard](https://williamleo0369-ux.github.io/Personal-FDE/research.html?lang=en) | 行情展示与研究信息核对<br>Market data and research checks |
| [Smart Renovation 装修工作室](https://williamleo0369-ux.github.io/Personal-FDE/renovation.html?lang=zh) | [Smart Renovation](https://williamleo0369-ux.github.io/Personal-FDE/renovation.html?lang=en) | 空间预览与设计约束<br>Room previews and design constraints |
| [大型会议协作](https://williamleo0369-ux.github.io/Personal-FDE/operations.html?lang=zh) | [Conference operations](https://williamleo0369-ux.github.io/Personal-FDE/operations.html?lang=en) | 团队活动记录与变更通知试点设想<br>Event archive and a proposed change-notification pilot |

## AI transformation & forward deployed engineering

If sales sends quotes faster but delivery teams spend more time correcting them, what did the business actually save? I follow work across teams to understand who benefits, who absorbs the extra effort and where human judgment matters.

Start with the [interactive assessment](https://williamleo0369-ux.github.io/Personal-FDE/?lang=en#assess) to weigh workflow changes, data preparation, rule-based automation and a limited AI pilot. The nine questions run locally in the browser. You can inspect the rules and use the results to discuss priorities. The tool does not forecast ROI.

Each case separates the work documented so far from proposed deployment safeguards and evaluation plans. The health report example uses synthetic data. The conference case documents a team event and explores a possible future pilot.

## 本地预览 · Local preview

在仓库根目录运行以下命令，无需安装前端依赖。  
Run from the repository root. No frontend build or package installation is required.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

打开 [localhost:8000](http://127.0.0.1:8000/) 即可切换中英文。外部项目、原始视频和来源链接需要联网。  
Open the local link to switch languages. External demos and source links require an internet connection.

## 维护与发布 · Publishing

- `index.html`、`portfolio.js`、`cases.js` · 首页、交互和项目档案 / Homepage, interactions and project archive
- `assessment.js` · 评估问题与判断规则 / Assessment questions and rules
- `detail.js`、各案例 `.html` · 独立案例页及双语导航 / Case pages and language navigation
- `portfolio.css`、`v4.css`、`motion.js`、`assets/` · 样式、动效和素材 / Styles, motion and assets

开发分支为 `main`。GitHub Pages 从 `gh-pages` 分支的根目录发布。确认变更后，可在本仓库中将发布分支快进到最新版本。  
Development lives on `main`. GitHub Pages serves the root of `gh-pages`. After reviewing changes, fast-forward the publishing branch from this repository.

```sh
git fetch origin
git push origin refs/remotes/origin/main:refs/heads/gh-pages
```

[查看部署记录 · Deployment history](https://github.com/williamleo0369-ux/Personal-FDE/actions)
