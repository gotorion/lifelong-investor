// 用法: node scripts-new-note.mjs 资产配置 我的新笔记
import { writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const [dir, name] = process.argv.slice(2);
if (!dir || !name) {
  console.error('用法: node scripts-new-note.mjs <目录> <标题>');
  process.exit(1);
}

const base = join('src', 'content', 'docs', dir);
if (!existsSync(base)) mkdirSync(base, { recursive: true });

const file = join(base, `${name}.md`);
if (existsSync(file)) {
  console.error('已存在:', file);
  process.exit(1);
}

const body = `---
title: ${name}
description:
---

`;

writeFileSync(file, body, 'utf8');
console.log('已创建:', file);
