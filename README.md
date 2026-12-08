# 终身投资者

个人投资手册站。Astro + Starlight 构建，Markdown 写作，Cloudflare Pages 部署并加访问控制。

## 本地开发

```bash
npm install
npm run dev        # http://localhost:4321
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

## 部署与私有化

内容本身是公开 HTML，访问控制由托管层负责。两条路线，二选一。

### 路线 A：Cloudflare Access（推荐，免费 50 席）

1. 仓库推 GitHub，Cloudflare Pages 连仓库，构建命令 `npm run build`，输出目录 `dist`，Node 版本读 `.node-version`。
2. 删除 `functions/_middleware.js`（Access 在边缘拦截，不需要 Basic Auth）。
3. Zero Trust → Access → Applications 建自托管应用，绑自定义域名，策略按邮箱白名单。
4. 保护范围写 `/*`，站内搜索索引一并挡住。

### 路线 B：Pages Functions + Basic Auth（无人数上限）

1. 保留 `functions/_middleware.js`。
2. Pages 项目环境变量设 `BASIC_USER`、`BASIC_PASS`，Production 和 Preview 都要设。
3. 本地验证：`printf 'BASIC_USER=me\nBASIC_PASS=x\n' > .dev.vars`，再 `npx wrangler pages dev dist --env-file .dev.vars`。

未设这两个变量时中间件直接放行，`astro dev` / `astro preview` 不受影响。

## 域名

部署后在 Pages 绑定自定义域名，并把 `astro.config.mjs` 顶部 `site` 换成正式域名，或设环境变量 `SITE_URL`。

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
