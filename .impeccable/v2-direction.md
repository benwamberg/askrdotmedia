# Askr Media — v2 Direction Contract

**Status:** DRAFT for user approval. No UI code written yet. Nothing binding until approved.

---

## Aesthetic POV (one paragraph)

Editorial print with cinematic motion. Bebas Neue used the way a magazine uses a headline — as composition, not chrome. The ASKR wordmark stops being a logo tucked in a corner and becomes the argument: its question-mark cutouts are the studio's signature, so they get scale, they get scroll-linked reveal, they get treated as ornament. Type layers over image; sections break rhythm; the eye never scans the same shape twice. Motion is punctuation, not decoration — it earns its place by telling you what matters next. The one refusal: if a section could be lifted whole and dropped into another studio's site unchanged, it doesn't ship.

---

## What stays

- **Fonts:** Poppins (400/500/600/700 — drop unused 300) + Bebas Neue.
- **Palette in spirit:** cream / ink / muted / hairline / accent (forest→sage) / gold / ivory. Same tokens, same three-state theme (auto + manual light/dark). One targeted tune: gold gets at least one non-interactive appearance per page (see Motion & Craft below) and the AA-failing use of gold as filled text is fixed.
- **Motion vocabulary names/philosophy:** Settle, Glide, Transit, Breath, Conviction, Release. Used deliberately across every page (Release currently has zero uses; that changes).
- **The three-tier retainer content and structure on `/podcasts/`** — genuinely strong trust-building content per the design critique. Presentation changes; content and pricing don't.
- **"What to Bring to a Discovery Call"** on `/contact/` — rare and useful, preserved.
- **Heart of the copy:** discernment-driven, boundaried, truth-first, two-arms principle, twenty years of craft. Voice preserved, length culled hard.
- **Discovery-call CTA target:** cal.com/ben-askr/discovery-call.
- **Coaching identity boundary:** coaching stays out of Askr Media's bold/directive register per PRODUCT.md's "two arms" principle. It gets its own future world at didyou.askr.media.

## What changes

### Home
- **Coaching drops from equal card weight.** Homepage becomes single-arm: production and creative direction featured; coaching acknowledged as a small "also" link near the footer (a preview of the didyou.askr.media world once it exists), not sold at the same altitude as podcast production. Fixes the biggest persona red flag the critique surfaced.
- **Hero becomes editorial composition** — massive Bebas Neue moment layered with the ASKR wordmark, one Poppins supporting line, one CTA. Not "big heading + paragraph." Type as composition.
- **The three-route grid collapses to a two-arm feature block** with clearer verbs and specificity. Direction, not menu.
- **"Who We Are" reframed as an inviting statement, not a defensive footnote about faith.**

### Podcasts
- **Hero cut to under 15 words total.** Discovery-call button lifts above the fold.
- **Reel section becomes THE moment.** Real designed poster (see Deliverables), the video gets proper visual weight, and a small "capacity: 2 Full-Stack slots" pill sits nearby as the first piece of real evidence on the site.
- **Tier cards get numbered eyebrows (01/02/03)** with cleaner Bebas price treatment and a tighter feature list (~5-7 items instead of 7-11). "Everything in the previous tier plus" pattern kept but visually softened so the cognitive load drops.
- **How I Work becomes a scroll-tracked numeral moment** — the 01-05 numerals get scale and motion character; body copy stays static. (This is the one flagged exception; see below.)
- **Final CTA gets a change of ground** — dark ink band, larger button, Conviction pulse on scroll-into-view (once, not looping).

### About
- **Editorial layout, not two-column grid.** Portrait treated as a design element (dark card behind it, framed like a magazine feature), story reduced to one distilled statement plus one values pull-quote.
- **Faith paragraph reframed** from lawyerly ("clients don't need to share our faith") to inviting.
- **Brittany's absence handled gracefully** — copy acknowledges "co-founded with Brittany" without pretending she's in a photo she's not in yet; a values-in-founders'-voice pull-quote carries her presence until a real photo arrives.
- **Heading order fixed:** each section gets a real H2 (currently H1→H3s directly, an a11y minor).

### Contact
- **"Let's talk." gets bigger.** Massive editorial hero — the shortest hero on the site by design, so it can be the loudest.
- **Two clean paired moments:** the booking CTA and the email fallback stop competing.
- **"What to Bring" becomes an interactive checklist** — hover/focus animates a hairline on the active card, so the pattern reads as something the reader is moving through, not three inert boxes.

### Structural / cross-cutting
- **Fullscreen menu** replaces the current mobile overlay (also available on desktop via the same hamburger for consistency). Hamburger → fullscreen ink/cream, links in massive Bebas with staggered entrance; secondary email + cal.com link at the bottom. Release-quick on close.
- **Wordmark deduplication** — the SVG payload appears 3× per page (header, mobile menu, footer) = ~36 KB of avoidable inline markup. Extracted to a single `<symbol>` and referenced via `<use>`.
- **Focus-visible styles** applied to every interactive element (currently only `.btn` has them).
- **Portrait resized** from 2000×2200 to a right-sized display asset; `srcset` for retina.
- **`--gold` on `--cream` contrast fixed** — either the gold value is nudged darker in light mode to hit AA, or `.work-num` swaps to `--accent`. I'll pick the option that preserves the "gold as brand accent" feel best.
- **Poppins 300 dropped** (unused; render weight saved).

---

## Motion inventory (specific, not generic)

Each motion below (a) uses a named token from the vocabulary, (b) obeys the three rules (no scroll-gated content, no hover-only affordance, prefers-reduced-motion respected), and (c) earns its place by clarifying what matters next. Reduced-motion always collapses to a clean static state.

| # | Where | What | Token | Rule check |
|---|---|---|---|---|
| 1 | Home hero, on load | ASKR wordmark: question-mark cutouts trace in via SVG stroke-draw; letterforms fade to full opacity. Static text is present from paint; motion adds the signature. | Settle | ✓ content present at paint |
| 2 | All pages, header | Sticky wordmark dims to hairline-only on scroll past hero, refills as user approaches footer. Text always readable; only the wordmark's non-text weight modulates. | Transit | ✓ decorative modulation |
| 3 | Primary CTA (every page) | Button text splits into visible + hidden copies stacked; on hover/focus the pair slides up together — visible line exits, hidden line enters. Fallback: color/underline for reduced-motion and no-hover devices. | Glide | ✓ has non-motion focus fallback |
| 4 | Section eyebrows (Bebas Neue, every page) | Letter-spacing and fill color animate low→full opacity as the section enters viewport. Content is visible from first paint; motion amplifies emphasis. | Settle | ✓ content present at paint |
| 5 | Route/tier cards, on hover/focus | Lift + border warms toward gold + arrow slides right + category verb subtly scales. All four properties choreographed, not four independent transitions. | Glide + Transit | ✓ works on tap/focus too |
| 6 | Podcast page — tier price entry | Digits Settle in staggered from the price label; number is present at paint if reduced-motion, animated otherwise. | Settle | ✓ number visible without motion |
| 7 | Podcast page — reel poster | On section-into-view: a slow brightness bloom on the poster edges; the play button Conviction-pulses once, then rests. Not looping. | Breath (edges) + Conviction (button) | ✓ one-shot, not perpetual |
| 8 | Podcast page — "How I Work" numerals | ⚠️ Flagged exception (see below). |  |  |
| 9 | About — portrait entry | Dark card scale-in behind, portrait Settles in with slight scale-down, story text staggers in after. Reduced-motion: portrait+text present, no animation. | Settle | ✓ image visible without motion |
| 10 | Fullscreen menu — open | Ink/cream sheet expands from the hamburger's origin point; menu links (Bebas Neue, large) stagger in with 40ms per line. | Conviction | ✓ works on tap |
| 11 | Fullscreen menu — close | Everything Release-quick out; hamburger reappears immediately. | Release | ✓ first real use of Release token |
| 12 | Final CTA every page | Change of ground (dark ink band). On scroll-into-view the button Conviction-pulses once and stops. | Conviction | ✓ one-shot |
| 13 | Contact — "What to Bring" cards | Focus/hover animates a top hairline in gold across the active card, and the checklist items subtly bump their check-marks. | Glide + Transit | ✓ works on tap/focus |
| 14 | Theme toggle | Existing sun/moon swap gets a proper rotate + fade cross-transition instead of instant swap. | Glide | ✓ no change in meaning |

**Motion rules honored across all 14:** All content is at first paint. Every hover state has a tap/focus equivalent. Every animation collapses to static under `prefers-reduced-motion: reduce`. No autoplay video.

### One earned exception — flagged for demo

**Item #8 above — "How I Work" numeral scroll-track on `/podcasts/`.** The 01-05 numerals get a subtle horizontal drift as the reader scrolls through the section (the numerals themselves are visible at paint; motion moves the visible numerals). Technically this is animating a visible piece of content rather than pure emphasis on surrounding content, so it's the closest thing to a rule stretch I want to attempt. I'd argue: the numerals are decorative repetition of information the H3 already conveys ("01" restates "step one"), so the reader doesn't lose meaning if reduced-motion strips the drift. But you asked me to flag exceptions and let you make the call. **I'll build the reduced-motion static version first and demo the drift version alongside so you can compare in the browser before deciding.**

---

## Deliverables from you (what would upgrade v2 further, in priority order)

**Would materially improve v2 (not blocking — I can proceed without any of these):**

1. **A real reel poster image** designed on-brand (currently the placeholder). Priority 1 — the critique named this as the biggest evidence gap. If not supplied, I'll design a stronger typographic placeholder that's clearly deliberate, not generated.
2. **Brittany's headshot** — same treatment as Ben's, iPhone shot is fine. If not supplied, the About page will preserve a single-portrait design that reads as intentional rather than incomplete.
3. **One anonymized case study line** — even a single sentence: "recently produced a 12-episode series for a founder in [industry]." One piece of real evidence beats infinite polish.
4. **The animation reference video** you mentioned. Any format works: shared link, GIF, screen-recording, extracted frames, or a written description of the specific moves. Framer Majd already gives me strong composition/motion vocabulary; your video would sharpen it further.

## What I'll NOT do (to be crystal clear)

- Change fonts. Poppins + Bebas Neue.
- Change palette base. Same seven tokens, same light/dark model.
- Change pricing, tier structure, or the discovery-call cadence.
- Invent testimonials, client names, or numbers not backed by evidence.
- Blend coaching's warm register into Askr Media's bold register.
- Deploy without your review of both this contract and the copy cut.

---

## Verification plan (bounded, not open-ended)

After build:
1. Desktop 1280 + mobile 375 screenshots of all four pages, both light and dark.
2. Console error scan.
3. Run the impeccable detector once more.
4. Contrast re-check on any new color pairs.
5. One batched fix pass on whatever the above surfaces.
6. Ship.

No open-ended polish loop. If additional rounds are needed, you'll be told and asked.

---

## What I need from you now

**Approve, redirect, or veto.** Specifically:
- Does the aesthetic POV land? Anywhere it drifts from what you meant by "blow the brakes off"?
- The homepage change (coaching drops from equal-weight card grid to a small "also" link) — is that the right call, or do you want it kept in some form?
- The one flagged exception (item #8 numeral drift on Podcasts) — you can veto it now, or wait to see the demo.
- Any of the four deliverables above worth pausing the build for?

Once you approve (or redirect), I'll draft the copy cut (aggressive 50-70% pass, headlines under 10 words) inline for your review, then build.
