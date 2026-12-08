# Spec: POLYTONIK website — V1

Status: approved 2026-11-16 with defaults (see Decisions)

## Objective

A public website for **POLYTONIK**, an independent software and AI studio, that:

1. Presents the studio's built work (~35 projects from the local `Vibe Coding` folder and
   `github.com/georgehadji`) to clients and employers.
2. Brings in work: every page leads to one action, *get in touch* (email), with GitHub and
   LinkedIn alongside.
3. Doubles as the owner's portfolio for job applications: a recruiter can see range, depth
   and real shipped things in under a minute.
4. Reaches awwwards-level craft: a distinct idea taken from the subject, not a template.

**Readers.** (a) A prospective client (Greek publisher, clinic, research group, startup) who
wants to know *what can this studio build for me*. (b) A hiring manager / recruiter who wants
*what has this person built, with what, and how good is it*. Both read on phone and desktop,
in English or Greek.

**The idea (working).** The name: *polytonic* Greek is the old accent system, many marks above
the letters. The studio's work is polytonic too: many registers (Greek typography and OCR,
LLM orchestration, scientific computing, client web). On the page, the polytonic marks
(ψιλή, δασεία, οξεία, βαρεία, περισπωμένη, υπογεγραμμένη) become the visual system: each
work area is "accented" by one mark, and the live thing lets a visitor type Greek and
see it accented. Final direction is dealt and checked with the `taste-skill` run during build.

### User stories / acceptance

- As a visitor on the home page I can tell within 5 seconds what POLYTONIK is and what it does,
  and find the contact action without scrolling.
- I can browse all projects, filter them by area (Greek language & publishing / AI systems /
  science & research / web for clients / tools), and open any one.
- Each project has its own page: what it is, the problem, what was built, stack, key numbers
  (only facts found in the repo), status, links (repo, live site), and at least one real image
  (screenshot, rendered output, or an HTML-built interface fragment).
- I can switch English ⇄ Greek on any page and land on the same page in the other language.
- I can reach email, GitHub and LinkedIn from every page.

## Tech Stack

- **Astro 5** (static output), TypeScript, content collections with a Zod schema.
- Plain CSS with custom properties (no Tailwind, no UI framework).
- Built-in Astro i18n routing: `/` (en), `/el/` (el).
- Self-hosted web fonts (woff2, subset incl. Greek Extended for polytonic).
- Minimal vanilla JS for motion and the live thing; no GSAP unless a scene needs it.
- Deploy target: Vercel static (owner already uses Vercel).

## Commands

```
Install:   npm install
Dev:       npm run dev            # astro dev, http://localhost:4321
Build:     npm run build          # astro check && astro build → dist/
Preview:   npm run preview
Test:      npm test               # vitest: content schema + i18n completeness + links
E2E/look:  node <taste-skill>/scripts/inspect.mjs http://localhost:4321
Lint copy: node <taste-skill>/scripts/lint.mjs src
```

## Project Structure

```
SPEC.md                     → this file
tasks/plan.md, todo.md      → plan and task list
src/content/projects/*.yaml → one file per project, en + el fields side by side
src/content.config.ts       → Zod schema for projects
src/i18n/{en,el}.ts         → UI strings
src/pages/index.astro       → home (en)
src/pages/work/[slug].astro → project page (en)
src/pages/el/...            → same routes in Greek
src/components/             → Astro components (Nav, Footer, ProjectRow, LangSwitch, …)
src/styles/                 → tokens.css, base.css, sections
public/images/projects/     → screenshots and project imagery
public/fonts/               → woff2
tests/                      → vitest tests
```

## Code Style

```astro
---
// src/components/ProjectRow.astro
import type { CollectionEntry } from 'astro:content';
interface Props { project: CollectionEntry<'projects'>; lang: 'en' | 'el' }
const { project, lang } = Astro.props;
const p = project.data;
---
<li class="project-row" data-area={p.area}>
  <a href={`${lang === 'el' ? '/el' : ''}/work/${project.id}/`}>
    <h3>{p.title}</h3>
    <p>{p.summary[lang]}</p>
  </a>
</li>
```

- Components PascalCase, ids kebab-case.
- Every colour/size from a token in `tokens.css`; no raw hex in components.
- Content lives in YAML, never hard-coded in components.
- `taste-skill` house rules apply (no gradients, eyebrows, monospace labels, icon cards,
  thin rules, glass; headlines ≤ 2 lines at every width).

## Testing Strategy

- **Vitest** unit tests (`tests/`):
  - every project file passes the schema; every required field has both `en` and `el`;
  - every `image` path exists in `public/`;
  - every UI string key exists in both `en.ts` and `el.ts`.
- **Build gate:** `astro check` zero errors; `astro build` succeeds.
- **Browser:** `taste-skill` `inspect.mjs` at 1440 / 768 / 390 with 0 FAIL on home and one
  project page in each language; screenshots read and critiqued (≥ 2 rounds).
- **Runtime:** in-app browser check of navigation, language switch, filter, keyboard focus,
  `prefers-reduced-motion`.
- **Lighthouse:** Performance ≥ 90, Accessibility ≥ 95, SEO ≥ 95 on home (mobile).

## Boundaries

- **Always:** use only facts found in project files or GitHub for numbers and claims; credit
  any found image; keep both languages in sync; run tests + build before saying done.
- **Ask first:** adding a dependency beyond Astro/Vitest; `git init` + creating a GitHub repo;
  deploying to Vercel; buying/connecting a domain; publishing the owner's email/LinkedIn.
- **Never:** invent clients, testimonials, logos, metrics or employers; commit secrets or
  `.env`; copy code or assets from third-party repos into the site; present forks as own work.

## Success Criteria

1. Home + all project pages build statically in en and el; language switch maps 1:1.
2. Every project in the approved list has a page with title, summary, problem, what was
   built, stack, status, links, and ≥ 1 real image. Both languages complete (tests prove it).
3. First screen at 390 px and 1440 px shows: the name, a one-line statement of what the studio
   does, and the contact action.
4. `inspect.mjs`: 0 FAIL at 1440/768/390 on home and a project page.
5. Lighthouse mobile: Perf ≥ 90, A11y ≥ 95, Best Practices ≥ 95, SEO ≥ 95.
6. Keyboard-only navigation reaches every link; visible focus; reduced-motion respected.
7. No banned patterns (`lint.mjs` clean) and no invented proof.

## Out of Scope (Deferred)

- Blog / articles section — needs ongoing writing; V2.
- CMS — YAML in repo is enough for one editor.
- Contact form with backend — mailto is enough for V1.
- Long case studies with client interviews — needs client consent.
- Analytics — provider to decide later (privacy).
- Manual dark-mode toggle beyond `prefers-color-scheme` — V2 if wanted.

## Decisions (approved with defaults, 2026-11-16)

- Contact: placeholders `hello@polytonik.co` and a LinkedIn placeholder, marked in `src/data/site.ts`; must be confirmed before launch.
- Private repos: shown with "Private repository, code on request"; public repos linked.
  Superseded 2026-12-08 by the owner: the site links to no source code and no GitHub (no repo links, no GitHub in the footer, no "also contributed to" line). `repo` stays in the catalogue as an internal record.
- Forks/derived (Jobber, Berb, STRIX): one labelled "also contributed to" line; no project pages. Clones excluded.
- Client sites: named and linked to their live URLs (public sites); screenshots taken from the live sites.
- Faceless studio: no personal name or photo in V1.
- Wordmark: set in type as part of V1 (no separate logo file).
- Greek copy written by Claude; flagged for native review before launch.
- Domain: `polytonik.co` (matches PN font metadata).
- Flagships (changed during build): OmniOCR, Polytone, PN typefaces, Reasoner, Chaoslab, Kohortes.
  Publisher and the Orchestrator stay in the index. The Orchestrator's README (MIT) and
  LICENSE (all rights reserved) disagree; settle that before promoting it.
- Site typeface: an OFL font with full polytonic coverage; PN families only if licence confirmed OFL.
- Work categories (from the owner, 2026-12-08): AI apps, apps, websites, scientific research; each wears one polytonic mark (´ ῀ ᾿ ῾).
- Design research for the motto and categories (2026-12-08): `docs/design-research.md`.
- Fifth category (from the owner, 2026-12-08): Android apps, mark ` (βαρεία, U+1FEF). Polytone left the nav: it is one app among many.
- Berb and Jobber (owner's decision, 2026-12-09): listed as own work with no credit line, like Antoine. Spacescraper and tourkikanea.gr added the same day. Berb and Spacescraper are pictured with plates drawn from their READMEs (no screen of their own); Jobber with its own web page; tourkikanea.gr with a live article page, ads hidden for the shot.
- Antoine (owner's decision, 2026-12-08): listed as own work with no credit line on the site. This overrides the forks rule above for Antoine only. The licence notice stays in its repo.
- Added 2026-12-08 from the local folders: Antoine, Snorty, Vote maps (Elector), Semantic paper search. Lessons and Synaxaristis added the same day on the owner's request: Lessons is pictured with a made-up sample student and the app's offline mock model (no real student data); Synaxaristis with a real paragraph and its demotic rendering from the project's own experiment output.
- Motto (from the owner, 2026-12-08): "AI for human beings" / «Τεχνητή νοημοσύνη για ανθρώπους». Used in the page title, the hero sentence and the principle statement. "Faithfulness over fluency" stays OmniOCR's own line.

## Open Questions (original)

1. **Contact details:** which email address and LinkedIn URL go on the site? (Not published
   until you confirm.)
2. **Private repos:** you chose "show everything, link all". ~30 repos are private, so those
   links give visitors a 404. Make them public, or show "private repo, code on request"
   instead of a dead link? (Recommended: the latter.)
3. **Forks:** `freellmapi`, `agent-desktop`, `ai-website-cloner-template` are forks of other
   people's projects. Recommended: leave them off, or list only your own changes as a
   "contribution".
4. **Client sites** (Veterinarian, Logotherapy, Dermatologos, SAC2026): OK to name the clients
   and screenshot their live sites?
5. **About:** your name, role, location and a 2–3 sentence bio, or should POLYTONIK stay
   faceless?
6. **Logo:** none found in `Design Assets/`. Design a wordmark as part of V1?
7. **Greek copy:** I write it; will you (or a native editor) review before launch?
8. **Domain:** the PN fonts' metadata already uses `https://polytonik.co`, while
   `OCR/docs/COMMERCIAL_PLAN.md` lists `polytonik.com/.eu/.gr` as domains to register. Which one
   is the site's?
9. **Flagship projects** (shown large on the home page). Proposal: OmniOCR, Polytone, Publisher,
   Reasoner, Multi-LLM Orchestrator, Chaoslab. (Jobber dropped: it is a fork of santifer's
   career-ops.)
10. **Derived / forked work:** Jobber (fork of career-ops),
    Berb (LICENSE "Aiming Lab"), STRIX (17 of 914 commits). Proposal: list them only in an
    "also worked on" line, labelled as forks, or leave them off. Clones with no own commits
    (deepseek-harness, REA, VINDEX, freellmapi) are excluded.
11. **Fonts:** only the OFL-derived PN families (e.g. PN Ephesia, PN Korais, PN Syngramma,
    Asolani) may appear. Families derived from commercial fonts (Minion Pro, Joanna Nova,
    Times, TT Firs) and "personal use only" ones stay off the site. Can the site itself use
    an OFL PN family as its typeface?
12. **Brand line:** the survey found one idea running through the work: deterministic gates
    and "suggest, never rewrite" (OmniOCR, Publisher's text-integrity gate, Reasoner's
    VERIFIED/HYPOTHESIS labels). Working line: *faithfulness over fluency*. Use it?

Survey of all projects with facts, numbers and image paths: `docs/project-catalog.md`.
