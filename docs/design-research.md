# Design research — POLYTONIK site, round 2

Date: 2026-12-08. Method: taste-skill run (inspect live site, critique, deal directions).
Trigger: the owner set a motto, "AI for human beings", and four work categories
(AI apps, apps, websites, scientific research). The V1 page was designed around
"Greek text and typography"; this asks how the design should follow the new positioning.

## 1. The site as it is (live, https://polytonik.vercel.app)

Inspector, 1440 / 768 / 390: **0 FAIL, 5 WARN**. Lint: clean.

| Warn | Reading |
|---|---|
| statement-length | The principle paragraph runs 6 lines at 31.7px; the Solomos quote 4 lines. |
| size-count | 15 font sizes on the page (ceiling is 5). |
| no-footage | No video. |
| blank-gap @768 | 520px empty band under the Polytone demo. |
| font-not-dealt | PN Syngramma instead of the dealt face. Defended: it is the studio's own font. |

### Critique, round 1 (shape of critique.md §4)

```
Seen in one second: POLYTONIK in huge serif with accent marks, mint on charcoal; "AI for human beings." beside it.
Idea (one sentence): the polytonic accent marks become the category system of the work.
Live thing: monotonic ⇄ polytonic toggle on real Polytone output.
Layout words by section: hero=name-as-monument / demo=plate+toggle / work=index list + one scan /
  principle=long statement / gallery=5-col thumbnail grid / contact=email as display / footer=mint wordmark field
Scores: design 7 · usability 8 · creativity 7.5 · content 7.5 → overall 7.4
Caps applied: none hit (0 FAIL; ≥4 real pictures; page moves).
Top three problems:
1. The motto has no picture. "AI for human beings" is a line of text; the first thing the page *shows*
   after it is a Greek poem being accented (Polytone is now an "app", not AI). The hero demo argues the
   old positioning. (desktop-page-01, mobile-page-01)
2. The gallery "Made here" is the weakest screen: of 19 thumbnails about 8 are near-white crops
   (Salonica Cup, Typefaced, Editta, Publisher, Polytone, Orchestrator). It reads as empty frames.
   (desktop-page-02)
3. The principle is a 6-line statement at 32px — a paragraph dressed as a headline — and the type
   scale has drifted to 15 sizes. (desktop-page-01, mobile-page-02)
```

## 2. Inventory: what only POLYTONIK has

1. The name: polytonic Greek, the script of many marks. Four marks = four categories (´ ῀ ᾿ ῾).
2. Its own typeface, PN Syngramma, with full polytonic coverage.
3. The motto: AI for human beings.
4. A habit found in every repo: the machine proposes, a person decides.
   OmniOCR suggests and never rewrites; Reasoner labels VERIFIED / HYPOTHESIS / UNRESOLVED;
   Editta writes a report and leaves the verdict to the editor; Kohortes fails the build when a number has no source;
   Polytone marks the words it is unsure of.
5. Real outputs that show that habit: the labelled Reasoner answer, the OCR suggestion, the unsure-word marks,
   the sourced Kohortes chart, Chaoslab's "can this number be trusted" flag.
6. Thessaloniki: the client websites (vet, dermatologist, speech therapist, armwrestling cup) are all there;
   OmniOCR's demo page is Byzantine monuments of Thessaloniki.
7. One person, independent, building since February 2026.
8. Bilingual by nature (en / el), not by translation layer.

## 3. The argument (claims → proof, one per section)

| Section | Claim | Proof |
|---|---|---|
| Hero | POLYTONIK builds AI for human beings. | Name + motto + one sentence + "Start a project". |
| The habit | Every machine answer here can be checked by a person. | Four real outputs, one per category, each showing where the human checks. |
| Work | Nineteen projects in four kinds. | Filterable index, each row its mark. |
| Live thing | You can try the habit now. | Polytone toggle (keep) — or a Reasoner answer whose claims reveal their label on tap. |
| About | One independent studio in Thessaloniki. | Short text, dates, languages. |
| Contact | Write. | Email as display type (keep). |

Delete: the separate "principle" statement (its content moves into "The habit"), and the "Made here"
grid in its current form (its pictures are weak; see §6).

## 4. Direction

Dealt three (seed 1306460111, `--keep palette,type`): **contact-sheet**, **dark-room**, **pinned-poster**.

**Chosen: pinned-poster.** Its hero blueprint is "name split to corners", and the name already splits:
POLY / TONIK. Contact-sheet would bury the motto under small frames; dark-room fits a gallery of objects,
not software outputs.

**Idea sentence:**
> On this page, **the four accent marks on POLYTONIK** become **the pinned title whose lit mark
> names the category of the work passing beneath it.**

POLY stays top-left, TONIK bottom-right. Between them four full-height panels scroll by, one per category,
each a real output where a person checks the machine. As a panel passes, its mark on the name turns mint
and the others go grey. Competitor test: no other studio's name carries four marks, so the sentence fails
for anyone else. It passes.

Redraws: none. Deviations from the sheet, with reasons:
- **Photographs:** the sheet deals the "People" set (strangers from behind, picsum). Rejected as the main
  imagery: stock people would make "AI for human beings" a slogan illustrated by models. The panels use
  the project's own interface fragments (`--have product-ui`). Real pictures of Thessaloniki from the open
  collections (assets.mjs) may serve the About and footer slots.
- **`mix-blend-mode: difference`:** replaced by a solid ink per panel ground, as the sheet's own
  adjustment requires.
- **Showcase carousel and pinned About:** the sheet allows two pins per page. Use one (the hero story).
  Showcase becomes the existing index; About stays a flowing section.

## 5. Section plan

1. **Hero + pinned story (one pin, ≤ 3 screens + the first).**
   Screen 1: POLY / TONIK at the corners (≈ 9vw), motto at the second size, one sentence, "Start a project".
   Screens 2–5, one per category, each with its own line of text so no held screen is empty:
   - ´ AI apps — Reasoner answer with VERIFIED / HYPOTHESIS labels.
   - ῀ Apps — Polytone output with unsure words marked (the toggle can live here).
   - ᾿ Websites — one client site, full-bleed screenshot (the vet clinic has the strongest picture).
   - ῾ Research — Kohortes chart with its source line, or Chaoslab's trust flag.
   Phone: halves at 15vw, panels full-width 56svh with the sentence beneath.
2. **Work index** — keep the current filterable list; it is the best-working part of the page.
3. **About** — 3 short facts (since Feb 2026, Thessaloniki, Greek + English) and one paragraph ≤ 25 words.
4. **Contact** — keep the email as display type.
5. **Footer** — keep the mint wordmark field.

## 6. Imagery

- Retake the 8 near-white thumbnails as tight crops of the part that carries meaning (the labelled claim,
  the barcode, the font specimen, the event poster), not the whole empty page. Same 4:3 crop, same treatment.
- The four panel pictures: real screenshots at 2× of the outputs named in §5.
- One moving picture: a 6–10 s muted loop of Polytone accenting a sentence, or Reasoner streaming a
  labelled answer (screen recording of the real app, poster frame = last frame). Clears `no-footage`.

## 7. Fixes in priority order (if the full redesign is not wanted)

1. Replace the Polytone demo in the hero position with the four-category "habit" strip (same content as
   the pinned panels, unpinned). Biggest effect on the motto.
2. Recrop the 8 weak thumbnails.
3. Cut the principle paragraph to ≤ 25 words, and collapse type to 5 steps.
4. Fix the 520px gap at 768px under the demo.
5. Add the one screen recording.

## 8. Open questions for the owner

- Full redesign (pinned story) or the five fixes in §7?
- Which live thing: keep the Polytone toggle, or build a Reasoner "tap a claim, see its label" demo?
- Can you record two short screen clips (Polytone, Reasoner)? Real footage of your own apps beats anything found.

Artifacts: `.taste-skill/before/` (screenshots), `.taste-skill/research/` (direction sheet).

## 9. Built (2026-12-08, owner chose the full redesign)

- Home: POLY / TONIK pinned at the corners on wide screens; one frame between them swaps through five panels
  (motto, AI apps, apps with the live Polytone toggle, websites, research) as the visitor scrolls; the panel's
  mark on the name turns mint. Pin holds three screens.
- Departure from the sheet, found by the inspector: panels that scrolled *under* the pinned name failed
  `pinned-over-picture` and `covered-text`. The panels now hold still and swap in place (the sheet's
  "one frame stays, its contents change" form).
- Phones, reduced motion and keyboard (after the first Tab) get the same panels in normal flow.
- Principle statement replaced by "Why the marks" (one sentence, three facts). Gallery frames 3:4 → 4:3.
- Inspector after: home en/el 0 FAIL, 4 WARN (size-count 10, no-footage, font-not-dealt, long-pin at 3 screens).

- Accessibility pass: inactive panels are hidden with `clip-path` instead of `visibility: hidden`, so screen
  readers read all five panels; focus inside a panel switches to the flow layout. The inspector now reports
  `covered-text` (and `pinned-over-picture`) at 1440 for text inside the clipped panels. The screenshots show
  no overlap: the check reads element boxes and does not account for `clip-path`. Defended as a false positive.

- Scroll pass (Scrolltide house style): the lit mark now draws in with the scroll and the panel frame
  rises through its block; phones get a sticky small POLYTONIK whose mark lights per panel; "Made here"
  became a pinned sideways reel of six pictures (a swipe row on phones and under reduced motion); the work
  section joins the story's dark field so the pin hands off without a seam; the work preview is hidden
  without a pointer and no longer opens on the intro scan. Inspector: the reel's swipe row reports
  `side-scroll` / `empty-middle` at 768 and 390 (intended).

- Fifth kind (2026-12-08): Android apps join as the grave mark on the second K of TONIK, sharing the letter
  with the research breathing (as in Ἳ). The story gains an Android panel (Antoine, two emulator screens);
  the rail spaces its five marks at sixths. Polytone leaves the nav.

Critique, round 2:
```
Seen in one second: POLY / TONIK at opposite corners, "AI for human beings." in mint, a real scanned page.
Idea: the four accent marks name the kind of work in the frame between the halves of the name.
Live thing: Polytone toggle inside the apps panel.
Scores: design 8 · usability 8 · creativity 8 · content 7.5 → overall 8.0
Still short: no footage (needs the owner's screen recordings); 10 type sizes; the intro scan repeats as
the first work-index picture.
```
