# Project catalog — source material for the POLYTONIK site

Survey date: 2026-11-16. Facts come from each project's README / LICENSE / CITATION / git log.
Numbers are README claims, not re-measured. Referenced from `SPEC.md`.

Owner: Georgios-Chrysovalantis Chatzivantsidis (LICENSE/CITATION in Chaos, Demographics,
Typefaced), GitHub `georgehadji`. Git author `vivlosbooks` is the same person.

## Greek typography & publishing

| Project | What it is | Stack | Facts | Git | Status | Images |
|---|---|---|---|---|---|---|
| **Polytone** | Monotonic → polytonic Greek converter; lexicon + rule engine (graves, enclitics, clitics), confidence flags, offline CLI + browser UI, in-place .docx | Node ESM, HTML/JS | 739,955 word forms | georgehadji/Polytone · 36 commits · 2026-08-29→10-22 · GPL-3.0 | working tool | none |
| **OmniOCR** (`OCR`) | Printed Greek OCR: modern, polytonic, Ancient, Byzantine, Pontian. "Faithfulness over fluency": traceable engines, suggest-only correction | Python 3.11+, Tesseract, Kraken, PyMuPDF, OpenCV | 401 tests / 56 files, CI Ubuntu+Windows, ≥80% coverage | georgehadji/OCR · 133 commits · 2026-07-26→11-11 · MIT | working → product | none |
| **Kerner / PN fonts** | Type-foundry workspace; revised Greek families with "PN" prefix, vendor ID PLTK, URL polytonik.co | Python fontTools, freetype-py | GFS Elpis 941 glyphs, ~12.5k kern pairs | no git | research-grade | Asolani Greek/Pontic specimens, Elpis kerning png |
| **Greek Typesetting** | InDesign script: 15+ Greek text rules (lookalikes, accents, final sigma, «», ano teleia), Greek numeral folios, index sorter | ExtendScript | v0.9.1, 74 tests | no git | prototype | none |
| **ISBN** | InDesign script: print-ready ISBN-13/ISMN-13 EAN barcodes, GS1 quiet zones, EAN-5 add-on, outlined vectors | ExtendScript | — | georgehadji/ISBN (public) | polished small tool | `ISBN/docs/sample-barcode.svg` |
| **Publisher** | DOCX → PDF/X-1a + EPUB + IDML + ONIX; content-addressed build graph; text-integrity and preflight gates; KDP/IngramSpark/Lulu/Greek trims | TS/Node, Python, Rust, Postgres, Docker, Typst/Paged.js | — | georgehadji/publisher · 176 commits · 2026-07-30→10-20 | working | none |
| **Editta** | AI editorial assistant for publishers; structured report, never verdicts/scores; multi-tenant SaaS (Stripe credits, Postgres RLS) | Python 3.12, Postgres, Claude/OpenRouter | — | georgehadji/Editta · 79 commits · 2026-08-07→11-12 | pre-launch | none |
| **Typefaced** | Desktop font editor: guided Studio + pro Workbench, AI built in; TTF/variable/CFF/WOFF2 | Rust (13 crates), Tauri | M0 "not usable yet" | georgehadji/Typefaced · 32 commits | prototype | `Typefaced/docs/spikes/spike-2-fontview-inria-sans.png` |

## AI systems

| Project | What it is | Stack | Facts | Git | Status | Images |
|---|---|---|---|---|---|---|
| **Reasoner** | Multi-agent reasoning engine; 8 phases; 24 reasoning methods; multi-lab models; answers labelled VERIFIED / HYPOTHESIS / UNRESOLVED | Python 3.12, FastAPI, Next.js 16, SSE | v2.1.0, 286 test files | georgehadji/reasoner (public) · 1,316 commits · 2026-03-10→11-14 · BUSL-1.1 | polished | `Reasoner/ui-next/public/showcase/image-1..4.webp`, `Reasoner/.taste-skill/after/*.jpg` |
| **Multi-LLM Orchestrator** | Spec → task graph → generate/critique/revise/evaluate; deterministic gate under LLM scoring | Python 3.10+, import-linter, OpenTelemetry | 50+ LLMs / 15 providers, 91 tests | georgehadji/multi-llm-orchestrator (public) · 836 commits · 2026-02-14→11-11 | working | generated demo sites in `AI Orchestrator/gadini-barberia/public/images/` |
| **Weebot** | Autonomous agent framework; plan → sandboxed tools → self-review; event-sourced runs; web/CLI/TUI/MCP; chat gateways | Python 3.12, FastAPI, Next.js, Docker, hexagonal + CQRS | — | georgehadji/weebot (public) · 1,354 commits · 2026-02-28→11-11 | polished | `Weebot/Output/claude-palette/claude-new-screenshot.png` |
| **Fane** | Headless CLI + patches for self-hosted Vane AI search; cited answers for agents; tiered image gen; WCAG palette | Node .mjs, Docker, SearXNG | — | georgehadji/Fane (public) · 138 commits | working | `Fane/docs/img/*.jpg` |
| **semantic-paper-search** | Semantic vs BM25 search + cited RAG over 3,000 arXiv astro-ph.EP abstracts | Python, sentence-transformers, Streamlit | precision@5 on 20 queries | georgehadji/semantic-paper-search (public) · 2 commits | demo | none |

## Science, data, education

| Project | What it is | Stack | Facts | Git | Status | Images |
|---|---|---|---|---|---|---|
| **Chaoslab** (`Chaos`) | Julia library: Lyapunov exponents and chaos indicators on symplectic maps; Float64/Double64/BigFloat, CPU/CUDA; residuals recorded | Julia 1.13, CUDA | v0.2.0, Zenodo DOI | georgehadji/Chaos (public) · 339 commits · GPL-3.0 | working library | `Chaos/workspaces/module-build/stages/04-verify/output/*.png` |
| **Κοόρτες / Demographics** | Open-data project: Greece's population vs Europe; every number traces to source or build fails | Python, Observable Plot, Quarto, Playwright | phases 0–1 done | georgehadji/Demographics · 168 commits | pre-publication | `Demographics/charts/visual/snapshots/*.png` |
| **Μαθητεία** (`Lessons`) | Tutor tool: personalised worksheets themed on each student, second-pass check, teacher approval | Node 22 / TS | 137 topics | georgehadji/Lessons · 43 commits | prototype | none |
| **STEMTeacher** | Tutoring website stemteacher.gr with physics sims, maths apps, Manim clips | React, Vite, three.js | WCAG 2.2 AA target | georgehadji/stemteacher · 107 commits | near launch | `STEMTeacher/public/og-image-v4.png`, `classroom.jpg` |

## Client websites (GitHub, live on Vercel)

Veterinarian (ktiniatreio-vlachavas.vercel.app), Logotherapy (logotherapeia-mpatsikosta.vercel.app),
Dermatologos (dermatologos.vercel.app), SAC2026 (sac-2026.vercel.app — Salonica Armwrestling Cup).

## Other own work

- **Snorty** — local dashboard for Snort 2.9 IDS; early prototype, no remote.
- **bishop-deep-learning-gr** — XeLaTeX typesetting of the Greek edition of Bishop & Bishop, *Deep Learning*.
- Further private repos not surveyed locally: Manim, Fanus, Models, Kapetan, Watergate, Tenderer,
  Mineral, Carz, spacesraper, Leggie, Humanus, Unclaude, transly, Pdf2Muse, Porphyra, topos,
  syggramma, fiscal-flow.

## Derived / forked — label or omit

- **Jobber** — renamed fork of santifer's career-ops (LICENSE/CITATION name upstream author).
- **yoinks** (`Downloader`) — LICENSE and package author: Pablo Stanley.
- **Berb** — LICENSE/README "Copyright (c) 2026 Aiming Lab".
- **STRIX** — fork of usestrix/strix; 17 own commits of 914.
- Clones with no own work: deepseek-harness, freellmapi, REA, VINDEX, agent-desktop,
  ai-website-cloner-template.

## Risks

- Kerner contains commercial fonts (Minion Pro, Monotype Joanna Nova, Times, TT Firs) and
  derivatives of them (PN Jonas, PN Megnon); PN Eusebios is "personal use only". Never show.
- AI Orchestrator: README badge MIT vs LICENSE "All rights reserved".
- OmniOCR commercial plan flags PyMuPDF AGPL as licensing blocker; recommends trademark search
  for "Polytonik".

## Themes

1. Greek polytonic typography and publishing — brand core; POLYTONIK already in font metadata.
2. LLM orchestration with verification — deterministic gates, honest uncertainty.
3. Greek education and civic data.
4. Research computing.

Through-line: **faithfulness over fluency** (OmniOCR's motto; Publisher's text-integrity gate;
Reasoner's confidence labels; Demographics' source-or-fail build).
