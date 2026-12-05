// 404 page.
import { html } from '../lib/html.mjs';
import { links } from '../lib/site.mjs';

export default function notFound() {
  return {
    path: '/404.html',
    file: '404.html',
    title: 'Page not found',
    noindex: true,
    body: html`
<div class="nf">
  <p class="crumb">404</p>
  <h1 class="disp">This page<br>isn't here.</h1>
  <p class="lead">The link may be old, or the page has moved. Try the films, find an installer, or head home.</p>
  <div class="acts"><a class="abtn" href="/">Go home</a><a class="abtn ghost" href="${links.films}">See the films</a><a class="tl" href="${links.installers}">Find an installer</a></div>
</div>`,
  };
}
