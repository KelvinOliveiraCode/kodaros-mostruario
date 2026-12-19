# Kodaros, Landing Page Showcase

[Português (Brasil)](README.md)

100 demo pages, each with its own niche-specific visual identity.

## What it is

A public showcase of 100 demo landing pages. Every page in `sites/<slug>/` has a palette, typography, vector brand and copy written for a business niche. The hub in `index.html` brings search, filtering and a viewer for the pages.

The hub follows the Kodaros identity. Each page cover is a real screenshot of its top section.

## Stack

Plain HTML, CSS and JavaScript for the site. Node.js only for the support tools in `tools/*.mjs` and for the local server `server.js`, built with Express.

The site is published on GitHub Pages and on Vercel.

## Structure

```text
/
├── index.html              hub with splash, search, filter and viewer
├── server.js               local Express server (port 3000)
├── assets/
│   ├── css/                kit.css and hub.css
│   ├── js/                 hub.js and site.js
│   ├── data/sites.js       manifest with the 100 pages
│   ├── covers/             100 covers at 1440x1080
│   └── img/                logo, favicon and share image
├── sites/<slug>/           one folder per page
├── tools/                  generation, validation, contrast, covers and server
├── docs/BUILD.md           page construction manual
├── package.json
└── .nojekyll               required by GitHub Pages
```

## Usage

### Local server

```bash
npm install
npm run dev
# opens at http://localhost:3000
```

Without Express:

```bash
node tools/serve.mjs
# opens at http://127.0.0.1:8790/
```

### Validate the pages

```bash
node tools/validate.mjs
```

### Check contrast (WCAG AA)

With the local server running:

```bash
node tools/contrast.mjs
```

### Rebuild the covers

```bash
node tools/covers.mjs
```

## Publishing

GitHub Pages serves the site from `main`, repository root, with `.nojekyll` already in place:

https://kelvinoliveiracode.github.io/kodaros-mostruario/

On Vercel the deploy is a static build of the public site. `server.js`, `tools` and the configuration files are left out through `.vercelignore`:

https://kodarosmostruario.vercel.app

## Links

Kodaros main site: https://kodaroslanding.vercel.app

## License

This repository has no `LICENSE` file. Demo project by Kelvin Oliveira.
