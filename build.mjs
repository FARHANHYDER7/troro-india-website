#!/usr/bin/env node
// Builds the site into dist/.
//
//   node build.mjs           build once
//   node build.mjs --dev     build, serve on http://localhost:8080 and rebuild when a file changes
//
// No packages needed, only Node 18 or newer. What it does:
//   1. copies public/ (images, videos, the admin) into dist/
//   2. joins src/styles/*.css into dist/css/site.css, and copies src/scripts/*.js into dist/js/
//   3. renders every page in src/pages/ (and one page per blog post in content/blog/)
//   4. writes sitemap.xml, robots.txt, the blog RSS feed, and Netlify's _redirects

import fs from 'node:fs/promises';
import fss from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import crypto from 'node:crypto';
import { spawn } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { frontmatter } from './src/lib/frontmatter.mjs';
import { markdown, plainText } from './src/lib/markdown.mjs';
import { renderPage } from './src/layout/page.mjs';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const r = (...p) => path.join(ROOT, ...p);
const DIST = r('dist');
const readJSON = async p => JSON.parse(await fs.readFile(r(p), 'utf8'));

async function loadPosts() {
  const dir = r('content/blog');
  const files = (await fs.readdir(dir).catch(() => [])).filter(f => f.endsWith('.md')).sort();
  const posts = [];
  for (const f of files) {
    const { data, body } = frontmatter(await fs.readFile(path.join(dir, f), 'utf8'));
    if (data.draft === true) continue;
    const slug = f.replace(/\.md$/, '').replace(/^\d{4}-\d{2}-\d{2}-/, '');
    const date = String(data.date || '').slice(0, 10) || new Date().toISOString().slice(0, 10);
    const text = plainText(body);
    posts.push({
      slug, date, updated: data.updated ? String(data.updated).slice(0, 10) : null,
      title: String(data.title || slug), description: String(data.description || text.slice(0, 155)),
      cover: data.cover || '', coverAlt: data.coverAlt || '', tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
      html: markdown(body), minutes: Math.max(1, Math.round(text.split(' ').length / 200)),
    });
  }
  return posts.sort((a, b) => b.date.localeCompare(a.date));
}

const minifyCSS = css => css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').replace(/\s*([{};,>])\s*/g, '$1').replace(/;}/g, '}').trim();
const xml = s => String(s).replace(/[<>&'"]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' }[c]));

async function build() {
  const t0 = Date.now();
  const cfg = await readJSON('site.config.json');
  const site = {
    cfg,
    settings: await readJSON('data/settings.json'),
    films: (await readJSON('data/films.json')).films,
    media: await readJSON('data/media.json'),
    installers: (await readJSON('data/installers.json')).studios,
    pebble: await readJSON('data/pebble.json'),
    posts: await loadPosts(),
  };
  const base = cfg.url.replace(/\/$/, '');

  await fs.rm(DIST, { recursive: true, force: true });
  await fs.cp(r('public'), DIST, { recursive: true });

  // Styles and scripts, with a version stamp so browsers pick up changes straight away.
  const cssFiles = (await fs.readdir(r('src/styles'))).filter(f => f.endsWith('.css')).sort();
  const css = minifyCSS((await Promise.all(cssFiles.map(f => fs.readFile(r('src/styles', f), 'utf8')))).join('\n'));
  const jsFiles = (await fs.readdir(r('src/scripts'))).filter(f => f.endsWith('.js'));
  const js = await Promise.all(jsFiles.map(async f => [f, await fs.readFile(r('src/scripts', f), 'utf8')]));
  site.version = crypto.createHash('sha1').update(css + js.map(x => x[1]).join('')).digest('hex').slice(0, 10);
  await fs.mkdir(path.join(DIST, 'css'), { recursive: true });
  await fs.mkdir(path.join(DIST, 'js'), { recursive: true });
  await fs.writeFile(path.join(DIST, 'css/site.css'), css);
  for (const [f, src] of js) await fs.writeFile(path.join(DIST, 'js', f), src);

  // Pages
  const pageFiles = (await fs.readdir(r('src/pages'))).filter(f => f.endsWith('.mjs'));
  const pages = [];
  for (const f of pageFiles) {
    const mod = await import(pathToFileURL(r('src/pages', f)).href);
    const out = mod.default(site);
    pages.push(...(Array.isArray(out) ? out : [out]));
  }
  for (const page of pages) {
    const file = page.file || path.join(page.path.replace(/^\//, ''), 'index.html');
    const dest = path.join(DIST, file);
    await fs.mkdir(path.dirname(dest), { recursive: true });
    await fs.writeFile(dest, renderPage(site, page));
  }

  // Sitemap, robots.txt and the blog feed
  const today = new Date().toISOString().slice(0, 10);
  const listed = pages.filter(p => !p.noindex && !(p.section === 'pebble' && cfg.pebble.useSubdomain)).sort((a, b) => (a.path === '/' ? -1 : b.path === '/' ? 1 : a.path.localeCompare(b.path)));
  const postDate = Object.fromEntries(site.posts.map(p => [`/blog/${p.slug}/`, p.updated || p.date]));
  const urls = listed.map(p => ({ loc: base + p.path, lastmod: postDate[p.path] || today }));
  if (cfg.pebble.useSubdomain) urls.push({ loc: cfg.pebble.subdomainUrl, lastmod: today });
  await fs.writeFile(path.join(DIST, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `  <url><loc>${xml(u.loc)}</loc><lastmod>${u.lastmod}</lastmod></url>`).join('\n')}\n</urlset>\n`);
  await fs.writeFile(path.join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /admin/\n\nSitemap: ${base}/sitemap.xml\n`);
  await fs.writeFile(path.join(DIST, 'blog/feed.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>${xml(cfg.name)} blog</title><link>${base}/blog/</link><description>Paint protection film and window film advice from ${xml(cfg.name)}.</description><language>en-in</language>\n${site.posts.map(p => `<item><title>${xml(p.title)}</title><link>${base}/blog/${p.slug}/</link><guid>${base}/blog/${p.slug}/</guid><pubDate>${new Date(p.date + 'T09:00:00+05:30').toUTCString()}</pubDate><description>${xml(p.description)}</description></item>`).join('\n')}\n</channel></rss>\n`);

  // Netlify redirects: Pebble's subdomain when it is switched on. (Old #films style links are handled in scripts/core.js.)
  const pebbleHost = cfg.pebble.useSubdomain ? new URL(cfg.pebble.subdomainUrl).host : null;
  const netlify = [
    '# Written by build.mjs. Edit site.config.json, not this file.',
    ...(pebbleHost ? [`https://${pebbleHost}/  /pebble/  200!`, `/pebble/  ${cfg.pebble.subdomainUrl}  301!`] : []),
  ];
  await fs.writeFile(path.join(DIST, '_redirects'), netlify.join('\n') + '\n');

  console.log(`Built ${pages.length} pages (${site.posts.length} blog posts) into dist/ in ${Date.now() - t0} ms`);
}

// ---------- Dev server: serves dist/ and rebuilds on change ----------
function serve(port) {
  const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.xml': 'application/xml', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.mp4': 'video/mp4', '.pdf': 'application/pdf', '.yml': 'text/yaml', '.txt': 'text/plain', '.webmanifest': 'application/manifest+json' };
  http.createServer(async (req, res) => {
    let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (p.endsWith('/')) p += 'index.html';
    let file = path.join(DIST, path.normalize(p).replace(/^(\.\.[/\\])+/, ''));
    if (!fss.existsSync(file) && fss.existsSync(file + '/index.html')) { res.writeHead(301, { Location: p + '/' }); return res.end(); }
    if (!fss.existsSync(file)) { res.writeHead(404, { 'Content-Type': types['.html'] }); return fss.createReadStream(path.join(DIST, '404.html')).pipe(res); }
    const stat = fss.statSync(file), type = types[path.extname(file)] || 'application/octet-stream';
    const range = req.headers.range && /bytes=(\d*)-(\d*)/.exec(req.headers.range);
    if (range) {
      const start = range[1] ? +range[1] : 0, end = range[2] ? +range[2] : stat.size - 1;
      res.writeHead(206, { 'Content-Type': type, 'Content-Range': `bytes ${start}-${end}/${stat.size}`, 'Accept-Ranges': 'bytes', 'Content-Length': end - start + 1, 'Cache-Control': 'no-cache' });
      return fss.createReadStream(file, { start, end }).pipe(res);
    }
    res.writeHead(200, { 'Content-Type': type, 'Content-Length': stat.size, 'Accept-Ranges': 'bytes', 'Cache-Control': 'no-cache' });
    fss.createReadStream(file).pipe(res);
  }).listen(port, () => console.log(`Serving dist/ on http://localhost:${port}`));
}

if (process.argv.includes('--dev')) {
  // Each rebuild runs in a fresh Node process, so edited page and section modules are always reloaded.
  const run = () => new Promise(res => spawn(process.execPath, [fileURLToPath(import.meta.url)], { stdio: 'inherit' }).on('exit', res));
  await run();
  const port = +(process.env.PORT || process.argv[process.argv.indexOf('--dev') + 1] || 8080) || 8080;
  serve(port);
  let timer = null, busy = false;
  for (const dir of ['src', 'data', 'content', 'public', 'site.config.json']) {
    if (!fss.existsSync(r(dir))) continue;
    fss.watch(r(dir), { recursive: true }, () => {
      clearTimeout(timer);
      timer = setTimeout(async () => { if (busy) return; busy = true; await run(); busy = false; }, 150);
    });
  }
} else {
  await build();
}
