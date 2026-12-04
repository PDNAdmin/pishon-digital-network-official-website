# Codex asset brief — PDN website v2

Design reference: `design/design-plan-v2.md`. Visual inspiration: crency.agency (stickers, custom letters, bold flat icons). Do not copy Crency's actual artwork; draw our own.

## Global rules (apply to every asset)

- **Palette only:** onyx `#0F0F10`, charcoal `#2B2B2B`, gold `#F0C22E`, white `#FFFFFF`. No gradients, glows, shadows, glassmorphism, 3D renders or sparkle icons.
- **SVG rules:**
  - Drawn as real vectors (not traced AI raster unless stated).
  - Optimise with SVGO.
  - No `<text>`, no embedded images, no inline styles.
  - Prefix every `id` with the file name.
  - Where marked `currentColor`, use `fill="currentColor"` so code can recolour it.
- **Hand-made feel:** edges slightly irregular (2–4% wobble), never perfect geometric shapes. That is what stops it looking templated.
- **People:** any person is Nigerian, in a modern Nigerian business setting, colour photo, high contrast, correct exposure for dark skin.
- **Output folder:** `assets/v2/` with the subfolders below. Copy final web files into `public/v2/` with the same structure.
- **Review sheet:** with every batch, deliver one PNG contact sheet (`assets/v2/review-<batch>.png`) showing each asset on charcoal, gold and white backgrounds.

---

## Batch 1: needed for the hero (start here)

### 1.1 Display font: DONE, nothing to do
- The site now uses **Anton** through Google Fonts (`next/font/google`, loaded in `app/layout.tsx`). Draw the custom letters below to Anton's cap height and stem weight.

### 1.2 Custom letters: `assets/v2/glyphs/`
Three drop-in letters for the headline `WHO'S / ANSWERING / THE NEW ONES?`. They must sit on Anton's baseline at the same cap height and stem weight, so they read as part of the font.

| File | Letter | Look | Format |
|---|---|---|---|
| `glyph-o-loop.svg` | O (in WHO'S) | An open loop drawn as one continuous line whose two ends cross, like a river bend | **Single stroked `<path>`**, no fill, `stroke="currentColor"`, round caps, stroke width = Anton stem width (so code can animate it drawing) |
| `glyph-s-swash.svg` | S (in WHO'S and ONES) | Wide, flowing swash S, still heavy | Filled outline, `fill="currentColor"` |
| `glyph-question-node.svg` | ? (end of ONES?) | Hook made of a smooth river curve; the dot is a solid circle node | Hook = stroked path, dot = filled circle, both `currentColor` |

- **viewBox:** height `1000` = Anton cap height, baseline at y=1000; width = the letter's advance width in the same units.
- **Also deliver:** `glyph-preview.png`, the full headline set in Anton with the three letters swapped, white on `#2B2B2B`, 2400px wide.

### 1.3 Sticker shapes: `assets/v2/stickers/`: **DROPPED 2026-12-04, do not make** (owner: stickers feel childish)
Shapes only: the text is added in code. Each is one closed `<path>`, `fill="currentColor"`, `viewBox="0 0 400 400"` (except the flag and pill).

| File | Shape | viewBox |
|---|---|---|
| `sticker-starburst.svg` | 14-point starburst, slightly uneven points | 0 0 400 400 |
| `sticker-seal.svg` | Scalloped seal, 18 soft bumps | 0 0 400 400 |
| `sticker-flag.svg` | Wavy flag/banner, gentle double wave | 0 0 600 240 |
| `sticker-pill.svg` | Pill with one slightly flattened side | 0 0 600 180 |
| `sticker-blob.svg` | Soft rounded blob badge | 0 0 400 320 |

Leave a clear inner area (at least 60% of the width) where text can sit without touching the edge.

### 1.4 Cursor: `assets/v2/ui/`
- `cursor-arrow.svg`: classic arrow pointer, gold fill, 2px onyx stroke, `viewBox="0 0 28 28"`, tip at (2,2).

---

## Batch 2: sections 2–5

### 2.1 Inline icon chips: `assets/v2/icons/`
Bold flat sticker-style icons that sit inside a sentence (Crency's "people love ♥" chips). These replace the old thin-line icons for the homepage.

- **Grid:** 64×64, artwork inside a 48×48 safe area.
- **Style:** solid shapes + 4px onyx outline, round joins. Fills from gold / white / onyx only.
- **Deliver each twice:** `icon-<name>.svg` (bare) and `chip-<name>.svg` (inside a rounded square, 16px corner radius, with the chip background as a separate path with `id="<file>-bg"` so code can recolour it).

| Name | Meaning |
|---|---|
| `browser` | A website: browser window with a cursor |
| `customer` | A customer: simple person bust |
| `chat` | An AI conversation: two overlapping chat bubbles |
| `moon-phone` | After hours: phone with a crescent moon |
| `calendar-check` | Booked: calendar page with a tick |
| `bolt` | Fast reply: lightning bolt |
| `message-app` | Messaging app: generic chat phone (not the WhatsApp logo) |
| `tick` | Done: a bold check mark in a circle |

### 2.2 Service emblems: `assets/v2/emblems/`
Two large emblems for the "Two doors" cards (Crency's flower shapes on their service cards).

- `emblem-websites.svg`: a bold, flower-like rosette built from 8–10 rounded browser-window petals.
- `emblem-assistants.svg`: a rosette built from rounded chat-bubble petals.
- `viewBox="0 0 400 400"`, single colour, `fill="currentColor"`, must read clearly at 160px.

---

## Batch 3: sections 7–8

### 3.1 Steps dial photos: `assets/v2/photos/`
Three colour photos, 1600×2000 (4:5), WebP quality 80, plus a 2× JPG master.

| File | Scene |
|---|---|
| `step-01-talk.webp` | Nigerian business owner on a video call at a bright modern desk, laughing, laptop open |
| `step-02-build.webp` | Close-up over the shoulder: a designer's screen showing a website layout, hands on keyboard, Lagos office |
| `step-03-customers.webp` | Shop owner at the counter showing a customer a phone with a booking confirmation, busy shop behind |

High contrast, natural colour, no heavy filters. Leave the top-left third quiet (text overlaps there on mobile).

### 3.2 Case fan cards: `assets/v2/cases/`
Six device mockups for the placeholder case studies: laptop + phone together, on a flat charcoal `#2B2B2B` background. 1600×1000 WebP.

- **Files:** `case-real-estate-lekki`, `case-law-firm-victoria-island`, `case-clinic-abuja`, `case-hotel-maitama`, `case-restaurant-lagos`, `case-salon-lagos`.
- **Screens:** each shows a believable homepage for that business type: Nigerian people in the hero photo, an invented business name, and the PDN chat bubble visible in the corner.
- **Overlay:** add a small "Sample" label in the top-left corner of each image so nobody mistakes them for real clients.

---

## Optional, waiting for the boss's decision: mascot

A small character like Crency's starburst, for the Statement and Final CTA sections. **Do not start until approved.**

- **Character:** a chat bubble with a simple face, arms and legs, gold body, onyx outline.
- **Poses (4):** waving · thumbs up · asleep on a moon (the owner is busy) · wide awake typing on a phone (the assistant isn't).
- **Process:** raster line art first, then vectorise (hand-coded SVG characters came out crude before). Final `assets/v2/mascot/mascot-<pose>.svg`.

---

## Delivery checklist

- [ ] Batch 1 files in place, plus `glyph-preview.png` and `review-batch1.png`
- [ ] Every SVG opens cleanly and recolours with `currentColor` where marked
- [ ] No asset uses a colour outside the four palette colours
- [ ] Entry added to `assets/generated/CHANGELOG.md` for each batch
