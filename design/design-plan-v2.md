# PDN website v2 — design plan (Crency-inspired)

Replaces `design-plan.md` for this duplicate (`pdn-website-v2`). The old plan stays in the folder for reference only.

**Inspiration:** crency.agency (main), with one idea borrowed from orionix.framer.website (the numbered dial).
**What we take from Crency:** giant condensed headline type, one bright line that winds through the hero, proof shown as stickers, a floating menu dock that never leaves the screen, whole sections that switch colour as you scroll, curved section edges, FAQ shown as a chat, tilted service cards, a playful "You" cursor.
**What we do NOT take:** their five-colour palette, their mascot as-is, their proof numbers (we only show claims that are true for PDN), their wording mismatches (see the Crency audit).

---

## 1. Colour: high contrast inside our palette

We stay with three brand colours. The punch comes from **whole sections changing colour**, not from adding colours.

| Token | Hex | Role |
|---|---|---|
| `--charcoal` | `#2B2B2B` | Hero and main dark sections |
| `--onyx` | `#0F0F10` | Deepest layer: dock, cards on charcoal, night sections, footer |
| `--gold` | `#F0C22E` (was `#D4AF37`, brightened 2026-12-04 to pop) | Full gold sections, primary buttons, the river line, stickers |
| `--white` | `#FFFFFF` | Light sections, text on dark |
| `--gold-ink` | `#7A6214` | Gold-coloured **text** on white only (the bright gold fails there) |
| `--grey-300` | `#B3B3B3` | Secondary text on charcoal |
| `--cream` | `#F5F1E6` | Giant hero type (warmer than white, like Crency's tinted type), 12.55:1 on charcoal |
| `--coral` | `#FF6A3D` | Accent: "new message" / urgency. 5.52:1 on charcoal, ink text on it 7.46:1 |
| `--green` | `#2EE88A` | Accent: "booked" / success. 7.94:1 on charcoal, ink text on it 10.74:1 |
| `--peri` | `#6F8BFF` | Accent: "You" (the visitor's cursor tag). 5.43:1 on charcoal, ink text on it 7.35:1 |

**Accent rule (added 2026-12-04):** coral, green and periwinkle are small pops only (chips, tags, dots), about 5% of the screen, and each one always means the same thing.

**Section share by screen area:** about 55% dark (charcoal + onyx), 25% white, 20% gold. This replaces the old "gold 10%" rule. Never put two gold sections in a row.

### Contrast checks (W3C WCAG 2.2 formula, calculated)

| Text / element | On | Ratio | Result |
|---|---|---|---|
| White | Charcoal `#2B2B2B` | 14.16 | AAA, all sizes |
| Gold | Charcoal | 6.73 | AA all sizes, AAA large |
| Onyx | Gold | 9.11 | AAA, all sizes |
| Gold | Onyx | 9.11 | AAA, all sizes |
| Charcoal | White | 14.16 | AAA |
| Grey `#B3B3B3` | Charcoal | 6.75 | AA (secondary text) |
| Gold-ink `#7A6214` | White | 5.86 | AA (gold text on white) |
| **White** | **Gold** | **2.10** | **FAIL: never** |
| **Gold** | **White** | **2.10** | **FAIL: never as text** (fine as a fill shape behind onyx text) |
| Onyx card | Charcoal | 1.35 | Decorative only: the card's text and buttons carry the contrast |

**The rules that follow from the table:**
1. Text on gold is always onyx.
2. Gold text only on charcoal or onyx.
3. On white, gold is a fill (highlighter, sticker, button) with onyx text on top.
4. Focus ring: 3px gold on dark sections, 3px onyx on gold or white sections.
5. Every button meets 4.5:1 for its label; gold buttons have onyx labels.

### Where the "high contrast" really comes from
The boss's "catch attention" is delivered by five kinds of contrast, all of them W3C-safe:
1. **Light vs dark:** full charcoal → full gold → full white sections, each switch hard and obvious.
2. **Size:** 260px headline words next to 12px mono labels.
3. **Weight:** heavy condensed display type against a light, clean body font.
4. **Shape:** tilted stickers and curves against a strict grid.
5. **Motion:** stillness, then a hard slam (words, stickers, section edges).

---

## 2. Type

| Role | Font | Size (desktop → mobile) | Notes |
|---|---|---|---|
| Display (hero, section titles) | **Anton** (Google Fonts, OFL; replaced Anton 2026-12-04, owner said Anton looked bad) | hero `clamp(72px, 13vw, 260px)`, sections `clamp(56px, 9vw, 180px)` | Uppercase, line-height 0.86, tracking -0.01em. Fallback: Impact |
| Statement headlines | Satoshi Bold | `clamp(32px, 5vw, 80px)` | Sentence case, line-height 1.05 |
| Body | Satoshi Regular / Medium | 18–20px | Max 60 characters per line |
| Labels, timestamps | JetBrains Mono | 12–13px | Uppercase, tracking +0.08em |

**Custom letters (our version of Crency's swapped glyphs):** three letters in the hero are swapped for drawn ones:
- the **O** in WHO'S becomes a gold river loop
- the **S** becomes a swash
- the **?** ends in a river node

Drawn by Codex to Anton's exact proportions. See the asset brief.

---

## 3. Site-wide elements

- **Floating dock (bottom centre, always visible):** onyx pill: `[PDN mark] Open: Menu | Book a free call (gold) | See: Our work`. It keeps the logo on screen the whole scroll (boss requirement). On mobile it becomes full width, 64px tall, with safe-area padding.
- **Top bar:** logo left, links pill centre (Websites · AI Assistants · Our work · About), "Book a free call" right. It scrolls away; the dock takes over.
- **Side tab (right edge, vertical):** `Chat with our AI ●`. It opens our own assistant, so the site demonstrates the product. Replaces Crency's Awwwards tab.
- **Cursor (desktop only):** gold arrow with a small "You" pill that follows with a soft lag. On buttons it says "Click"; on case cards it says "View". Hidden for touch devices and when reduced motion is on.
- **Section edges:** each colour change uses a curved top edge shaped like the river line. Built in code (SVG path), no asset needed.

---

## 4. Hero

> **Current build (2026-12-04, supersedes the spec below where they differ):**
> - **Background:** onyx `#0F0F10` (darker than charcoal, so the gold and the chips pop).
> - **Headline:** Inter Tight 600 (a neo-grotesk), sentence case, tight tracking. No drawn letters, no stickers, no "11:41 PM" timestamps.
> - **Intro:** a gold "PDN" cursor drags each line into place with a design-tool selection box, then glides to the dock's "Book a free call" and fades out.
> - **Background (replaces the gold path, which blocked text):** a rendered three.js "night inbox" (`components/home/HeroScene.tsx`): a glossy gold chat bubble with typing dots pinned to the right edge, and a slow field of polished bubbles drifting up (mostly onyx, gold and accent ones kept to the right ~22% of the frame). A left-to-right scrim keeps the headline on calm dark space. Loads after the page is idle, pauses off-screen or in a background tab, fewer bubbles and lower resolution on phones, one still frame for reduced motion, nothing if WebGL is missing.
> - **Page transitions (whole site, `components/motion/PageTransition.tsx`):** a gold panel rises with a curved wave edge (Crency's scene change). Four agent cursors (PDN, Reply, Booking, Follow-up) drag out finished blocks of the next page: nav, page title, intro line, cards. The real page loads underneath, and the panel only lifts once it has rendered (fonts and on-screen images ready). The agents then grab the bottom edge and pull the panel away. The dock stays on top the whole time, so the logo never leaves the screen. Off for reduced motion, new-tab clicks and back/forward.

 (charcoal `#2B2B2B`, full screen)

**Headline (unchanged wording), split into setup and punch:**

```
● 11:41 PM                                     ← mono label, gold dot
You're busy with your clients.                 ← Satoshi Medium, white, ~32px
WHO'S                                          ← Anton, white, giant
ANSWERING                                      ← Anton, GOLD (the one gold word)
THE NEW ONES?                                  ← Anton, white, giant
```

The `<h1>` holds the full sentence for screen readers and Google. The visual split is styling only.

**The river line (our version of Crency's line):** one gold stroke enters bottom-left, winds through and behind the words with 4 small nodes, and ends top-right at a chip `✓ Booked · 11:41:03 PM`. The start chip (bottom-left) reads `New message · 11:41 PM`. In one picture: a message comes in at night and gets booked 3 seconds later. Hovering a node shows a tiny chat bubble (the 4 steps of the conversation).

**Stickers: DROPPED 2026-12-04** (owner: they feel childish). Hero direction is being redone from new references; the table below is kept for the claims only.

**Stickers (was):**

| Shape | Colour | Text | Status |
|---|---|---|---|
| Starburst | Gold, onyx text | Replies in 3 seconds | [CONFIRM] |
| Scalloped seal | White, onyx text | Works 24/7 | [CONFIRM] |
| Wavy flag | Onyx, gold text | Live in 2–4 weeks | from Websites page |
| Tilted pill | White, onyx text | WhatsApp · Instagram · Website | [CONFIRM channels] |
| Blob badge | Gold, onyx text | Free 20-min call | from current hero |

No reviews, ratings or "500+ built" until we can prove them.

**Load sequence (total < 2.5s, readable at 0.8s):**
1. 0.0s: the setup line fades up.
2. 0.15s: the giant words slam up through masks (stagger 60ms, expo ease).
3. 0.6s: the river draws (1.4s); nodes pop as the line reaches them.
4. 1.0s: the stickers pop in with overshoot, staggered.
5. 2.1s: `✓ Booked` stamps in last.

**Scroll out:** the hero pins briefly. The giant words drift apart slightly (parallax per line) while the gold section rises from below with a river-shaped edge. The hero's line visually continues into that edge.

**Mobile:**
- Headline lines at about 16vw.
- 3 stickers only (3 seconds, 24/7, free call), not draggable.
- The river is simplified to 2 nodes.
- The dock stays.

**Reduced motion:** everything appears in its final state; the line is fully drawn.

---

## 5. Homepage section rhythm

| # | Section | Background | The Crency move we use |
|---|---|---|---|
| 1 | Hero | Charcoal | Giant type + line + stickers |
| 2 | **Statement** (new) | **Gold** | Big sentence with inline icon chips; icons drop in on scroll |
| 3 | Industries | Charcoal | Tilted, crossing marquee bands: `CLINICS ● SALONS ● REAL ESTATE ● HOTELS ● LAW ● RESTAURANTS` (gold band, white band) |
| 4 | Sound familiar (pain) | White | Statement layout; onyx text with gold highlighter on the key phrase |
| 5 | Two doors (Websites / AI Assistants) | Charcoal | Two tilted cards (gold card, white card) that straighten on hover, each with an emblem |
| 6 | See it working (11:40pm) | Onyx (night) | Keep the existing demo, restyled to the new type |
| 7 | Steps | White | **Orionix dial:** big 01 / 02 / 03 on an arc; text blurs out and in as you scroll; photo on the right |
| 8 | Proof | Charcoal | Fan of case cards (Crency carousel); placeholders clearly tagged until real |
| 9 | FAQ | Charcoal | **Questions as a chat:** customer bubbles (white) and PDN answers (gold, onyx text) typing in. It shows the product while answering |
| 10 | Final CTA | **Gold** | Giant `BOOK A FREE CALL` in Anton, plus 3 choice stickers: *Not yet, keep me posted* → *Send me updates* · *I want a website* → *Book a call* · *I want an AI assistant* → *Book a call*. Button text matches the choice (fixes Crency's mismatch) |
| 11 | Footer | Onyx | Giant PDN wordmark, links, contact |

> **Built so far (2026-12-04):**
> - **Statement:** pinned while you scroll. Four big bold icon chips (website, customer, AI agent, after-hours phone; paper, coral, onyx, periwinkle tiles) wait in a row just under the sentence, still visible and gently bobbing; as the words reveal one by one, each chip flies into its place in the sentence, shrinks and shakes.
> - **Industries:** two diagonal crossing bands (gold, white) on onyx. Background (`IndustriesField.tsx`): a faint tilted wall of business tiles (one bold pictogram per industry). Every ~2s one tile "gets a customer": its pictogram lights in an accent colour, a "1" badge pops and a ring breathes out. Never lights behind text. The owner wants it noticed but never distracting, and high quality (a first, thinner "signals" version was rejected as poorly made).
> - **Two doors:** charcoal. A gold card (Websites) and a white card (AI assistants), tilted, with a bold chip emblem, three fact chips in accent colours and the photo. They swing up into place on scroll and straighten on hover.
> - **AI agents in action (updated):** onyx, two full screens. Screen 1 is the demo as an app (`AgentsLive.tsx`, same engine via `useChatDemo`): left, business tabs, tap-to-send customer questions, live stat tiles and the gold "Get an assistant like this" button; right, a big chat window with an "Owner asleep" chip, booking card and hand-over note. The giant outlined clock is gone. Screen 2, "Same business. Different first impression.", compares two coded websites for a fictional store, Stride Lagos (`SneakerSites.tsx`). Before: a dated Times New Roman site. After: a modern store built around the owner's high-fidelity product photo (`public/images/stride/volt-2.webp`); you can switch colourways (the photo's accents recolour), change category and add to bag (live count + toast); it has its own phone layout. On scroll-in the handle sweeps from "all before" to almost "all after"; only the handle drags, so the new site stays clickable.
> - **Homepage order (owner, 2026-12-04):** Hero · Statement · Industries · Sound familiar · Two doors · Our work · How it works · AI agents in action (the 11:40pm demo, was "See it working") · Testimonials · FAQ · Final CTA · Footer (now links to /blog).
> - **Our work (updated again, owner: "easy to read, one of the most important pages"):** white, not pinned. Projects grouped by industry (`components/work/WorkIndex.tsx`, shared with /work): industry tabs with counts + a Websites / AI assistants switch; each industry is a group (name + "N projects" on the left, sticky on desktop) with one plain row per project: photo, business, place, outcome sentence, service chips, arrow. Handles any number of projects per industry; the homepage shows up to 2 per industry with "See all N …" into /work?industry=…, and /work keeps the filters in the URL. Rows flood onyx on hover. "Sample" tag on placeholder cases.
> - **How it works (updated):** header at the top ("3 simple steps"), then a pinned stage: the 01/02/03 numbers ride exactly on the arc off the left edge as you scroll; step text blurs between steps; the illustration card flips; text and card always fit on screen. Stacks on phones.
> - **Testimonials:** white bento (videos, gold result tile, onyx quote tile) from lib/proof.ts; placeholders tagged.
> - **FAQ:** charcoal; questions are customer bubbles, PDN types gold answers.
> - **Final CTA (updated):** gold; giant "Book a free call."; three choice chips and the button text follows the choice. The "Free, 20 minutes…" line is removed. Background (`CtaScene.tsx`, three.js): a big glossy onyx chat bubble with typing dots, circled by a tilted ring of onyx / white / accent bubbles. The ring assembles from scattered bubbles as the section scrolls in, dodges the pointer, bursts on click, and spins + recolours when a chip is chosen (website = periwinkle, assistant = green, keep me posted = coral). Sits top-right on desktop, in its own band above the words on phones. "Keep me posted" goes to /contact?for=updates until a real updates signup exists.
> - **Contact / form page (/contact, 2026-12-04):** the lead form and nothing else (no nav menu, footer or dock; logo + "Back to site" only). Onyx like the hero; one 3D render, the hero's gold chat bubble (`components/contact/FormScene.tsx`), whose dots type back while you type and which turns once when the inquiry is sent. Fields mirror the owner's reference form: name, email, phone (optional), business name (optional), budget (₦/$ switch + bands, placeholders to confirm), when to start, where you heard about us (Other opens a text box), project details. Single step, checked on leaving a field, jumps to the first problem on send, draft kept in the tab, "N of 6 answered" by the button. Headline follows ?for=. WhatsApp fallback under the headline. The old long-form ad page moved to /free-plan.
> - **Blog:** /blog page with planned topics marked "Coming soon" (no fake posts).

> - **Sound familiar? (updated: "a day of missed customers"):** white, pinned. Highlighter on the headline; then a day plays out on scroll (10:15 with a client, 13:40 on a viewing, 16:05 serving a customer, 23:40 asleep): the clock and "You were…" text change, and each missed message lands as a notification on a tilted onyx lock screen, stacking up. Ends on "4 customers. 0 replies." with "Let's close the gaps →". Phones: stacked notifications + end card.

### Section 2: Statement (new, from your copy)

> **We design websites that bring in customers and build AI agents that handle customer conversations, even when you're busy.**

- Satoshi Bold, onyx on gold, centred.
- Four inline icon chips sit inside the sentence: after *websites* (browser), *customers* (person), *AI agents* (chat bubble), *busy* (moon + phone).
- Underneath, in small body text: the existing "reply within 5 minutes → 100× more likely" paragraph with its MIT source, then the two buttons (Book a free call · See an example).

**Wording check:** this line says "AI agents"; the menu and pages say "AI Assistants". Pick one before launch. I recommend "AI assistants" everywhere, because it's the everyday word.

---

## 6. Motion rules

- Library: GSAP + ScrollTrigger (already installed). No new 3D libraries for the homepage.
- One "slam" per section maximum; everything else is quiet.
- Durations: 0.5–0.9s for entrances, 1.4s for line draws. Ease: `expo.out` for entrances, `back.out(1.7)` only for stickers.
- Everything respects `prefers-reduced-motion`.
- Performance: animate transforms and opacity only; stickers and lines are SVG; target 60fps on a mid-range Android phone.

## 7. Accessibility checklist

- Every text pairing comes from the contrast table above.
- Real `<h1>`/`<h2>` text behind any custom glyphs (glyph SVGs are `aria-hidden`).
- Sticker text is real HTML text, not part of the image.
- Dock, side tab and draggable stickers work with the keyboard; dragging is decoration only.
- Touch targets are at least 44×44px.
- The custom cursor never hides the system cursor's position on focusable elements.
