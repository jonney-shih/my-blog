// 用法:
//   node tools/posts.mjs new "文章标题"   新建一篇文章(posts/日期-标题.md)
//   node tools/posts.mjs index            扫描 posts/*.md 重新生成 posts/index.json
import fs from 'node:fs';
import path from 'node:path';
const dir = path.join(import.meta.dirname, '..', 'posts');

function parse(file) {
  const raw = fs.readFileSync(path.join(dir, file), 'utf8');
  const m = raw.match(/^---\n([\s\S]*?)\n---/);
  const meta = {};
  if (m) for (const line of m[1].split('\n')) {
    const i = line.indexOf(':');
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  const slug = file.replace(/\.md$/, '');
  return {
    slug,
    title: meta.title || slug,
    date: meta.date || slug.slice(0, 10),
    summary: meta.summary || '',
    tags: (meta.tags || '').split(/[,，]/).map(s => s.trim()).filter(Boolean),
  };
}

function index() {
  const all = fs.readdirSync(dir).filter(f => f.endsWith('.md')).map(parse)
    .sort((a, b) => b.date.localeCompare(a.date) || b.slug.localeCompare(a.slug));
  fs.writeFileSync(path.join(dir, 'index.json'), JSON.stringify(all, null, 2) + '\n');
  console.log(`已生成 index.json,共 ${all.length} 篇`);
}

const [cmd, ...rest] = process.argv.slice(2);
if (cmd === 'new') {
  const title = rest.join(' ').trim();
  if (!title) { console.error('请提供标题'); process.exit(1); }
  const date = new Date().toISOString().slice(0, 10);
  const name = `${date}-${title.replace(/[\\/:*?"<>|\s]+/g, '-')}.md`;
  const f = path.join(dir, name);
  if (fs.existsSync(f)) { console.error('文件已存在:', name); process.exit(1); }
  fs.writeFileSync(f, `---\ntitle: ${title}\ndate: ${date}\nsummary: \ntags: \n---\n\n在这里写正文…\n`);
  console.log('已创建 posts/' + name);
  index();
} else if (cmd === 'index') index();
else console.log('用法: node tools/posts.mjs new "标题" | index');
