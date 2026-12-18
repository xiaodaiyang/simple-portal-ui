# Simple Portal UI

一个零依赖的后台管理门户 UI 库：设计 Token、11 组组件、181 个线性图标、31 张插画、纯 SVG 图表与 34 个页面模板，全部以原生 HTML、CSS 和 JavaScript 实现，采用 MIT 许可开源。

A dependency-free admin portal UI kit — design tokens, 11 component groups, an icon and illustration set, SVG charts and 34 page templates, written in plain HTML, CSS and vanilla JavaScript. Released under the MIT License.

[![License: MIT](https://img.shields.io/badge/license-MIT-1e5eff)](LICENSE)
[![Dependencies: 0](https://img.shields.io/badge/runtime%20dependencies-0-06a561)](#设计原则)
[![Frameworks](https://img.shields.io/badge/bindings-Vue%203%20%C2%B7%20React%20%C2%B7%20Svelte%205-7b4dff)](#多框架支持--framework-bindings)
[![Effects](https://img.shields.io/badge/effects-480%20interactive-19c2ff)](effects/README.md)
[![Version](https://img.shields.io/badge/version-1.0.0-333752)](package.json)

- 在线文档：https://xiaodaiyang.github.io/simple-portal-ui/docs/index.html
- 在线示例：https://xiaodaiyang.github.io/simple-portal-ui/pages/dashboard.html
- 仓库地址：https://github.com/xiaodaiyang/simple-portal-ui

---

## 界面预览

![Simple Portal UI — Dashboard](assets/screenshots/dashboard.png)

| 数据分析看板 | 报表中心 |
| --- | --- |
| ![Analytics dashboard](assets/screenshots/analytics.png) | ![Reports](assets/screenshots/reports.png) |
| 商品管理 | 收件箱会话 |
| ![Products](assets/screenshots/products.png) | ![Inbox](assets/screenshots/inbox.png) |
| 设计 Token 与色板 | 导航布局变体 |
| ![Design tokens](assets/screenshots/tokens.png) | ![Navigation variations](assets/screenshots/variations.png) |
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

Simple Portal UI 将一套现代后台设计系统（Modernize 风格）完整重写为可阅读、可复用、可二次开发的静态 UI 库。它不依赖任何框架、构建工具或第三方运行时，适合以下场景：

- 学习后台设计系统如何从设计 Token 逐层落到组件与页面
- 作为内部管理系统、原型或静态站点的样式与页面基础
- 作为设计稿还原的参考实现，对照 Figma 中的结构、尺寸与配色
- 通过官方 Vue 3、React、Svelte 5 绑定，在主流前端框架中直接复用同一套设计系统与交互组件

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

## 多框架支持 · Framework bindings

Simple Portal UI 以“一套设计系统、多种运行时”的方式组织：根目录的原生实现是参考基准，同时提供 **Vue 3、React、Svelte 5** 三个官方组件绑定包。三者与原生版共享同一份设计 Token、样式表与图标集（`@simple-portal-ui/core`），组件 API 按各框架习惯封装（`v-model`、受控 props、runes / snippets），因此可以在任意主流前端技术栈中获得一致的视觉效果与交互体验。未提供独立绑定的框架可直接使用核心样式表与 `data-spui-*` 数据属性。

| 运行时 | 包名 | 状态 | 在线示例 |
| --- | --- | --- | --- |
| 原生 HTML / CSS / JS | 仓库根目录 `dist/` | 参考实现（34 个页面） | [pages/dashboard.html](https://xiaodaiyang.github.io/simple-portal-ui/pages/dashboard.html) |
| React 18 / 19 | `@simple-portal-ui/react` | 官方绑定（20 个组件 + TypeScript） | [examples/react](https://xiaodaiyang.github.io/simple-portal-ui/examples/react/dist/index.html) |
| Vue 3.4+ | `@simple-portal-ui/vue` | 官方绑定（SFC + `v-model` + 插件） | [examples/vue](https://xiaodaiyang.github.io/simple-portal-ui/examples/vue/dist/index.html) |
| Svelte 5 | `@simple-portal-ui/svelte` | 官方绑定（runes + snippets） | [examples/svelte](https://xiaodaiyang.github.io/simple-portal-ui/examples/svelte/dist/index.html) |

**共享内核** — `packages/core`（`@simple-portal-ui/core`）由根目录构建脚本同步输出：

| 入口 | 文件 | 说明 |
| --- | --- | --- |
| `@simple-portal-ui/core/css` | `simple-portal-ui.css` | 设计 Token 与全部组件样式 |
| `@simple-portal-ui/core/icons` | `icons.mjs` | 181 个图标与 31 张插画的 ESM 数据 |
| `@simple-portal-ui/core/charts` | `spui-charts.js` | 声明式 SVG 图表运行时 |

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

完整 API 对照、组件清单与各框架运行说明见文档站 [Frameworks](docs/frameworks.html)。三个示例应用均为零额外依赖的 Vite 单页应用，源码位于 `examples/{react,vue,svelte}`。

## 效果库 · Effects Lab

仓库同时收录了 [Seokwoooo/lucian-uxui-prompt](https://github.com/Seokwoooo/lucian-uxui-prompt)（MIT，© 2026 Seokwoooo）的 **480 个交互式 UI 效果**，并完成与 Simple Portal UI 设计系统的对接：同一套色板、字体与明暗主题，可直接检索、预览、复制代码或二次同步。

| 集合 | 编号 | 数量 | 内容 |
| --- | --- | --- | --- |
| Essentials | 401–480 | 80 | 生产可用的成品组件：Google / 社交登录、Cookie 同意、定价、FAQ、结账、AI 提示框、提及选择、Agent 步骤、工具审批、签名板、PIN 键盘等 |
| Sections & Motion | 201–400 | 200 | 网站区块与动效：文字动效、Hero 背景、导航、滚动动效、电商定价、数据动效、光标悬停等 |
| Interface Parts | 001–200 | 200 | 界面部件与工作流：按钮、开关选择器、输入搜索、菜单标签、卡片、登录注册、反馈、加载进度、图表、编辑器、分析看板等 |

共 27 个分类，每个效果均为自包含的独立文件（作用域化 `.uNNN` 样式 + IIFE 脚本 + `--ux-*` 变量）。

**三层集成方式**

| 层 | 位置 | 说明 |
| --- | --- | --- |
| Token 桥接 | `effects/spui-bridge.css` | 将上游 `--ux-*` 映射到 `--spui-*` Token（页面、表面、文字、边框、主色、语义色、渐变与缓动曲线），并内置字面量回退值，脱离主样式表也可单独使用 |
| 主题同步 | `src/js/simple-portal-ui.js` | 核心主题切换同时写入 `data-spui-theme` 与 `data-theme`，桥接色板与元素内部暗色样式一致切换 |
| 隔离画廊 | `examples/effects-lab/` | Vite 应用：集合 / 分类 / 关键词筛选、分页、滚动懒加载的 `<iframe srcdoc>` 隔离预览、自适应缩放、放大预览弹窗、一键复制（含 MIT 署名头）、暗色模式 |

**使用单个效果**

```html
<link rel="stylesheet" href="dist/css/simple-portal-ui.css">
<link rel="stylesheet" href="effects/spui-bridge.css">

<div class="ux u001">…效果标记…</div>
<script>…效果脚本…</script>
```

**同步上游**

```bash
npm run effects:sync                              # 浅克隆上游并重新生成 effects/elements 与 manifest
node tools/effects/sync-upstream.mjs --from <dir> # 或指定本地克隆目录
```

- Effects Lab 在线地址：https://xiaodaiyang.github.io/simple-portal-ui/examples/effects-lab/dist/index.html
- 文档说明：[docs/effects.html](docs/effects.html)（含 8 个内嵌实时预览）
- 目录与许可说明：[effects/README.md](effects/README.md)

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
npm run build    # 重新生成 dist/、docs/、pages/ 与根目录 index.html（并同步 packages/core）
npm run clean    # 清理生成物并重新构建

# 多框架绑定与示例应用（首次执行前需 npm install 安装工作区依赖）
npm run build:frameworks   # 构建 @simple-portal-ui/{react,vue,svelte}
npm run build:examples     # 构建 examples/{react,vue,svelte,g2-gsap,effects-lab} → dist/（构建产物已提交）
npm run build:motion       # 仅构建 AntV G2 + GSAP 高级示例
npm run build:effects      # 仅构建 Effects Lab 效果库画廊
npm run effects:sync       # 重新同步 Lucian UX/UI Prompt 上游效果
npm run build:all          # 依次执行以上全部
```

- 文档站：`http://localhost:5173/docs/index.html`
- 页面示例：`http://localhost:5173/pages/dashboard.html`
- 框架示例：`http://localhost:5173/examples/react/dist/index.html`（Vue / Svelte 同理）
- 高级动效示例：`http://localhost:5173/examples/g2-gsap/dist/index.html`
- 效果库画廊：`http://localhost:5173/examples/effects-lab/dist/index.html`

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
├── assets/
│   ├── img/                   logo 与 favicon
│   └── screenshots/           README 预览截图
├── .github/                   Issue / PR 模板与 Pages 工作流
├── CONTRIBUTING.md
├── LICENSE
└── README.md
```

`dist/`、`docs/`、`pages/`、根目录 `index.html` 与 `packages/core/dist/` 均为页面与核心样式构建产物，请修改 `src/` 或 `tools/` 后执行 `npm run build`，不要直接编辑产物。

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

### 可选高级方案：AntV G2 + GSAP

核心图表保持零依赖；当项目需要更丰富的图表交互或独立的动效引擎时，`examples/g2-gsap` 演示如何在**不改变设计 Token 与外壳组件**的前提下叠加 [AntV G2 5](https://g2.antv.antgroup.com/) 与 [GSAP 3](https://gsap.com/)：

| 维度 | 内置 SVG 图表（默认） | AntV G2 5 + GSAP 3 示例 |
| --- | --- | --- |
| 依赖 | 无 | `@antv/g2`、`gsap`（示例应用内） |
| 构建体积（JS，gzip） | 约 8 KB | 约 448 KB |
| 渲染方式 | SVG | Canvas（G2 自适配容器） |
| 能力 | 折线 / 面积 / 柱状 / 环形 / 漏斗 / 点阵地图 / Sparkline，常驻提示、周期切换 | G2：Tooltip、图例筛选、刷选高亮、数据变更过渡（morphing / pathIn / scale）；GSAP：入场时间线、数字滚动、ScrollTrigger、模态框与 Toast 过渡 |
| 无障碍降级 | 纯 CSS `prefers-reduced-motion` | 完整 `prefers-reduced-motion` 分支：直接写入终值、不执行补间 |

示例页面包含：G2 折线图（双系列 + 刷选高亮 + 图例筛选 + 三段周期切换）、柱状图、面积 + 折线组合图、环形图、横向漏斗条、设备占比柱状图；GSAP 负责统计卡片与图表的错峰入场、数字滚动、`ScrollTrigger` 滚动显现、订单详情弹窗时间线以及 Toast 进出场。

- 源码：`examples/g2-gsap/`（`src/charts.ts` 为 G2 图表工厂，`src/main.ts` 为 GSAP 动效与页面交互）
- 在线示例：https://xiaodaiyang.github.io/simple-portal-ui/examples/g2-gsap/dist/index.html
- 文档说明：[docs/frameworks.html#g2-gsap](docs/frameworks.html)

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
| `data-spui-table-pager="#table"` + `data-page-size="5"` | `.spui-pagination` | 客户端分页：动态渲染页码、切片表格行并更新 `[data-spui-table-info]` 计数 |
| `data-spui-chart-sets='{…}'` + `data-spui-chart-select="#chart"` | 图表容器 / 周期下拉 | 切换周期时替换图表数据、指标与图例 |
| `data-spui-composer` / `data-spui-inbox-search` | 收件箱元素 | 发送消息追加到会话、更新预览并按关键字筛选会话 |
| `data-spui-clear-badge` | 通知菜单按钮 | 清除通知计数 |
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
| Effects | `examples/effects-lab/`（Effects Lab 画廊）、`docs/effects.html`（文档与实时预览） |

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

**第三方内容 / Third-party notices**

- `effects/elements/` 目录下的 480 个效果文件来自 [Lucian UX/UI Prompt](https://github.com/Seokwoooo/lucian-uxui-prompt)，以 [MIT License](effects/LICENSE) 授权，© 2026 Seokwoooo。每个文件保留上游署名注释，复用效果时请一并保留；完整说明见 [effects/README.md](effects/README.md)。
- `examples/g2-gsap/` 使用 [AntV G2](https://github.com/antvis/G2)（MIT）与 [GSAP](https://gsap.com/)（Standard "no charge" license），仅作为示例应用的开发依赖。
