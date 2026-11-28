# iBrag Design System v2

_Updated November 28, 2026. Live reference: `/design-system` on the site (every sample there is the real component). Source of truth for code: `src/app/globals.css`, `src/components/ui.tsx`, `src/components/brand.tsx`, `src/components/Logo.tsx`._

v2 merges two things: the warm, human, plain-spoken site we launched first, and the brighter product-led homepage concepts (laptop hero, founders strip, receipts highlight, stage rail, tool cards). It adopts Design Tokens v1 and the Spark production logo package.

## 1. Principles

1. **Receipts, not claims.** Show the proof. Sample data in product visuals is always labelled as a sample.
2. **Human first.** Real photos of real people, plain words, and we say the hard part out loud.
3. **Bright, not loud.** Mostly white and ice. Citron is a highlighter, used once or twice per screen.
4. **Easy for everyone.** WCAG 2.2 AA contrast, 44px touch targets, visible focus, meaning never carried by color alone.

## 2. Logo

- The Spark logo is rendered from vector outlines (`Logo` component; files in `public/brand/`).
- Tones: `primary` (petrol + citron, light surfaces), `reversed` (white + citron, on petrol or dark teal), `petrol` and `white` one-color.
- Size by height; width follows. Minimum height 28px. Clear space = height of the letter i.
- Don't stretch, recolor, rearrange the rays, place on photos, or retype it in Fraunces.
- Favicon: white i with citron dot and rays on a petrol rounded square (`src/app/icon.svg`).
- Caveat from the logo package: the outlines are traced from the approved raster concept. Review at small sizes before print.

## 3. Color

| Token | Hex | Use |
| --- | --- | --- |
| `petrol` | #193F52 | Text, dark bands, outlines |
| `teal` | #087F83 | Icons, progress, solid secondary buttons |
| `citron` | #D8E975 | Primary buttons, highlight, spark, stat figures on dark |
| `ice` | #E1EEF0 | Soft panels and section bands |
| `snow` | #F6F8F7 | Page background |
| `ink` | #102F3D | Device bezels, strongest text |
| `petrol-soft` | #2C5366 | Secondary text |
| `muted` | #506A76 | Help text, captions |
| `teal-deep` | #07666A | Links, eyebrows, small teal text |
| `teal-tint` | #D6F0F0 | Icon tiles, hover on ice |
| `citron-deep` | #C6DB56 | Primary hover, spark rays on light |
| `citron-soft` | #F2F7CB | Soft accent bands |
| `ice-deep` | #B5D8DC | Strong borders, skeleton lines |
| `line` | #CADDE0 | Hairlines |
| `success` / `info` / `warning` / `danger` (+ `-soft`) | #24694F / #165C8A / #875600 / #AD3040 | Feedback, always with a text label |

Contrast (computed): petrol on snow 10.5:1 · petrol on citron 8.4:1 · white on petrol 11.2:1 · teal-deep on white 6.7:1 · white on teal 4.8:1 · muted on white 5.7:1 · **teal on ice 4.0:1 (icons only, not text)** · **citron on white 1.3:1 (decoration only, never text)**.

## 4. Type

| Role | Face | Size / line | Notes |
| --- | --- | --- | --- |
| Display (h1) | Fraunces 600 | 64/1.02 desktop, 46 mobile | One per page |
| Section heading | Fraunces 600 | 36–42 / 1.15 | |
| Card title | Fraunces 600 | 20–24 | |
| Eyebrow | Manrope 800 | 12.5, 0.13em caps | teal-deep; citron on petrol |
| Lead | Manrope 400–500 | 18 / 1.6 | |
| Body | Manrope 400 | 16 / 1.65 | Emphasis with weight 800, not color |
| Small | Manrope 400–500 | 14, never below 12 | |
| Numbers | Manrope 800 tabular | | Stat figures on dark bands: Fraunces in citron |

Fonts are bundled (`@fontsource-variable`), so nothing loads from Google.

## 5. Brand marks (use one per section at most)

- **Spark rays** (`SparkRays`, `SparkHeading`): the four rays from the logo off the top-right of a headline. Citron on dark, citron-deep on light. Decoration only, never an icon or bullet.
- **Highlight** (`.highlight`): citron marker behind the one phrase that matters. Once per page.
- **Underline** (`Squiggle`): hand-drawn citron stroke under a name or closing line.

## 6. Components

- **Buttons** (`ButtonLink`, `buttonClass`): pills, min 44px (52px large), Manrope 800. `primary` citron · `outline` white with petrol ring · `teal` solid · `ghost` text action · `light` white outline for dark bands. One primary per view. Focus: 3px petrol ring, 3px offset.
- **Card** (`.card`): white, 16px radius, Line hairline + soft shadow. Hover lifts the shadow only. Panels and bands use 24px radius.
- **Tool card**: `IconTile` + name + one line, links to the feature.
- **Stage card**: ice surface, centered icon, joined by teal chevrons on desktop.
- **Step card**: citron number disc, bold line, short help text.
- **Stat tile**: on petrol, citron Fraunces figure, sentence, linked source. Never without the source.
- **Pricing card**: featured plan gets a 2px teal ring and citron "Most popular" badge. Price labelled "one-time".
- **Founders strip** (`FoundersStrip`): real headshots (square, 16px radius), locked titles, citron underline.
- **Product visuals** (`HeroDashboard`, `MiniVisual`, `ScoreRing`): drawn in code with sample data, labelled as a sample nearby. Progress always shows a number in text.
- **Promise row**: teal check on an ice disc + plain sentence.
- **Desk note**: Nicole's real observations, with a red ✕ disc.
- **CTA band** (`CtaBand`): petrol, 24px radius, teal hills and a citron sweep, primary + white outline buttons.
- **Icons** (`Icon`): one 24px line set, 1.8 stroke, round caps.

## 7. Layout

- Container 1200px; gutters 16px (phones) / 24px (640px+).
- Spacing scale: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96.
- Section rhythm: 64px mobile / 96px desktop. Alternate white and snow; one petrol band per page.
- Radius: pill (buttons, badges) · 12 (tiles) · 16 (cards) · 24 (panels, bands, photos).
- Elevation: soft `0 4px 16px` petrol 8% · lift `0 12px 32px` petrol 14%.
- Breakpoints: 640 / 768 / 1024 / 1280. Card rows collapse to two columns, then one. Chevrons hide below 1024.
- Header: 72px, white, sticky; mega menus on desktop, full-screen drawer below 1024.
- Motion: 120–260ms ease-out, color and shadow only, honors reduced-motion.

## 8. Homepage pattern (merged concept)

1. Hero: tagline headline with spark, one primary + one outline button, laptop dashboard sample on a teal arch.
2. Founders strip.
3. "Receipts, not claims" + four proof tools, then the six-stage rail.
4. Petrol stats band with sources.
5. "We get it" (photo + three honest truths).
6. Five tool cards with drawn previews, then "How it works" in three steps.
7. From Nicole's hiring desk.
8. Three photo cards for the uncomfortable moments.
9. Pricing in an ice panel, promises, membership strip.
10. Guide-and-coach message with the sunrise path, then the free quiz band.
11. Blog, FAQ, closing CTA band.

## 9. Voice

Warm, specific, grounded. Hopeful without the pep talk. About a sixth-grade reading level. Every brag needs a receipt. No hype, no fake urgency, no guaranteed outcomes.

## 10. Open items

- Mobile layouts follow the system but have not had a separate design sign-off.
- Blog illustrations still use the launch palette (coral/sage) and should be redrawn in Bright Horizons.
- Citron in the mockups reads more yellow than the locked #D8E975. The build uses the locked value.
