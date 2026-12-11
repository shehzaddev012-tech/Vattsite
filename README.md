# Sky Bridge website

Marketing and download site for **Sky Bridge**, the remote desktop app by Reborn.
Served at **https://vatt.trademint.online**. Built with Next.js (App Router,
TypeScript) and Tailwind CSS, exported as a fully static site into `out/`.

## Local development

Requires Node.js 20.9 or newer.

```powershell
npm install
npm run dev        # http://localhost:3000
```

## Editing content

All owner-editable values live in two files. Components only read from them.

### `src/config/site.ts`

| Key | What it does |
| --- | --- |
| `company`, `companyUrl` | Company name and site ("made by Reborn" links). |
| `productUrl` | This site's address. Used for canonical URLs, sitemap, robots and OG tags. |
| `downloadUrl` | Link on every Download button. Currently `/download/skybridge.exe` (same host). |
| `downloadVersion`, `downloadSizeMB` | Shown on the download page and footer. |
| `downloadSha256` | SHA-256 of the current `skybridge.exe`. While it is `"TODO"` the page says "Not published yet". Get it with `Get-FileHash .\skybridge.exe -Algorithm SHA256`. |
| `contactEmail` | Footer, help, legal pages and the waitlist `mailto:` fallback. **TODO(owner): replace `hello@trademint.online`.** |
| `waitlistEndpoint` | Form service URL (Formspree, Getform, ...). The waitlist and "Notify me" forms POST JSON `{name, email, plan, os, source}` to it. Empty = the form opens the visitor's email app addressed to `contactEmail`. |
| `analytics.plausibleDomain` | Empty = no analytics. Set to `vatt.trademint.online` to load Plausible (cookie-free). |
| `vbCableUrl` | VB-Cable link used in meeting-mode setup. |

### `src/config/pricing.ts`

`plans` holds Free / Pro / Team. Each plan has `monthly` and `yearly` prices
(`null` = not offered for that period), units, a feature list (`comingSoon: true`
adds a "Coming soon" label) and its button text. Every plan button opens the
waitlist form; no payments are taken. `pricingFaq` holds the FAQ.
The prices are **placeholders** (see the `TODO(owner)` comment at the top).

## Build

```powershell
npm run build      # type-checks, then writes the static site to out/
npm run typecheck  # TypeScript only
```

`out/` contains one folder per page (`trailingSlash: true`), `404.html`,
`sitemap.xml`, `robots.txt`, `manifest.webmanifest`, `favicon.ico`, `icon.svg`,
`icons/*.png` and Open Graph images in `og/*.png` (rendered at build time).
Fonts use the system font stack, so the build needs no network access.

Preview the build locally:

```powershell
python -m http.server 8080 --directory out
```

## The download file

`skybridge.exe` is **not** part of this project. Upload it to the server so it is
served at `/download/skybridge.exe`, i.e. next to the built `download/index.html`:

```
<site root>/download/index.html   (from out/)
<site root>/download/skybridge.exe     (uploaded by you)
```

When you redeploy `out/`, do not delete `download/skybridge.exe` (for example, do not
use `rsync --delete` without `--exclude download/skybridge.exe`). After uploading a
new build, update `downloadVersion`, `downloadSizeMB` and `downloadSha256` in
`site.ts` and rebuild.

## Deploy

The site is plain static files; upload the contents of `out/` to any static host.

### Existing server (Caddy)

```caddy
vatt.trademint.online {
    root * /var/www/vatt
    encode zstd gzip
    file_server
    handle_errors {
        rewrite * /404.html
        file_server
    }
    @exe path /download/skybridge.exe
    header @exe Content-Disposition "attachment; filename=skybridge.exe"
}
```

### Existing server (Nginx)

```nginx
server {
    server_name vatt.trademint.online;
    root /var/www/vatt;
    index index.html;
    error_page 404 /404.html;
    location / { try_files $uri $uri/ =404; }
    location = /download/skybridge.exe {
        types { application/octet-stream exe; }
        add_header Content-Disposition 'attachment; filename="skybridge.exe"';
    }
    # listen 443 ssl; ... (certbot or your existing TLS config)
}
```

### Cloudflare Pages / Netlify / Vercel

Build command `npm run build`, output directory `out`. Note: on these hosts the
`.exe` must also be hosted somewhere; either add it to `public/download/` before
building (it is then copied into `out/`) or point `downloadUrl` at an absolute URL.

## DNS

An **A record** `vatt.trademint.online -> 177.202.253.63` is used.
`www.vatt.trademint.online` is not needed and is not set up.
The redirect from `https://reborn.trademint.online/vatt` to this site is
configured on the company (Reborn) site, not here.

## Project layout

```
src/config/site.ts        domains, URLs, download info, email, form endpoint
src/config/pricing.ts     plans, prices, FAQ
src/app/                  pages: / download features meetings security pricing help privacy terms, 404
src/app/og/[image]        build-time Open Graph PNGs (/og/<page>.png)
src/app/icons/[icon]      build-time PNG icons (apple-touch, 192, 512)
src/app/favicon.ico       build-time favicon
src/components/           header, footer, logo, app mock, meeting diagram, pricing table, waitlist form
src/lib/                  metadata and OG helpers
public/icon.svg           SVG favicon
```
