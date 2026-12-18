# Contributing to Simple Portal UI

感谢你愿意改进 Simple Portal UI！无论是修 bug、补组件、改文档还是纠正一个像素的对齐，都非常欢迎。

## 开发流程 · Workflow

```bash
# 1. Fork 并克隆
git clone https://github.com/<you>/simple-portal-ui.git
cd simple-portal-ui

# 2. 创建分支
git checkout -b feat/my-component

# 3. 本地预览（零依赖，只需 Node.js 18+）
npm run dev        # http://localhost:5173/docs/index.html

# 4. 提交前重新生成产物并自查
npm run build
git status         # dist/ docs/ pages/ 的生成物需要一起提交
```

## 改哪里？· Where to change what

| 想修改的内容 | 文件 |
| --- | --- |
| 颜色、字号、间距、圆角、阴影等 Token | `src/css/01-tokens.css` |
| 基础样式 / 排版工具类 | `src/css/02-base.css` |
| 应用外壳（顶栏、侧栏、页面标题、栅格） | `src/css/03-layout.css` |
| 按钮、表单、导航、反馈、数据展示、选择器、图表外壳 | `src/css/04-*.css` – `10-charts.css` |
| 具体页面的组合样式 | `src/css/12-pages.css` |
| 文档站样式（仅 docs 使用） | `src/css/11-docs.css` |
| 交互行为 | `src/js/simple-portal-ui.js` |
| 图表渲染 | `src/js/spui-charts.js` |
| 图标 / 插画源 | `tools/icons.mjs` / `tools/illustrations.mjs` |
| 页面模板 | `tools/pages/*.mjs` |
| 文档模板 | `tools/docs/*.mjs` |
| 共享布局、导航、头像、缩略图等模板工具 | `tools/lib.mjs` |
| 多框架架构说明与组件 API 约定 | `tools/frameworks/SPEC.md` |
| React 绑定 / 示例 | `packages/react/`、`examples/react/` |
| Vue 3 绑定 / 示例 | `packages/vue/`、`examples/vue/` |
| Svelte 5 绑定 / 示例 | `packages/svelte/`、`examples/svelte/` |
| 效果库上游同步脚本 / 精选清单 | `tools/effects/sync-upstream.mjs`、`tools/effects/featured.mjs` |
| 效果库画廊（Effects Lab） | `examples/effects-lab/` |
| 效果文件 / Token 桥接 / 预览生成 | `effects/elements/`、`effects/spui-bridge.css`、`tools/effects/build-previews.mjs` |
| 效果库文档页 | `tools/docs/effects.mjs` |

> 注意：`dist/`、`docs/`、`pages/`、`index.html`、`packages/core/dist/` 与 `effects/previews/` 都是构建产物。**不要直接手改**，请修改 `src/` 或 `tools/` 后执行 `npm run build`。

效果目录 `effects/elements/` 由 `npm run effects:sync` 从上游生成，不要手动编辑；如需升级效果库请运行同步脚本并提交更新后的文件与 `manifest.json`。修改 `effects/spui-bridge.css` 或在 `tools/effects/featured.mjs` 中调整精选效果后，重新执行 `npm run build` 生成预览页。框架绑定与示例使用 npm workspaces 管理：首次构建前在仓库根目录执行一次 `npm install`，随后可用 `npm run build:frameworks`、`npm run build:examples`、`npm run build:motion`、`npm run build:effects` 或 `npm run build:all` 重新生成产物。新增或调整框架组件时请同步更新 `tools/frameworks/SPEC.md` 与 `docs/frameworks.html`。

## 代码约定 · Conventions

- **零运行时依赖**：不要引入框架、图标字体、CSS 框架或第三方脚本。
- **类名**：统一使用 `spui-` 前缀，BEM 风格（`.spui-card__title`、`.spui-btn--primary`）。
- **数据属性**：交互钩子使用 `data-spui-*`，避免绑定在 class 上。
- **颜色 / 尺寸**：在组件 CSS 中通过 `var(--spui-*)` 引用 Token，避免写死十六进制色值（数据可视化颜色除外）。
- **JS 新特性**：目标为现代浏览器 + 可读性优先；每个交互模块写在同一个 IIFE 中，处理函数挂在 `document` 委托上。
- **可访问性**：按钮使用 `<button type="button">`（提交按钮除外）；图标装饰性加 `aria-hidden`；表单控件配标签；弹窗带 `role="dialog"` 与 `aria-modal`；保留 `:focus-visible` 可见焦点。
- **响应式**：新组件至少在 1440px 与 375px 宽度下检查，不产生横向滚动。
- **新增图标**：加在 `tools/icons.mjs` 的 `icons` 与 `iconCategories` 中（24×24、描边 1.6、`currentColor`）。
- **新增页面**：
  1. 在 `tools/pages/` 里写模板函数，使用 `appPage({ title, active, content })`；
  2. 在 `tools/pages/index.mjs` 注册；
  3. 如果是新的图标/插画引用，确认 `hasIcon()` 能命中；
  4. `npm run build` 并截图检查。
- **图表配置**：`data-spui-chart` 值为单引号属性内的 JSON（内部不能出现单引号）。

## 提交信息 · Commit messages

使用 Conventional Commits：

```text
feat: add timeline component
fix: correct table row height for image rows
style: tighten sidebar spacing on 900px viewports
docs: document data-spui-toast attribute
refactor: extract calendar grid builder
chore: bump build output
```

## Pull Request 检查清单

- [ ] `npm run build` 无报错且生成物已提交
- [ ] 在 1440px 截图确认效果（布局改动请附带移动端截图）
- [ ] 交互在鼠标 + 键盘下都可用，`Esc` 能关闭浮层
- [ ] 没有新增运行时依赖 / 临时 Figma 链接 / 密钥
- [ ] 文档（`docs/components.html`、README 或 `tools/docs/` 模板）已同步更新

## 报告问题

请使用仓库的 Issue 模板，尽量附上页面地址、浏览器与视口宽度；如果是视觉问题，截图最直观。

## 许可

提交贡献即表示你同意以 [MIT License](LICENSE) 发布你的贡献，并确认提交内容不包含第三方受版权保护的素材。
