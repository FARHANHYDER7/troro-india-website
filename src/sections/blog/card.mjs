// A post in the blog list.
import { html } from '../../lib/html.mjs';
import { links } from '../../lib/site.mjs';

export const formatDate = d => new Date(d + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

export const postCard = (post, { headingLevel = 2 } = {}) => html`
<article class="bcard">
  ${post.cover ? html`<a class="bcard-img" href="${links.post(post.slug)}" tabindex="-1" aria-hidden="true"><img src="${post.cover}" alt="" loading="lazy" decoding="async" width="1200" height="750"></a>` : ''}
  <p class="bmeta"><time datetime="${post.date}">${formatDate(post.date)}</time>${post.tags.length ? html` &nbsp;/&nbsp; ${post.tags.join(', ')}` : ''}</p>
  ${headingLevel === 3 ? html`<h3 class="h-md"><a href="${links.post(post.slug)}">${post.title}</a></h3>` : html`<h2><a href="${links.post(post.slug)}">${post.title}</a></h2>`}
  <p>${post.description}</p>
  <a class="tl" href="${links.post(post.slug)}" aria-label="Read ${post.title}">Read</a>
</article>`;
