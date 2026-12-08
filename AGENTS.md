# 项目约定

Astro + Starlight 投资手册站。改动后必须 `npm run build` 通过且无 WARN。

- 内容在 `src/content/docs/`，中文目录名即 URL。每个分类必须有 `index.md` 概览页。
- 公式用 `$...$` / `$$...$$`，KaTeX 在构建期渲染，字体本地放在 `public/katex/`。
- 站点是私有的，访问控制靠 `functions/_middleware.js`（Basic Auth）或 Cloudflare Access。
- 依赖漏洞用 `package.json` 的 `overrides` 钉版本，不要在 `dependencies` 里直接写范围了事。
