# Troro India website

**Live site: [www.troro.in](https://www.troro.in)** · Pebble: `pebble.troro.in` (switched off until the subdomain is set up, see below)

The website for Troro India: paint protection film (PPF) and window film, the Pebble sub-brand, the installer finder and the blog.

It is a fast static site. A small Node script (`build.mjs`, no packages to install) turns the files in `src/`, `data/` and `content/` into plain HTML, CSS and JavaScript in `dist/`. Any web host can serve `dist/`.

## Quick start

Needs Node 18 or newer.

```bash
npm run dev      # builds, serves http://localhost:8080 and rebuilds when you save a file
npm run build    # builds once into dist/ (this is what hosts run)
```

## Where everything lives

```
site.config.json          Domain, Pebble subdomain switch, where forms are sent, social links
data/
  films.json              Every film: name, specs, warranty, the line shown on its home card
  media.json              Which video goes where (each clip is used in one place only)
  installers.json         Authorised studios on Find an installer   (editable in the admin)
  settings.json           Announcement bar, phone, email, WhatsApp, warranty form links   (editable in the admin)
  pebble.json             Pebble specifications, brochure, "marketed by" details
content/blog/*.md         Blog posts, one Markdown file each   (editable in the admin)
src/
  pages/                  One file per page: home, films, installers, warranty, dealer, pebble, blog, 404
  sections/               The parts of each page
    home/                 hero, film-row, scene, features, tiles, body-kit, fitted, pebble-band, dealer-cta, warranty-cta, finder
    pebble/               hero, why, film-stack (+ film-stack.svg), specs, end
    blog/                 the post card
    shared/               the quote form
  layout/                 page shell with all SEO tags, header, footer, icons, social links, Pebble prompt
  styles/                 CSS, one file per section, joined in file-name order into /css/site.css
    00-tokens.css         colours, fonts, spacing: change the whole look here
  scripts/                Browser JavaScript: core.js on every page, plus one file per page
  lib/                    Build helpers: HTML templating, Markdown, front matter, Pebble logo shape
public/                   Copied as-is: assets (videos, posters, logos, brochure), the admin, icons
  admin/                  The content admin (Decap CMS): index.html and config.yml
tools/optimize-media.sh   Re-compresses the hero video and converts posters to WebP
```

### Common edits

| To change | Edit |
| --- | --- |
| Home page text or layout of a section | `src/sections/home/<section>.mjs` and `src/styles/2x-home-<section>.css` |
| A film's specs, or add a film | `data/films.json` (and a clip for it in `data/media.json`) |
| A video | Put `name.mp4` in `public/assets/v/` and `name.webp` (poster) in `public/assets/p/`, then point to `name` in `data/media.json` |
| Colours, fonts, spacing | `src/styles/00-tokens.css` |
| Header or footer links | `src/layout/header.mjs`, `src/layout/footer.mjs` |
| Social and map links | `socials` in `site.config.json` |
| Studios, blog posts, announcement, phone numbers | The admin at `/admin/`, or the files in `data/` and `content/blog/` |

Text in templates is escaped automatically, so content from the admin can't break a page. Use `raw()` only for trusted HTML.

## The admin: blog posts, studios and settings

`/admin/` runs [Decap CMS](https://decapcms.org). The owner can add, edit, hide and delete blog posts (with pictures), add and edit installer studios, and change the announcement bar, contact details and warranty form links. Every save is a commit to this GitHub repo, and the host rebuilds the site in about a minute.

Sign-in, depending on where the site is hosted:

- **Netlify (easiest).** Site settings → Identity → Enable. Set registration to "Invite only", then invite the people who should edit. Under Identity → Services, enable Git Gateway. Keep `backend: name: git-gateway` in `public/admin/config.yml`.
- **Vercel or your own server.** Change the backend in `public/admin/config.yml` to `name: github` with `repo: <owner>/<repo>`, and set up a GitHub OAuth app plus a small OAuth helper (see "External OAuth clients" in the Decap docs). Your CRM could also replace this later; the content is just files in `content/` and `data/`.
- **On your own computer.** Run `npm run dev` and, in a second terminal, `npm run cms` (starts `decap-server`), then open http://localhost:8080/admin/. Edits save straight to your files.

## Pebble and its subdomain

Pebble's page is built at `/pebble/`. To serve it at its own subdomain (for example `pebble.troro.in`):

1. Add the subdomain to the same Netlify or Vercel project and point its DNS there.
2. In `site.config.json` set `"pebble": { "useSubdomain": true, "subdomainUrl": "https://pebble.your-domain/" }`.
3. Netlify: `build.mjs` writes the host rule into `dist/_redirects` for you. Vercel: add this to `vercel.json`:
   ```json
   "rewrites": [{ "source": "/", "has": [{ "type": "host", "value": "pebble.your-domain" }], "destination": "/pebble/" }]
   ```

Every Pebble link on the site (header, menu, footer, the home band and the "Need premium PPF? Get Pebble" prompt) then points at the subdomain, and the Pebble page links back to the main domain.

## Forms

The quote form, dealer application and studio quote requests go through `sendForm()` in `src/scripts/core.js`. Where they go is set by `forms.endpoint` in `site.config.json`:

- `""`: preview mode. Nothing is sent; the visitor sees the thank-you message. **This is the current setting.**
- `"netlify"`: Netlify Forms. The forms get Netlify's attributes at build time and submissions appear in the Netlify dashboard.
- A URL: each form is POSTed there as JSON (`{ form, name, mobile, ... , page, sentAt }`), for example to your CRM.

Warranty registration uses Troro's Google Forms (links in `data/settings.json`).

## Deploying

- **Netlify**: connect the repo. `netlify.toml` sets the build command, the `dist` folder and cache headers.
- **Vercel**: import the repo. `vercel.json` sets the same.
- **Your own server (VPS)**: run `npm run build` and serve `dist/`. For nginx:
  ```nginx
  root /var/www/troro/dist;
  location / { try_files $uri $uri/ =404; }
  error_page 404 /404.html;
  location /assets/ { expires 30d; }
  location ~ ^/(css|js)/ { expires 1y; add_header Cache-Control "public, immutable"; }
  ```

## SEO

Built in: a real page per section with its own title, description and canonical URL; Open Graph and Twitter preview tags with share images; structured data (Organization, WebSite, BreadcrumbList, Blog and BlogPosting); `sitemap.xml`, `robots.txt` and an RSS feed at `/blog/feed.xml`; one H1 per page; alt text on images; film specs and studios rendered into the HTML (not only by JavaScript).

Before launch:

1. The domain is `https://www.troro.in` (`url` in `site.config.json`, and `site_url` and `display_url` in `public/admin/config.yml`). All canonical links, the sitemap and share images use it. Point `troro.in` (without www) at the same site so it redirects to `www`.
2. Add the site in Google Search Console and submit `https://<domain>/sitemap.xml`.
3. When the studio list is real, set `installersAreSamples` to `false` (in the admin under Site settings). That removes the "samples" note and describes each studio to Google.
4. Keep publishing blog posts: they are the easiest way to rank for searches like "PPF vs ceramic coating".

## Speed

- The home hero plays a 2.5 MB clip on computers and a 1.4 MB one on phones. The trailing slices use a 0.6 MB copy and only start once the main clip is playing.
- Every other video loads only when it scrolls into view, and posters load just before they are needed.
- Posters and stills are WebP. CSS and JS are one small file each, cached for a year and renamed by version on every build.
- First load of the home page is about 2.3 MB on a phone (the single-file version loaded about 11 MB).

After adding or replacing the hero clip, run `npm run optimize-media` (needs ffmpeg and Python with Pillow).

## Rules for the footage

Each clip from the Drive library appears in one place only (watch for short clips cut from longer ones). Keep the footage in colour, and avoid clips with text overlays or number plates in clear view.

## Still to confirm with Troro

- The installer list: the 7 Bengaluru studios are samples.
- Where form submissions should go (see Forms).
- Pebble brochure: the yellowness-index figure (left out, the brochure contradicts itself), and the TPU supplier (the brochure shows BASF, but Desmopan and Texin are Covestro names).
- A LinkedIn link, if there is one, for `socials` in `site.config.json`.
