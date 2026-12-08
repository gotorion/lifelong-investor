// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import mdx from '@astrojs/mdx';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { unified } from '@astrojs/markdown-remark';

// 部署信息由 CI 注入（GitHub Pages 项目站需带子路径）；本地默认留空，访问根路径即可
const site = process.env.SITE_URL || 'http://localhost:4321';
const base = process.env.BASE_PATH || '/lifelong-investor';

export default defineConfig({
  site,
  base,
  markdown: {
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [rehypeKatex],
    }),
  },
  integrations: [
    starlight({
      title: '终身投资者',
      description: '一份写给自己的投资手册：资产配置、估值与财报、案例复盘、工具与方法。',
      defaultLocale: 'root',
      locales: {
        root: { label: '简体中文', lang: 'zh-CN' },
      },
      pagination: true,
      // 用 src/content/docs/404.md 自定义 404 页
      disable404Route: true,
      lastUpdated: true,
      tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 3 },
      favicon: '/favicon.svg',
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/' }],
      head: [
        // KaTeX 样式：构建时已渲染成 HTML，这里只补 CSS。路径要带 base，否则部署在子路径下 404
        { tag: 'link', attrs: { rel: 'stylesheet', href: `${base.replace(/\/$/, '')}/katex/katex.min.css` } },
      ],
      customCss: ['./src/styles/custom.css'],
      sidebar: [
        {
          label: '开始',
          items: [
            { label: '这份手册怎么用', slug: 'start/怎么用' },
            { label: '我的投资原则', slug: 'start/投资原则' },
          ],
        },
        { label: '资产配置', items: [{ autogenerate: { directory: '资产配置' } }] },
        { label: '估值与财报', items: [{ autogenerate: { directory: '估值与财报' } }] },
        { label: '案例复盘', items: [{ autogenerate: { directory: '案例复盘' } }] },
        { label: '工具与方法', items: [{ autogenerate: { directory: '工具与方法' } }] },
      ],
    }),
    // 仅首页使用 Starlight 的卡片组件，故只需 index.mdx
    mdx(),
  ],
});
