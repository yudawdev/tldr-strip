# tldr-strip

**Turn any article, X thread, PDF, or changelog into bold color-block 4:5 visual TL;DR carousels (`2160×2700` crisp vector PNGs).**

Zero blurry AI-generated text. Zero `npm install` bloat. Works three ways out of the box:
1. **Agent Skill (`SKILL.md`)** — Drop into Claude Code, Codex, Cursor, Windsurf, or Antigravity so your agent distills long reads and draws custom flat-vector diagrams automatically.
2. **Zero-Install CLI** — Zero npm runtime dependencies; renders pixel-sharp `2160×2700` (4:5) PNG slides + interactive HTML previews directly via local Chrome/Chromium.
3. **Live Web Studio** — Try it right in your browser at **[yudawdev.github.io/tldr-strip](https://yudawdev.github.io/tldr-strip/)**: paste JSON (or copy a 1-click AI prompt), tweak palettes/mascots live, and export PNGs with zero backend.

> Visual layout inspired by [@IzzyOzen's awesome visual TL;DR summary format on X](https://x.com/IzzyOzen/status/2135927345211130243) — rebuilt from scratch as an open-source, customizable HTML + SVG engine with original switchable mascots, multi-palette themes, and EN/CJK bilingual typography.

---

## Showcase

| Cover (Slide 1) | Tips 1–3 (Slide 2) | Tips 4–6 (Slide 3) | Tips 7–9 (Slide 4) |
| :---: | :---: | :---: | :---: |
| ![Cover](docs/assets/demo-en/slide-01.png) | ![Slide 2](docs/assets/demo-en/slide-02.png) | ![Slide 3](docs/assets/demo-en/slide-03.png) | ![Slide 4](docs/assets/demo-en/slide-04.png) |

Also works cleanly with **Chinese / CJK typography** out of the box:

| 中文封面 (Pip 便利贴角色) | 内容页示例 |
| :---: | :---: |
| ![ZH Cover](docs/assets/demo-zh/slide-01.png) | ![ZH Slide 2](docs/assets/demo-zh/slide-02.png) |

---

## Why HTML + Inline SVG Beats AI Image Generators for Carousels

- **100% razor-sharp typography**: Condensed display headlines, hanging-indent numbering, monospace pills, and clean EN/CJK line wrapping—zero garbled letters.
- **Continuous scroll-teaser edge**: Every 4:5 slide peeks the exact background color of the next slide's first band at the bottom, naturally pulling readers to swipe.
- **Consistent flat-pop illustration grammar**: 12 built-in parameterized thick-stroke SVG schematics **plus** bespoke agent-authored `customSvg` with a `{{MASCOT:x,y,scale,mood,pose}}` macro.
- **Original switchable mascots**: `pebble` (gummy-bean buddy), `pip` (folded sticky-note buddy), `bot` (retro pocket-CRT), or `none` (pure minimal diagrams).
- **4 curated color systems**: `pop-editorial`, `neo-brutal`, `matcha-print`, `mono-ink`.

---

## Quick Start

### 1. Use as an Agent Skill (Claude Code / Codex / Cursor / Antigravity)

Install via [`skills`](https://skills.sh):

```bash
npx skills add yudawdev/tldr-strip
```

Or copy `SKILL.md` (and `bin/` + `src/`) into your project or `~/.claude/skills/tldr-strip/`. Then simply ask your agent:

> "Use tldr-strip to turn this article into a 9-tip 4:5 visual summary carousel."

### 2. Use the Zero-Install CLI

Requires **Node.js >= 22** (or >= 18 for `--html-only`) and a local Chrome / Chromium / Edge / Brave install. **No `npm install` or third-party runtime packages needed.**

```bash
# Render the included English 9-tip showcase (4 slides @ 2160x2700)
node bin/tldr-strip.mjs render examples/ai-workflow-tips.json --out ./out

# Switch palette & mascot on the fly
node bin/tldr-strip.mjs render examples/ai-workflow-tips.json \
  --palette neo-brutal \
  --mascot bot \
  --full \
  --out ./out-brutal

# Lint word budgets & schema before rendering
node bin/tldr-strip.mjs validate examples/ai-workflow-tips.json

# Scaffold a new deck
node bin/tldr-strip.mjs init my-deck.json
```

### 3. Use the Live Web Studio

Try it immediately online: **[https://yudawdev.github.io/tldr-strip/](https://yudawdev.github.io/tldr-strip/)**

Or run locally:

```bash
node bin/tldr-strip.mjs studio
# Open http://127.0.0.1:4173
```

Non-technical users can click **Copy AI Prompt**, paste any article into ChatGPT/Claude/Gemini, paste the returned JSON back into the studio, and export `2160×2700` PNG slides in seconds (browser export loads Google Fonts & `html-to-image` on demand).

---

## Deck JSON Schema

```json
{
  "palette": "pop-editorial",
  "mascot": "pebble",
  "footer": "MADE WITH TLDR-STRIP",
  "cover": {
    "title": "9 crisp AI habits that save hours every week",
    "subtitle": "9 best workflows, TL;DR"
  },
  "items": [
    {
      "tag": "LOCAL MODELS",
      "title": "Run open models offline",
      "body": "Keep private notes and quick drafts local on a 16 GB laptop—zero cloud latency, zero token bills.",
      "visual": {
        "preset": "terminal",
        "props": {
          "cmd": "$ ollama run",
          "sub": "gemma4:12b",
          "badge": "OFFLINE OK"
        }
      }
    }
  ]
}
```

### Built-in Schematic Presets (`visual.preset`)

`binder` · `panel` · `hub` · `scanner` · `transform` · `terminal` · `media` · `highlight` · `checklist` · `flow` · `bars` · `split`

### Bespoke Agent SVG (`visual.customSvg`)

For domain-specific illustrations, pass inner SVG elements inside `visual.customSvg` (`viewBox="0 0 380 300"`) and drop the active mascot anywhere with `{{MASCOT:x,y,scale,mood,pose}}`:

```json
"visual": {
  "customSvg": "{{MASCOT:76,88,0.9,happy,point-right}}<rect x=\"150\" y=\"50\" width=\"190\" height=\"190\" rx=\"20\" fill=\"#FFFFFF\" stroke=\"#141414\" stroke-width=\"6\"/>"
}
```

---

## 中文快速上手

**`tldr-strip`** 是一个零依赖的开源可视化 TL;DR 长卷/轮播图生成工具（支持 Agent Skill + CLI + 纯前端网页 Studio）：

1. **给 AI 编程工具装 Skill**：支持 Claude Code / Codex / Cursor / Antigravity，丢给它任意长文、推文或笔记即可自动提炼成 6–27 条高对比 4:5 撞色图卡并渲染出 `2160×2700` 高清 PNG。
2. **直接命令行出图**（无需 `npm install`）：
   ```bash
   node bin/tldr-strip.mjs render examples/zh-claude-tips.json --out ./out-zh
   ```
3. **打开网页端在线玩**：
   ```bash
   node bin/tldr-strip.mjs studio
   ```
   或者开启 GitHub Pages（指向 `/docs`）直接把在线链接分享给大家——点一下「Copy AI Prompt」丢给任意大模型，贴回 JSON 就能一键导出全套高清图卡。

---

## License

[MIT](LICENSE)
