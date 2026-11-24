const app = document.getElementById('app');
const search = document.getElementById('search');
document.getElementById('year').textContent = new Date().getFullYear();
let posts = [];

const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

function list(q = '') {
  const k = q.trim().toLowerCase();
  const items = posts.filter(p => !k || (p.title + p.summary + (p.tags || []).join(' ')).toLowerCase().includes(k));
  document.title = '我的心得笔记';
  app.innerHTML = items.length ? items.map(p => `
    <a class="card" href="#/post/${encodeURIComponent(p.slug)}">
      <h2>${esc(p.title)}</h2>
      <div class="meta">${esc(p.date)} ${(p.tags || []).map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div>
      ${p.summary ? `<p>${esc(p.summary)}</p>` : ''}
    </a>`).join('') : '<div class="empty">还没有文章。</div>';
}

async function show(slug) {
  const p = posts.find(x => x.slug === slug);
  if (!p) { app.innerHTML = '<div class="empty">找不到这篇文章。<a href="#/">返回首页</a></div>'; return; }
  const res = await fetch(`posts/${encodeURIComponent(slug)}.md`);
  if (!res.ok) { app.innerHTML = '<div class="empty">文章加载失败。</div>'; return; }
  const body = (await res.text()).replace(/^---[\s\S]*?---\s*/, '');
  document.title = p.title + ' · 我的心得笔记';
  app.innerHTML = `<article><p><a href="#/">← 返回</a></p><h1>${esc(p.title)}</h1>
    <div class="meta">${esc(p.date)} ${(p.tags || []).map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div>
    ${marked.parse(body)}</article>`;
  window.scrollTo(0, 0);
}

function route() {
  const m = location.hash.match(/^#\/post\/(.+)$/);
  if (m) show(decodeURIComponent(m[1])); else list(search.value);
}

search.addEventListener('input', () => { if (location.hash.startsWith('#/post/')) location.hash = '#/'; list(search.value); });
window.addEventListener('hashchange', route);

fetch('posts/index.json').then(r => r.json()).then(d => { posts = d; route(); })
  .catch(() => { app.innerHTML = '<div class="empty">无法加载文章列表。</div>'; });
