// 用法: node tools/import-report.mjs <报告.md> [日期YYYY-MM-DD]
// 把 ai-paper-monitoring 产生的每日报告转成博客文章 posts/日期-AI前沿每日简报.md
import fs from 'node:fs';
import path from 'node:path';
const [src, dateArg] = process.argv.slice(2);
if (!src) { console.error('请提供报告路径'); process.exit(1); }
const date = dateArg || path.basename(src).slice(0, 10);
let body = fs.readFileSync(src, 'utf8').replace(/^\uFEFF/, '').replace(/^# .*\n+/, '');
const items = (body.match(/^### /gm) || []).length;
const name = `${date}-AI前沿每日简报.md`;
const front = `---\ntitle: AI 前沿每日简报 · ${date}\ndate: ${date}\nsummary: 共 ${items} 则论文、会议论文与消息。\ntags: AI前沿, 每日简报\n---\n\n`;
fs.writeFileSync(path.join(import.meta.dirname, '..', 'posts', name), front + body);
console.log('已写入 posts/' + name);
