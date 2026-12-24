/**
 * Unified deck schema, security boundary, and editorial word-budget validator.
 * Shared by both the Web Studio and the CLI so validation and rendering never diverge.
 */

import { PALETTES, isValidHex } from './palettes.js';
import { MASCOT_PACKS } from './mascots.js';
import { SCHEMATIC_PRESETS } from './schematics.js';

export const MAX_ITEMS = 27;
export const FIXED_BANDS_PER_SLIDE = 3;

function wordCount(text = '') {
  const s = String(text).trim();
  if (!s) return { cjk: 0, latin: 0, isCjk: false };
  const cjk = (s.match(/[\u3040-\u30ff\u3400-\u9fff]/g) || []).length;
  const latin = s.replace(/[\u3040-\u30ff\u3400-\u9fff]/g, ' ').trim().split(/\s+/).filter(Boolean).length;
  return { cjk, latin, isCjk: cjk > latin };
}

export function validateDeck(deck, { allowCustomSvg = false } = {}) {
  const errors = [];
  const warnings = [];

  if (!deck || typeof deck !== 'object' || Array.isArray(deck)) {
    return { valid: false, errors: ['Deck must be a JSON object.'], warnings };
  }

  if (deck.bandsPerSlide !== undefined && deck.bandsPerSlide !== FIXED_BANDS_PER_SLIDE) {
    errors.push(`bandsPerSlide must be ${FIXED_BANDS_PER_SLIDE} (4:5 layout is locked to 3 bands per slide).`);
  }

  if (deck.palette !== undefined && !PALETTES[deck.palette]) {
    errors.push(`Unknown palette "${deck.palette}". Valid: ${Object.keys(PALETTES).join(', ')}`);
  }

  if (deck.mascot !== undefined && !MASCOT_PACKS.includes(deck.mascot)) {
    errors.push(`Unknown mascot "${deck.mascot}". Valid: ${MASCOT_PACKS.join(', ')}`);
  }

  if (deck.footer !== undefined) {
    if (typeof deck.footer !== 'string') errors.push('footer must be a string.');
    else if (deck.footer.length > 80) errors.push('footer exceeds 80 characters.');
  }

  if (deck.endBg !== undefined && !isValidHex(deck.endBg)) {
    errors.push('endBg must be a 6-digit hex color like #141414.');
  }

  if (deck.cover !== false) {
    if (!deck.cover || typeof deck.cover !== 'object' || Array.isArray(deck.cover)) {
      errors.push('cover must be an object (or false to omit cover slide).');
    } else {
      if (typeof deck.cover.title !== 'string' || !deck.cover.title.trim()) {
        errors.push('cover.title is required.');
      } else {
        if (deck.cover.title.length > 140) errors.push('cover.title exceeds 140 characters.');
        const wc = wordCount(deck.cover.title);
        if (wc.isCjk && wc.cjk > 24) warnings.push(`cover.title has ${wc.cjk} CJK chars (recommended <= 20).`);
        if (!wc.isCjk && wc.latin > 10) warnings.push(`cover.title has ${wc.latin} words (recommended <= 9).`);
      }

      if (deck.cover.subtitle !== undefined && typeof deck.cover.subtitle !== 'string') {
        errors.push('cover.subtitle must be a string.');
      }
      if (deck.cover.eyebrow !== undefined && typeof deck.cover.eyebrow !== 'string') {
        errors.push('cover.eyebrow must be a string.');
      }

      for (const colorKey of ['topBg', 'titleColor', 'bottomBg', 'subtitleColor', 'teaserBg']) {
        if (deck.cover[colorKey] !== undefined && !isValidHex(deck.cover[colorKey])) {
          errors.push(`cover.${colorKey} must be a 6-digit hex color like #1B2A4A.`);
        }
      }
    }
  }

  if (!Array.isArray(deck.items) || deck.items.length === 0) {
    errors.push('items must be a non-empty array.');
  } else {
    if (deck.items.length > MAX_ITEMS) {
      errors.push(`items length is ${deck.items.length}; maximum supported is ${MAX_ITEMS}.`);
    }
    if (deck.items.length % FIXED_BANDS_PER_SLIDE !== 0) {
      warnings.push(`items length is ${deck.items.length}; multiples of 3 (3, 6, 9, 12...) fill every 4:5 slide evenly.`);
    }

    deck.items.forEach((item, idx) => {
      const n = idx + 1;
      if (!item || typeof item !== 'object' || Array.isArray(item)) {
        errors.push(`Item #${n} must be an object.`);
        return;
      }

      if (typeof item.title !== 'string' || !item.title.trim()) {
        errors.push(`Item #${n} is missing a non-empty "title".`);
      } else if (item.title.length > 120) {
        errors.push(`Item #${n} title exceeds 120 characters.`);
      }

      if (typeof item.body !== 'string' || !item.body.trim()) {
        errors.push(`Item #${n} is missing a non-empty "body".`);
      } else if (item.body.length > 260) {
        errors.push(`Item #${n} body exceeds 260 characters.`);
      }

      if (item.tag !== undefined) {
        if (typeof item.tag !== 'string') errors.push(`Item #${n} tag must be a string.`);
        else if (item.tag.length > 26) warnings.push(`Item #${n} tag "${item.tag}" is long (> 26 chars).`);
      }

      if (item.bg !== undefined && !isValidHex(item.bg)) {
        errors.push(`Item #${n} bg must be a 6-digit hex color like #FFE066.`);
      }

      if (typeof item.title === 'string' && item.title.trim()) {
        const twc = wordCount(item.title);
        if (twc.isCjk && twc.cjk > 16) warnings.push(`Item #${n} title has ${twc.cjk} CJK chars (recommended <= 14).`);
        if (!twc.isCjk && twc.latin > 8) warnings.push(`Item #${n} title has ${twc.latin} words (recommended <= 7).`);
      }

      if (typeof item.body === 'string' && item.body.trim()) {
        const bwc = wordCount(item.body);
        if (bwc.isCjk && bwc.cjk > 60) warnings.push(`Item #${n} body has ${bwc.cjk} CJK chars (recommended <= 55).`);
        if (!bwc.isCjk && bwc.latin > 30) warnings.push(`Item #${n} body has ${bwc.latin} words (recommended <= 26).`);
      }

      if (item.visual !== undefined) {
        if (!item.visual || typeof item.visual !== 'object' || Array.isArray(item.visual)) {
          errors.push(`Item #${n} visual must be an object.`);
        } else {
          if (item.visual.preset !== undefined && !SCHEMATIC_PRESETS.includes(item.visual.preset)) {
            errors.push(`Item #${n} unknown visual.preset "${item.visual.preset}". Valid: ${SCHEMATIC_PRESETS.join(', ')}`);
          }
          if (item.visual.customSvg !== undefined) {
            if (typeof item.visual.customSvg !== 'string') {
              errors.push(`Item #${n} visual.customSvg must be a string.`);
            } else if (!allowCustomSvg) {
              errors.push(`Item #${n} visual.customSvg is disabled in safe Web Studio mode (use one of the 12 built-in presets, or render via trusted CLI).`);
            } else if (/<script|<foreignObject|javascript:/i.test(item.visual.customSvg)) {
              errors.push(`Item #${n} visual.customSvg contains forbidden markup.`);
            }
          }
        }
      }
    });
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
  };
}
