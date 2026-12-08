# RCSB website: design system

## Brief
- **Subject:** Rotaract Club of Swarna Bengaluru (RCSB), RI District 3192. Founded 2014 by 15 friends (formerly RC Bangalore Seshadripuram).
- **Audience:** students and young professionals in Bengaluru deciding whether to join; Rotary/Rotaract district peers; partners and sponsors; parents.
- **Job:** show that this club is active *right now* (projects every few weeks, 17 district awards), and turn visitors into members ("Join Us") and subscribers.
- **Real content (from the live API, Dec 2026):** 30 projects (Jatayu 3.0, Selfie with Guru, ROSHANY, Harate 5.0, Dari Deepa, Yodha...), 17 district awards, a 48-person 2026-27 board, 11 past presidents, partner logos, an installation event (Ugama Aarambha 2K26).
- **Constraint from the owner:** keep every existing feature and page (auth, admin, Swarna AI, newsletter, cookie consent, membership modal, all data flows). This is a front-end upgrade, not a rebuild.
- **Stack:** existing Next.js 14 App Router + Tailwind + GSAP/Lenis (already installed). Framer Motion stays where it already drives behaviour.

## Concepts considered
| | Idea | Anchor | Signature | O/F/Fe/P |
|---|---|---|---|---|
| A. Name + process | **The Golden Year.** *Swarna* is gold; a Rotaract club lives in Rotary years (July installation to June awards). The site is one gold dial of the current Rotary year, with each real project set on its month. | the name, and the July to June Rotary year the club actually runs on | the dial turns with scroll and slowly at rest; project markers sit on their real months | 4 / 5 / 4 / 2 |
| B. Material | The Rotary wheel as a gear: every section engages the next like teeth | the Rotary emblem | sections click in like gears | 3 / 4 / 3 / 4 |
| C. Place | Kannada project names (Jatayu, Harate, Dari Deepa, Yodha) set as monumental display type | the projects are named in Kannada | names cross-fade between scripts | 4 / 4 / 3 / 2 |

**Pick A.** It is built from two facts nobody else has together (the name means gold; the club's calendar is the Rotary year) and the data to drive it already exists (`event_date`). Steal from C: the Kannada word ಸ್ವರ್ಣ (*swarna*, gold) as a quiet watermark in the hero and footer.

## Concept card
```
Idea:        This year's service, laid out around one gold dial: July to June, one project at a time.
Metaphor:    a dial / calendar wheel (the Rotary year), gilded.
Signature:   Hero "Swarna dial": SVG ring of 12 months (Jul..Jun) around a circular window showing the club video.
             Real projects from the API are markers on their month. Scroll turns the dial; it keeps turning slowly at rest.
Emotion:     warm confidence: "this club is busy, and it's been going since 2014."
Motion verb: turn and settle, like a dial clicking onto a month (rotations ease out, things settle into place).
Screenshot:  the gold dial with the club video in its window, month labels, project markers, big headline beside it.
```

## Palette
| Role | Hex | Use |
|---|---|---|
| ground | `#F7F8FB` | page background (cool paper, not cream) |
| ink | `#0B1F45` | text, dark sections (deep Rotary navy) |
| muted | `#4A5873` | secondary text (AA on ground: 7.0:1) |
| line | `rgba(11,31,69,0.12)` | hairlines, dial ticks on light |
| accent (swarna) | `#F7A81B` | Rotary gold: dial, CTAs, markers. Text in gold only on ink. |
| curtain | `#0F3B82` | Rotary blue: page-transition curtain, hero ground |
Secondary brand colours (azure `#01B4E7`, cranberry `#D91B5C`) stay for category tags only.

## Type
- **Display:** Bricolage Grotesque (Google, variable), weights 500 to 800, tracking -0.03em at large sizes, leading 0.92 to 1.0.
- **Text/UI:** Hanken Grotesk 400 to 700, body 17px / 1.55.
- **Accent:** Playfair Display italic, kept from the existing brand for the one emphasised word in some headings.
- **Script:** Noto Sans Kannada for the ಸ್ವರ್ಣ watermark only.
- Fluid scale: display `clamp(2.75rem, 7vw, 7.5rem)`, h2 `clamp(2.25rem, 4.6vw, 4.75rem)`.

## Grid, shape, motion
- 12-column container (max 1440, gutters 24/32/48). Sections alternate full-bleed ink chapters with ground chapters.
- **Radius rule:** 1.25rem for images and cards, full pill for buttons. (The old 2.5 to 4rem radii are retired on the homepage.)
- **Ease:** `cubic-bezier(0.16, 1, 0.3, 1)` (expo out) for everything. Big things 0.9 to 1.2s, small 0.35 to 0.5s, stagger 50ms.
- **One clock:** Lenis runs on `gsap.ticker`; the dial reads Lenis scroll + ticker time.
- **Hover treatments (one per role):**
  - primary buttons: gold flood rises from the bottom, and the label rolls up (inner span).
  - nav links: label rolls; active page has a gold dot (the dial marker).
  - project rows and cards: image settles in (scale 1.06 to 1) and the arrow turns 45 degrees like a dial hand.
  - utility links (legal, social): colour only.
- **Reduced motion:** no Lenis, dial static (rotated to the current month), no scrubs; everything visible.

## Composition (homepage)
```
[Hero: ink-blue]  | headline (left 6 cols) | Swarna dial with video window (right 6 cols) |
                  | sub + CTAs             | month labels + project markers            |
[About: ground]   image 7 cols / text 5 cols, member counter chip
[Gallery: ink]    full-bleed slideshow, clip-path wipe between slides, caption bottom-left, counter
[This year: ground] index list of projects (month · title · category), floating image preview on pointer
[Stories: ground] upcoming events (2-up), blog (3 columns)
[Leadership: ground] 4 portraits, offset rhythm
[Partners: ground] marquee
[CTA: gold field] big type, two buttons
[Footer: ink]     newsletter, links, giant wordmark + ಸ್ವರ್ಣ watermark
```

## Genericness test
- A generic model would keep the "full-screen video + centered serif headline" hero. Changed: the video now lives *inside* the dial's window, and the dial carries real data.
- A generic model would use three equal project cards. Changed: an index list by month, which matches the year/dial idea.
- Gradient mesh blobs and glass cards removed from the homepage chrome; the gold is used as a material, not a glow.

## Idle motion
The dial rotates slowly at rest (one revolution every ~4 minutes) on the gsap ticker, pauses off screen, off under reduced motion.
