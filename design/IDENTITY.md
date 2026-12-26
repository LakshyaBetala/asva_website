# ASVA identity

> **Website, 26 Dec 2026:** the site is back on its earlier look: dark green page (`--paper` #101814), leaf green and haldi accents, cream paper objects, pill buttons, Anek 800 headlines, Geist Mono for figures. `tokens.css` holds these values. Where the notes below describe a light page, square buttons or the marker stroke, this note wins for the website.

One rule runs everything: **what is spoken is marked in haldi gold; what Tally writes is set in mono on ruled lines.** The owner talks, the register gets written. The yes tick is the moment they meet.

Tokens: `design/tokens.css` (plain CSS variables and `@font-face`, no framework). Link it first on every surface: website, desktop app, phone app, salesman app.

## Concept card

| | |
|---|---|
| Idea | You say the bill; Tally writes it; nothing is saved until you say yes. |
| Metaphor | The shop counter: the owner talks, the register is written in front of them. |
| Signature | The live stage: a spoken sentence is marked word by word in haldi while the matching TallyPrime field types itself and flashes the same gold. "Bas" draws the tick and the voucher saves. One step counter drives both halves (`site.js`, `MODES`). |
| Emotion | Calm control. Fast, but never out of your hands. |
| Motion verb | Written left to right: a marker stroke, a carriage typing a field. |
| Screenshot | The hero: "Speak the bill. Tally types it." beside the half-typed voucher, spoken words underlined in gold. |

Why this and not something else: the anchor is the product's real behaviour (the bill typed live into the shop's own TallyPrime, saved only on "bas"). Swap in another product and the system stops making sense, which is the point.

## Logo

- **Tile**: the app icon. Night square (`--night`, radius 22 of 100), haldi tick. Use for favicons, app icons, avatars, and in the lockup.
- **Lockup** (light grounds): tile 30 px + `asva` in Anek 700, 26 px, ink, tracking -0.02em, gap 10 px. Used in the top bar.
- **Wordmark** (night grounds only): `as` + haldi tick + `a`, Anek 700, tracking -0.045em, the tick replacing the v. Used in the footer. Never on paper: haldi on paper is too faint to read as a letter.
- Clear space: the height of the tile on every side. Minimum tile size 16 px.
- Do not recolour the tick, outline it, add a gradient or put the wordmark on a photo.

## Colour

| Token | Hex | Role |
|---|---|---|
| `--paper` | #F4F5F0 | Ground. A cool ledger paper, not cream |
| `--paper-2` | #E8EBE3 | Alternate bands, table heads |
| `--sheet` | #FFFFFF | The Tally screen, inputs, raised panels |
| `--ink` | #0E1A14 | Text, primary buttons, rules |
| `--ink-2` | #47554D | Secondary text (7:1 on paper) |
| `--line` | #D3D9D0 | Hairlines |
| `--line-2` | #A9B4AB | Input borders, keycaps |
| `--night` | #14201B | Dark ground: app tile, footer, closing band, Tally title bar |
| `--night-2` | #1D2C25 | Raised surface on night |
| `--night-ink` / `--night-ink-2` | #EEF1EA / #A9B6AD | Text on night |
| `--haldi` | #F2B705 | **Signature.** Voice, the spoken word, the yes tick, hover fills |
| `--haldi-wash` | #FCEBB0 | A field that has just been filled |
| `--good` / `--bad` | #1E6B43 / #A4271F | Paid or saved / error or dispute (text on paper, AA) |

Rules:
- Haldi is never text on paper. On paper it is a fill or a marker stroke behind ink text. On night it can be text (the closing "Bas").
- Haldi appears only where something is spoken (voice examples, the stage), confirmed (the yes tick, a checked choice), recommended (one plan name) or hovered. Never as a border, background band or decoration.
- No gradients, glows, glass, or coloured shadows. One shadow exists: `--shadow-screen`, for screens (the Tally voucher, the phone).

## Type

- **Anek Latin** (Ek Type, an Indian foundry), variable weight 400 to 800 and width 75 to 100. Self-hosted, subset to Latin: `/assets/fonts/anek-latin-75-100.woff2` (45 KB).
  - Display (h1, h2, the closing "Bas"): width 75%, weight 700. Condensed like a painted shop signboard. Leading 0.92, tracking -0.012em.
  - Spoken text (the stage, voice examples): width 82%, weight 600.
  - Text and UI: width 100%, weight 400 to 600.
- **IBM Plex Mono** 400 and 500, `/assets/fonts/plex-mono-*.woff2` (9 KB each). Only for what Tally or the system wrote: voucher fields, amounts, prices, version numbers, keycaps. Never for labels or eyebrows.

| Token | Size | Use |
|---|---|---|
| `--t-poster` | 80 to 208 px | The closing "Bas" |
| `--t-1` | 52 to 108 px | h1 |
| `--t-2` | 38 to 68 px | h2 |
| `--t-3` | 22 to 28 px | h3, plan names, FAQ questions |
| `--t-say` | 24 to 36 px | Spoken sentence on the stage |
| `--t-lede` | 18 to 22 px | Intro paragraphs |
| `--t-body` | 17 px | Body, line height 1.55 |
| `--t-small` | 15 px | Notes under prices |
| `--t-micro` | 13 px | Captions such as "Sample shop, names and screen" |

Copy: sentence case, plain English, short sentences, a little Hinglish only inside spoken examples. No em or en dashes. No all-caps labels and no eyebrow above every heading. Money is written `Rs 299` with a non-breaking space; "plus GST" is said once per block.

## Space, grid, shape

- 4 px base: `--s-1` 4 to `--s-10` 144. Sections breathe at 144 (96 on phones); related items sit 16 to 24 apart.
- Container 1320 px, gutter 16 to 32 px. Hero and two-part sections split 5:7 or 6:6 columns; never three equal cards.
- Radius: `--r` 6 px for every control (buttons, inputs, keycaps, tabs). `--r-screen` 12 px for screens and panels. Nothing is a pill.
- Lists of facts, prices and steps are **ledger rows**: a 1 px ink rule on top, hairlines between rows, text left, amounts right in mono. This replaces cards almost everywhere.

## Components

**Buttons.** Height 52 (44 small), padding 14/22, radius 6, Anek 600 18 px.
- Primary: ink fill, paper text. Hover: a haldi fill writes in from the left (`::before` scaleX 0 to 1, 280 ms), text turns ink, arrow moves 3 px. Active: 1 px down.
- Line: transparent, ink border, same hover.
- On night: haldi fill, night text; hover fills with night-ink.
- Text link with arrow (`.go`): the line after the label grows 18 to 32 px and the label gets the marker stroke.
- Focus everywhere: `--focus` (2 px paper gap, 2 px ink ring); on night `--focus-night` with a haldi ring.

**Keycaps.** Mono 500, sheet fill, `--line-2` border, `--keycap-edge` inset bottom. Every mention of the shortcut is set as keycaps: Ctrl Space.

**Inputs.** Height 48, sheet fill, `--line-2` border, radius 6, 17 px text (no zoom on phones). Hover border ink-2; focus border ink plus focus ring; invalid after input border `--bad`. Labels sit above, 15 px, weight 500.

**Choice rows** (plan pickers, settings): bordered sheet row, radio on the left. Checked: ink border and a 4 px haldi bar on the inside left edge.

**Tables.** Ledger style. Head in 13 px ink-2 between ink rules; rows 32 to 48 px with dashed hairlines in the Tally screen, solid hairlines elsewhere; numbers right-aligned in mono with tabular figures; totals over a double rule.

**Panels and cards.** Only when something is a real object (the Tally screen, the phone, the order summary): sheet fill, 1 px line, radius 12, optional `--shadow-screen`. Never a grid of identical cards.

**Status tags.** Mono 13 px on a pale fill: good on pale green, warning ink on haldi-wash, dispute bad on pale red.

## Motion

- Easing `--ease` (cubic-bezier(.2,.7,.2,1)) for everything; `--ease-io` only for looping meters.
- Durations: 140 ms press and focus, 280 ms hover sweeps, 560 ms field fills and the tick.
- Things move left to right, like writing. Transform, opacity and background-size only; never layout.
- Allowed motion: the stage, the voice level meter while listening, hover sweeps, the closing tick drawing once, a 200 ms page cross-fade. No scroll-triggered fades on every section, no parallax, no 3D tilt.
- Under `prefers-reduced-motion: reduce` every animation and transition is off and the stage shows its finished, saved frame.

## Applying it to the apps

The desktop app, phone app and salesman app are server-rendered HTML. To adopt the identity:
1. Copy `design/tokens.css` and the three font files; link tokens first.
2. Map existing colours to tokens (dark themes use the night set; the light theme uses paper and sheet).
3. Use ledger rows for dues lists and voucher previews, haldi only for voice states (listening, heard, the yes), keycaps for shortcuts, mono for amounts.
4. Keep the tile as the app icon; the lockup in light headers; the wordmark only on night.
