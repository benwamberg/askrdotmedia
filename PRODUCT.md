# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two distinct primary audiences across three service lines, with one channel prioritized for the immediate future (next 3-6 weeks):

1. **Podcast production / brand & creative-direction clients** — sourced almost entirely from **Convene for the Cities**, a hub-network/social platform for businesses and business owners (free-speech oriented, searchable via member directory and business tags), whose leadership (Dana Dunmyer) is expected to actively vouch for Askr to the network once the site earns his approval. These are people already looking for podcast production and content strategy, pre-disposed to trust Askr because it's presented as valuable by the network's own leadership, not cold outreach.
2. **Coaching clients** (personal or couples) — explicitly Christian-framed; the pitch is "emotional marriage coaching from a place of directly listening to Holy Spirit as a team," a meaningfully different offer and emotional register than the production/brand side. Some crossover from Convene members is possible but not the primary wedge.

Audience skew for the Convene-sourced audience specifically: 35+, with a heavy likelihood (~60%) of members in the 45-75 range, all business owners or operators. Practical implication: bias toward strong, generous legibility (type size, contrast, spacing) rather than delicate/thin treatments — "everything needs to be readable" was stated directly, not as a compliance checkbox. English only.

## Product Purpose

Askr Media is a family-run creative studio (Ben and Brittany Wamberg) offering three service lines under one roof: podcast production retainers, brand & creative direction, and coaching. The marketing site's job is to book discovery calls (podcast/brand track) and coaching inquiries by demonstrating the heart and reasoning behind Askr's approach, and the taste, skill, and creativity to execute it well — the site itself is evidence for the production/creative-direction offer, since craft is literally what's being sold.

## Positioning

Discernment-driven, boundaried, full-stack production and creative direction, held to a standard the category treats as optional: the work has to be true, and it has to be good. Twenty years of production craft, priced for a working retainer relationship rather than a one-off boutique studio session. Faith-oriented in posture (the studio is run by people of faith) without requiring clients to share that faith — except the coaching arm, which is explicitly, unapologetically Christian in framing.

## Operating Context

- **Current go-to-market sequence:** polish the marketing site to demonstrate heart, reasoning, taste, skill, and creativity → send to Dana Dunmyer for his review and approval to promote → build an Askr profile on Convene for the Cities → launch outreach from there. Broader organic marketing (SEO, social, general referral) is explicitly deferred until Askr is landing clients from outside Convene; don't let broad-appeal or SEO instincts dilute the site's specificity to this audience right now.
- Podcast/brand retainer clients are engaged via a 30-minute, no-pitch discovery call (cal.com).
- Coaching (**"Did You Askr"**, not yet built — Phase 2, will live at didyou.askr.media): distinct offer and emotional register from the production/brand side; needs its own visual identity once live (see Brand Commitments). Not in scope for the current build pass.
- Email runs on Google Workspace at ben@askr.media; DNS lives at Namecheap (nameservers intentionally not migrated to Cloudflare while email depends on Namecheap DNS); hosting is Cloudflare (Worker with static assets, continuous deploy from GitHub).
- **Important context on the incumbent build:** the original creative brief (developed in a separate Claude Chat conversation before this build) under-specified aesthetic direction, goals, and reference examples. The current live site is a faithful, competent implementation of that brief, not a ceiling — it is explicitly not assumed to be the ambition level for this next round of work. Treat it as a solid v1 baseline, not a locked identity to preserve at all costs.

## Capabilities and Constraints

- Day-1 site map: Home, Podcast Production, About, Contact — all built and live. `/brand` and `didyou.askr.media` are intentional placeholders (Phase 2 full builds), out of scope now.
- No CMS; content is hand-authored static HTML (plain HTML/CSS/JS, no build step, no framework — Node isn't installed in the original build environment and none was needed).
- Must never touch: the Google site-verification TXT record, MX records, or the Namecheap "Gmail" mail preset — email must keep working.
- `lite-youtube-embed` (self-hosted) is the standard for video embeds: no autoplay, poster-image-first, `youtube-nocookie.com`.
- WCAG AA contrast required in both light and dark mode (already implemented and verified against the shipped palette); no audience-specific accessibility requirement beyond that was identified, though the age-skew legibility note above should still inform type/spacing choices.

## Brand Commitments

- Name/mark: Askr Media, LLC (Lincoln, NE). Wordmark is the "ASKR" logotype with question-mark cutouts embedded in the letterforms (do not modify the letterforms) — implemented as a single `currentColor` SVG so it adapts to light/dark automatically.
- Typography: Poppins (primary, weights 300-700) + Bebas Neue (accent/eyebrows/numerals only — never body copy, never under ~14pt or over ~200pt).
- Palette: defined light/dark token pairs (cream/ink/muted/hairline/accent/gold/ivory). Gold is outline/glow/highlight only, never a fill, capped at ~5% of any screen.
- Motion vocabulary (named, not decorative): Settle, Glide, Transit, Breath, Conviction, Release — each already maps to a specific easing/duration in `assets/css/style.css`.
- Punctuation: no em dashes anywhere (headers use `" | "`, body uses commas/colons/single dashes); three-dot ellipses only, no spaces.
- **Coaching sub-brand ("Did You Askr"):** the client's own framing is "two arms on the same human." Askr Media is bold fonts and clear, precise statements of values and directives. Did You Askr (coaching) is watercolor, nature, family, and landscapes, oriented toward comfort. The design system extends from one to the other (same underlying craft standard) but coaching gets its own distinct visual flavor once built — never reuse Askr Media's bold/directive visual language for coaching pages. Not in scope now; flagged for when that subdomain is built.
- All "Book a discovery call" CTAs point to `https://cal.com/ben-askr/discovery-call`; email fallback `ben@askr.media`.

## Evidence on Hand

- Real client-authored copy exists for all four built pages (home, podcasts, about, contact) and is currently implemented close to verbatim from the original brief — **but it is known to be too dense**: roughly 50-70% too much text, with headlines averaging 17-19 words. Cutting copy substantially, and shortening headlines hard, is confirmed, wanted work — not a risk to flag, a mandate to execute (the client is available to work the copy directly as needed).
- Real headshot (Ben Wamberg, iPhone photo) in use on `/about`; Brittany's headshot not yet supplied — the About page's single-photo-slot design was an intentional Day-1 decision, not an oversight.
- Real logo SVG (`assets/img/askr-logo.svg`) and a generated OG card / favicon derived from it.
- One real reel video (YouTube ID `Rciofi3MwwE`) embedded on `/podcasts`; its poster image is currently a generated placeholder (dark/gold play-button graphic) — the client's real designed poster has not been supplied yet.
- No testimonials, case studies, or client logos exist yet — do not invent them.
- No motion/animation reference video has been reviewed yet; the client has one to share (a segment showing an example site's animation moves). Claude cannot parse video motion directly — a shared link to browse, a GIF/screen-recording, extracted key frames, or a plain description all work as substitutes when the client is ready to share it.

## Product Principles

1. Discernment over reflex, truth over polish-for-its-own-sake: the site's persuasive job is to demonstrate the heart and reasoning behind Askr's approach, not just list services.
2. Craft is the pitch: taste, skill, and creativity in the site itself are direct evidence for the production/brand-direction offer.
3. Say less, better: favor brevity and hierarchy over dense paragraphs; let motion and whitespace carry meaning instead of more text. Confirmed direction, not a tension to manage.
4. Two arms, two registers: production/brand-direction content stays bold, precise, directive; anything coaching-facing (once built) shifts to a warmer, gentler, nature/family register. Never blend the two.
5. Right now, optimize for one warm, pre-qualified channel (Convene for the Cities via Dana Dunmyer), not for cold/organic traffic; don't let SEO or broad-appeal instincts dilute the site's specificity.
6. Boundaries as service: the site should reflect, in tone and in what it says no to, the same discernment/boundaried posture Askr promises clients.
7. The shipped v1 is a floor, not a ceiling — the original brief under-specified ambition, and this round is licensed to push meaningfully further/bolder rather than treat v1 as a locked identity.

## Accessibility & Inclusion

WCAG AA contrast (4.5:1 body, 3:1 large text) confirmed in both light and dark mode against the shipped palette; the client confirmed this is sufficient. Given the primary audience skews 35+ (heavily 45-75), bias toward generous, confident legibility in type size/weight/spacing rather than the floor of what AA technically permits. English only.
