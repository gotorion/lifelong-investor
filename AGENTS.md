# 项目约定

Astro + Starlight 投资手册站。改动后必须 `npm run build` 通过且无 WARN。

- 内容在 `src/content/docs/`，中文目录名即 URL。每个分类必须有 `index.md` 概览页。
- 公式用 `$...$` / `$$...$$`，KaTeX 在构建期渲染，字体本地放在 `public/katex/`。
- 部署在 GitHub Pages 的 `/lifelong-investor/` 子路径，`base` 必须保持。内容里的站内链接一律写相对路径，CI 会给侧边栏和资源自动加前缀，手写绝对路径会漏掉前缀。
- 本地默认 base 与线上一致，开发访问 http://localhost:4321/lifelong-investor/
- 依赖漏洞用 `package.json` 的 `overrides` 钉版本，不要在 `dependencies` 里直接写范围了事。
- `functions/` 是 Cloudflare Pages 用的，GitHub Pages 不执行，保留备用。
