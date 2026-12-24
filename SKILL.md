---
name: tldr-strip
description: >
  Turn any long article, X thread, PDF, changelog, YouTube transcript, or notes into a bold
  color-block 4:5 visual TL;DR carousel (2160×2700 crisp PNGs + standalone HTML preview) with
  flat thick-stroke vector illustrations and switchable geometric mascots. Trigger when the user
  asks for a "visual summary", "TL;DR carousel", "tldr-strip", "4:5 summary cards", or "做成撞色总结图卡".
---

# tldr-strip — Bold Color-Block Visual TL;DR Carousel Skill

Transform dense source material into high-bookmark 4:5 visual summary carousels rendered via deterministic HTML + inline SVG (zero blurry AI text, razor-sharp typography, consistent strokes, and continuous color-band scroll teasers).

---

## Workflow (4 Steps)

### Step 1 · Distill the Source Into a Tight Editorial Outline

Read the user's input (URL, Markdown, PDF, X thread, transcript, or raw notes) and pick the highest-signal actionable points:

- **Item count**: Prefer multiples of 3 (`6`, `9`, `12`, `15`, `18`, or `27`) so every 4:5 slide holds 3 balanced color bands cleanly.
- **Cover headline (`cover.title`)**: 5–9 punchy words (or 10–18 CJK chars). State the concrete value, never generic clickbait.
- **Cover subtitle (`cover.subtitle`)**: Short anchor like `"9 best tips, TL;DR"` or `"6 条实战经验，TL;DR"`.
- **Each item**:
  - `tag`: 1–3 UPPERCASE words (`GEMINI APP`, `OPEN MODELS`, `WORKFLOW`) — max 18 chars.
  - `title`: 3–6 words (or 8–14 CJK chars), **action verb first** (`Run open models offline`, `Turn sketches into apps`).
  - `body`: **14–25 words** (or **30–52 CJK chars**). One concrete "how + why" sentence with real nouns/numbers. Never write vague filler.

---

### Step 2 · Author Crisp Vector Visuals (Preset OR Bespoke Inline SVG)

For each item, choose the best visual mode:

#### Option A — Built-in Parameterized Schematics (Fast & Guaranteed Clean)
Set `visual.preset` to one of the 12 built-in flat thick-stroke diagrams and customize `visual.props`:

| Preset | Best For | Props |
| :--- | :--- | :--- |
| `binder` | Grouping docs/projects/rules | `{ title, blocks: [a, b, c] }` |
| `panel` | Agent UI / approval drawer | `{ header, rows: [a, b], cta }` |
| `hub` | Connecting 3 data sources | `{ nodes: [a, b, c] }` |
| `scanner` | Camera / OCR / visual inspection | `{}` |
| `transform` | Sketch/draft → live app | `{ fromLabel, badge }` |
| `terminal` | CLI command / local model | `{ cmd, sub, badge }` |
| `media` | Slides / video / presentation | `{ badge }` |
| `highlight` | Targeted edit / exact color/region | `{ code }` |
| `checklist` | SOP / 3-item checklist | `{ title, items: [a, b, c] }` |
| `flow` | 3-step pipeline | `{ steps: [a, b, c] }` |
| `bars` | Metric lift / comparison chart | `{ badge }` |
| `split` | Raw input → polished output | `{ left, right }` |

#### Option B — Bespoke Inline SVG (Highest Craft for Specific Concepts!)
When a tip deserves a custom diagram (e.g., an API gateway, a git branch tree, a pricing slider), set `visual.customSvg` with inner SVG shapes targeting `viewBox="0 0 380 300"`:

- **Mandatory style contract**:
  - Stroke color: `#141414` (`stroke-width="6"` for frames, `5` for inner details, `stroke-linecap="round"`, `stroke-linejoin="round"`).
  - Flat fills ONLY (no gradients, no drop shadows): `#FFFFFF`, `#FFD24A`, `#2447E6`, `#FFB3D1`, `#0A5A3D`, `#8FD3FF`, `#FF6A4D`, `#A9E5B3`, `#FFF3D6`.
  - Monospace labels: `font-family="'JetBrains Mono',monospace" font-weight="700" font-size="14"`.
  - **Drop in the active mascot with one macro**: `{{MASCOT:x,y,scale,mood,pose}}`
    - Example: `{{MASCOT:74,88,0.90,happy,point-right}}`
    - `mood`: `happy` | `smile` | `wow` | `wink` | `focus`
    - `pose`: `wave` | `stand` | `point-right` | `point-left` | `hands-up`

---

### Step 3 · Write `deck.json`, Validate & Render PNG Slides

Write the JSON deck file (e.g. `deck.json`) with:
- `palette`: `"pop-editorial"` (default) | `"neo-brutal"` | `"matcha-print"` | `"mono-ink"`
- `mascot`: `"pebble"` (default) | `"pip"` | `"bot"` | `"none"`
- `footer`: short credit string for the bottom edge of the final slide

Run validation + rendering using the CLI in this repository:

```bash
node bin/tldr-strip.mjs validate deck.json
node bin/tldr-strip.mjs render deck.json --out ./out
```

Useful flags:
- `--palette neo-brutal` / `--mascot bot` — override style at render time
- `--scale 2` — default `2160×2700` (4:5 Retina); use `--scale 1` for `1080×1350`
- `--full` — also export `full-strip.png` (single continuous vertical poster)
- `--html-only` — output `preview.html` without launching headless Chrome

---

### Step 4 · Visual QA Gate (Required Before Delivery)

After rendering, inspect `out/slide-01.png` through `out/slide-NN.png` with your multimodal file reader:
1. **No text clipping**: Titles fit cleanly in 1–2 lines; bodies fit cleanly in 2–3 lines inside each `434px` band.
2. **Sharp visual alignment**: Diagrams and mascots have breathing room and do not overlap copy.
3. **Teaser rhythm**: Each slide's bottom strip matches the first band color of the following slide.

If any item overflows, tighten the wording (never shrink font sizes arbitrarily) and re-render before presenting the final PNG paths to the user.
