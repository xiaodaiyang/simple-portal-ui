# Simple Portal UI

> 一套**零依赖**的后台管理门户 UI 库 —— 设计 Token、11 组组件、181 个线性图标、31 张插画、SVG 图表与 34 个开箱即用的页面。
> 纯 HTML + CSS + 原生 JavaScript，为学习、参考与二次开发而开源（MIT）。

A clean, **dependency-free** admin portal UI kit: design tokens, 11 component groups,
an icon & illustration set, SVG charts and 34 ready-made pages — written in plain HTML,
CSS and vanilla JavaScript. Built as an open learning resource (MIT).

![License](https://img.shields.io/badge/license-MIT-1e5eff)
![Dependencies](https://img.shields.io/badge/dependencies-0-06a561)
![Pages](https://img.shields.io/badge/pages-34-1e5eff)
![Icons](https://img.shields.io/badge/icons-181-7b4dff)

---

## ✨ 特性一览 · Highlights

| 模块 | 内容 |
| --- | --- |
| 🎨 **Foundations** | 6 套色板（General / Primary / Secondary / Red / Green / Yellow，每套 8 阶）、完整字号体系（H1–H6、Subtitle、Body、Caption）、间距 / 圆角 / 阴影 / 动效 Token、内置暗色主题 |
| 🧱 **Components** | 11 组组件：Button、Input、Dropdown、Selection、Navigation、Feedback、Table、Modal、Choose、Other（头像 / 徽章 / 标签 / 评分 / 计数器 / 加载器 / 进度条）、General（栅格 / 卡片 / 间距） |
| 🧩 **Icons & Illustrations** | 181 个 24×24 线性图标（11 个分类）+ 31 张 140×140 扁平插画，全部为项目原创矢量并内联输出 |
| 📈 **Charts** | 无第三方库的 SVG 图表：折线 / 面积、柱状、环形、漏斗、点阵世界地图、迷你趋势线，声明式 `data-spui-chart` JSON 驱动 |
| 🖥️ **Designed Pages** | 4 套 Dashboard、2 套导航风格变体、Orders、Products（含删除 / 成功弹窗）、Add Product、Categories、Create Category、Customers（4 个 Tab）、Add Customer、Customer Info、Coupons、Create Coupon、Inbox、Knowledge Base、Article、Settings ×2、Pricing、Reports、5 个登录注册页、4 个空状态页、Modals、UI Cards |
| 📚 **Docs Site** | 介绍、快速上手、Colors、Typography、Icons、Components 全量演示、Design Variations 对比 |
| ⚙️ **Tooling** | 零依赖 Node 脚本：`npm run build` 拼接 CSS、生成图标运行时、渲染全部静态 HTML；`npm run dev` 本地预览 |

## 🚀 快速开始 · Quick start

**直接使用（无需构建）**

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
    <button class="spui-btn spui-btn--md" type="button">Hello Portal</button>
  </div>
  <script src="dist/js/spui-icons.js" defer></script>
  <script src="dist/js/simple-portal-ui.js" defer></script>
  <!-- 需要图表时 -->
  <script src="dist/js/spui-charts.js" defer></script>
</body>
</html>
```

**本地预览文档站与全部页面**

```bash
# 无需 npm install —— 只依赖 Node.js 18+
npm run dev      # 构建并在 http://localhost:5173 启动预览
npm run build    # 仅重新生成 dist/ + docs/ + pages/ + index.html
npm run clean    # 清理生成物后重新构建
```

打开 <http://localhost:5173/docs/index.html> 查看文档站，<http://localhost:5173/pages/dashboard.html> 查看后台首页。

## 📁 目录结构 · Project structure

```text
simple-portal-ui/
├── dist/                   编译产物（在你的项目里直接引用）
│   ├── css/simple-portal-ui.css   设计 Token + 全部组件 / 页面样式
│   ├── css/docs.css               文档站样式
│   └── js/
│       ├── simple-portal-ui.js    交互核心（下拉、弹窗、Tab、Toast…）
│       ├── spui-icons.js          图标 & 插画运行时
│       └── spui-charts.js         SVG 图表
├── src/
│   ├── css/                01-tokens → 12-pages 分模块维护，按序号拼接
│   └── js/                 交互与图表源码
├── tools/
│   ├── build.mjs           零依赖静态站构建
│   ├── serve.mjs           零依赖本地服务器
│   ├── icons.mjs           图标源（181 个）
│   ├── illustrations.mjs   插画源（31 张）
│   ├── pages/              34 个页面的模板
│   └── docs/               文档站模板
├── docs/                   文档站（生成物）
├── pages/                  全部设计页面（生成物）
├── assets/img/             logo / favicon
├── .github/                Issue / PR 模板 + Pages 部署工作流
├── CONTRIBUTING.md
├── LICENSE                 MIT
└── README.md
```

## 🎯 设计 Token · Design tokens

所有样式都通过 CSS 自定义属性驱动，改几个变量即可换肤：

```css
:root {
  /* 色板：数值越大越深，100 为主色 */
  --spui-primary-100: #1e5eff;
  --spui-primary-30:  #ecf2ff;
  --spui-general-100: #131523;   /* 标题 */
  --spui-general-80:  #5a607f;   /* 正文 */
  --spui-general-40:  #e6e9f4;   /* 边框 */
  --spui-general-30:  #f5f6fa;   /* 页面背景 */

  /* 语义别名 */
  --spui-color-primary: var(--spui-primary-100);
  --spui-color-success: var(--spui-green-100);
  --spui-color-warning: var(--spui-yellow-100);
  --spui-color-danger:  var(--spui-red-100);

  /* 排版（Inter） */
  --spui-font-size-h4: 32px;  --spui-line-height-h4: 44px;
  --spui-font-size-body: 16px; --spui-line-height-body: 24px;

  /* 形状与层次 */
  --spui-radius-sm: 4px;   --spui-radius-xl: 10px;
  --spui-shadow-card: 0 1px 2px rgba(19,21,35,.03), 0 6px 20px rgba(19,21,35,.05);
}
```

内置暗色主题：给 `<html>` 加上 `data-spui-theme="dark"`（文档站顶栏的月亮按钮可切换并记忆）。

完整色板、字号示例见文档站：[Colors](docs/colors.html) · [Typography](docs/typography.html)。

## 🧱 组件 · Components

完整可交互演示见 [`docs/components.html`](docs/components.html)。类名前缀统一为 `spui-`。

- **Button** — 5 种变体（`--primary / --secondary / --white / --destructive / --destructive-secondary`）× 3 种尺寸（`--lg 48px / --md 40px / --sm 36px`）× 3 种组合（常规、`--icon` 图标+文字、`--icon-only`）；社交 / 支付按钮示例；hover / active / disabled / focus 状态
- **Input** — `--lg 44 / --md 40 / --sm 36`，支持前缀图标、后缀动作（密码可见切换）、媒体前缀、搜索框、数字步进器、文本域、原生下拉；状态：默认 / 填充 / 聚焦 / 禁用 / 成功 / 错误
- **Dropdown** — 自定义下拉（`data-spui-dropdown-toggle` + `data-value` 自动回填）
- **Selection** — Checkbox（含 indeterminate）、Radio、Switch（3 尺寸）、Selector、Slider（单 / 双滑块）、Segmented 分段控件
- **Navigation** — 横向 / 纵向 Tabs（文字 / 图标 / Pill）、Breadcrumb、Pagination、横向 / 纵向 Steps、分段进度条、Accordion（支持 `data-spui-single`）、Side nav、Top nav（浅色 / 深色）
- **Feedback** — 全局通知与浮动 Toast（5 种语义色 × 实心 / 浅色）、Tooltip（纯 CSS，4 个方向）、Modal（7 种类型见 [`pages/modals.html`](pages/modals.html)）
- **Table** — 浅色 / 实心表头，3 种行高，Checkbox 行（含全选 + 半选）、图片行、搜索过滤
- **Choose** — 日历 / 区间日历、下拉列表、分组菜单、带勾选菜单、分离菜单、Autocomplete
- **Other** — 缩略图（120→24）、头像（图标 / 字母 × 5 色 × 6 尺寸）、Badge（实心 / 浅色 / 圆点）、Star Rating（可点击、支持半星）、Tag、Counter、Loader、线性进度、环形进度
- **General** — 12 列栅格 `.spui-row` / `.spui-col-*`、卡片样式（flat / shadow / border / border+shadow）、间距工具

## 📈 图表 · Charts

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

支持 `line` / `area` / `bar` / `donut` / `funnel` / `map` / `sparkline`，详见 `src/js/spui-charts.js` 与 [Getting Started](docs/getting-started.html)。

## ⚙️ 交互 · JavaScript API

行为通过 `data-spui-*` 属性声明，无需手写脚本；同时暴露少量全局方法：

```js
SPUI.toast('Product saved', { type: 'success', duration: 3200 });
SPUI.openModal(document.querySelector('#myModal'));
SPUI.closeModal(document.querySelector('#myModal'));
SPUI.icon('bell', { size: 20 });
SPUI.charts.refresh();
```

| 属性 | 作用 |
| --- | --- |
| `data-spui-dropdown-toggle` / `data-value` | 下拉菜单开关与选中回填 |
| `data-spui-modal-open="#id"` / `data-spui-modal-close` / `data-spui-modal-overlay` | 打开 / 关闭弹窗（也支持 `Esc`） |
| `data-spui-tabs="#panels"` + `data-spui-tab data-spui-target="x"` | Tab 切换面板 |
| `data-spui-segment="x"` | 分段控件激活项 |
| `data-spui-accordion-trigger`（父级 `data-spui-single`） | 手风琴展开 / 收起 |
| `data-spui-check-all="#table"` / `data-spui-check-item` | 表格全选 + 半选 |
| `data-spui-table-filter="#table"` | 输入框实时过滤表格行 |
| `data-spui-toast="Message"` | 点击弹出提示 |
| `data-spui-tooltip="Text"` + `data-spui-placement` | 纯 CSS 提示气泡 |
| `data-spui-password-toggle="#input"` | 密码可见切换 |
| `data-spui-number-btn="up|down"` | 数字步进 |
| `data-spui-rating` / `data-spui-rating-star="n"` | 星级评分 |
| `data-spui-theme-toggle` | 明暗主题切换（localStorage 记忆） |
| `data-spui-sidebar-toggle` | 移动端侧栏开关 |

## 📄 页面清单 · Designed pages

| 分组 | 页面 |
| --- | --- |
| Dashboards | `dashboard.html` · `dashboard-2.html` · `dashboard-3.html` · `dashboard-4.html` · 变体 `dashboard-dark.html` / `dashboard-white.html` |
| Commerce | `orders.html` · `products.html` · `add-product.html` · `categories.html` · `create-category.html` · `customers.html` · `add-customer.html` · `customer-info.html` · `coupons.html` · `create-coupon.html` |
| Content | `inbox.html` · `knowledge-base.html` · `article.html` · `reports.html` |
| Settings | `settings.html` · `settings-notifications.html` · `pricing.html` |
| Auth | `auth/login.html` · `auth/register.html` · `auth/password-reset.html` · `auth/email-confirmation.html` · `auth/registration-complete.html` |
| States | `orders-empty.html` · `products-empty.html` · `categories-empty.html` · `customers-empty.html` · `modals.html` · `ui-cards.html` |

所有页面都在 `pages/` 下，全部使用同一套 `tools/lib.mjs` 布局模板（顶栏 + 侧栏 + 内容区），便于对照学习。

## 🌍 部署 · Deploy

仓库自带 GitHub Pages 工作流（`.github/workflows/pages.yml`）：推送到 `main` 后自动执行 `node tools/build.mjs` 并发布整站。
在仓库 **Settings → Pages** 中将 Source 设为 **GitHub Actions** 即可。

> 请从仓库根路径访问站点（如 `https://<user>.github.io/simple-portal-ui/docs/index.html`），
> 根目录的 `index.html` 会自动跳转到文档站。页面引用的是相对路径 `../dist/...`，因此也可以直接把整个仓库丢进任意静态服务器 / CDN。

## 🤝 参与贡献 · Contributing

欢迎 Issue 与 PR！请先阅读 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 📄 许可 · License

[MIT](LICENSE) © 2026 simple-portal-ui contributors

- 代码、图标、插画均为本项目原创，可自由用于个人与商业项目。
- 视觉风格参考 Modernize 系列后台设计稿，仅用于学习交流；文档站与仓库中未使用其商标与素材文件。
- 社交登录示例中的 Google / Facebook / Apple / PayPal 名称与标识归各自权利人所有。
