/**
 * Curated flat-pop editorial color systems for tldr-strip.
 * Every band guarantees high-contrast legibility with crisp ink strokes (#141414).
 */

export const INK = '#141414';

export const PALETTES = {
  'pop-editorial': {
    id: 'pop-editorial',
    name: 'Pop Editorial',
    description: 'High-contrast flat color blocks inspired by bold editorial comic posters.',
    ink: '#141414',
    cover: {
      topBg: '#0A5A3D',
      title: '#FFB3D1',
      bottomBg: '#FFD24A',
      subtitle: '#141414',
      teaserBg: '#141414',
      mascotFill: '#FFFFFF',
    },
    parade: [
      '#FFD24A', '#2447E6', '#FFB3D1', '#0A5A3D',
      '#8FD3FF', '#FF6A4D', '#A9E5B3', '#6A3BB0',
      '#FF9A2E', '#FFF3D6', '#C9B3FF', '#A61C3C',
    ],
    accents: {
      yellow: '#FFD24A',
      blue: '#2447E6',
      pink: '#FFB3D1',
      green: '#0A5A3D',
      sky: '#8FD3FF',
      coral: '#FF6A4D',
      mint: '#A9E5B3',
      purple: '#6A3BB0',
      orange: '#FF9A2E',
      cream: '#FFF3D6',
      white: '#FFFFFF',
    },
    bands: [
      { bg: '#FFD24A', title: '#141414', body: '#141414', pillBg: '#FFFFFF', pillText: '#141414', dark: false },
      { bg: '#2447E6', title: '#FFD24A', body: '#FFFFFF', pillBg: '#FFD24A', pillText: '#141414', dark: true },
      { bg: '#FFB3D1', title: '#141414', body: '#141414', pillBg: '#FFFFFF', pillText: '#141414', dark: false },
      { bg: '#0A5A3D', title: '#FFB3D1', body: '#FFFFFF', pillBg: '#FFB3D1', pillText: '#141414', dark: true },
      { bg: '#8FD3FF', title: '#141414', body: '#141414', pillBg: '#FFFFFF', pillText: '#141414', dark: false },
      { bg: '#FF6A4D', title: '#141414', body: '#141414', pillBg: '#FFFFFF', pillText: '#141414', dark: false },
      { bg: '#A9E5B3', title: '#141414', body: '#141414', pillBg: '#FFFFFF', pillText: '#141414', dark: false },
      { bg: '#6A3BB0', title: '#A9E5B3', body: '#FFFFFF', pillBg: '#A9E5B3', pillText: '#141414', dark: true },
      { bg: '#FF9A2E', title: '#141414', body: '#141414', pillBg: '#FFFFFF', pillText: '#141414', dark: false },
      { bg: '#FFF3D6', title: '#141414', body: '#141414', pillBg: '#FFD24A', pillText: '#141414', dark: false },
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
      bottomBg: '#67E8F9',
      subtitle: '#111111',
      teaserBg: '#111111',
      mascotFill: '#FFFFFF',
    },
    parade: [
      '#D9FF42', '#67E8F9', '#FF70A6', '#FF9F1C',
      '#A78BFA', '#4ADE80', '#FDE047', '#FB7185',
      '#38BDF8', '#FFFBEB', '#F472B6', '#2563EB',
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
      bottomBg: '#E9C46A',
      subtitle: '#1A1A18',
      teaserBg: '#1A1A18',
      mascotFill: '#FAF6EE',
    },
    parade: [
      '#E9C46A', '#1D3557', '#F4C2C2', '#1B4332',
      '#A8DADC', '#E07A5F', '#A3B18A', '#5A3E6B',
      '#F2A65A', '#FAF6EE', '#CDB4DB', '#9B2226',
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
      bottomBg: '#E63946',
      subtitle: '#FFFFFF',
      teaserBg: '#141414',
      mascotFill: '#FAF8F4',
    },
    parade: [
      '#FAF8F4', '#E63946', '#D6D3CD', '#27272A',
      '#FAF8F4', '#E63946', '#D6D3CD', '#27272A',
      '#FAF8F4', '#E63946', '#D6D3CD', '#27272A',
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

export function getPalette(id = 'pop-editorial') {
  return PALETTES[id] || PALETTES['pop-editorial'];
}

export function getBandStyle(palette, index, overrideBg) {
  const base = palette.bands[index % palette.bands.length];
  if (!overrideBg) return base;
  return { ...base, bg: overrideBg };
}
