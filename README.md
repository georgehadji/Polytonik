# POLYTONIK — studio site

Static site for POLYTONIK: nineteen projects, English and Greek, built with Astro 5.

## Commands

```bash
npm install
npm run dev       # local server at http://localhost:4321
npm test          # Vitest: content schema, both languages, images, passages
npm run build     # astro check + static build into dist/
npm run preview   # serve dist/
```

## Where things live

| Path | What |
|---|---|
| `src/content/projects.yaml` | Every project, both languages, one entry each. The schema is `src/schema.ts`. |
| `src/i18n/en.ts`, `el.ts` | Interface text. Keys must match (a test checks). |
| `src/data/site.ts` | Email, GitHub, LinkedIn, forks. **Email and LinkedIn are placeholders.** |
| `src/data/passages.json` | Polytone demo passages. Rebuild with `node scripts/passages.mjs` (needs `../Polytone`). |
| `public/images/` | Project pictures (webp). `scripts/images.mjs` converts raw files from `.work/raw/`. |
| `public/fonts/` | PN Syngramma subset (OFL, licence alongside). |
| `src/styles/site.css` | All tokens and styles. |
| `public/site.js` | Demo toggle, work filter, entrances. The page works without it. |

## Adding a project

1. Add an entry to `src/content/projects.yaml` with `en` and `el` text.
2. Put its picture in `public/images/` and reference it as `/images/<name>.webp`.
3. Set `repoPublic: true` only if the repository is public; private ones show "code on request".
4. `npm test && npm run build`. Pages for both languages are generated.

## Before launch

- Replace the placeholder email and LinkedIn in `src/data/site.ts`.
- Have a native speaker review the Greek copy.
- `SPEC.md` lists the remaining decisions.
