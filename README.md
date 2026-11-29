# 程序员老黄历 · dsh-pc-almanac

把 [leizongmin/programmer-calendar](https://github.com/leizongmin/programmer-calendar)（命令行版程序员老黄历）做成 DeepSeek Harness 插件。

会话标题栏多一枚黄历图标，点开就是当天的运势卡片；同一天重启、换机器，结论都一样。

![浮层黄历](assets/screenshot-1.png)

## 安装

```bash
dsh plugin add github:16bh/dsh-pc-almanac
```

装好后重启 DSH（或在设置里重新加载插件），会话标题栏右侧就会出现黄历图标。

## 能做什么

- **会话标题栏入口**：28×28 圆形图标，与标题栏其他图标同尺寸同手感，悬停提示「程序员老黄历」。
- **浮层黄历**：五星运势 + 一句运势点评、座位朝向、今日宜饮，以及带原因说明的「宜」「忌」两栏。
- **随便翻**：前一天 / 后一天 / 回到今天，也能直接选任意日期；<kbd>←</kbd> <kbd>→</kbd> 翻日，<kbd>Esc</kbd> 收起。
- **`pc_almanac` 工具**：直接问「今天黄历怎么说」，模型会调工具把那一页读出来；也可以指定日期。

![入口在会话标题栏，浮层在右上角展开](assets/screenshot-2.png)

> 截图是在本机按插件自身的 CSS 与图标渲染的静态预览。

## 用法

- 点标题栏的黄历图标展开；点面板外面、按 <kbd>Esc</kbd> 收起。
- 面板顶部是日期条：前一天、日期选择器、今天、后一天。
- 对话里说「今天黄历怎么说」「2026-11-29 的宜忌」，模型会调用 `pc_almanac`。

## 规则

- 运势由日期推算：种子是 `年*10000 + 月*100 + 日`，走原版那套平方取模迭代，**同一天的结论固定**，不能靠刷新改签。
- 每天抽「宜」「忌」各 2–4 条；周末只从周末池里抽。
- 座位朝向、今日宜饮、星级同样由日期决定。

## 和命令行版的区别

| 原命令行版 | 这个插件 |
| --- | --- |
| 终端打印一页 | 标题栏入口 + 浮层卡片 |
| 只能看今天 | 可翻日、可选任意日期 |
| 启动时联网拉数据 | 数据内置，离线可用 |

## 内容池

事件池在 [`lib/define.json`](lib/define.json)，和代码分离，改完重启即生效：

- `activities`：每条 `{ "name": ..., "good": ..., "bad": ... }`，`good`/`bad` 是它被抽进「宜」或「忌」时显示的理由。带 `"weekend": true` 的只在周六周日启用。
- `directions`（朝向）、`drinks`（饮品）、`tools`/`varNames`（`%t` `%v` 占位符的取值）、`weeks`（星期名）。
- 名称里可以写 `%t`、`%v`、`%l`，会按当天种子替换成环境名、变量名、30–276 的行数。
- 每周最多需要 8 条，所以周末池至少 5 条、工作日池至少 8 条。

当前的池子已换成本世代开发者的日常（写单元测试、改依赖版本、跟产品 battle、打游戏、K歌……），原版里过时和少儿不宜的条目都已移除。

## 开发

```bash
npm install
node scripts/build-client.mjs   # 由 client-src.jsx 生成 client.js
```

- `index.js` — Host 半边：注册 `pc_almanac` 工具，并提供 `GET /dsh-pc-almanac/today?date=YYYY-MM-DD` 给面板取数。
- `client-src.jsx` — Client 半边源码，注册到 `conversation.session.header.utilities` 插槽。
- `client.js` — 打包产物，不要手改。
- `lib/fortune.js` — 运势算法与文案；`lib/define.json` — 数据池。

细节见 [docs/DETAIL.md](docs/DETAIL.md)。

## 许可

本仓库代码以 [MIT](LICENSE) 发布。

运势算法、数据结构与原版文案来自 [leizongmin/programmer-calendar](https://github.com/leizongmin/programmer-calendar)（MIT），完整许可文本见 [`lib/upstream-LICENSE`](lib/upstream-LICENSE)。
