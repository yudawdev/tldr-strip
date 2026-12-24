/**
 * Deck schema & editorial word-budget validator for tldr-strip.
 */

import { PALETTES } from './palettes.js';
import { MASCOT_PACKS } from './mascots.js';
import { SCHEMATIC_PRESETS } from './schematics.js';

function wordCount(text = '') {
  const s = String(text).trim();
  if (!s) return 0;
  const cjk = (s.match(/[\u3040-\u30ff\u3400-\u9fff]/g) || []).length;
  const latin = s.replace(/[\u3040-\u30ff\u3400-\u9fff]/g, ' ').trim().split(/\s+/).filter(Boolean).length;
  return { cjk, latin, effective: cjk > latin ? cjk : latin, isCjk: cjk > latin };
}

export function validateDeck(deck) {
  const errors = [];
  const warnings = [];

  if (!deck || typeof deck !== 'object') {
    return { valid: false, errors: ['Deck must be a JSON object.'], warnings };
  }

  if (deck.palette && !PALETTES[deck.palette]) {
    errors.push(`Unknown palette "${deck.palette}". Valid: ${Object.keys(PALETTES).join(', ')}`);
  }

  if (deck.mascot && !MASCOT_PACKS.includes(deck.mascot)) {
    errors.push(`Unknown mascot "${deck.mascot}". Valid: ${MASCOT_PACKS.join(', ')}`);
  }

  if (deck.cover !== false) {
    if (!deck.cover?.title) {
      errors.push('cover.title is required (unless cover is set to false).');
    } else {
      const wc = wordCount(deck.cover.title);
      if (wc.isCjk && wc.cjk > 24) warnings.push(`cover.title has ${wc.cjk} CJK chars (recommended <= 20 for giant poster impact).`);
      if (!wc.isCjk && wc.latin > 10) warnings.push(`cover.title has ${wc.latin} words (recommended <= 9).`);
    }
  }

  if (!Array.isArray(deck.items) || deck.items.length === 0) {
    errors.push('items must be a non-empty array.');
  } else {
    if (deck.items.length % 3 !== 0) {
      warnings.push(`items length is ${deck.items.length}; multiples of 3 (3, 6, 9, 12...) fill every 4:5 slide evenly.`);
    }

    deck.items.forEach((item, idx) => {
      const n = idx + 1;
      if (!item.title) errors.push(`Item #${n} is missing "title".`);
      if (!item.body) errors.push(`Item #${n} is missing "body".`);

      if (item.tag && String(item.tag).length > 22) {
        warnings.push(`Item #${n} tag "${item.tag}" is long (> 22 chars); keep eyebrow pills crisp.`);
      }

      if (item.title) {
        const twc = wordCount(item.title);
        if (twc.isCjk && twc.cjk > 16) warnings.push(`Item #${n} title has ${twc.cjk} CJK chars (recommended <= 14).`);
        if (!twc.isCjk && twc.latin > 8) warnings.push(`Item #${n} title has ${twc.latin} words (recommended <= 7).`);
      }

      if (item.body) {
        const bwc = wordCount(item.body);
        if (bwc.isCjk && bwc.cjk > 60) warnings.push(`Item #${n} body has ${bwc.cjk} CJK chars (recommended <= 55 to avoid clipping).`);
        if (!bwc.isCjk && bwc.latin > 30) warnings.push(`Item #${n} body has ${bwc.latin} words (recommended <= 26 to avoid clipping).`);
      }

      if (item.visual?.preset && !SCHEMATIC_PRESETS.includes(item.visual.preset)) {
        errors.push(`Item #${n} unknown visual.preset "${item.visual.preset}". Valid: ${SCHEMATIC_PRESETS.join(', ')}`);
      }
      if (item.visual?.customSvg && /<script/i.test(item.visual.customSvg)) {
        errors.push(`Item #${n} visual.customSvg contains forbidden <script> tag.`);
      }
    });
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
  };
}
