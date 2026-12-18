# Simple Portal UI

一套零依赖的后台管理门户 UI 库：设计 Token、11 组组件、181 个线性图标、31 张插画、7 种纯 SVG 图表、34 个页面模板、3 个官方框架绑定（Vue 3 / React / Svelte 5）、1 个 AntV G2 + GSAP 高级图表示例，以及 480 个桥接到本套设计系统的交互效果。全部以原生 HTML、CSS 和 JavaScript 为基准实现，采用 MIT 许可开源。

A dependency-free admin portal UI kit — design tokens, 11 component groups, an icon and illustration set, SVG charts, 34 page templates, Vue 3 / React / Svelte 5 bindings, an AntV G2 + GSAP showcase and 480 bridged interactive effects, written in plain HTML, CSS and vanilla JavaScript. Released under the MIT License.

[![License: MIT](https://img.shields.io/badge/license-MIT-1e5eff)](LICENSE)
[![Dependencies: 0](https://img.shields.io/badge/runtime%20dependencies-0-06a561)](#设计原则)
[![Components](https://img.shields.io/badge/components-11%20groups-333752)](#组件库)
[![Frameworks](https://img.shields.io/badge/bindings-Vue%203%20%C2%B7%20React%20%C2%B7%20Svelte%205-7b4dff)](#多框架支持--framework-bindings)
[![Effects](https://img.shields.io/badge/effects-480%20interactive-19c2ff)](#效果库--effects-lab)
[![Pages](https://img.shields.io/badge/pages-34-06a561)](#页面模板)
[![Version](https://img.shields.io/badge/version-1.0.0-333752)](package.json)

- 在线文档：https://xiaodaiyang.github.io/simple-portal-ui/docs/index.html
- 原生示例：https://xiaodaiyang.github.io/simple-portal-ui/pages/dashboard.html
- 效果库画廊：https://xiaodaiyang.github.io/simple-portal-ui/examples/effects-lab/dist/index.html
- G2 + GSAP 示例：https://xiaodaiyang.github.io/simple-portal-ui/examples/g2-gsap/dist/index.html
- 仓库地址：https://github.com/xiaodaiyang/simple-portal-ui

---

## 目录

- [界面预览](#界面预览)
- [概述](#概述)
- [功能总览](#功能总览)
- [设计原则](#设计原则)
- [设计 Token](#设计-token)
- [组件库](#组件库)
- [图表](#图表)
- [多框架支持 · Framework bindings](#多框架支持--framework-bindings)
- [效果库 · Effects Lab](#效果库--effects-lab)
- [页面模板](#页面模板)
- [JavaScript 行为](#javascript-行为)
- [目录结构](#目录结构)
- [快速开始](#快速开始)
- [浏览器支持与可访问性](#浏览器支持与可访问性)
- [构建与部署](#构建与部署)
- [质量验证](#质量验证)
- [参与贡献](#参与贡献)
- [许可与署名](#许可与署名)

---

## 界面预览

![Simple Portal UI — Dashboard](assets/screenshots/dashboard.png)

| 数据分析看板 | 报表中心 |
| --- | --- |
| ![Analytics dashboard](assets/screenshots/analytics.png) | ![Reports](assets/screenshots/reports.png) |
| 商品管理 | 收件箱会话 |
| ![Products](assets/screenshots/products.png) | ![Inbox](assets/screenshots/inbox.png) |
| 定价方案 | 登录页 |
| ![Pricing](assets/screenshots/pricing.png) | ![Sign in](assets/screenshots/login.png) |
| UI 卡片 | 设计 Token 与色板 |
| ![UI Cards](assets/screenshots/ui-cards.png) | ![Design tokens](assets/screenshots/tokens.png) |
| 图标库 | 导航布局变体 |
| ![Icons](assets/screenshots/icons.png) | ![Navigation variations](assets/screenshots/variations.png) |
| 组件文档 | 移动端适配 |
| ![Component documentation](assets/screenshots/components.png) | ![Mobile layout](assets/screenshots/mobile.png) |

框架绑定示例（React / Vue 3 / Svelte 5 运行同一套订单工作台，支持筛选、排序、分页、增删改查与 Toast 反馈）：

| React 18 / 19 | Vue 3 | Svelte 5 |
| --- | --- | --- |
| ![React example](assets/screenshots/react-example.png) | ![Vue example](assets/screenshots/vue-example.png) | ![Svelte example](assets/screenshots/svelte-example.png) |

高级图表与动效示例（AntV G2 5 图表 + GSAP 3 动效，示例应用 `examples/g2-gsap`）：

![AntV G2 + GSAP showcase](assets/screenshots/g2-gsap.png)

效果库 Effects Lab（480 个可交互 UI 效果，来自 Lucian UX/UI Prompt，已桥接到本套设计 Token 与明暗主题）：

![Effects Lab](assets/screenshots/effects-lab.png)

---

## 概述

Simple Portal UI 将一套现代后台设计系统（Modernize 风格）完整重写为可阅读、可复用、可二次开发的 UI 库，并在其上扩展了多框架绑定、双图表方案与 480 个交互效果库。它不依赖任何框架、构建工具或第三方运行时，适合以下场景：

- 学习后台设计系统如何从设计 Token 逐层落到组件、页面与交互
- 作为内部管理系统、原型或静态站点的样式与页面基础
- 作为设计稿还原的参考实现，对照 Figma 中的结构、尺寸与配色
- 通过官方 Vue 3、React、Svelte 5 绑定，在主流前端框架中直接复用同一套设计系统与交互组件
- 通过 Effects Lab 与 AntV G2 + GSAP 示例，快速获取高质量的微交互、动效与图表实现

文档站的内容与 Figma 文件的六个分区一一对应：Components、Colors、Typography、Icons & Illustrations、Designed Pages、Design Variations；此外增加了 Frameworks 与 Effects 两个扩展分区。

## 功能总览

| 模块 | 数量 / 能力 | 入口 |
| --- | --- | --- |
| 设计 Token | 6 套色板 × 8 阶、12 级字号体系、间距 / 圆角 / 阴影 / 动效 / 层级 Token、内置暗色主题 | [docs/colors.html](docs/colors.html) · [docs/typography.html](docs/typography.html) |
| 原生组件库 | 11 组组件：按钮、表单、下拉、选择、导航、反馈、表格、弹窗、选择器、数据展示、布局；全部交互由 `data-spui-*` 驱动 | [docs/components.html](docs/components.html) |
| 图标与插画 | 181 个 24×24 线性图标（11 个分类）+ 31 张 140×140 扁平插画，原创矢量、构建时内联 | [docs/icons.html](docs/icons.html) |
| 内置图表 | 零依赖 SVG 图表运行时：折线 / 面积、柱状、环形、漏斗、点阵地图、Sparkline，6 类 7 型 | [pages/reports.html](pages/reports.html) |
| 高级图表示例 | AntV G2 5.4 图表 + GSAP 3.15 动效：Tooltip、图例筛选、刷选、morphing、时间线、计数器、ScrollTrigger | [examples/g2-gsap](examples/g2-gsap) |
| 页面模板 | 34 个静态页面：4 套 Dashboard、2 个导航变体、10 个电商页、4 个内容页、3 个设置/定价页、5 个认证页、4 个空状态、2 个组件展示页 | [页面模板](#页面模板) |
| 多框架绑定 | Vue 3、React、Svelte 5 三个官方包，各 20 个类型化组件 + Toast API + 代码示例应用 | [docs/frameworks.html](docs/frameworks.html) |
| 交互效果库 | 480 个效果 × 27 分类 × 3 集合，Token 桥接 + 明暗主题同步 + iframe 隔离画廊 + 一键复制 | [docs/effects.html](docs/effects.html) |
| 文档站 | Introduction、Getting Started、Colors、Typography、Icons、Components、Frameworks、Effects、Variations 共 9 页 | [docs/index.html](docs/index.html) |
| 工具链 | 零依赖 Node 构建脚本：CSS 拼接、图标 ESM 运行时、43 个 HTML 页面生成、静态站服务器、上游同步脚本 | [tools/](tools) |

## 设计原则

| 原则 | 说明 |
| --- | --- |
| Token 驱动 | 颜色、字号、间距、圆角、阴影与动效均定义为 CSS 自定义属性，组件只引用语义变量 |
| 零运行时依赖 | 不使用 UI 框架、图标字体、CSS 框架或图表库；图标与插画在构建时内联为 SVG |
| 声明式交互 | 下拉、弹窗、标签页、手风琴、分页、图表切换等行为通过 `data-spui-*` 属性挂载，业务代码无需手写事件绑定 |
| 一套设计系统、多种运行时 | Vue 3、React、Svelte 5 绑定共享同一份 `@simple-portal-ui/core` 样式、Token 与图标，API 按各框架习惯封装 |
| 语义化与可访问性 | 语义标签、`aria-*` 属性、可见焦点环、键盘操作（`Esc` 关闭浮层、方向键切换标签、焦点陷阱）与 `prefers-reduced-motion` 降级 |
| 可读性优先 | 源码按功能拆分为小模块，命名统一为 `spui-` 前缀 + BEM 风格，便于逐行阅读 |

---

## 设计 Token

全部 Token 定义在 `src/css/01-tokens.css`，完整色板与字号示例见文档站 [Colors](docs/colors.html) 与 [Typography](docs/typography.html)。

### 颜色

六套色板，每套 8 阶（100 为最深，30 为最浅），全部以 `--spui-<palette>-<step>` 暴露：

| 色板 | Token | 100 | 90 | 80 | 70 | 60 | 50 | 40 | 30 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| General | `--spui-general-*` | `#131523` | `#333752` | `#5A607F` | `#7E84A3` | `#A1A7C4` | `#D7DBEC` | `#E6E9F4` | `#F5F6FA` |
| Primary | `--spui-primary-*` | `#1E5EFF` | `#336DFF` | `#4F81FF` | `#608DFF` | `#89ABFF` | `#B6CBFF` | `#D9E4FF` | `#ECF2FF` |
| Secondary | `--spui-secondary-*` | `#1E5EFF` | `#336DFF` | `#4F81FF` | `#608DFF` | `#89ABFF` | `#B6CBFF` | `#D9E4FF` | `#ECF2FF` |
| Red | `--spui-red-*` | `#F0142F` | `#F12B43` | `#F34359` | `#F45A6D` | `#F8919D` | `#FAB3BC` | `#FCD5D9` | `#FDE7EA` |
| Green | `--spui-green-*` | `#06A561` | `#1FD286` | `#25E191` | `#48E9A5` | `#74EFB9` | `#95F6CC` | `#C4F8E2` | `#DAF9EC` |
| Yellow | `--spui-yellow-*` | `#F99600` | `#FFC700` | `#FFD613` | `#FFE45F` | `#FFE582` | `#FFECA3` | `#FFF4C9` | `#FFF9E1` |

### 语义色与主题变量

组件只使用语义别名这一层，便于整体换肤与暗色主题：

```css
--spui-color-primary        /* 主色 #1E5EFF */
--spui-color-primary-hover  /* 悬停 #336DFF */
--spui-color-success        /* 成功 #06A561 */
--spui-color-warning        /* 警告 #F99600 */
--spui-color-danger         /* 危险 #F0142F */
--spui-text-heading         /* 标题文本 #131523 */
--spui-text-body            /* 正文文本 #5A607F */
--spui-text-muted           /* 次要文本 #7E84A3 */
--spui-bg-body              /* 页面背景 #F5F6FA */
--spui-bg-surface           /* 卡片表面 #FFFFFF */
--spui-border               /* 分割线与边框 #E6E9F4 */
--spui-shadow-card          /* 卡片阴影 */
```

### 排版

字体为 Inter（回退至系统字体），字号与行高如下：

| 样式类 | 字号 / 行高 | 字重 | 用途 |
| --- | --- | --- | --- |
| `.spui-h1` | 80px / 112px | 700 | 展示标题 |
| `.spui-h2` | 64px / 90px | 700 | 页面级大标题 |
| `.spui-h3` | 48px / 66px | 700 | 分区标题 |
| `.spui-h4` | 32px / 44px | 700 | 模块标题 |
| `.spui-h5` | 24px / 34px | 700 | 卡片组标题 |
| `.spui-h6` | 20px / 28px | 700 | 小标题 |
| `.spui-subtitle-1` | 20px / 28px | 600 | 卡片标题 |
| `.spui-subtitle-2` | 24px / 34px | 600 | 特色卡片标题 |
| `.spui-body-lg` | 18px / 28px | 400 | 导语段落 |
| `.spui-body` | 16px / 24px | 400 | 默认正文 |
| `.spui-body-sm` | 14px / 20px | 400 | 辅助说明、表头 |
| `.spui-caption` | 12px / 16px | 400 | 时间戳、注释 |

### 间距、圆角、阴影与动效

| 类别 | Token 示例 | 取值 |
| --- | --- | --- |
| 间距 | `--spui-space-1` … `--spui-space-24` | 4 / 8 / 12 / 16 / 20 / 24 / 28 / 32 / 40 / 48 / 64 / 80 / 96 px，另有 `.spui-spacer-16` … `-96` 间距工具 |
| 圆角 | `--spui-radius-xs` … `--spui-radius-pill` | 2 / 4 / 6 / 8 / 10 / 16 / 999 px |
| 阴影 | `--spui-shadow-xs` … `--spui-shadow-lg`、`--spui-shadow-card`、`--spui-shadow-focus` | 5 档层次 + 焦点环 |
| 动效 | `--spui-ease`、`--spui-duration-fast`、`--spui-duration` | `cubic-bezier(.2,0,0,1)`、120ms、200ms |
| 层级 | `--spui-z-sidebar` … `--spui-z-tooltip` | 100 / 200 / 300 / 400 / 500 / 600 |
| 布局 | `--spui-topbar-height`、`--spui-sidebar-width`、`--spui-content-padding` | 68px、250px、30px 40px 40px |

### 主题切换与换肤

在根元素设置 `data-spui-theme="dark"` 切换暗色主题（核心主题按钮同时写入上游效果库使用的 `data-theme`，并记忆到 `localStorage`）。所有颜色均来自 Token，覆盖变量即可整体换肤：

```css
:root {
  --spui-color-primary: #0f766e;
  --spui-primary-100: #0f766e;
  --spui-primary-90: #0d9488;
  --spui-radius-xl: 14px;
}
```

---

## 组件库

完整交互演示见 [`docs/components.html`](docs/components.html)。所有类名以 `spui-` 开头，修饰符采用 `--modifier` 形式。

| 组 | 包含内容 | 关键类 / 属性 |
| --- | --- | --- |
| 01 Button | 7 种变体（primary / secondary / white / destructive / destructive-secondary / ghost / link）、3 种尺寸、3 种组合（常规 / 图标+文字 / 纯图标）、6 种状态、4 种社交支付按钮 | `.spui-btn`、`--icon`、`--icon-only`、`--block`、`--pill`、`data-spui-toast` |
| 02 Input | 3 档尺寸；8 种类型：常规、前缀图标、密码可见切换、媒体前缀、搜索框、数字步进、文本域、原生下拉；6 种状态 | `.spui-field`、`.spui-input`、`.spui-search`、`.spui-number`、`.spui-textarea`、`data-spui-number-btn`、`data-spui-password-toggle` |
| 03 Dropdown | 自定义下拉，3 档尺寸，普通与图标变体，选中回填，点击外部 / Esc 关闭 | `.spui-dropdown`、`data-spui-dropdown-toggle`、`data-value` |
| 04 Selection | Checkbox（含半选）、Radio、Switch（3 档尺寸）、Selector（可选胶囊）、Slider（单 / 双滑块）、Segmented 分段控件（3 档尺寸） | `.spui-check`、`.spui-radio`、`.spui-switch`、`.spui-selector`、`.spui-slider`、`.spui-segmented` |
| 05 Navigation | 横向标签页（文字 / 图标 / Pill）、纵向标签页、面包屑、分页、横 / 纵步骤条、分段进度指示器、手风琴（单选模式）、侧边导航（浅 / 深 / 白）、顶部导航（浅 / 深） | `.spui-tabs`、`.spui-tab`、`.spui-breadcrumb`、`.spui-pagination`、`.spui-steps`、`.spui-stepper`、`.spui-accordion`、`.spui-sidebar--dark/--white` |
| 06 Feedback | 全局通知与 Toast（5 种语义色 × 实心 / 浅色）、Tooltip（4 方向、纯 CSS）、Modal（7 种预设类型） | `.spui-alert`、`.spui-toast`、`[data-spui-tooltip]`、`.spui-modal` |
| 07 Table | 浅色 / 实心表头、3 档行高、勾选行（全选 + 半选）、图片行、搜索过滤、客户端分页 | `.spui-table`、`.spui-table--solid`、`data-spui-check-all`、`data-spui-table-pager`、`data-spui-table-filter` |
| 08 Modal | Regular、Destructive、Message、Success、Form、Promotional、Blank 七种类型，遮罩点击 / Esc 关闭、滚动锁定、焦点管理 | `.spui-modal`、`data-spui-modal-open`、`data-spui-modal-close` |
| 09 Choose | 日历 / 区间日历、下拉列表（普通 / 分类 / 勾选）、菜单（普通 / 分组 / 分离）、Autocomplete 自动补全 | `.spui-calendar`、`.spui-menu`、`.spui-autocomplete` |
| 10 Other | 缩略图（6 尺寸）、头像（图标 / 字母 × 7 色调 × 6 尺寸）、Badge（5 色 × 浅 / 实心 / 圆点）、星级评分（可点击、半星）、Tag（3 尺寸、可关闭）、Counter、Loader（4 尺寸 + 圆点）、线性 / 环形进度 | `.spui-thumb`、`.spui-avatar`、`.spui-badge`、`.spui-rating`、`.spui-tag`、`.spui-counter`、`.spui-loader`、`.spui-progress`、`.spui-ring`、`.spui-empty` |
| 11 General | 12 列栅格、4 种卡片表面、间距工具、布局辅助类 | `.spui-row`、`.spui-col-1` … `.spui-col-12`、`.spui-card`、`.spui-stat-strip` |

常用组合组件：

- **统计条** `.spui-stat-strip` + `.spui-stat`：4 指标卡片，自动分隔线，支持涨跌箭头
- **页头** `.spui-page-header` + `.spui-page-title` + `.spui-page-actions`
- **工具栏** `.spui-toolbar`：筛选下拉、搜索框、操作按钮
- **空状态** `.spui-empty`：插画 + 标题 + 描述 + 行动按钮
- **表单栅格** `.spui-form-grid`（2 / 3 / 4 列）、`.spui-form-section`、`.spui-actionbar`

---

## 图表

### 内置 SVG 图表（零依赖）

图表由 `dist/js/spui-charts.js` 渲染为 SVG，采用固定 `viewBox` 并随容器宽度缩放。配置以内联 JSON 写入 `data-spui-chart`：

```html
<div class="spui-chart" data-spui-chart='{
  "type": "line",
  "width": 760, "height": 280,
  "labels": ["4am", "5am", "6am", "7am", "8am"],
  "series": [
    { "name": "May 21", "color": "#a1a7c4", "values": [25, 8, 5, 5, 8] },
    { "name": "May 22", "color": "#1e5eff", "values": [10, 5, 15, 10, 23],
      "marker": { "index": 4, "label": "34 Orders", "sub": "May 22, 8:00 AM" } }
  ]
}'></div>
```

| 类型 | 说明 | 主要配置项 |
| --- | --- | --- |
| `line` / `area` | 折线图与面积图，多系列、平滑曲线、渐变填充、常驻数据标记与提示 | `labels`、`series`、`yMin`、`yMax`、`yTicks`、`marker`、`area`、`dots`、`straight` |
| `bar` | 圆角柱状图，可高亮单柱并显示黑色提示气泡，可开启网格线 | `values`、`labels`、`barWidth`、`activeIndex`、`activeLabel`、`grid`、`yTicks` |
| `donut` | 环形图，支持中心数值与副标签 | `segments`、`size`、`stroke`、`center`、`centerLabel` |
| `funnel` | 漏斗图，自动收窄与分级配色 | `stages`（`label`、`value`、`valueLabel`） |
| `map` | 点阵世界地图，支持高亮国家与脉冲标记 | `highlight`、`markers`、`color`、`activeColor` |
| `sparkline` | 迷你趋势线，可带面积填充，用于 KPI 卡片 | `values`、`color`、`fill`、`strokeWidth` |

数据交互：图表容器可通过 `data-spui-chart-sets` 携带多套数据集，配合 `data-spui-chart-select="#chart"` 的周期下拉，在切换时替换图表配置、指标数字、指标标签与图例文字，并派发 `spui:chart-period` 事件（Dashboard 1–4、Reports 均已接入）。

### 可选高级方案：AntV G2 + GSAP

核心图表保持零依赖；当项目需要更丰富的图表交互或独立的动效引擎时，`examples/g2-gsap` 演示如何在**不改变设计 Token 与外壳组件**的前提下叠加 [AntV G2 5](https://g2.antv.antgroup.com/) 与 [GSAP 3](https://gsap.com/)：

| 维度 | 内置 SVG 图表（默认） | AntV G2 5 + GSAP 3 示例 |
| --- | --- | --- |
| 依赖 | 无 | `@antv/g2`、`gsap`（仅示例应用内） |
| 构建体积（JS，gzip） | 约 8 KB | 约 448 KB |
| 渲染方式 | SVG | Canvas（G2 自动适配容器） |
| 能力 | 折线 / 面积 / 柱状 / 环形 / 漏斗 / 点阵地图 / Sparkline，常驻提示、周期切换 | G2：共享 Tooltip、图例筛选、刷选高亮、数据变更过渡（morphing / pathIn / scaleIn）；GSAP：入场时间线、数字滚动、ScrollTrigger、模态框与 Toast 过渡 |
| 无障碍降级 | CSS `prefers-reduced-motion` | 完整 `prefers-reduced-motion` 分支：直接写入终值、不执行补间 |

示例页面包含：G2 折线图（双系列 + 刷选高亮 + 图例筛选 + 三段周期切换）、圆角柱状图（峰值高亮 + 点击 Toast）、面积 + 折线组合图、环形图、横向漏斗条、设备占比柱状图；GSAP 负责统计卡片与图表错峰入场、数字滚动、`ScrollTrigger` 滚动显现、订单详情弹窗时间线以及 Toast 进出场。

- 源码：`examples/g2-gsap/`（`src/charts.ts` 为 G2 图表工厂，`src/main.ts` 为 GSAP 动效与页面交互）
- 在线示例：https://xiaodaiyang.github.io/simple-portal-ui/examples/g2-gsap/dist/index.html
- 文档说明：[docs/frameworks.html#g2-gsap](docs/frameworks.html)

---

## 多框架支持 · Framework bindings

Simple Portal UI 以“一套设计系统、多种运行时”的方式组织：根目录的原生实现是参考基准，同时提供 **Vue 3、React、Svelte 5** 三个官方组件绑定包。三者与原生版共享同一份设计 Token、样式表与图标集（`@simple-portal-ui/core`），组件 API 按各框架习惯封装（`v-model`、受控 props、runes / snippets），因此可以在任意主流前端技术栈中获得一致的视觉效果与交互体验。未提供独立绑定的框架可直接使用核心样式表与 `data-spui-*` 数据属性。

| 运行时 | 包名 | 状态 | 在线示例 |
| --- | --- | --- | --- |
| 原生 HTML / CSS / JS | 仓库根目录 `dist/` | 参考实现（34 个页面） | [pages/dashboard.html](https://xiaodaiyang.github.io/simple-portal-ui/pages/dashboard.html) |
| React 18 / 19 | `@simple-portal-ui/react` | 官方绑定（20 个组件 + TypeScript） | [examples/react](https://xiaodaiyang.github.io/simple-portal-ui/examples/react/dist/index.html) |
| Vue 3.4+ | `@simple-portal-ui/vue` | 官方绑定（SFC + `v-model` + 插件） | [examples/vue](https://xiaodaiyang.github.io/simple-portal-ui/examples/vue/dist/index.html) |
| Svelte 5 | `@simple-portal-ui/svelte` | 官方绑定（runes + snippets） | [examples/svelte](https://xiaodaiyang.github.io/simple-portal-ui/examples/svelte/dist/index.html) |

### 共享内核 `@simple-portal-ui/core`

`packages/core` 由根目录构建脚本同步输出：

| 入口 | 文件 | 说明 |
| --- | --- | --- |
| `@simple-portal-ui/core/css` | `simple-portal-ui.css` | 设计 Token 与全部组件样式 |
| `@simple-portal-ui/core/icons` | `icons.mjs` | 181 个图标与 31 张插画的 ESM 数据 |
| `@simple-portal-ui/core/icon-runtime` | `spui-icons.js` | 浏览器运行时（`SPUI.icon`、`SPUI.illustration`） |
| `@simple-portal-ui/core/charts` | `spui-charts.js` | 声明式 SVG 图表运行时 |

### 组件对齐（20 个组件）

三个绑定使用一致的组件名与属性约定：

`SpIcon`、`SpButton`、`SpInput`、`SpSelect`、`SpCheckbox`、`SpRadio`、`SpSwitch`、`SpSegmented`、`SpTabs`、`SpAccordion`、`SpModal`、`SpPagination`、`SpRating`、`SpProgress`、`SpRing`、`SpBadge`、`SpTag`、`SpAvatar`、`SpCard`、`SpAlert`

| 能力 | React | Vue 3 | Svelte 5 |
| --- | --- | --- | --- |
| 双向绑定 | `value` + `onChange` 受控模式 | `defineModel` / `v-model`，弹窗 `v-model:open` | `$bindable`：`bind:value`、`bind:checked`、`bind:open` |
| Toast | `<ToastProvider>` + `useToast()`（Portal） | `<SpToastProvider>` + `useToast()`，或 `app.use(SpuiPlugin)` 自动挂载 | `toast()` store + `<SpToastHost />` |
| 弹窗 | `createPortal`、焦点陷阱、滚动锁定 | `<Teleport>`、焦点陷阱、滚动锁定 | DOM Portal action、滚动锁定 |
| 下拉 / 键盘 | 方向键、Home/End、Enter/Space、Esc、向外点击关闭 | 同左 + 输入首字母定位 | 同左 |
| 全局注册 | 按需 import | `SpuiPlugin.install(app)` | 按需 import |
| 类型声明 | `dist/index.d.ts` + 组件声明 | `vue-tsc` 生成 `dist/index.d.ts` | `dist/index.d.ts` + `types.d.ts` |
| 构建产物（gzip） | JS 7.6 KB · CSS 16.1 KB | JS 9.3 KB · CSS 16.1 KB | JS 9.8 KB · CSS 16.2 KB |

### 使用示例

**React**

```tsx
import '@simple-portal-ui/react/style.css';
import { SpButton, SpModal, ToastProvider, useToast } from '@simple-portal-ui/react';

function App() {
  const { toast } = useToast(); // 需在 <ToastProvider> 内使用
  return <SpButton icon="plus" onClick={() => toast('Order created')}>New order</SpButton>;
}

export default () => <ToastProvider><App /></ToastProvider>;
```

**Vue 3**

```vue
<script setup lang="ts">
import '@simple-portal-ui/vue/style.css';
import { SpButton, SpModal, useToast } from '@simple-portal-ui/vue';
import { ref } from 'vue';

const open = ref(false);
const { toast } = useToast();
</script>

<template>
  <SpButton icon="plus" @click="open = true">New order</SpButton>
  <SpModal v-model:open="open" title="New order">…</SpModal>
</template>
```

**Svelte 5**

```svelte
<script lang="ts">
  import '@simple-portal-ui/svelte/style.css';
  import { SpButton, SpModal, SpToastHost, toast } from '@simple-portal-ui/svelte';
  let open = $state(false);
</script>

<SpButton icon="plus" onclick={() => (open = true)}>New order</SpButton>
<SpModal bind:open title="New order">…</SpModal>
<SpToastHost />
```

### 示例应用能力

三个示例应用（`examples/react`、`examples/vue`、`examples/svelte`）均为零额外依赖的 Vite 单页应用，包含两个视图：

- **Orders workspace 订单工作台**：4 张按筛选结果实时计算的统计卡片；搜索、状态筛选、排序（最新 / 金额降序 / 金额升序）；标签页与状态下拉双向联动；分页（每页 5 条，筛选变化自动回到第 1 页）；全选 + 半选 + 批量删除确认；新建 / 编辑弹窗含必填校验与错误提示；删除确认弹窗；每项操作均有 Toast；导出反馈；暗色模式切换并记忆；空状态与清除筛选。
- **Component gallery 组件画廊**：按钮全员（变体 / 尺寸 / loading）、输入校验态、下拉、半选复选框、单选组、开关、分段控件、可点击评分、滑块驱动的进度条与环形进度、可关闭标签、可关闭 Alert、手风琴、分页省略号、四类 Toast、卡片变体。

完整 API 对照、组件清单与各框架运行说明见文档站 [Frameworks](docs/frameworks.html)。

---

## 效果库 · Effects Lab

仓库同时收录了 [Seokwoooo/lucian-uxui-prompt](https://github.com/Seokwoooo/lucian-uxui-prompt)（MIT，© 2026 Seokwoooo）的 **480 个交互式 UI 效果**，并完成与 Simple Portal UI 设计系统的对接：同一套色板、字体与明暗主题，可直接检索、预览、复制代码或二次同步。

### 集合与分类

| 集合 | 编号 | 数量 | 内容 |
| --- | --- | --- | --- |
| Essentials | 401–480 | 80 | 生产可用的成品组件：Google / 社交登录、Cookie 同意与偏好、条款滚动同意、响应式页头、商品下拉、公告栏、面包屑、页脚、SaaS Hero、特性网格、客户 Logo、评价卡片、三档定价、FAQ、CTA、数据统计、订阅、联系表单、可搜索选择、日期选择、文件上传、Toast、确认弹窗、Tooltip、加载按钮、骨架屏、空状态引导、商品卡片、迷你购物车、支付方式、结账步骤、优惠券、评价摘要、主题切换、语言选择、分页、AI 提示框、提及选择、思考动效、Agent 步骤、工具审批、快捷键、语音输入、灵动岛、登机牌、滑动确认、签名板、表情 / 颜色选择器、PIN 键盘等 |
| Sections & Motion | 201–400 | 200 | 网站区块与动效：文字动效、Hero 与背景、导航、滚动动效、区块内容、社会证明、电商定价、表单输入、应用屏幕、建站工具、光标与悬停、促销奖励、数据动效 |
| Interface Parts | 001–200 | 200 | 界面部件与工作流：按钮、开关与选择器、输入与搜索、菜单与标签、卡片内容、登录注册、提醒反馈、加载进度、空 / 错误状态、组件与图表、布局日程设计工具、文档数据编辑、分析数据、工作流系统 |

共 27 个分类：

| 分类 | 数量 | 分类 | 数量 | 分类 | 数量 |
| --- | --- | --- | --- | --- | --- |
| Navigation | 23 | Hero & Backgrounds | 20 | Buttons | 18 |
| Forms & Input | 23 | Inputs & Search | 20 | Commerce & Pricing | 24 |
| Social Proof | 10 | Menus & Tabs | 16 | Alerts & Feedback | 14 |
| Sign-in & Sign-up | 17 | Cards & Content | 17 | Sections & Content | 24 |
| Toggles & Pickers | 19 | App Screens | 20 | Loading & Progress | 14 |
| Empty & Error States | 7 | Promos & Rewards | 9 | Text Motion | 18 |
| Scroll Motion | 17 | Cursor & Hover | 8 | Widgets & Charts | 8 |
| Data Motion | 18 | Site Builder Tools | 16 | Analytics & Data | 25 |
| Workflow & Systems | 25 | Document & Data Editing | 25 | Layout, Schedule & Design | 25 |

### 三层集成方式

| 层 | 位置 | 说明 |
| --- | --- | --- |
| Token 桥接 | `effects/spui-bridge.css` | 将上游 `--ux-*` 映射到 `--spui-*` Token（页面、表面、文字、边框、主色、语义色、渐变与缓动曲线），并内置字面量回退值，脱离主样式表也可单独使用 |
| 主题同步 | `src/js/simple-portal-ui.js` | 核心主题切换同时写入 `data-spui-theme` 与 `data-theme`，桥接色板与元素内部暗色样式一致切换 |
| 隔离画廊 | `examples/effects-lab/` | Vite 应用：集合 / 分类 / 关键词筛选、分页、滚动懒加载的 `<iframe srcdoc>` 隔离预览、自适应缩放、放大预览弹窗、一键复制（含 MIT 署名头）、暗色模式 |

### Effects Lab 功能

- 侧边栏按 3 个集合与 27 个分类筛选，实时显示数量；移动端自动切换为分类下拉
- 搜索支持编号、标题、摘要、分类、标签与 slug（中英文皆可）
- 每页 18 个效果，按上游热度排序；卡片舞台带与效果色调呼应的柔和渐变底色
- 预览在滚动接近时才挂载到独立 `<iframe srcdoc>`，按舞台尺寸自动缩放；480 个效果按需分包加载
- 卡片支持一键复制源码（含署名头）与放大预览弹窗（Esc / 遮罩关闭、滚动锁定）
- 暗色模式通过父页面与 iframe 同步，无需重新加载预览

### 固定精选（文档站内嵌实时预览）

`docs/effects.html` 内嵌 8 个实时预览：Liquid glass button（001）、Ink ripple subscribe button（006）、Star rating（016）、Sliding pill tabs（039）、Stacking toasts（070）、Donut that re-splits（097）、AI prompt box（452）、Day–night dark mode toggle（447）。列表定义在 `tools/effects/featured.mjs`，由构建脚本生成独立预览页 `effects/previews/`。

### 使用单个效果

```html
<link rel="stylesheet" href="dist/css/simple-portal-ui.css">
<link rel="stylesheet" href="effects/spui-bridge.css">

<div class="ux u001">…效果标记…</div>
<script>…效果脚本…</script>
```

### 同步上游

```bash
npm run effects:sync                              # 浅克隆上游并重新生成 effects/elements 与 manifest
node tools/effects/sync-upstream.mjs --from <dir> # 或指定本地克隆目录
```

- Effects Lab 在线地址：https://xiaodaiyang.github.io/simple-portal-ui/examples/effects-lab/dist/index.html
- 文档说明：[docs/effects.html](docs/effects.html)
- 目录与许可说明：[effects/README.md](effects/README.md)

---

## 页面模板

全部页面位于 `pages/`，使用同一套 `tools/lib.mjs` 布局模板（顶栏、侧边栏与内容区），便于对照阅读。

### Dashboards（6）

| 页面 | 主要内容与交互 |
| --- | --- |
| `dashboard.html` | 4 项统计指标；Orders Over Time 双系列折线图（12 小时 / 24 小时 / 7 天切换，指标与图例联动）；Last 7 Days Sales 柱状图；Recent Transactions 与 Top Products 表格 |
| `dashboard-2.html` | 3 张 Sparkline 指标卡；Store Funnel 柱状漏斗（7 天 / 30 天切换）；Age Distribution 环形图；Most Visited Pages 表格；Social Media Performance 进度条列表 |
| `dashboard-3.html` | Finance Report 面积 + 折线图（12 月 / 6 月 / 季度切换）；4 项财务指标；Top Salesman 表格；Collections Sold 与 Returned Items 环形卡片 |
| `dashboard-4.html` | 4 项统计指标；New Users 折线图（Today / 7 天 / 30 天切换）；Recent Transactions；Distribution by Country 列表 |
| `dashboard-dark.html` | 深色侧边导航变体（Design Variation 03） |
| `dashboard-white.html` | 白色侧边导航变体（Design Variation 04） |

### Commerce（10）

| 页面 | 主要内容与交互 |
| --- | --- |
| `orders.html` | 状态下拉、搜索过滤、分页（每页 8 条）；13 条订单；Add Order 弹窗；导出 Toast |
| `products.html` | 搜索、分类下拉、分页（每页 5 条）、全选 + 半选、行内编辑 / 删除；删除确认弹窗 → 成功弹窗；导出 Toast |
| `add-product.html` | General Information、Pricing、Product Images 上传区、Inventory（SKU / 库存状态 / 开关）、Shipping 表单；侧栏 Categories 复选、Tags、SEO 设置 |
| `categories.html` | 9 张分类卡片，悬停显示 Edit 遮罩按钮 |
| `create-category.html` | 商品分组勾选列表（3 组 × 3 个）、Add Products 按钮、Visibility 开关、SEO 设置与封面预览 |
| `customers.html` | All / Active / VIP / Inactive 四个标签页，各自带表格、搜索与分页；导出与新增入口 |
| `add-customer.html` | Basic Information 双列表单（8 项）与 Additional Information 备注 |
| `customer-info.html` | 客户资料卡（头像、评分 4.5 可点击）、Notes、Recent Orders 表格、联系方式、标签、删除客户弹窗 |
| `coupons.html` | All / Active / Scheduled / Expired 标签页，类型下拉、搜索、分页表格 |
| `create-coupon.html` | 优惠券信息、4 种折扣类型选项卡、规则字段（金额 / 适用范围 / 最低消费 / 上限 / 有效期）与复选开关 |

### Content（4）

| 页面 | 主要内容与交互 |
| --- | --- |
| `inbox.html` | 6 个会话切换（头像 / 主题色 / 在线状态 / 消息记录随会话更新）、未读点、会话搜索、发送消息追加气泡并更新列表预览 + Toast |
| `knowledge-base.html` | 大号搜索框、4 张分类卡片（各 4 条链接）、2 张帮助卡片、底部 CTA 区块 |
| `article.html` | 左侧目录锚点、搜索、正文（提示条、3 步流程、4 个可切换标签页）、有用性反馈按钮、2 张相关文章卡片 |
| `reports.html` | 客户增长柱状图（3 周期）、4 项指标、Sales Goal / Conversion Rate 环形卡片、客单价柱状图（本周 / 上周）、客户分布点阵地图、设备占比、在线会话、Top Customers / Top Products、Store Funnel（7 天 / 30 天）、年龄环形图 |

### Settings & Plans（3）

| 页面 | 主要内容与交互 |
| --- | --- |
| `settings.html` | Profile / Password / Notifications / Billing 四个标签页；头像上传；个人信息与地址表单；密码可见性切换；通知开关；当前套餐卡 |
| `settings-notifications.html` | Email / Push / Marketing 三个标签页，每组 2–6 个开关行，保存 Toast |
| `pricing.html` | Monthly / Yearly 分段切换（价格与周期实时变化）、三档套餐卡（Standard 高亮）、FAQ 单选手风琴 |

### Authentication（5）

| 页面 | 主要内容 |
| --- | --- |
| `auth/login.html` | 邮箱 + 密码（可见性切换）、记住我、忘记密码、Google / Facebook 登录、注册入口 |
| `auth/register.html` | 姓名 / 邮箱 / 密码、条款勾选、注册按钮、Google / Apple 注册 |
| `auth/password-reset.html` | 插画 + 邮箱输入 + 发送重置链接 + 返回登录 |
| `auth/email-confirmation.html` | 插画 + 已发送提示 + 重新发送 + 返回登录 |
| `auth/registration-complete.html` | 成功插画 + 邮箱确认提示 + 验证并继续 + 重发确认邮件 |

### States & Showcases（6）

| 页面 | 主要内容 |
| --- | --- |
| `orders-empty.html`、`products-empty.html`、`categories-empty.html`、`customers-empty.html` | 四种业务空状态：插画、标题、说明、主行动按钮与 Read More 链接 |
| `modals.html` | 7 种 Modal 类型全部可现场打开：Regular、Destructive、Message、Success、Form、Promotional、Blank |
| `ui-cards.html` | 指标卡、图标指标卡、统计条、Sparkline 图表卡、进度卡、环形进度卡、四类卡片表面 |

此外示例应用 `examples/effects-lab`（Effects Lab 画廊）与 `examples/g2-gsap`（G2 + GSAP 高级图表）也作为独立页面提供。

---

## JavaScript 行为

### 全局 API

`window.SPUI` 暴露以下方法：

```js
SPUI.toast('Product saved', { type: 'success', duration: 3200 }); // success | warning | danger | neutral
SPUI.openModal(document.querySelector('#myModal'));
SPUI.closeModal(document.querySelector('#myModal'));
SPUI.icon('bell', { size: 20 });
SPUI.illustration('rocket', { size: 96 });
SPUI.charts.render(document.querySelector('#chart'));
SPUI.charts.refresh();
```

### 数据属性

| 属性 | 挂载位置 | 行为 |
| --- | --- | --- |
| `data-spui-dropdown-toggle` | `.spui-dropdown__toggle` | 打开 / 关闭同一容器内的 `.spui-dropdown__menu`，点击外部或 Esc 关闭 |
| `data-value` | `.spui-dropdown__item` | 选中后回填 `.spui-dropdown__value` 并触发 `spui:select` 事件 |
| `data-spui-modal-open="#id"` | 任意按钮或链接 | 打开指定弹窗并锁定页面滚动 |
| `data-spui-modal-close` / `data-spui-modal-overlay` | 弹窗内按钮 / 遮罩 | 关闭弹窗，`Esc` 同样生效 |
| `data-spui-tabs="#panels"` | 标签页容器 | 配合 `data-spui-tab data-spui-target="x"` 切换 `[data-spui-panel="x"]` |
| `data-spui-segment="value"` | `.spui-segmented__item` | 切换分段控件激活项，可选通过 `data-spui-segmented-target` 联动面板 |
| `data-spui-accordion-trigger` | 手风琴标题按钮 | 展开 / 收起面板；容器加 `data-spui-single` 时仅保留一项展开 |
| `data-spui-check-all="#table"` / `data-spui-check-item` / `data-spui-check-scope` | 复选框 | 全选、取消全选与半选状态同步（含分页表格） |
| `data-spui-table-filter="#table"` | 搜索输入框 | 按行文本实时过滤表格 |
| `data-spui-table-pager="#table"` + `data-page-size="5"` | `.spui-pagination` | 客户端分页：动态渲染页码、切片表格行并更新 `[data-spui-table-info]` 计数 |
| `data-spui-chart-sets='{…}'` + `data-spui-chart-select="#chart"` | 图表容器 / 周期下拉 | 切换周期时替换图表数据、指标、指标标签与图例 |
| `data-spui-composer` / `data-spui-inbox-search` | 收件箱元素 | 发送消息追加到会话、更新预览并按关键字筛选会话 |
| `data-spui-clear-badge` | 通知菜单按钮 | 清除通知计数并提示 |
| `data-spui-toast="Message"` / `data-spui-toast-type` | 任意可点击元素 | 点击后弹出提示（默认 success） |
| `data-spui-tooltip="Text"` + `data-spui-placement` | 任意元素 | 纯 CSS Tooltip，支持 `top` / `bottom` / `left` / `right` |
| `data-spui-password-toggle="#input"` | 输入框后缀按钮 | 切换密码明文显示并更新图标 |
| `data-spui-number-btn="up\|down"` | `.spui-number__btn` | 数字步进，遵守 `min` / `max` / `step` |
| `data-spui-rating` / `data-spui-rating-star="n"` | 评分组件 / 星标 | 点击设置评分，支持 `data-value` 初始值与半星显示 |
| `data-spui-indeterminate` | `input[type=checkbox]` | 初始化时设置原生半选状态 |
| `data-spui-theme-toggle` | 任意按钮 | 切换明暗主题（同步 `data-spui-theme` 与 `data-theme`）并写入 `localStorage` |
| `data-spui-sidebar-toggle` | 任意按钮 | 移动端展开 / 收起侧边栏 |
| `data-spui-chart='{...}'` | 任意容器 | 渲染 SVG 图表 |
| `data-spui-autocomplete` | `.spui-autocomplete` | 自动补全输入过滤 |

### 自定义事件

| 事件 | 触发源 | `detail` |
| --- | --- | --- |
| `spui:select` | `.spui-dropdown` | `{ value }` |
| `spui:segment` | `.spui-segmented` | `{ value }` |
| `spui:tab` | `.spui-tab` | `{ target }` |
| `spui:rating` | `.spui-rating` | `{ value }` |
| `spui:modal-open` / `spui:modal-close` | `.spui-modal` | — |
| `spui:page` | `.spui-pagination` | `{ page }` |
| `spui:chart-period` | 图表容器 | `{ period }` |
| `spui:autocomplete` | 自动补全输入框 | `{ value }` |

---

## 目录结构

```text
simple-portal-ui/
├── dist/                      编译产物（在业务项目中直接引用）
│   ├── css/
│   │   ├── simple-portal-ui.css   Token、组件与页面样式
│   │   └── docs.css               文档站样式
│   └── js/
│       ├── simple-portal-ui.js    交互核心
│       ├── spui-icons.js          图标与插画运行时
│       └── spui-charts.js         SVG 图表
├── src/
│   ├── css/                   01-tokens → 12-pages，按序号拼接为 dist
│   └── js/                    交互与图表源码
├── tools/
│   ├── build.mjs              零依赖静态站构建脚本
│   ├── serve.mjs              零依赖本地服务器
│   ├── lib.mjs                布局模板与共享组件函数
│   ├── icons.mjs              图标源（181 个）
│   ├── illustrations.mjs      插画源（31 张）
│   ├── data.mjs               页面示例数据
│   ├── pages/                 34 个页面的模板
│   ├── docs/                  文档站模板（9 个页面）
│   ├── effects/               上游同步、精选清单与预览生成脚本
│   └── frameworks/SPEC.md     多框架组件 API 规范
├── packages/                  多框架绑定（npm workspaces）
│   ├── core/                  @simple-portal-ui/core   共享样式、图标与图表运行时
│   ├── react/                 @simple-portal-ui/react  React 18/19 组件库 + 类型声明
│   ├── vue/                   @simple-portal-ui/vue    Vue 3 SFC 组件库 + 类型声明
│   └── svelte/                @simple-portal-ui/svelte Svelte 5 组件库 + 类型声明
├── examples/                  可交互示例应用（构建产物已提交，可直接在线访问）
│   ├── react/                 Vite + React 订单工作台
│   ├── vue/                   Vite + Vue 3 订单工作台
│   ├── svelte/                Vite + Svelte 5 订单工作台
│   ├── g2-gsap/               AntV G2 5 图表 + GSAP 3 动效高级示例
│   └── effects-lab/           Effects Lab：480 个效果的可视化画廊
├── effects/                   Lucian UX/UI Prompt 效果库（MIT，© 2026 Seokwoooo）
│   ├── elements/              480 个英文版自包含效果文件（保留上游署名头）
│   ├── previews/              文档站内嵌用的独立预览页（构建生成）
│   ├── manifest.json          元数据索引（id / 标题 / 摘要 / 分类 / 标签 / 集合 / 排序）
│   ├── spui-bridge.css        --ux-* → --spui-* Token 桥接样式
│   ├── LICENSE                上游 MIT 许可证
│   └── README.md              来源、集成方式与同步说明
├── docs/                      文档站（生成物）
├── pages/                     页面示例（生成物）
├── assets/
│   ├── img/                   logo 与 favicon
│   └── screenshots/           README 预览截图
├── .github/                   Issue / PR 模板与 Pages 工作流
├── CONTRIBUTING.md
├── LICENSE
└── README.md
```

`dist/`、`docs/`、`pages/`、`index.html`、`packages/core/dist/` 与 `effects/previews/` 均为页面与核心样式构建产物，请修改 `src/` 或 `tools/` 后执行 `npm run build`，不要直接编辑产物。

### 架构关系

```mermaid
flowchart TD
  subgraph Foundation["共享基础"]
    T["src/css/01-tokens.css<br/>颜色 · 字体 · 间距 · 圆角 · 阴影"]
    C["src/css/02–12-*.css<br/>组件与页面样式"]
    J["src/js/simple-portal-ui.js<br/>声明式交互运行时"]
    I["tools/icons.mjs · illustrations.mjs<br/>181 图标 · 31 插画"]
  end
  T --> CSS["dist/css/simple-portal-ui.css"]
  C --> CSS
  J --> JS["dist/js/simple-portal-ui.js"]
  I --> IJS["dist/js/spui-icons.js"]
  CSS --> CORE["@simple-portal-ui/core"]
  IJS --> CORE
  CSS --> VANILLA["原生页面 pages/ · 文档 docs/"]
  CORE --> REACT["@simple-portal-ui/react"]
  CORE --> VUE["@simple-portal-ui/vue"]
  CORE --> SVELTE["@simple-portal-ui/svelte"]
  VANILLA --> DEMOS["示例应用 examples/"]
  REACT --> DEMOS
  VUE --> DEMOS
  SVELTE --> DEMOS
  T --> BRIDGE["effects/spui-bridge.css<br/>--ux-* 映射到 --spui-*"]
  BRIDGE --> FX["Effects Lab · 480 效果"]
  DEMOS --> PAGES["GitHub Pages"]
  FX --> PAGES
```

---

## 快速开始

### 在项目中使用（原生）

直接引用编译产物，无需安装或构建：

```html
<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>My Portal</title>
  <link rel="stylesheet" href="dist/css/simple-portal-ui.css">
</head>
<body>
  <div class="spui-card">
    <button class="spui-btn spui-btn--md" type="button">Button</button>
  </div>
  <script src="dist/js/spui-icons.js" defer></script>
  <script src="dist/js/simple-portal-ui.js" defer></script>
  <!-- 需要图表时再引入 -->
  <script src="dist/js/spui-charts.js" defer></script>
</body>
</html>
```

### 本地预览

仅需 Node.js 18 及以上版本；原生站点构建零依赖，框架绑定与示例应用使用 npm workspaces：

```bash
npm install              # 首次：安装工作区依赖（框架绑定 + 示例应用）
npm run dev              # 构建并启动本地预览：http://localhost:5173
npm run build            # 重新生成 dist/、docs/、pages/、根目录 index.html 与 packages/core
npm run clean            # 清理生成物并重新构建

npm run build:frameworks # 构建 @simple-portal-ui/{react,vue,svelte}
npm run build:examples   # 构建 examples/{react,vue,svelte,g2-gsap,effects-lab} → dist/（构建产物已提交）
npm run build:motion     # 仅构建 AntV G2 + GSAP 高级示例
npm run build:effects    # 仅构建 Effects Lab 效果库画廊
npm run effects:sync     # 重新同步 Lucian UX/UI Prompt 上游效果
npm run build:all        # 依次执行以上全部
```

本地地址：

- 文档站：`http://localhost:5173/docs/index.html`
- 页面示例：`http://localhost:5173/pages/dashboard.html`
- 框架示例：`http://localhost:5173/examples/react/dist/index.html`（Vue / Svelte 同理）
- 高级动效示例：`http://localhost:5173/examples/g2-gsap/dist/index.html`
- 效果库画廊：`http://localhost:5173/examples/effects-lab/dist/index.html`

### 脚本一览

| 脚本 | 作用 |
| --- | --- |
| `npm run build` | 拼接 CSS、生成图标运行时与 ESM 数据、同步 `packages/core`、生成 8 个效果预览页，并渲染 43 个 HTML 页面 |
| `npm run dev` / `npm start` | 构建并启动 / 直接启动本地静态服务器（默认 5173，可用 `PORT` 覆盖） |
| `npm run clean` | 清理生成物后重新构建 |
| `npm run build:frameworks` | 构建 React、Vue 3、Svelte 5 三个绑定包（产物含 ESM、样式与类型声明） |
| `npm run build:examples` | 构建五个示例应用（React / Vue / Svelte / G2-GSAP / Effects Lab） |
| `npm run build:motion` | 仅构建 `examples/g2-gsap` |
| `npm run build:effects` | 仅构建 `examples/effects-lab` |
| `npm run effects:sync` | 从上游同步 480 个效果并重建 `manifest.json` |
| `npm run build:all` | 根站点 + 框架绑定 + 全部示例应用 |

---

## 浏览器支持与可访问性

- 目标为现代常青浏览器：Chrome / Edge 105+、Firefox 121+、Safari 15.4+（个别增强样式使用 `:has()` 与 `color-mix()`，不支持时自动降级）
- 响应式断点：1180px、900px、620px；已在 1440px 与 375px 宽度下验证无横向溢出
- 交互组件均保留键盘操作路径：`Esc` 关闭下拉与弹窗，下拉支持方向键 / Enter / Escape，标签页支持方向键切换，弹窗具备焦点陷阱与焦点还原
- 图标默认为装饰性并带 `aria-hidden`；表单控件均有关联标签；弹窗带 `role="dialog"` 与 `aria-modal`；Toast 使用 `role="status"` 和 `aria-live`
- 尊重 `prefers-reduced-motion`：CSS 动画与平滑滚动关闭，G2 + GSAP 示例直接写入终值，Lucian 效果库在 `.ux` 容器内同样停用动画
- 每个效果在独立 `<iframe srcdoc>` 中运行，避免固定定位层、全局监听与 `@property` 注册互相污染

## 构建与部署

构建脚本 `tools/build.mjs` 只使用 Node.js 内置模块，执行以下步骤：

1. 按序号拼接 `src/css/*.css` 为 `dist/css/simple-portal-ui.css` 与 `dist/css/docs.css`
2. 由 `tools/icons.mjs` 与 `tools/illustrations.mjs` 生成 `dist/js/spui-icons.js`
3. 复制交互与图表脚本到 `dist/js/`
4. 同步 `packages/core/dist/`（CSS、图标运行时、图表运行时与 `icons.mjs`）
5. 为 `tools/effects/featured.mjs` 中的精选效果生成独立预览页 `effects/previews/`
6. 运行 `tools/pages/*` 与 `tools/docs/*` 模板，输出 `pages/`、`docs/` 与根目录 `index.html`

依赖关系：根 `package.json` 关闭发布（`private: true`），通过 `workspaces` 管理 `packages/*` 与 `examples/*`；三个绑定包只声明对等依赖（React / Vue / Svelte）与 `@simple-portal-ui/core`，G2 + GSAP 示例额外依赖 `@antv/g2`、`gsap`，Effects Lab 无第三方运行时依赖。

仓库内置 GitHub Pages 工作流（`.github/workflows/pages.yml`）：推送到 `main` 分支后自动执行 `node tools/build.mjs` 并发布整站（包含预构建好的绑定包、示例应用与效果库）。首次启用时请在仓库 Settings → Pages 中将 Source 设为 GitHub Actions。页面使用相对路径引用资源，也可以直接部署到任意静态服务器或 CDN。

## 质量验证

仓库在交付前已进行以下验证（均通过）：

- 全站构建：`npm run build:all`（根站点、三个框架绑定、五个示例应用）全部成功；TypeScript 与 vue-tsc 类型检查通过
- 页面巡检：对 48 个页面（9 个文档页、34 个设计页面、5 个示例应用）进行无头浏览器检查，0 控制台错误、0 横向溢出
- 链接检查：文档与页面中 1200+ 处内部引用全部有效，README 本地图片路径全部存在
- 交互回归：表格分页 / 筛选 / 全选、图表周期切换、收件箱会话与发送、顶栏菜单、弹窗、Toast、主题同步、Effects Lab 筛选 / 复制 / 放大 / 暗色同步、三个框架示例的筛选与弹窗流程均已实测
- 构建体积：原生 CSS 约 123 KB（gzip 约 20 KB）、核心交互 JS 约 6.5 KB gzip、图表运行时约 4.7 KB gzip；框架绑定 JS 7.6–9.8 KB gzip；Effects Lab 主包约 113 KB gzip + 480 个按需分包

## 参与贡献

欢迎提交 Issue 与 Pull Request。开始之前请阅读 [CONTRIBUTING.md](CONTRIBUTING.md)，其中说明了目录职责、代码约定、Token 与组件规范、框架绑定流程、效果库上游同步方式以及新增组件与页面的步骤。

## 许可与署名

本项目以 [MIT License](LICENSE) 发布，© 2026 simple-portal-ui contributors。

- `src/`、`tools/`、`dist/` 中的代码，以及图标与插画均为本项目原创，可用于个人与商业项目
- 视觉风格参照 Modernize 系列后台设计稿重写，仅用于学习与交流；仓库不包含该设计稿的商标或原始素材文件
- 社交登录示例中的 Google、Facebook、Apple、PayPal 名称与标识归各自权利人所有

**第三方内容 / Third-party notices**

- `effects/elements/` 目录下的 480 个效果文件来自 [Lucian UX/UI Prompt](https://github.com/Seokwoooo/lucian-uxui-prompt)，以 [MIT License](effects/LICENSE) 授权，© 2026 Seokwoooo。每个文件保留上游署名注释，复用效果时请一并保留；完整说明见 [effects/README.md](effects/README.md)。
- `examples/g2-gsap/` 使用 [AntV G2](https://github.com/antvis/G2)（MIT）与 [GSAP](https://gsap.com/)（Standard "no charge" license），仅作为示例应用的开发依赖。
