// Blog: /blog/ and one page per post at /blog/<slug>/. Posts are Markdown files in content/blog,
// written and edited in the admin at /admin/. The RSS feed is written by build.mjs.
import { html, raw } from '../lib/html.mjs';
import { links } from '../lib/site.mjs';
import { postCard, formatDate } from '../sections/blog/card.mjs';

export default function blog(site) {
  const { cfg, posts } = site;
  const base = cfg.url.replace(/\/$/, '');
  const index = {
    path: '/blog/',
    section: 'blog',
    title: 'Blog: paint protection film and window film advice',
    description: 'Guides from Troro India on paint protection film, window film, choosing a film and caring for it after fitting.',
    breadcrumbs: [['Blog', '/blog/']],
    jsonld: [{ '@context': 'https://schema.org', '@type': 'Blog', name: `${cfg.name} blog`, url: base + '/blog/', blogPost: posts.map(p => ({ '@type': 'BlogPosting', headline: p.title, url: base + links.post(p.slug), datePublished: p.date })) }],
    body: html`
<div class="page">
  <div class="ph">
    <p class="crumb"><a href="/">Troro India</a> / Blog</p>
    <h1 class="disp">The Troro<br>blog</h1>
    <p class="lead">Advice on paint protection film and window film: what to choose, what the numbers mean and how to look after it.</p>
  </div>
  ${posts.length ? html`<div class="blog-list">${posts.map(p => postCard(p))}</div>` : html`<p class="blog-empty">New posts are on the way.</p>`}
</div>`,
  };
  const pages = posts.map((post, i) => {
    const more = posts.filter(p => p.slug !== post.slug).slice(0, 3);
    return {
      path: links.post(post.slug),
      section: 'blog',
      title: post.title,
      description: post.description,
      image: post.cover || null,
      ogType: 'article',
      breadcrumbs: [['Blog', '/blog/'], [post.title, links.post(post.slug)]],
      jsonld: [{
        '@context': 'https://schema.org', '@type': 'BlogPosting', headline: post.title, description: post.description,
        datePublished: post.date, dateModified: post.updated || post.date, mainEntityOfPage: base + links.post(post.slug),
        image: post.cover ? base + post.cover : base + cfg.ogImage, keywords: post.tags.join(', '),
        author: { '@type': 'Organization', name: cfg.name, url: base + '/' }, publisher: { '@id': base + '/#organization', '@type': 'Organization', name: cfg.name, logo: { '@type': 'ImageObject', url: base + '/assets/brand/troro-logo.png' } },
      }],
      body: html`
<article class="post">
  <header class="post-head">
    <p class="crumb"><a href="/">Troro India</a> / <a href="/blog/">Blog</a></p>
    <p class="bmeta"><time datetime="${post.date}">${formatDate(post.date)}</time> &nbsp;/&nbsp; ${post.minutes} min read${post.tags.length ? html` &nbsp;/&nbsp; ${post.tags.join(', ')}` : ''}</p>
    <h1 class="disp">${post.title}</h1>
    <p class="lead">${post.description}</p>
  </header>
  ${post.cover ? html`<figure class="post-cover"><img src="${post.cover}" alt="${post.coverAlt || ''}" width="1600" height="1000" fetchpriority="high"></figure>` : html`<div style="height:clamp(28px,4vw,56px)"></div>`}
  <div class="prose">${raw(post.html)}</div>
  <footer class="post-foot">
    <a class="tl" href="/blog/">All posts</a>
    <div class="acts"><a class="abtn" href="${links.quote()}">Get a quote<svg><use href="#go"/></svg></a><a class="abtn ghost" href="https://wa.me/?text=${encodeURIComponent(post.title + ' ' + base + links.post(post.slug))}" target="_blank" rel="noopener">Share on WhatsApp</a></div>
  </footer>
  ${more.length ? html`<section class="post-more" aria-labelledby="more-h"><h2 class="disp h-md" id="more-h">More from the blog</h2><div class="blog-list">${more.map(p => postCard(p, { headingLevel: 3 }))}</div></section>` : ''}
</article>`,
    };
  });
  return [index, ...pages];
}
