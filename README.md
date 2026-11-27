# Ejae Kim — Portfolio

Personal portfolio site: a Dashboard home, a Projects page and case studies
(Feelie, Proteams, DELLI AI, Dear X), in English and Korean.

Built with [Vite](https://vite.dev) + React + TypeScript. It builds to a plain
static site, so it can be hosted anywhere that serves files.

## Pages

| URL | Source |
| --- | --- |
| `/` | Dashboard — `index.html`, `src/main.tsx` |
| `/projects/` | Projects — `projects/index.html`, `src/projects.tsx` |
| `/work/feelie/` | Feelie case study |
| `/work/proteams/` | Proteams case study |
| `/work/delli-ai/` | DELLI AI case study |
| `/work/dear-x/` | Dear X case study (+ `public/embeds/dear-x.html`, the p5.js letter) |
| `/about/` | About (not linked from the nav) |

Content lives in `src/data/` (`projects.ts`, `caseStudies.ts`, `journey.ts`),
site links in `src/config/site.ts`, and UI labels in both languages in
`src/i18n.ts`. Images, video and other files the site uses are in `public/`.

## Run it on your computer

Needs [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install
npm run dev        # http://localhost:5173
```

## Build

```bash
npm run build      # checks types, writes the finished site to dist/
npm run preview    # serves dist/ at http://localhost:4173
```

## Publish

The site uses root paths (`/images/...`, `/work/...`), so host it at the root of
a domain: Vercel, Netlify, or a custom domain all work as-is.

**Vercel (recommended)**

1. Put this folder in a GitHub repository.
2. On [vercel.com](https://vercel.com), sign in with GitHub → **Add New… → Project** → import the repository.
3. Vercel detects Vite. Keep the defaults (build command `npm run build`, output `dist`) and press **Deploy**.
4. You get a public `*.vercel.app` address. Every push to GitHub redeploys it.
   A custom domain can be added under **Settings → Domains**.

**Netlify** works the same way: build command `npm run build`, publish directory `dist`.

**GitHub Pages** only works without changes on a `<username>.github.io`
repository or with a custom domain; a project page at
`<username>.github.io/<repo>/` would need every path updated.
