/**
 * Curated flat-pop editorial color systems for tldr-strip.
 * All band combinations are checked for crisp legibility with ink strokes (#141414).
 */

export const INK = '#141414';

export const PALETTES = {
  'studio-pop': {
    id: 'studio-pop',
    name: 'Studio Pop',
    description: 'Deep slate-indigo anchor with warm butter, coral, mint, and lavender blocks.',
    ink: '#141414',
    cover: {
      topBg: '#1B2A4A',
      title: '#FFE066',
      pillBg: '#B8F2C6',
      pillText: '#141414',
      bottomBg: '#FFF4DC',
      subtitle: '#141414',
      teaserBg: '#FFE066',
      mascotFill: '#FFFFFF',
    },
    parade: [
      '#FFE066', '#FF8C69', '#B8F2C6', '#8CE0FF', '#E2CCFF',
    ],
    accents: {
      yellow: '#FFE066',
      blue: '#2C49A8',
      pink: '#FFC2DC',
      green: '#145345',
      sky: '#8CE0FF',
      coral: '#FF8C69',
      mint: '#B8F2C6',
      purple: '#7048C6',
      orange: '#FFB057',
      cream: '#FFF4DC',
      white: '#FFFFFF',
    },
    bands: [
      { bg: '#FFE066', title: '#141414', body: '#141414', pillBg: '#FFFFFF', pillText: '#141414', dark: false },
      { bg: '#1B2A4A', title: '#B8F2C6', body: '#F8FAFC', pillBg: '#FFE066', pillText: '#141414', dark: true },
      { bg: '#FF8C69', title: '#141414', body: '#141414', pillBg: '#FFF4DC', pillText: '#141414', dark: false },
      { bg: '#B8F2C6', title: '#141414', body: '#141414', pillBg: '#FFFFFF', pillText: '#141414', dark: false },
      { bg: '#E2CCFF', title: '#141414', body: '#141414', pillBg: '#FFFFFF', pillText: '#141414', dark: false },
      { bg: '#145345', title: '#FFE066', body: '#F8FAFC', pillBg: '#8CE0FF', pillText: '#141414', dark: true },
      { bg: '#8CE0FF', title: '#141414', body: '#141414', pillBg: '#FFFFFF', pillText: '#141414', dark: false },
      { bg: '#FFC2DC', title: '#141414', body: '#141414', pillBg: '#FFFFFF', pillText: '#141414', dark: false },
      { bg: '#FFF4DC', title: '#141414', body: '#141414', pillBg: '#FFE066', pillText: '#141414', dark: false },
    ],
  },

  'neo-brutal': {
    id: 'neo-brutal',
    name: 'Neo Brutal',
    description: 'Acid lime, electric cyan, and deep jet ink for sharp developer playbooks.',
    ink: '#111111',
    cover: {
      topBg: '#16161A',
      title: '#D9FF42',
      pillBg: '#67E8F9',
      pillText: '#111111',
      bottomBg: '#67E8F9',
      subtitle: '#111111',
      teaserBg: '#D9FF42',
      mascotFill: '#FFFFFF',
    },
    parade: [
      '#D9FF42', '#FF70A6', '#FF9F1C', '#A78BFA', '#4ADE80',
    ],
    accents: {
      yellow: '#D9FF42',
      blue: '#2563EB',
      pink: '#FF70A6',
      green: '#16161A',
      sky: '#67E8F9',
      coral: '#FF6B35',
      mint: '#4ADE80',
      purple: '#A78BFA',
      orange: '#FF9F1C',
      cream: '#FFFBEB',
      white: '#FFFFFF',
    },
    bands: [
      { bg: '#D9FF42', title: '#111111', body: '#111111', pillBg: '#FFFFFF', pillText: '#111111', dark: false },
      { bg: '#16161A', title: '#67E8F9', body: '#F4F4F5', pillBg: '#D9FF42', pillText: '#111111', dark: true },
      { bg: '#FF70A6', title: '#111111', body: '#111111', pillBg: '#FFFFFF', pillText: '#111111', dark: false },
      { bg: '#67E8F9', title: '#111111', body: '#111111', pillBg: '#FFFFFF', pillText: '#111111', dark: false },
      { bg: '#2563EB', title: '#D9FF42', body: '#FFFFFF', pillBg: '#D9FF42', pillText: '#111111', dark: true },
      { bg: '#FF9F1C', title: '#111111', body: '#111111', pillBg: '#FFFFFF', pillText: '#111111', dark: false },
      { bg: '#C4B5FD', title: '#111111', body: '#111111', pillBg: '#FFFFFF', pillText: '#111111', dark: false },
      { bg: '#4ADE80', title: '#111111', body: '#111111', pillBg: '#FFFFFF', pillText: '#111111', dark: false },
      { bg: '#FFFBEB', title: '#111111', body: '#111111', pillBg: '#D9FF42', pillText: '#111111', dark: false },
    ],
  },

  'matcha-print': {
    id: 'matcha-print',
    name: 'Matcha Print',
    description: 'Warm risograph palette with matcha green, oat paper, terracotta, and slate.',
    ink: '#1A1A18',
    cover: {
      topBg: '#1B4332',
      title: '#F4C2C2',
      pillBg: '#E9C46A',
      pillText: '#1A1A18',
      bottomBg: '#FAF6EE',
      subtitle: '#1A1A18',
      teaserBg: '#E9C46A',
      mascotFill: '#FAF6EE',
    },
    parade: [
      '#E9C46A', '#1D3557', '#F4C2C2', '#E07A5F', '#A3B18A',
    ],
    accents: {
      yellow: '#E9C46A',
      blue: '#1D3557',
      pink: '#F4C2C2',
      green: '#1B4332',
      sky: '#A8DADC',
      coral: '#E07A5F',
      mint: '#A3B18A',
      purple: '#5A3E6B',
      orange: '#F2A65A',
      cream: '#FAF6EE',
      white: '#FAF6EE',
    },
    bands: [
      { bg: '#FAF6EE', title: '#1A1A18', body: '#1A1A18', pillBg: '#E9C46A', pillText: '#1A1A18', dark: false },
      { bg: '#1D3557', title: '#E9C46A', body: '#FAF6EE', pillBg: '#A8DADC', pillText: '#1A1A18', dark: true },
      { bg: '#F4C2C2', title: '#1A1A18', body: '#1A1A18', pillBg: '#FAF6EE', pillText: '#1A1A18', dark: false },
      { bg: '#1B4332', title: '#F4C2C2', body: '#FAF6EE', pillBg: '#E9C46A', pillText: '#1A1A18', dark: true },
      { bg: '#E9C46A', title: '#1A1A18', body: '#1A1A18', pillBg: '#FAF6EE', pillText: '#1A1A18', dark: false },
      { bg: '#E07A5F', title: '#1A1A18', body: '#1A1A18', pillBg: '#FAF6EE', pillText: '#1A1A18', dark: false },
      { bg: '#A3B18A', title: '#1A1A18', body: '#1A1A18', pillBg: '#FAF6EE', pillText: '#1A1A18', dark: false },
      { bg: '#5A3E6B', title: '#F4C2C2', body: '#FAF6EE', pillBg: '#F4C2C2', pillText: '#1A1A18', dark: true },
      { bg: '#A8DADC', title: '#1A1A18', body: '#1A1A18', pillBg: '#FAF6EE', pillText: '#1A1A18', dark: false },
    ],
  },

  'mono-ink': {
    id: 'mono-ink',
    name: 'Mono Ink',
    description: 'High-contrast newspaper ink, warm bone paper, and signal red accents.',
    ink: '#141414',
    cover: {
      topBg: '#141414',
      title: '#FAF8F4',
      pillBg: '#E63946',
      pillText: '#FFFFFF',
      bottomBg: '#FAF8F4',
      subtitle: '#141414',
      teaserBg: '#E63946',
      mascotFill: '#FAF8F4',
    },
    parade: [
      '#E63946', '#141414', '#D6D3CD', '#27272A', '#E63946',
    ],
    accents: {
      yellow: '#E63946',
      blue: '#27272A',
      pink: '#F5B7B1',
      green: '#141414',
      sky: '#D6D3CD',
      coral: '#E63946',
      mint: '#E5E0D8',
      purple: '#3F3F46',
      orange: '#E63946',
      cream: '#FAF8F4',
      white: '#FFFFFF',
    },
    bands: [
      { bg: '#FAF8F4', title: '#141414', body: '#141414', pillBg: '#E63946', pillText: '#FFFFFF', dark: false },
      { bg: '#141414', title: '#FAF8F4', body: '#E5E0D8', pillBg: '#FAF8F4', pillText: '#141414', dark: true },
      { bg: '#E5E0D8', title: '#141414', body: '#141414', pillBg: '#FFFFFF', pillText: '#141414', dark: false },
      { bg: '#E63946', title: '#FFFFFF', body: '#FFFFFF', pillBg: '#141414', pillText: '#FFFFFF', dark: true },
      { bg: '#FFFFFF', title: '#141414', body: '#141414', pillBg: '#E5E0D8', pillText: '#141414', dark: false },
      { bg: '#27272A', title: '#FAF8F4', body: '#E5E0D8', pillBg: '#E63946', pillText: '#FFFFFF', dark: true },
    ],
  },
};

export function isValidHex(value) {
  return typeof value === 'string' && /^#[0-9A-Fa-f]{6}$/.test(value.trim());
}

export function safeHex(value, fallback) {
  return isValidHex(value) ? value.trim() : fallback;
}

export function getPalette(id = 'studio-pop') {
  return PALETTES[id] || PALETTES['studio-pop'];
}

export function getBandStyle(palette, index, overrideBg) {
  const base = palette.bands[index % palette.bands.length];
  if (!isValidHex(overrideBg)) return base;
  return { ...base, bg: overrideBg.trim() };
}
