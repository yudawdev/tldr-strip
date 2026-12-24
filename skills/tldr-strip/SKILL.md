---
name: tldr-strip
description: >
  Turn any long article, X thread, PDF, changelog, YouTube transcript, or notes into a bold
  color-block 4:5 visual TL;DR carousel (2160×2700 crisp PNGs + standalone HTML preview) with
  flat thick-stroke vector illustrations and switchable geometric mascots. Trigger when the user
  asks for a "visual summary", "TL;DR carousel", "tldr-strip", "4:5 summary cards", or "做成撞色总结图卡".
---

# tldr-strip — Bold Color-Block Visual TL;DR Carousel Skill

Transform dense source material into 4:5 visual summary carousels rendered via deterministic HTML + inline SVG (crisp typography, consistent thick-stroke diagrams, and continuous color-band scroll teasers).

---

## Runtime Contract (Read First)

- **Resolve CLI from the installed skill directory (`SKILL_DIR`)**, NOT the user's current working directory:
  - The CLI script lives alongside this `SKILL.md` at `<SKILL_DIR>/bin/tldr-strip.mjs` (or `<SKILL_DIR>/../../bin/tldr-strip.mjs` if loaded from `skills/tldr-strip/SKILL.md`).
  - Always locate `CLI_PATH` relative to this `SKILL.md`, while keeping `deck.json` and `./out` inside the **user's current working directory**.
- **Node.js requirements**:
  - **Node.js >= 22 + local Chrome/Chromium/Edge/Brave**: full `2160×2700` PNG slide rendering.
  - **Node.js 18–21 or no Chrome installed**: pass `--html-only` to generate standalone `preview.html` cleanly without failing.

---

## Workflow (4 Steps)

### Step 1 · Distill the Source Into a Tight Editorial Outline

Read the user's input (URL, Markdown, PDF, X thread, transcript, or raw notes) and pick the highest-signal actionable points:

- **Item count**: Multiples of 3 (`6`, `9`, `12`, up to `27`) fill every 4:5 slide evenly (layout is locked to 3 bands per slide).
- **Cover (`cover`)**:
  - `eyebrow`: 2–4 UPPERCASE words (`FIELD NOTES`, `PRE-SHIP CHECKLIST`)
  - `title`: 5–9 punchy words (or 10–18 CJK chars; use `\n` for balanced breaks)
  - `subtitle`: 3–6 words (`Before you post the link`)
- **Each item**:
  - `tag`: 1–3 UPPERCASE words (`MOBILE FIRST`, `CLEAN RUN`) — max 22 chars.
  - `title`: 3–6 words (or 8–14 CJK chars), **action verb first**.
  - `body`: **14–25 words** (or **30–52 CJK chars**). Concrete action + outcome, zero vague hype or unverified metrics.

---

### Step 2 · Author Crisp Vector Visuals (12 Safe Presets OR Trusted Custom SVG)

#### Option A — Built-in Parameterized Schematics (Default, Safe & Portable)
Set `visual.preset` to one of the 12 built-in flat thick-stroke diagrams and customize `visual.props`:

| Preset | Best For | Props |
| :--- | :--- | :--- |
| `binder` | Grouping specs/docs/rules | `{ title, blocks: [a, b, c] }` |
| `panel` | Review / pre-flight card | `{ header, rows: [a, b], cta }` |
| `hub` | Single core feeding 3 outputs | `{ nodes: [a, b, c] }` |
| `scanner` | Mobile / viewport / UI check | `{ label }` |
| `transform` | Draft / sketch → verified UI | `{ fromLabel, badge }` |
| `terminal` | CLI command / clean run | `{ cmd, sub, badge }` |
| `media` | Slides / video / deck output | `{ badge }` |
| `highlight` | Focused region / locked scope | `{ code }` |
| `checklist` | 3-item verification / SOP | `{ title, items: [a, b, c] }` |
| `flow` | 3-step linear pipeline | `{ steps: [a, b, c] }` |
| `bars` | Benchmark / comparison chart | `{ badge }` |
| `split` | Long draft → sharp cut | `{ left, right }` |

#### Option B — Trusted Local Bespoke SVG (CLI Only)
For domain-specific diagrams, pass inner SVG shapes (`viewBox="0 0 380 300"`, `#141414` stroke `6px`, flat fills only, optional `{{MASCOT:x,y,scale,mood,pose}}` macro) in `visual.customSvg`, and pass **`--allow-custom-svg`** to the CLI. Note: public Web Studio disables raw `customSvg` by default for security.

---

### Step 3 · Write `deck.json`, Validate & Render

Write `./deck.json` in the user's workspace:
- `palette`: `"studio-pop"` (default) | `"neo-brutal"` | `"matcha-print"` | `"mono-ink"`
- `mascot`: `"bot"` (default) | `"pip"` | `"pebble"` | `"none"`
- `footer`: optional short credit string on the final slide (or `""` to omit)

Run validation and rendering using the CLI located inside this skill's directory (`<CLI_PATH>`):

```bash
node "<CLI_PATH>" validate ./deck.json
node "<CLI_PATH>" render ./deck.json --out ./out
```

Useful flags:
- `--palette neo-brutal` / `--mascot pip` — override style at render time
- `--scale 2` — default `2160×2700` (4:5 Retina); use `--scale 1` for `1080×1350`
- `--full` — also export `full-strip.png`
- `--allow-custom-svg` — opt-in flag when your trusted local deck includes `visual.customSvg`
- `--html-only` — fallback when Node < 22 or Chrome/Chromium is unavailable

---

### Step 4 · Visual QA Gate (Required Before Delivery)

Inspect `./out/slide-01.png` through `./out/slide-NN.png` with your multimodal file reader:
1. **No text clipping**: Titles fit cleanly in 1–2 lines; bodies fit cleanly in 2–3 lines inside each `434px` band.
2. **Balanced diagrams**: Schematics and mascots have breathing room and do not overlap copy.
3. **Teaser rhythm**: Each slide's bottom strip matches the next slide's top band color.

Tighten wording and re-render if any band feels crowded before returning the PNG paths to the user.
