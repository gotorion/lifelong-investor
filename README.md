# 终身投资者

个人投资手册站。Astro + Starlight 构建，Markdown 写作，GitHub Pages 自动部署。

## 本地开发

```bash
npm install
npm run dev        # http://localhost:4321/lifelong-investor/
```

## 写作

```bash
npm run new 资产配置 某条新规则    # 生成 frontmatter 骨架
```

在 `src/content/docs/` 下对应目录新建 `.md` 即可，侧边栏自动出现。`title` 改显示名，`sidebar.order` 调顺序。模板参考 `案例复盘/复盘模板.md`、`资产配置/目标配置与再平衡.md`。

每个分类目录有一个 `index.md` 作为该分类概览页，`sidebar.label: 概览`、`sidebar.order: 0`，保证排在首项。

## 构建

```bash
npm run build      # 产物在 dist/
npm run preview
```

`main` 分支推送会触发 GitHub Actions 的 `build-check`。

## 部署（GitHub Pages）

推送到 `main` 会触发 `.github/workflows/deploy.yml` 自动构建并发布到 GitHub Pages。

仓库设置里把 Pages 的 Source 选为 **GitHub Actions**，并在 Actions 变量里配：

| 变量 | 值 |
| --- | --- |
| `SITE_URL` | `https://gotorion.github.io` |
| `BASE_PATH` | `/lifelong-investor` |

项目站部署在 `/lifelong-investor/` 子路径下，所以 `base` 必须设。本地开发默认也用这个 `base`，访问 http://localhost:4321/lifelong-investor/。

域名：绑自定义域名后，把 `BASE_PATH` 删掉或改为 `/`，`SITE_URL` 改成新域名。

## 关于访问控制

GitHub Pages 的免费版只能对 **公开仓库** 发布，且没有内置访问控制。仓库目前公开，内容随之公开。需要限制来访时再换 Cloudflare Pages 并加 Access/Basic Auth（`functions/_middleware.js` 已准备，切换时保留即可）。

注意：GitHub Pages **不支持** Pages Functions，`functions/` 目录在 Pages 部署时不生效，属于未启用的配置，保留无害。

## 结构

```
src/content/docs/
├── start/          使用说明与投资原则
├── 资产配置/
├── 估值与财报/
├── 案例复盘/
└── 工具与方法/
```

## 技术备注

- 公式：`remark-math` + `rehype-katex`，走 `markdown.processor: unified()`。KaTeX 的 CSS 与 woff2 字体在 `public/katex/`，不依赖 CDN。
- 页面里用 Starlight 组件（如首页卡片）需 `.mdx`，已接入 `@astrojs/mdx`，仅首页使用。
- 自定义 404 页需要 `disable404Route: true`，否则与内置路由冲突。
- `package.json` 用 `overrides` 把 KaTeX 钉在 0.19.x，规避原型污染漏洞（CVE 影响 ≤0.18.1）。

## 已知坑（改配置前先看）

- Astro 7 默认 Markdown 处理器不是 unified，用 `remark`/`rehype` 插件必须走 `markdown.processor: unified()`，并显式装 `@astrojs/markdown-remark`（devDependency）。旧的 `markdown.remarkPlugins` 已废弃。
- 页面里用 Starlight 组件必须是 `.mdx`。其余正文页保持 `.md` 即可，不必全站 MDX。
- 分类目录的 `index.md` 是必需的：删掉它，首页和侧边栏里指向该分类的链接就会断。
