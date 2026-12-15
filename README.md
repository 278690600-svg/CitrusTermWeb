# CitrusTerm Lab — Website

静态营销站点，为 CitrusTerm 三条产品线提供统一的品牌入口：本地优先 AI 工具实验室。

无框架、无构建步骤、无外部 CDN。直接打开 HTML 或部署到任意静态托管即可。

## Pages

| 文件 | 内容 |
| --- | --- |
| `index.html` | 品牌首页：主视觉、产品矩阵、技术架构、原则、路线图、CTA |
| `products.html` | 产品详情：CitrusTerm / Island / IDE、能力清单、Island 界面画廊、平台矩阵、规格对比、获取方式 |
| `lab.html` | 技术实验室：研究方向、四层架构、技术栈、工程原则、开源许可、进展、FAQ |
| `contact.html` | 关于与联系：直接邮箱、联系表单（mailto）、合作方向 |

共享资源：

```text
assets/
  css/style.css        设计系统与全部页面样式
  js/main.js           导航、滚动动效、画廊、FAQ、表单、复制等交互
  fonts/               自托管 Space Grotesk / JetBrains Mono（woff2）
  img/mark.svg         品牌标识（导航、页脚、favicon）
  img/island-*.webp    CitrusTerm Island 实际界面截图
  img/island-icon.png  Island 应用图标
  img/logo.png         CitrusTerm 标识（下载卡片、OG image）
```

## Preview

在项目目录启动任意静态服务器：

```powershell
python -m http.server 5173
# 打开 http://localhost:5173/
```

也可以直接双击 `index.html`，但建议使用本地服务器以获得正确的相对路径与字体加载行为。

## Design System

- **色彩**：墨黑 `#07080a`、柑橘橙 `#ff7a1a`、紫罗兰 `#8b7cff`、荧光绿状态点 `#b7f07a`。
- **字体**：Space Grotesk（变量字重）+ JetBrains Mono，自托管，无 Google Fonts 请求。
- **布局**：最大内容宽度 1240px，响应式断点 1120 / 900 / 640px。
- **视觉语言**：细线框、微光晕、轨道式主视觉、终端与窗口 mockup、大量等宽角标。
- **动效**：首屏轨道视差、滚动 reveal、数字计数、画廊切换、FAQ 展开；全部尊重 `prefers-reduced-motion`。

## Interactions

`assets/js/main.js` 提供：

- 导航高亮、滚动后头部状态、移动端菜单（`inert` + Escape 关闭 + 焦点恢复）
- 首屏轨道指针视差、滚动进场动画、统计数字递增
- Island 界面画廊（点击 / 方向键切换，`aria-pressed` 状态）
- 产品页粘性子导航 scroll spy
- FAQ 手风琴
- 邮箱复制按钮
- 联系表单校验并生成 `mailto:` 邮件（不经过任何后端，不上传数据）

## Content Accuracy

站点中的产品事实来自三个仓库的 README 与发布说明：

- **CitrusTerm**：AGPL-3.0；可选的商业授权；MCP；PWA；本地 SQLite。
- **CitrusTerm Island**：Apache-2.0；v1.4.0；Windows / Linux / macOS；安装包未签名。
- **CitrusTerm IDE**：原创外壳 MIT；CitrusTerm Assistant 为闭源、可选组件；早期开发阶段。

仅使用可验证的数字（3 条产品线、9 种转换格式、12+ OCR 语言、5 种数据库），没有虚构客户、融资或性能数据。

## QA

已使用 Playwright 在 1440 / 1280 / 1024 / 768 / 430 / 390 / 360px 视口检查：

- 无横向页面溢出；图片全部加载；控制台无报错
- 导航、移动菜单、画廊、FAQ、复制、表单校验与 scroll spy 均正常
- `html-validate` 通过（内联样式为页面局部排版，规则已单独忽略）
- axe-core WCAG 2.0/2.1 A/AA + best-practice 扫描：桌面与移动端均为 0 violations

## Deploy

将整个目录上传到任意静态托管（Cloudflare Pages、Vercel、Netlify、Nginx、对象存储等）。所有资源使用相对路径，可部署在域名根目录或子路径。

## Licensing

本网站的内容与设计归 CitrusTerm Lab 所有。三款产品的代码分别遵循其仓库中的 AGPL-3.0 / Apache-2.0 / MIT 许可；商业授权与 OEM 咨询：`278690600@qq.com`。
