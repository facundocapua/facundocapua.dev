# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

facundocapua.dev is Facundo Capua's bilingual personal site, built with Astro 5 and Tailwind CSS v4 and deployed as static files on Cloudflare. The package manager is **pnpm**. Read `PRODUCT.md` before changing content or structure: it holds the positioning, the evidence rules and the rollout plan. Stage 1 is built (home, about, now, cv). Stage 2 adds proyectos and stage 3 adds the blog.

## Commands

```sh
pnpm dev        # dev server at localhost:4321
pnpm build      # static build to ./dist
pnpm preview    # serve ./dist
pnpm cv:pdf     # build, render /cv and /es/cv to public/facundo-capua-cv-{es,en}.pdf with local Chrome, rebuild
pnpm deploy     # build + wrangler deploy (Cloudflare Workers static assets, see wrangler.jsonc)
```

Deploys normally go through CI, not `pnpm deploy`: `.github/workflows/deploy.yml` builds every pull request and, on push to `main`, builds and runs `wrangler deploy` in the `production` environment. It needs the repo secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`. Actions are pinned to commit SHAs; keep them pinned when updating. Node comes from `.nvmrc` and pnpm from `packageManager` in `package.json`. CI does not regenerate the CV PDFs (no Chrome there): run `pnpm cv:pdf` locally and commit them.

The repo has no test suite or linter. To type-check, run `npx tsc --noEmit`.

## Architecture

- **i18n.** Astro's built-in i18n is configured in `astro.config.mjs`: `en` is the default with no prefix and `es` lives under `/es/`. Route paths are translated (`/about` ↔ `/es/sobre-mi`) and listed in the `routes` map in `src/i18n/ui.ts`, which also holds UI strings and contact data. Files in `src/pages/` are thin wrappers that render a view from `src/views/` with a `locale` prop. To add a page:
  1. Add its key to `PageKey`, `routes` and `navLabels`.
  2. Create the view in `src/views/`.
  3. Create the two wrapper pages (`src/pages/` and `src/pages/es/`).
- **Content.**
  - Long-form copy is in content collections (`src/content.config.ts`): `about/{es,en}.md` and `now/{es,en}.md`. The `items` frontmatter of `now` feeds both `/ahora` and the home page.
  - Structured data lives in typed TS modules. `src/data/cv.ts` holds roles, consulting, certifications and education, with bilingual fields as `{ es, en }`. `src/data/career.ts` holds the commit graph.
  - Certification verification URLs are empty until Facundo provides them.
- **Commit graph.** `src/components/CommitGraph.astro` computes node positions at build time from real dates (the distance between commits is real time). It renders a `wide` and a `narrow` layout and lets a container query pick one. Each commit links to its `/cv#<role-id>` anchor.
- **Theme.** CSS tokens in `src/styles/global.css` cover light, dark (`prefers-color-scheme`) and forced themes (`html[data-theme]`). The toggle in `Header.astro` cycles auto → light → dark and saves the choice to localStorage. An inline script in `Layout.astro` applies it before the page paints.
- **Keyboard shortcuts and easter egg.** These live in `Shortcuts.astro`. Components talk through `document` events (`email:copy`, `theme:cycle`).
- **CV PDF.** `scripts/cv-pdf.mjs` drives `astro preview` and Chrome through playwright-core. The download button on `/cv` only renders when the PDF exists in `public/`, so regenerate the PDFs after changing CV data.

## Design rules

- The design direction and its contract are in `.impeccable/surfaces/src-pages-index-astro.md` ("commit history" world).
- Branch colours are reserved for their branch: `--main` for leadership, `--cloud` and `--ai`.
- Monospace is only for data such as hashes, dates and branch names.
- No cards, shadows or kickers.
- The Impeccable design hook runs on UI edits.

## Content conventions

- Spanish copy is neutral (no voseo) and written in the first person. English carries the same content.
- Never invent clients, metrics, dates or testimonials.
- The site does not show Facundo's location or his personal Gmail address. The contact email is `me@facundocapua.dev`.
