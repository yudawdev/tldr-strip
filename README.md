# tldr-strip

**Turn articles, threads, or engineering notes into crisp 4:5 color-block visual TL;DR carousels (`2160×2700` vector-rendered PNGs).**

👉 **[Try the Live Web Studio](https://yudawdev.github.io/tldr-strip/)** · **[MIT License](LICENSE)** · Built by **[@little_midas](https://x.com/little_midas)**

```bash
# Install as an Agent Skill (Claude Code / Codex / Cursor / Antigravity)
npx skills add yudawdev/tldr-strip
```

| Cover (Slide 1) | Cards 1–3 (Slide 2) | Cards 4–6 (Slide 3) |
| :---: | :---: | :---: |
| ![Cover](docs/assets/demo-en/slide-01.png) | ![Slide 2](docs/assets/demo-en/slide-02.png) | ![Slide 3](docs/assets/demo-en/slide-03.png) |

---

## Three Ways to Use It

1. **Live Web Studio** — Open [yudawdev.github.io/tldr-strip](https://yudawdev.github.io/tldr-strip/) on desktop or mobile. Click **Copy AI Prompt**, paste any article into ChatGPT/Claude/Gemini, paste the returned JSON back, switch themes/mascots live, and export `2160×2700` PNGs (loads Google Fonts & `html-to-image` on demand in the browser).
2. **Agent Skill (`SKILL.md`)** — Run `npx skills add yudawdev/tldr-strip`, then ask your coding agent to turn any document into a 6–27 card carousel.
3. **Zero-Install Node CLI** — Zero npm runtime dependencies. Uses local Chrome/Chromium CDP on **Node.js >= 22** (or `--html-only` on **Node.js >= 18**).

```bash
# Render the included English example (3 slides @ 2160x2700)
node bin/tldr-strip.mjs render examples/ship-checklist.json --out ./out

# Override palette & mascot, plus export a combined vertical strip
node bin/tldr-strip.mjs render examples/ship-checklist.json \
  --palette neo-brutal --mascot pebble --full --out ./out-brutal

# Validate schema, colors, and word budgets
node bin/tldr-strip.mjs validate examples/ship-checklist.json

# Launch the Web Studio locally
node bin/tldr-strip.mjs studio
```

---

## Bilingual CJK Support

| 中文封面 (`matcha-print` + `pip`) | 内容页示例 |
| :---: | :---: |
| ![ZH Cover](docs/assets/demo-zh/slide-01.png) | ![ZH Slide 2](docs/assets/demo-zh/slide-02.png) |

---

## Key Features & Safety Boundaries

- **Deterministic HTML + Inline SVG**: Crisp condensed display headings, hanging-indent numbering, monospace tags, and clean EN/CJK line wrapping.
- **4 Curated Palettes**: `studio-pop` (default), `neo-brutal`, `matcha-print`, `mono-ink`.
- **4 Original Mascot Modes**: `bot` (pocket CRT), `pip` (folded sticky note), `pebble` (gummy bean), or `none` (pure diagrams).
- **12 Structured Schematic Presets**: `binder` · `panel` · `hub` · `scanner` · `transform` · `terminal` · `media` · `highlight` · `checklist` · `flow` · `bars` · `split`.
- **Safe-by-Default Input Contract**: Public Web Studio only accepts validated declarative JSON and 6-digit hex colors (raw `customSvg` is disabled in the browser and strictly opt-in via `--allow-custom-svg` for trusted local CLI runs). Invalid decks disable export so stale slides are never silently downloaded.

> Visual format inspired by the color-block carousel concept shared by [@IzzyOzen](https://x.com/IzzyOzen/status/2135927345211130243), built from scratch as an independent HTML + SVG rendering engine with original palettes, mascots, layout structure, and example content.

---

## Deck JSON Schema

```json
{
  "palette": "studio-pop",
  "mascot": "bot",
  "footer": "MADE WITH TLDR-STRIP",
  "cover": {
    "eyebrow": "SOLO BUILDER FIELD NOTES",
    "title": "6 pre-ship checks\nthat save launches",
    "subtitle": "Before you post the link"
  },
  "items": [
    {
      "tag": "MOBILE FIRST",
      "title": "Open your demo on a 390px phone",
      "body": "Most launch traffic clicks from a mobile feed. Make sure the core output appears above the fold with zero clipping.",
      "visual": {
        "preset": "scanner",
        "props": { "label": "390px OK" }
      }
    }
  ]
}
```

---

## 中文快速上手

- **网页直用（手机/电脑均可）**：打开 [yudawdev.github.io/tldr-strip](https://yudawdev.github.io/tldr-strip/) → 切配色与角色 → 点「Copy AI Prompt」让任意大模型把长文转成 JSON → 贴回导出 4:5 高清 PNG。
- **安装 Agent Skill**：`npx skills add yudawdev/tldr-strip`
- **命令行出图（无需 `npm install`）**：
  ```bash
  node bin/tldr-strip.mjs render examples/zh-agent-habits.json --out ./out-zh
  ```

---

## License

[MIT](LICENSE)
