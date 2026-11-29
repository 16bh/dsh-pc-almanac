# 程序员老黄历（dsh-pc-almanac）

## 来源

移植自 [leizongmin/programmer-calendar](https://github.com/leizongmin/programmer-calendar)（MIT）——命令行版的程序员老黄历。原版 `calendar` 命令每天打印一页：今日运势、宜做与忌做的事、座位朝向、今日宜饮。

移植目标是 DSH 里的形态：**会话标题栏一个「老黄历」入口，点开是这天的宜忌卡片，可以往前翻、往后翻，也可以直接选日期**。

原版共 213 行 JS（算法 + 命令行输出）与一份 `define.json`，全部重写为「数据层 + Host 工具 + Client 面板」三部分，算法与取数逻辑逐条对齐原版，并做过同日对照验证。

这是每日一页的运势签，与「编程日历」类插件（当天的计算机史事件）不是同一种东西，本插件不依赖任何第三方插件。

## 交互

1. 会话标题栏右侧出现一枚黄历图标按钮（28×28 圆形、无边框，`currentColor` 线性图标，与标题栏其他图标按钮同一尺寸和 hover / focus 表现；无障碍名称与 tooltip 为「程序员老黄历」）。
2. 点击展开浮层，浮层用 `createPortal` 挂到 `document.body`，位置按入口按钮实时定位，不依赖标题栏的 DOM 结构。
3. 浮层顶部是日期条：前一天 / 日期选择 / 今天 / 后一天。下方依次是
   - 标题与日期（周末会标注「周末版」）、五颗星、运势短句、竖排「宜忌」印章；
   - 座位朝向、今日宜饮两块指标；
   - 「宜」「忌」两栏，每条带原版的原因说明。
4. 点击浮层外部或按 <kbd>Esc</kbd> 收起；浮层获得焦点时，<kbd>←</kbd> / <kbd>→</kbd> 翻日。

## 数据与实现

- **数据表**：在 `lib/define.json`（原版数据表）上**整批重写了事件池**：36 个事件，其中 10 个周末专用（原版的少儿不宜、过期梗条目全部移除，换成当前开发者的日常，含「跟产品 battle」「K歌」，「打游戏」周末日常通用；开会、设计评审、需求评审保留）；方位、工具、变量名、饮品、星期名沿用原版。
- **运势算法**：`lib/fortune.js` 逐条移植原版 `lib/calendar.js`。核心是 `random(dayseed, indexseed)`——以 `年*10000 + 月*100 + 日` 为种子做平方取模迭代，所以**同一个日期永远得到同一页**，换机器、换时间都不变。挑事件的方式也照抄原版：先复制整个池子，再按当天种子一路删到只剩「宜 + 忌」条数。
- **与原版的两处差异**：去掉了启动时联网拉 `define.json` 的副作用；`specials`（原版只在 2015/2016 生效的节日文案）保留在数据里但不生效。
- **Host 半边**：`index.js` 注册 `pc_almanac` 工具（可选 `date` 参数，返回纯文本版黄历），并提供 `GET /dsh-pc-almanac/today?date=YYYY-MM-DD` 供面板取数。两者共用 `lib/fortune.js`。
- **Client 半边**：`client.js` 是打包后的 `__ModuleLoader__` 模块，往 `conversation.session.header.utilities` 插槽里注册。面板里的黄历文案（标题、宜/忌、指标名等）随数据由 Host 下发，Client 只管版式。不 import 任何 Harness Client 包，只 `require('react')` / `require('react-dom')`；样式全部走 `--dsw-alias-*` 主题变量，不写死颜色；无障碍名称与提示文案用内置中文，不依赖 Client locale 字典。
- **文案**：面板里的固定文案（标题、宜/忌、指标名称等）随数据一起由 Host 下发，Client 只负责版式；改文案改 `lib/fortune.js`，插件在设置页里的标题与描述改 `locale/*.json`。

## 开发与打包

`client.js` 由 `client-src.jsx` 生成，不要直接改 `client.js`：

```bash
npm install          # 只装 esbuild
node scripts/build-client.mjs   # 等价于 npm run build:client
```

`build:client` 的实际行为：esbuild 把 `client-src.jsx` 打成 CJS（`react`、`react-dom`、`react/jsx-runtime` 设为 external，交给宿主运行时解析），再套上 `window.__ModuleLoader__.load({ id: "dsh-pc-almanac", factory: (require) => { ... } })` 外壳。改完源码执行一次，然后在 DSH 里重新加载插件让 Client bundle 生效。

## 与原版的差异

| 原命令行版 | 这里 |
| --- | --- |
| `calendar` 打印一页到终端 | 标题栏入口 + 浮层卡片 |
| 只看今天 | 可翻前一天 / 后一天 / 回到今天 / 直接选日期 |
| 启动时联网拉 `define.json` | 数据内置，离线可用 |
| `specials` 节日文案 | 保留数据但不生效 |

## 已知限制

- 标题栏只在已有消息的会话里渲染；新建的空白会话没有标题栏，入口没有落点，发出第一条消息后出现。
- 周末按原版规则只从 10 条周末活动中挑选；每个日期固定抽「宜+忌」共 4–8 条，所以周末池必须 ≥ 5 条、工作日常用池 ≥ 8 条。
