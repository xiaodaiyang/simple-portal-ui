# Simple Portal UI

一个零依赖的后台管理门户 UI 库：设计 Token、11 组组件、181 个线性图标、31 张插画、纯 SVG 图表与 34 个页面模板，全部以原生 HTML、CSS 和 JavaScript 实现，采用 MIT 许可开源。

A dependency-free admin portal UI kit — design tokens, 11 component groups, an icon and illustration set, SVG charts and 34 page templates, written in plain HTML, CSS and vanilla JavaScript. Released under the MIT License.

[![License: MIT](https://img.shields.io/badge/license-MIT-1e5eff)](LICENSE)
[![Dependencies: 0](https://img.shields.io/badge/runtime%20dependencies-0-06a561)](#设计原则)
[![Version](https://img.shields.io/badge/version-1.0.0-333752)](package.json)

- 在线文档：https://xiaodaiyang.github.io/simple-portal-ui/docs/index.html
- 在线示例：https://xiaodaiyang.github.io/simple-portal-ui/pages/dashboard.html
- 仓库地址：https://github.com/xiaodaiyang/simple-portal-ui

---

## 概述

Simple Portal UI 将一套现代后台设计系统（Modernize 风格）完整重写为可阅读、可复用、可二次开发的静态 UI 库。它不依赖任何框架、构建工具或第三方运行时，适合以下场景：

- 学习后台设计系统如何从设计 Token 逐层落到组件与页面
- 作为内部管理系统、原型或静态站点的样式与页面基础
- 作为设计稿还原的参考实现，对照 Figma 中的结构、尺寸与配色

文档站的内容与 Figma 文件的六个分区一一对应：Components、Colors、Typography、Icons & Illustrations、Designed Pages、Design Variations。

## 设计原则

| 原则 | 说明 |
| --- | --- |
| Token 驱动 | 颜色、字号、间距、圆角、阴影与动效均定义为 CSS 自定义属性，组件只引用语义变量 |
| 零运行时依赖 | 不使用 UI 框架、图标字体、CSS 框架或图表库；图标与插画在构建时内联为 SVG |
| 声明式交互 | 下拉、弹窗、标签页、手风琴等行为通过 `data-spui-*` 属性挂载，业务代码无需手写事件绑定 |
| 语义化与可访问性 | 使用语义标签、`aria-*` 属性、可见焦点环与键盘操作（`Esc` 关闭浮层） |
| 可读性优先 | 源码按功能拆分为小模块，命名统一为 `spui-` 前缀 + BEM 风格，便于逐行阅读 |

---

## 快速开始

### 在项目中使用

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

仅需 Node.js 18 及以上版本，无第三方依赖：

```bash
npm run dev      # 构建并启动本地预览：http://localhost:5173
npm run build    # 重新生成 dist/、docs/、pages/ 与根目录 index.html
npm run clean    # 清理生成物并重新构建
```

- 文档站：`http://localhost:5173/docs/index.html`
- 页面示例：`http://localhost:5173/pages/dashboard.html`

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
│   └── docs/                  文档站模板
├── docs/                      文档站（生成物）
├── pages/                     页面示例（生成物）
├── assets/img/                logo 与 favicon
├── .github/                   Issue / PR 模板与 Pages 工作流
├── CONTRIBUTING.md
├── LICENSE
└── README.md
```

`dist/`、`docs/`、`pages/` 与根目录 `index.html` 均为构建产物，请修改 `src/` 或 `tools/` 后执行 `npm run build`，不要直接编辑产物。

---

## 设计 Token

完整色板与字号示例见文档站 [Colors](docs/colors.html) 与 [Typography](docs/typography.html)。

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

语义别名（组件只使用这一层）：

```css
--spui-color-primary   /* 主色 */
--spui-color-success   /* 成功 */
--spui-color-warning   /* 警告 */
--spui-color-danger    /* 危险 */
--spui-text-heading    /* 标题文本 #131523 */
--spui-text-body       /* 正文文本 #5A607F */
--spui-text-muted      /* 次要文本 #7E84A3 */
--spui-bg-body         /* 页面背景 #F5F6FA */
--spui-bg-surface      /* 卡片表面 #FFFFFF */
--spui-border          /* 分割线与边框 #E6E9F4 */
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

### 主题

在根元素设置 `data-spui-theme="dark"` 即可切换暗色主题。所有颜色均来自 Token，覆盖变量即可整体换肤：

```css
:root {
  --spui-color-primary: #0f766e;
  --spui-primary-100: #0f766e;
  --spui-primary-90: #0d9488;
  --spui-radius-xl: 14px;
}
```

---

## 组件

完整交互示例见 [`docs/components.html`](docs/components.html)。所有类名以 `spui-` 开头，修饰符采用 `--modifier` 形式。

### Button

- 变体：`--primary`、`--secondary`、`--white`、`--destructive`、`--destructive-secondary`，另有 `--ghost`、`--link`
- 尺寸：默认 48px、`--md` 40px、`--sm` 36px
- 组合：常规、`--icon`（图标 + 文字）、`--icon-only`（正方形）
- 状态：hover、active、disabled、`focus-visible` 焦点环由 CSS 完整覆盖
- 示例类：`--google`、`--facebook`、`--apple`、`--paypal`

### Input

- 尺寸：`--lg` 44px、`--md` 40px、`--sm` 36px
- 类型：常规输入、带前缀图标、密码（可见性切换）、媒体前缀、搜索框 `.spui-search`、数字步进 `.spui-number`、文本域 `.spui-textarea`、原生下拉 `.spui-select-native`
- 状态：默认、填充、聚焦、禁用、成功（`--success`）、错误（`--error` 或 `.spui-field--error`）

### Dropdown

自定义下拉菜单，支持占位符、选中值回填、图标变体与三档尺寸。通过 `data-spui-dropdown-toggle` 与 `data-value` 驱动。

### Selection

Checkbox（支持半选状态）、Radio、Switch（三档尺寸）、Selector（可选中的胶囊标签）、Slider（单滑块与双滑块区间）、Segmented 分段控件（三档尺寸）。

### Navigation

横向标签页（文字 / 图标 / Pill 样式）、纵向标签页、面包屑、分页、横向与纵向步骤条、分段进度指示器、手风琴（支持单展开模式）、侧边导航（浅色 / 深色 / 白色）、顶部导航（浅色 / 深色）。

### Feedback

全局通知与浮动 Toast（primary / success / warning / danger / neutral 五种语义色，各含实心与浅色两种样式）、纯 CSS Tooltip（上下左右四个方向）、Modal（七种预设类型见 [`pages/modals.html`](pages/modals.html)）。

### Table

浅色与实心表头、三档行高、勾选行（含全选与半选状态）、图片行、输入框实时过滤。

### Choose

日历与区间日历、普通 / 分类 / 勾选式下拉列表、普通与分组菜单、Autocomplete 自动补全。

### Other

缩略图（120 至 24px）、头像（图标与字母两种形式，五色六尺寸）、Badge（浅色、实心、圆点）、可交互星级评分（支持半星）、Tag、Counter、Loader（圆环与三点）、线性进度条、环形进度条。

### General

12 列栅格（`.spui-row` / `.spui-col-1` 至 `.spui-col-12`）、四种卡片表面（flat / shadow / border / border + shadow）、间距工具类与 Spacer。

---

## 图表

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
| `line` / `area` | 折线图与面积图，多系列、平滑曲线 | `labels`、`series`、`yMin`、`yMax`、`yTicks`、`marker`、`area` |
| `bar` | 圆角柱状图，可高亮单柱并显示提示 | `values`、`labels`、`barWidth`、`activeIndex`、`grid` |
| `donut` | 环形图，支持中心数值 | `segments`、`size`、`stroke`、`center` |
| `funnel` | 漏斗图 | `stages`（`label`、`value`、`valueLabel`） |
| `map` | 点阵世界地图，支持高亮点与标记 | `highlight`、`markers`、`color`、`activeColor` |
| `sparkline` | 迷你趋势线 | `values`、`color`、`fill` |

---

## JavaScript 行为

### 全局 API

`window.SPUI` 暴露以下方法：

```js
SPUI.toast('Product saved', { type: 'success', duration: 3200 });
SPUI.openModal(document.querySelector('#myModal'));
SPUI.closeModal(document.querySelector('#myModal'));
SPUI.icon('bell', { size: 20 });
SPUI.charts.refresh();
```

### 数据属性

| 属性 | 挂载位置 | 行为 |
| --- | --- | --- |
| `data-spui-dropdown-toggle` | `.spui-dropdown__toggle` | 打开 / 关闭同一容器内的 `.spui-dropdown__menu` |
| `data-value` | `.spui-dropdown__item` | 选中后回填 `.spui-dropdown__value` 并触发 `spui:select` 事件 |
| `data-spui-modal-open="#id"` | 任意按钮或链接 | 打开指定弹窗 |
| `data-spui-modal-close` / `data-spui-modal-overlay` | 弹窗内按钮 / 遮罩 | 关闭弹窗，`Esc` 同样生效 |
| `data-spui-tabs="#panels"` | 标签页容器 | 配合 `data-spui-tab data-spui-target="x"` 切换 `[data-spui-panel="x"]` |
| `data-spui-segment="value"` | `.spui-segmented__item` | 切换分段控件激活项，触发 `spui:segment` 事件 |
| `data-spui-accordion-trigger` | 手风琴标题按钮 | 展开 / 收起面板；容器加 `data-spui-single` 时仅保留一项展开 |
| `data-spui-check-all="#table"` / `data-spui-check-item` | 复选框 | 全选、取消全选与半选状态同步 |
| `data-spui-table-filter="#table"` | 搜索输入框 | 按行文本实时过滤表格 |
| `data-spui-toast="Message"` | 任意可点击元素 | 点击后弹出成功提示 |
| `data-spui-tooltip="Text"` + `data-spui-placement` | 任意元素 | 纯 CSS Tooltip，支持 `top` / `bottom` / `left` / `right` |
| `data-spui-password-toggle="#input"` | 输入框后缀按钮 | 切换密码明文显示 |
| `data-spui-number-btn="up\|down"` | `.spui-number__btn` | 数字步进 |
| `data-spui-rating` / `data-spui-rating-star="n"` | 评分组件 / 星标 | 点击设置评分，支持 `data-value` 初始值与半星显示 |
| `data-spui-theme-toggle` | 任意按钮 | 切换明暗主题并写入 `localStorage` |
| `data-spui-sidebar-toggle` | 任意按钮 | 移动端展开 / 收起侧边栏 |
| `data-spui-chart='{...}'` | 任意容器 | 渲染 SVG 图表 |
| `data-spui-autocomplete` | `.spui-autocomplete` | 自动补全输入过滤 |

---

## 页面

全部页面位于 `pages/`，使用同一套 `tools/lib.mjs` 布局模板（顶栏、侧边栏与内容区），便于对照阅读。

| 分组 | 页面 |
| --- | --- |
| Dashboards | `dashboard.html`、`dashboard-2.html`、`dashboard-3.html`、`dashboard-4.html`、`dashboard-dark.html`、`dashboard-white.html` |
| Commerce | `orders.html`、`products.html`、`add-product.html`、`categories.html`、`create-category.html`、`customers.html`、`add-customer.html`、`customer-info.html`、`coupons.html`、`create-coupon.html` |
| Content | `inbox.html`、`knowledge-base.html`、`article.html`、`reports.html` |
| Settings | `settings.html`、`settings-notifications.html`、`pricing.html` |
| Authentication | `auth/login.html`、`auth/register.html`、`auth/password-reset.html`、`auth/email-confirmation.html`、`auth/registration-complete.html` |
| States | `orders-empty.html`、`products-empty.html`、`categories-empty.html`、`customers-empty.html`、`modals.html`、`ui-cards.html` |

其中 `products.html` 演示删除确认与操作成功两种弹窗流程；`customers.html` 与 `coupons.html` 演示多标签页筛选；`pricing.html` 演示月付 / 年付切换与手风琴常见问题。

---

## 浏览器支持与可访问性

- 目标为现代常青浏览器：Chrome / Edge 105+、Firefox 121+、Safari 15.4+（个别增强样式使用 `:has()`，不支持时自动降级为无高亮状态）
- 响应式断点：1180px、900px、620px；已在 1440px 与 375px 宽度下验证无横向溢出
- 交互组件均保留键盘操作路径：`Esc` 关闭下拉与弹窗，`focus-visible` 显示焦点环
- 图标默认为装饰性并带 `aria-hidden`；表单控件均有关联标签；弹窗带 `role="dialog"` 与 `aria-modal`
- 尊重 `prefers-reduced-motion`，在该偏好下关闭动画与平滑滚动

## 构建与部署

构建脚本 `tools/build.mjs` 只使用 Node.js 内置模块，执行以下步骤：

1. 按序号拼接 `src/css/*.css` 为 `dist/css/simple-portal-ui.css` 与 `dist/css/docs.css`
2. 由 `tools/icons.mjs` 与 `tools/illustrations.mjs` 生成 `dist/js/spui-icons.js`
3. 复制交互与图表脚本到 `dist/js/`
4. 运行 `tools/pages/*` 与 `tools/docs/*` 模板，输出 `docs/`、`pages/` 与根目录 `index.html`

仓库内置 GitHub Pages 工作流（`.github/workflows/pages.yml`）：推送到 `main` 分支后自动构建并发布整站。首次启用时请在仓库 Settings → Pages 中将 Source 设为 GitHub Actions。页面使用相对路径引用资源，也可以直接部署到任意静态服务器或 CDN。

## 参与贡献

欢迎提交 Issue 与 Pull Request。开始之前请阅读 [CONTRIBUTING.md](CONTRIBUTING.md)，其中说明了目录职责、代码约定以及新增组件与页面的流程。

## 许可与署名

本项目以 [MIT License](LICENSE) 发布，© 2026 simple-portal-ui contributors。

- `src/`、`tools/`、`dist/` 中的代码，以及图标与插画均为本项目原创，可用于个人与商业项目
- 视觉风格参照 Modernize 系列后台设计稿重写，仅用于学习与交流；仓库不包含该设计稿的商标或原始素材文件
- 社交登录示例中的 Google、Facebook、Apple、PayPal 名称与标识归各自权利人所有
