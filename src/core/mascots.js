/**
 * Original geometric vector mascot packs for tldr-strip.
 * Coordinate system for renderMascot():
 *   Centered around x=0, body spans roughly x: [-44..44], y: [0..124], feet end at y=148.
 *   Use `transform="translate(cx, topY) scale(s)"` to place cleanly anywhere.
 */

export const MASCOT_PACKS = ['pebble', 'pip', 'bot', 'none'];

function renderFace(mood = 'happy', cy = 54, ink = '#141414', isDarkFill = false) {
  const eyeColor = isDarkFill ? '#FFFFFF' : ink;
  const cheekColor = isDarkFill ? 'rgba(255,255,255,0.22)' : 'rgba(255,106,77,0.26)';
  let eyes = `
    <ellipse cx="-14" cy="${cy - 4}" rx="5.5" ry="9.5" fill="${eyeColor}"/>
    <ellipse cx="14" cy="${cy - 4}" rx="5.5" ry="9.5" fill="${eyeColor}"/>
  `;
  let mouth = `
    <path d="M -11 ${cy + 14} Q 0 ${cy + 26} 11 ${cy + 14} Z" fill="${eyeColor}"/>
  `;

  if (mood === 'wow') {
    mouth = `<ellipse cx="0" cy="${cy + 18}" rx="7.5" ry="9.5" fill="${eyeColor}"/>`;
  } else if (mood === 'smile') {
    mouth = `<path d="M -11 ${cy + 15} Q 0 ${cy + 26} 11 ${cy + 15}" fill="none" stroke="${eyeColor}" stroke-width="5.5" stroke-linecap="round"/>`;
  } else if (mood === 'wink') {
    eyes = `
      <ellipse cx="-14" cy="${cy - 4}" rx="5.5" ry="9.5" fill="${eyeColor}"/>
      <path d="M 8 ${cy - 4} Q 14 ${cy - 11} 20 ${cy - 4}" fill="none" stroke="${eyeColor}" stroke-width="5" stroke-linecap="round"/>
    `;
    mouth = `<path d="M -11 ${cy + 14} Q 0 ${cy + 26} 11 ${cy + 14} Z" fill="${eyeColor}"/>`;
  } else if (mood === 'focus') {
    eyes = `
      <rect x="-20" y="${cy - 8}" width="12" height="9" rx="4.5" fill="${eyeColor}"/>
      <rect x="8" y="${cy - 8}" width="12" height="9" rx="4.5" fill="${eyeColor}"/>
    `;
    mouth = `<line x1="-9" y1="${cy + 16}" x2="9" y2="${cy + 16}" stroke="${eyeColor}" stroke-width="5.5" stroke-linecap="round"/>`;
  }

  return `
    ${eyes}
    <ellipse cx="-24" cy="${cy + 9}" rx="5.5" ry="3.2" fill="${cheekColor}"/>
    <ellipse cx="24" cy="${cy + 9}" rx="5.5" ry="3.2" fill="${cheekColor}"/>
    ${mouth}
  `;
}

function renderLimbs(pose = 'wave', bodyHalfW = 42, bodyBottom = 118, ink = '#141414') {
  const sw = 6.5;
  let leftArm = `<path d="M ${-bodyHalfW} 76 Q ${-bodyHalfW - 18} 86 ${-bodyHalfW - 4} 98" fill="none" stroke="${ink}" stroke-width="${sw}" stroke-linecap="round"/>`;
  let rightArm = `<path d="M ${bodyHalfW} 76 Q ${bodyHalfW + 24} 66 ${bodyHalfW + 28} 44" fill="none" stroke="${ink}" stroke-width="${sw}" stroke-linecap="round"/><circle cx="${bodyHalfW + 28}" cy="40" r="6" fill="#FFFFFF" stroke="${ink}" stroke-width="5"/>`;

  if (pose === 'stand') {
    rightArm = `<path d="M ${bodyHalfW} 76 Q ${bodyHalfW + 18} 86 ${bodyHalfW + 4} 98" fill="none" stroke="${ink}" stroke-width="${sw}" stroke-linecap="round"/>`;
  } else if (pose === 'point-right') {
    rightArm = `<path d="M ${bodyHalfW} 74 Q ${bodyHalfW + 22} 76 ${bodyHalfW + 38} 60" fill="none" stroke="${ink}" stroke-width="${sw}" stroke-linecap="round"/>`;
  } else if (pose === 'point-left') {
    leftArm = `<path d="M ${-bodyHalfW} 74 Q ${-bodyHalfW - 22} 76 ${-bodyHalfW - 38} 60" fill="none" stroke="${ink}" stroke-width="${sw}" stroke-linecap="round"/>`;
    rightArm = `<path d="M ${bodyHalfW} 76 Q ${bodyHalfW + 24} 66 ${bodyHalfW + 28} 44" fill="none" stroke="${ink}" stroke-width="${sw}" stroke-linecap="round"/><circle cx="${bodyHalfW + 28}" cy="40" r="6" fill="#FFFFFF" stroke="${ink}" stroke-width="5"/>`;
  } else if (pose === 'hands-up') {
    leftArm = `<path d="M ${-bodyHalfW} 68 Q ${-bodyHalfW - 18} 54 ${-bodyHalfW - 22} 32" fill="none" stroke="${ink}" stroke-width="${sw}" stroke-linecap="round"/>`;
    rightArm = `<path d="M ${bodyHalfW} 68 Q ${bodyHalfW + 18} 54 ${bodyHalfW + 22} 32" fill="none" stroke="${ink}" stroke-width="${sw}" stroke-linecap="round"/>`;
  }

  const legs = `
    <path d="M -16 ${bodyBottom} L -16 ${bodyBottom + 26} L -28 ${bodyBottom + 26}" fill="none" stroke="${ink}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M 16 ${bodyBottom} L 16 ${bodyBottom + 26} L 28 ${bodyBottom + 26}" fill="none" stroke="${ink}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>
  `;

  return `${leftArm}${rightArm}${legs}`;
}

function isDarkHex(hex = '#FFFFFF') {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 < 115;
}

/**
 * Render an original mascot inside an SVG <g>.
 */
export function renderMascot({
  pack = 'pebble',
  x = 0,
  y = 0,
  scale = 1,
  fill = '#FFFFFF',
  ink = '#141414',
  limbInk,
  mood = 'happy',
  pose = 'wave',
  accent = '#FFD24A',
} = {}) {
  if (pack === 'none') return '';
  const darkFill = isDarkHex(fill);
  const strokeLimb = limbInk || ink;
  let body = '';
  let faceCy = 58;
  let limbHalfW = 42;
  let limbBottom = 116;

  if (pack === 'pebble') {
    // Soft rounded gumdrop/pebble bean silhouette — charming and distinct
    body = `
      <path d="M -42 54 C -42 12, -26 2, 0 2 C 26 2, 42 12, 42 54 L 44 86 C 44 108, 30 118, 0 118 C -30 118, -44 108, -44 86 Z"
            fill="${fill}" stroke="${ink}" stroke-width="6.5" stroke-linejoin="round"/>
    `;
    faceCy = 58;
    limbHalfW = 42;
    limbBottom = 118;
  } else if (pack === 'pip') {
    // Cute folded-corner sticky note buddy ("TL;DR note come to life")
    const foldFill = darkFill ? 'rgba(255,255,255,0.2)' : accent;
    body = `
      <path d="M -42 18 Q -42 6 -30 6 L 16 6 L 42 32 L 42 104 Q 42 116 30 116 L -30 116 Q -42 116 -42 104 Z"
            fill="${fill}" stroke="${ink}" stroke-width="6.5" stroke-linejoin="round"/>
      <path d="M 16 6 L 16 26 Q 16 32 22 32 L 42 32 Z"
            fill="${foldFill}" stroke="${ink}" stroke-width="5.5" stroke-linejoin="round"/>
    `;
    faceCy = 63;
    limbHalfW = 42;
    limbBottom = 116;
  } else if (pack === 'bot') {
    // Charming retro pocket-bot with antenna & rounded visor
    const visorFill = darkFill ? 'rgba(255,255,255,0.12)' : 'rgba(20,20,20,0.06)';
    body = `
      <line x1="0" y1="14" x2="0" y2="-6" stroke="${strokeLimb}" stroke-width="6" stroke-linecap="round"/>
      <circle cx="0" cy="-12" r="8" fill="${accent}" stroke="${strokeLimb}" stroke-width="5"/>
      <rect x="-44" y="14" width="88" height="102" rx="22" fill="${fill}" stroke="${ink}" stroke-width="6.5"/>
      <rect x="-32" y="28" width="64" height="58" rx="14" fill="${visorFill}" stroke="${ink}" stroke-width="4.5"/>
    `;
    faceCy = 57;
    limbHalfW = 44;
    limbBottom = 116;
  }

  const limbs = renderLimbs(pose, limbHalfW, limbBottom, strokeLimb);
  const face = renderFace(mood, faceCy, ink, darkFill);

  return `<g transform="translate(${x}, ${y}) scale(${scale})">${limbs}${body}${face}</g>`;
}

/**
 * Render the joyful 12-buddy cover parade holding hands across the bottom banner.
 */
export function renderCoverParade({
  pack = 'pebble',
  colors = [],
  ink = '#141414',
  width = 968,
} = {}) {
  if (pack === 'none') {
    // Minimal geometric color blocks rhythm bar when mascot=none
    const count = 12;
    const gap = 14;
    const w = (width - gap * (count - 1)) / count;
    const rects = Array.from({ length: count }, (_, i) => {
      const c = colors[i % colors.length] || '#FFD24A';
      const x = i * (w + gap);
      const h = i % 2 === 0 ? 52 : 36;
      return `<rect x="${x.toFixed(1)}" y="${(64 - h).toFixed(1)}" width="${w.toFixed(1)}" height="${h}" rx="12" fill="${c}" stroke="${ink}" stroke-width="4.5"/>`;
    }).join('');
    return `<svg viewBox="0 0 ${width} 84" width="100%" height="84" aria-hidden="true">${rects}</svg>`;
  }

  const count = 12;
  const step = width / count;
  const scale = 0.50;
  const buddies = Array.from({ length: count }, (_, i) => {
    const cx = step * i + step / 2;
    const fill = colors[i % colors.length] || '#FFD24A';
    const accent = colors[(i + 3) % colors.length] || '#FFFFFF';
    const moods = ['happy', 'smile', 'happy', 'wink'];
    return renderMascot({
      pack,
      x: Number(cx.toFixed(1)),
      y: 22,
      scale,
      fill,
      ink,
      accent,
      mood: moods[i % moods.length],
      pose: 'hands-up',
    });
  }).join('');

  return `<svg viewBox="0 0 ${width} 112" width="100%" height="112" aria-hidden="true">${buddies}</svg>`;
}
