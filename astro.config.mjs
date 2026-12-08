// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import mdx from '@astrojs/mdx';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { unified } from '@astrojs/markdown-remark';

// 部署后改成自己的域名，例如 'https://invest.example.com'
const site = process.env.SITE_URL || 'http://localhost:4321';

export default defineConfig({
  site,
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
        // KaTeX 样式：公式在构建时渲染成 HTML，这里只需补上对应 CSS
        { tag: 'link', attrs: { rel: 'stylesheet', href: '/katex/katex.min.css' } },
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
