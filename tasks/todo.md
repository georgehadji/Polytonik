# Tasks — POLYTONIK V1

## Phase 1: Foundation
- [x] T1 Scaffold Astro + Vitest, i18n config, fonts (PN Syngramma woff2), tokens.css
  - Accept: `npm run build` passes on an empty home in en + el. Verify: build.
- [x] T2 Content schema + test (schema, en/el completeness, image paths exist)
  - Accept: `npm test` red on a missing `el` field, green on valid data. Verify: vitest.

### Checkpoint A: tests + build green

## Phase 2: Content
- [x] T3 Project YAML for ~20 own projects (en + el), flags for public/private repo
- [x] T4 Images: copy project screenshots, capture 4 client-site screenshots, convert to webp/jpg
- [x] T5 Polytone passages: run Polytone CLI on public-domain texts → `src/data/passages.json`

### Checkpoint B: tests green with all content

## Phase 3: Pages
- [x] T6 Home: hero (monument + accent crown), Polytone demo plate, work index table, principle, gallery strip, contact, footer
- [x] T7 Project page template + work routes en/el, language switch maps 1:1
- [x] T8 Motion layer (masked headline, section entrances, control feedback, one moving picture), reduced motion — no video added yet (not searched)

### Checkpoint C: inspect.mjs 0 FAIL at 1440/768/390, critique round written

## Phase 4: Verify and ship-ready
- [ ] T9 Critique rounds (≤3), fix top problems
- [ ] T10 Code review + simplification pass, Lighthouse mobile, README — done: README, Lighthouse a11y/BP/SEO 100 (mobile). Left: separate code review, performance trace.
