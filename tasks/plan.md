# Implementation Plan: POLYTONIK website V1

Source spec: `SPEC.md` · catalog: `docs/project-catalog.md` · direction: `.taste-skill/direction.json`

## Overview

Static Astro site, en + el, home page and one page per project, built on the dealt
taste-skill direction "The name as a monument" (seed 83229307).

## Architecture decisions

- **Astro 5 static**, no UI framework. Content in `src/content/projects/*.yaml` (en/el side by side),
  Zod schema in `src/content.config.ts`. One `Home.astro` and one `Project.astro` component render
  both languages; `src/pages/` and `src/pages/el/` are thin route files.
- **Typeface: PN Syngramma** (POLYTONIK's own OFL family, Libre Caslon + GFS Didot Greek, 233
  Greek Extended glyphs). Replaces the dealt Erode, which has no Greek. Subset to Latin + Greek +
  Greek Extended woff2 with fontTools.
- **Palette: dealt "greys and mint"**, kept. Hero on the dark field, POLY white / TONIK mint.
- **Idea:** the polytonic marks (the name's meaning) crown the monument wordmark and key the work
  index: each work area carries one mark.
- **Live thing:** the Polytone demo. Real Greek public-domain passages, converted to polytonic by
  running the actual Polytone CLI; the visitor toggles monotonic ⇄ polytonic and sees each added
  mark. Fallback without JS: polytonic version shown.
- **Images:** the projects' own screenshots/outputs copied into `public/images/`, plus screenshots
  of the four live client sites taken with headless Chrome.

## Tasks

See `tasks/todo.md`.

## Risks

| Risk | Impact | Mitigation |
|---|---|---|
| Polytone CLI fails / lexicon missing | Med | Fall back to passages from polytonic public-domain editions; note in report |
| Font size (Caslon + Greek) hurts LCP | Med | Subset, woff2, preload Regular only, `font-display: swap` |
| Greek copy quality | Med | Flag for native review (spec decision) |
| Private repo links 404 | Low | `repoPublic` flag; private shows "code on request" |
