/**
 * Isomorphic HTML + CSS + Inline SVG compiler for tldr-strip.
 * Produces identical pixel-perfect 1080x1350 (4:5, exported at 2x = 2160x2700)
 * slides in both the Node CLI and the browser Web Studio.
 */

import { getPalette, getBandStyle, safeHex } from './palettes.js';
import { renderMascot, renderCoverSquad } from './mascots.js';
import { renderSchematic } from './schematics.js';

export const SLIDE_WIDTH = 1080;
export const SLIDE_HEIGHT = 1350;
export const BANDS_PER_SLIDE = 3;

function esc(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function hasCJK(str = '') {
  return /[\u3040-\u30ff\u3400-\u9fff\uf900-\ufaff]/.test(String(str));
}

function isVeryDarkHex(hex = '#FFFFFF') {
  const clean = String(hex).replace('#', '');
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 < 52;
}

export function getGoogleFontsLink() {
  return 'https://fonts.googleapis.com/css2?family=Anton&family=JetBrains+Mono:wght@600;700&family=Noto+Sans+SC:wght@500;700;900&family=Space+Grotesk:wght@500;600;700&display=swap';
}

export function getSlideStyles() {
  return `
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    .tldr-slide {
      width: ${SLIDE_WIDTH}px;
      height: ${SLIDE_HEIGHT}px;
      position: relative;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      background: #141414;
      font-family: 'Space Grotesk', 'Noto Sans SC', -apple-system, BlinkMacSystemFont, 'PingFang SC', sans-serif;
      -webkit-font-smoothing: antialiased;
      text-rendering: geometricPrecision;
      flex-shrink: 0;
    }

    /* ── Cover Slide (Studio Editorial Split) ──── */
    .cover-top {
      flex: 0 0 980px;
      padding: 64px 68px 48px 68px;
      position: relative;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }

    .cover-eyebrow {
      display: inline-flex;
      align-items: center;
      align-self: flex-start;
      padding: 8px 18px;
      border-radius: 12px;
      border: 4px solid #141414;
      font-family: 'JetBrains Mono', 'Noto Sans SC', monospace;
      font-size: 18px;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
    }

    .cover-title {
      font-family: 'Anton', 'Noto Sans SC', Impact, 'Arial Narrow', sans-serif;
      font-weight: 900;
      font-size: 124px;
      line-height: 1.04;
      letter-spacing: -0.01em;
      max-width: 820px;
      white-space: pre-line;
      text-wrap: balance;
      word-break: break-word;
      margin-top: 28px;
      margin-bottom: auto;
    }

    .cover-title.is-cjk {
      font-family: 'Noto Sans SC', 'PingFang SC', 'Hiragino Sans GB', sans-serif;
      font-size: 102px;
      line-height: 1.18;
      letter-spacing: -0.02em;
    }

    .cover-mascot {
      position: absolute;
      right: 64px;
      bottom: 24px;
      width: 240px;
      height: 290px;
      pointer-events: none;
    }

    .cover-bottom {
      flex: 0 0 322px;
      padding: 34px 64px 28px 64px;
      border-top: 5px solid #141414;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 24px;
    }

    .cover-bottom-copy {
      display: flex;
      flex-direction: column;
      gap: 10px;
      min-width: 0;
    }

    .cover-subtitle {
      font-family: 'Anton', 'Noto Sans SC', Impact, sans-serif;
      font-weight: 900;
      font-size: 56px;
      line-height: 1.06;
      letter-spacing: -0.005em;
    }

    .cover-subtitle.is-cjk {
      font-family: 'Noto Sans SC', 'PingFang SC', sans-serif;
      font-size: 46px;
    }

    .cover-meta {
      font-family: 'JetBrains Mono', 'Noto Sans SC', monospace;
      font-size: 16px;
      font-weight: 700;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      opacity: 0.72;
    }

    .cover-squad {
      flex-shrink: 0;
      display: flex;
      align-items: center;
    }

    /* ── Teaser / Footer Edge ─────────────────── */
    .teaser-strip {
      flex: 1 0 48px;
      min-height: 48px;
      width: 100%;
      border-top: 4px solid #141414;
      display: flex;
      align-items: center;
      justify-content: flex-end;
      padding: 0 40px;
    }

    .teaser-footer-text {
      font-family: 'JetBrains Mono', 'SFMono-Regular', Menlo, monospace;
      font-size: 15px;
      font-weight: 700;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      opacity: 0.88;
    }

    /* ── Content Bands (locked to 3 per 4:5 slide) ── */
    .bands-stack {
      display: flex;
      flex-direction: column;
      width: 100%;
      flex: 0 0 1302px;
    }

    .band {
      width: 100%;
      height: 434px;
      padding: 38px 54px;
      display: grid;
      grid-template-columns: minmax(0, 1fr) 380px;
      gap: 28px;
      align-items: center;
      overflow: hidden;
    }

    .band-copy {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 16px;
      min-width: 0;
    }

    .band-pill {
      display: inline-flex;
      align-items: center;
      padding: 6px 14px;
      border-radius: 10px;
      border: 3.5px solid #141414;
      font-family: 'JetBrains Mono', 'Noto Sans SC', monospace;
      font-size: 15px;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      line-height: 1.1;
    }

    .band-title {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr);
      column-gap: 14px;
      align-items: baseline;
      font-family: 'Anton', 'Noto Sans SC', Impact, sans-serif;
      font-weight: 900;
      font-size: 56px;
      line-height: 1.04;
      letter-spacing: -0.005em;
      width: 100%;
    }

    .band-heading {
      text-wrap: balance;
    }

    .band-title.is-cjk {
      font-family: 'Noto Sans SC', 'PingFang SC', sans-serif;
      font-size: 44px;
      line-height: 1.18;
      letter-spacing: -0.015em;
    }

    .band-num {
      font-family: 'Anton', Impact, sans-serif;
      font-size: 56px;
      line-height: 1.04;
      font-variant-numeric: tabular-nums;
    }

    .band-body {
      font-size: 25px;
      font-weight: 600;
      line-height: 1.34;
      max-width: 540px;
      opacity: 0.96;
    }

    .band-body.is-cjk {
      font-size: 23px;
      line-height: 1.46;
      font-weight: 500;
    }

    .band-visual {
      width: 380px;
      height: 300px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .band-svg {
      width: 100%;
      height: 100%;
      display: block;
      overflow: visible;
    }
  `;
}

function renderCoverSlideHtml(deck, palette, mascotPack, nextBandBg) {
  const cover = deck.cover || {};
  const title = cover.title || 'Visual TL;DR Summary';
  const count = (deck.items || []).length;
  const subtitle = cover.subtitle || `${count} field notes, TL;DR`;
  const eyebrow = cover.eyebrow || 'VISUAL SUMMARY';
  const titleCjk = hasCJK(title);
  const subCjk = hasCJK(subtitle);

  const topBg = safeHex(cover.topBg, palette.cover.topBg);
  const titleColor = safeHex(cover.titleColor, palette.cover.title);
  const bottomBg = safeHex(cover.bottomBg, palette.cover.bottomBg);
  const subColor = safeHex(cover.subtitleColor, palette.cover.subtitle);
  const teaserBg = safeHex(cover.teaserBg, nextBandBg || palette.cover.teaserBg || palette.ink);
  const pillBg = palette.cover.pillBg || palette.accents.mint;
  const pillText = palette.cover.pillText || palette.ink;

  const heroMascot = mascotPack !== 'none'
    ? `<div class="cover-mascot">
        <svg viewBox="0 0 220 260" width="100%" height="100%" aria-hidden="true">
          ${renderMascot({
            pack: mascotPack,
            x: 110,
            y: 44,
            scale: 1.42,
            fill: palette.cover.mascotFill || '#FFFFFF',
            ink: palette.ink,
            limbInk: isVeryDarkHex(topBg) ? '#F4F4F5' : palette.ink,
            mood: cover.mood || 'happy',
            pose: 'wave',
            accent: titleColor,
          })}
        </svg>
      </div>`
    : '';

  const squad = renderCoverSquad({
    pack: mascotPack,
    colors: palette.parade,
    ink: palette.ink,
  });

  const slideTotal = 1 + Math.ceil(count / BANDS_PER_SLIDE);

  return `
    <section class="tldr-slide" data-slide-index="0" data-slide-type="cover">
      <div class="cover-top" style="background:${esc(topBg)};">
        <span class="cover-eyebrow" style="background:${esc(pillBg)};color:${esc(pillText)};border-color:${esc(palette.ink)};">${esc(eyebrow)}</span>
        <h1 class="cover-title ${titleCjk ? 'is-cjk' : ''}" style="color:${esc(titleColor)};">${esc(title)}</h1>
        ${heroMascot}
      </div>
      <div class="cover-bottom" style="background:${esc(bottomBg)};border-top-color:${esc(palette.ink)};">
        <div class="cover-bottom-copy">
          <div class="cover-subtitle ${subCjk ? 'is-cjk' : ''}" style="color:${esc(subColor)};">${esc(subtitle)}</div>
          <div class="cover-meta" style="color:${esc(subColor)};">${count} CARDS · ${slideTotal} SLIDES · SWIPE →</div>
        </div>
        <div class="cover-squad">${squad}</div>
      </div>
      <div class="teaser-strip" style="background:${esc(teaserBg)};border-top-color:${esc(palette.ink)};"></div>
    </section>
  `;
}

function renderBandHtml(item, globalIndex, palette, mascotPack, { allowCustomSvg }) {
  const style = getBandStyle(palette, globalIndex, item.bg);
  const num = item.number ?? (globalIndex + 1);
  const titleCjk = hasCJK(item.title || '');
  const bodyCjk = hasCJK(item.body || '');
  const svgHtml = renderSchematic(item.visual, {
    palette,
    mascotPack,
    index: globalIndex,
    bandBg: style.bg,
    allowCustomSvg,
  });

  return `
    <article class="band" style="background:${esc(style.bg)};">
      <div class="band-copy">
        ${item.tag ? `<span class="band-pill" style="background:${esc(style.pillBg)};color:${esc(style.pillText)};border-color:${esc(palette.ink)};">${esc(item.tag)}</span>` : ''}
        <h2 class="band-title ${titleCjk ? 'is-cjk' : ''}" style="color:${esc(style.title)};">
          <span class="band-num">${esc(num)}</span>
          <span class="band-heading">${esc(item.title || '')}</span>
        </h2>
        <p class="band-body ${bodyCjk ? 'is-cjk' : ''}" style="color:${esc(style.body)};">${esc(item.body || '')}</p>
      </div>
      <div class="band-visual">${svgHtml}</div>
    </article>
  `;
}

/**
 * Compile a deck JSON into structured slide HTML strings + metadata.
 */
export function compileDeck(deck = {}, { allowCustomSvg = false } = {}) {
  const palette = getPalette(deck.palette || 'studio-pop');
  const mascotPack = deck.mascot ?? 'bot';
  const items = Array.isArray(deck.items) ? deck.items : [];
  const perSlide = BANDS_PER_SLIDE;

  const slides = [];
  const firstBandBg = items.length > 0 ? getBandStyle(palette, 0, items[0].bg).bg : palette.ink;

  if (deck.cover !== false) {
    slides.push({
      index: 0,
      type: 'cover',
      label: 'Cover',
      html: renderCoverSlideHtml(deck, palette, mascotPack, firstBandBg),
    });
  }

  for (let start = 0; start < items.length; start += perSlide) {
    const chunk = items.slice(start, start + perSlide);
    const hasNext = start + perSlide < items.length;
    const nextItem = hasNext ? items[start + perSlide] : null;
    const teaserBg = hasNext
      ? getBandStyle(palette, start + perSlide, nextItem.bg).bg
      : safeHex(deck.endBg, palette.ink);
    const isLast = !hasNext;
    const footerText = isLast && deck.footer ? deck.footer : '';
    const footerColor = isVeryDarkHex(teaserBg) ? '#FFFFFF' : palette.ink;

    const bandsHtml = chunk
      .map((item, offset) => renderBandHtml(item, start + offset, palette, mascotPack, { allowCustomSvg }))
      .join('');

    const emptySlots = perSlide - chunk.length;
    const lastBg = chunk.length > 0
      ? getBandStyle(palette, start + chunk.length - 1, chunk[chunk.length - 1].bg).bg
      : palette.cover.bottomBg;
    const fillerHtml = emptySlots > 0
      ? `<div style="flex:1;background:${esc(lastBg)};"></div>`
      : '';

    const slideHtml = `
      <section class="tldr-slide" data-slide-index="${slides.length}" data-slide-type="content">
        <div class="bands-stack" style="background:${esc(lastBg)};">
          ${bandsHtml}
          ${fillerHtml}
        </div>
        <div class="teaser-strip" style="background:${esc(teaserBg)};border-top-color:${esc(palette.ink)};">
          ${footerText ? `<span class="teaser-footer-text" style="color:${esc(footerColor)};">${esc(footerText)}</span>` : ''}
        </div>
      </section>
    `;

    slides.push({
      index: slides.length,
      type: 'content',
      label: `Items ${start + 1}–${start + chunk.length}`,
      html: slideHtml,
    });
  }

  return {
    palette,
    mascotPack,
    slideWidth: SLIDE_WIDTH,
    slideHeight: SLIDE_HEIGHT,
    slides,
    css: getSlideStyles(),
  };
}

/**
 * Compile a full standalone HTML document for previewing or headless Chromium capture.
 */
export function renderDocument(deck, { mode = 'slides', includeFonts = true, allowCustomSvg = false } = {}) {
  const compiled = compileDeck(deck, { allowCustomSvg });
  const title = esc(deck?.cover?.title || 'tldr-strip preview');
  const fontsTag = includeFonts
    ? `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="${getGoogleFontsLink()}" rel="stylesheet">`
    : '';

  if (mode === 'capture') {
    return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"/>
<title>${title}</title>
${fontsTag}
<style>
  ${compiled.css}
  html, body { margin: 0; padding: 0; background: #141414; width: ${SLIDE_WIDTH}px; }
</style>
</head>
<body>
${compiled.slides.map((s) => s.html).join('\n')}
</body>
</html>`;
  }

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1"/>
<title>${title} — tldr-strip</title>
${fontsTag}
<style>
  ${compiled.css}
  body {
    background: #111215;
    color: #F4F4F5;
    font-family: 'Space Grotesk', system-ui, sans-serif;
    padding: 36px 24px 64px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 28px;
  }
  .preview-bar {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    justify-content: center;
    gap: 12px;
    font-size: 14px;
    color: #A1A1AA;
  }
  .preview-bar strong { color: #FFFFFF; }
  .preview-grid {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 28px;
    max-width: 1600px;
  }
  .slide-frame {
    width: 432px;
    height: 540px;
    overflow: hidden;
    border-radius: 14px;
    box-shadow: 0 24px 60px rgba(0,0,0,0.45);
    border: 1px solid rgba(255,255,255,0.12);
    position: relative;
  }
  .slide-frame > .tldr-slide {
    transform: scale(0.4);
    transform-origin: top left;
  }
</style>
</head>
<body>
  <div class="preview-bar">
    <strong>${title}</strong>
    <span>•</span>
    <span>${compiled.slides.length} slides (4:5 · 2160×2700 @2x)</span>
    <span>•</span>
    <span>Palette: ${esc(compiled.palette.name)}</span>
    <span>•</span>
    <span>Mascot: ${esc(compiled.mascotPack)}</span>
  </div>
  <div class="preview-grid">
    ${compiled.slides.map((s) => `<div class="slide-frame">${s.html}</div>`).join('\n')}
  </div>
</body>
</html>`;
}
