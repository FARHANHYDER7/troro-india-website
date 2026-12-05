// Pebble: "Inside the film", an exploded drawing of the layers (film-stack.svg) with a key.
import fs from 'node:fs';
import { html, raw } from '../../lib/html.mjs';

const SVG = fs.readFileSync(new URL('./film-stack.svg', import.meta.url), 'utf8');

export const pebbleStack = () => html`
<section class="peb-film wrap" aria-labelledby="peb-film-h">
  <div class="peb-fh"><h2 class="disp h-lg" id="peb-film-h">Inside the film</h2><p class="lead">Three layers sit between the road and your paint.</p></div>
  <div class="peb-fg" id="peb-fg">
    ${raw(SVG)}
    <ol class="layers" id="peb-layers">
      <li data-l="top"><i class="sw sw-top"></i><div><h3>Top coat <span>18 µm</span></h3><p>Self-healing, activated by heat.</p></div></li>
      <li data-l="tpu"><i class="sw sw-tpu"></i><div><h3>TPU film <span>190 µm</span></h3><p>German TPU (Desmopan and Texin). Stretches to at least 300% before it breaks.</p></div></li>
      <li data-l="adh"><i class="sw sw-adh"></i><div><h3>Adhesive <span>20–35 µm</span></h3><p>USA pressure-sensitive adhesive technology from Henkel.</p></div></li>
      <li data-l="paint"><i class="sw sw-paint"></i><div><h3>Your paint</h3><p>Shielded from everyday scratches, stone chips and contaminants.</p></div></li>
    </ol>
  </div>
</section>`;
