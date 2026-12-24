/**
 * 12 built-in flat thick-stroke schematic SVG templates (380x300 viewBox)
 * + optional trusted customSvg injector (disabled by default in public Web Studio).
 */

import { renderMascot } from './mascots.js';

export const SCHEMATIC_PRESETS = [
  'binder',
  'panel',
  'hub',
  'scanner',
  'transform',
  'terminal',
  'media',
  'highlight',
  'checklist',
  'flow',
  'bars',
  'split',
];

function esc(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function monoText(text, x, y, { size = 15, fill = '#141414', anchor = 'middle', weight = 700 } = {}) {
  return `<text x="${x}" y="${y}" text-anchor="${anchor}" dominant-baseline="central" font-family="'JetBrains Mono','SFMono-Regular',Menlo,monospace" font-size="${size}" font-weight="${weight}" fill="${fill}">${esc(text)}</text>`;
}

function isVeryDarkHex(hex = '#FFFFFF') {
  const clean = String(hex).replace('#', '');
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 < 52;
}

/**
 * Strip unsafe elements/handlers from trusted custom SVG snippets.
 */
export function sanitizeCustomSvg(svg = '') {
  return String(svg)
    .replace(/<(script|foreignObject|iframe|object|embed|style|link|meta|base)[\s\S]*?>[\s\S]*?<\/\1>/gi, '')
    .replace(/<(script|foreignObject|iframe|object|embed|style|link|meta|base)\b[^>]*\/?>/gi, '')
    .replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/\b(?:xlink:)?href\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/javascript:/gi, '');
}

function expandMascotMacros(svg, { mascotPack, ink, limbInk, accent }) {
  return svg.replace(/\{\{MASCOT:([^}]+)\}\}/g, (_, argsStr) => {
    const parts = argsStr.split(',').map((s) => s.trim());
    const x = parseFloat(parts[0]) || 76;
    const y = parseFloat(parts[1]) || 84;
    const scale = parseFloat(parts[2]) || 0.9;
    const mood = parts[3] || 'happy';
    const pose = parts[4] || 'point-right';
    const fill = /^#[0-9A-Fa-f]{6}$/.test(parts[5] || '') ? parts[5] : '#FFFFFF';
    return renderMascot({ pack: mascotPack, x, y, scale, fill, ink, limbInk, mood, pose, accent });
  });
}

export function renderSchematic(
  visual = {},
  { palette, mascotPack = 'bot', index = 0, bandBg = '', allowCustomSvg = false } = {}
) {
  const ink = palette.ink || '#141414';
  const limbInk = isVeryDarkHex(bandBg) ? '#F4F4F5' : ink;
  const c = palette.accents;
  const hasMascot = mascotPack !== 'none';

  // Custom inline SVG only when explicitly enabled in trusted mode (CLI / Agent)
  if (allowCustomSvg && visual && typeof visual.customSvg === 'string' && visual.customSvg.trim()) {
    const clean = sanitizeCustomSvg(visual.customSvg.trim());
    const expanded = expandMascotMacros(clean, { mascotPack, ink, limbInk, accent: c.yellow });
    return `<svg viewBox="0 0 380 300" class="band-svg" role="img" aria-label="${esc(visual.alt || 'Illustration')}">${expanded}</svg>`;
  }

  const preset = SCHEMATIC_PRESETS.includes(visual?.preset)
    ? visual.preset
    : SCHEMATIC_PRESETS[index % SCHEMATIC_PRESETS.length];
  const p = visual?.props && typeof visual.props === 'object' ? visual.props : {};
  const mood = visual?.mood || 'happy';

  let inner = '';
  const shift = hasMascot ? 0 : -52;

  switch (preset) {
    case 'binder': {
      const title = p.title || 'REPO';
      const blocks = Array.isArray(p.blocks) ? p.blocks : ['SPEC', 'TESTS', 'DOCS'];
      const mascot = hasMascot
        ? renderMascot({ pack: mascotPack, x: 74, y: 88, scale: 0.9, fill: c.white, ink, limbInk, mood, pose: 'point-right', accent: c.pink })
        : '';
      inner = `
        ${mascot}
        <g transform="translate(${146 + shift}, 28)">
          <rect x="0" y="20" width="204" height="224" rx="22" fill="${c.white}" stroke="${ink}" stroke-width="6.5"/>
          <path d="M 0 36 Q 0 10 22 10 L 96 10 Q 112 10 120 28 L 204 28 L 204 58 L 0 58 Z" fill="${c.yellow}" stroke="${ink}" stroke-width="6.5" stroke-linejoin="round"/>
          ${monoText(title, 58, 34, { size: 14, fill: ink })}
          <rect x="20" y="76" width="76" height="62" rx="12" fill="${c.sky}" stroke="${ink}" stroke-width="5"/>
          ${monoText(blocks[0] || 'SPEC', 58, 107, { size: 13, fill: ink })}
          <rect x="108" y="76" width="76" height="62" rx="12" fill="${c.mint}" stroke="${ink}" stroke-width="5"/>
          ${monoText(blocks[1] || 'TESTS', 146, 107, { size: 13, fill: ink })}
          <rect x="20" y="154" width="164" height="66" rx="14" fill="${c.cream}" stroke="${ink}" stroke-width="5"/>
          ${monoText(blocks[2] || 'DOCS', 102, 187, { size: 14, fill: ink })}
        </g>
      `;
      break;
    }

    case 'panel': {
      const header = p.header || 'PRE-SHIP';
      const rows = Array.isArray(p.rows) ? p.rows : ['Lint pass', 'Tests green'];
      const cta = p.cta || 'DEPLOY';
      const mascot = hasMascot
        ? renderMascot({ pack: mascotPack, x: 74, y: 92, scale: 0.88, fill: c.white, ink, limbInk, mood: 'smile', pose: 'point-right', accent: c.yellow })
        : '';
      inner = `
        ${mascot}
        <g transform="translate(${146 + shift}, 24)">
          <rect x="0" y="0" width="206" height="252" rx="22" fill="${c.white}" stroke="${ink}" stroke-width="6.5"/>
          <path d="M 22 0 L 184 0 Q 206 0 206 22 L 206 48 L 0 48 L 0 22 Q 0 0 22 0 Z" fill="${c.yellow}" stroke="${ink}" stroke-width="6.5"/>
          ${monoText(header, 103, 24, { size: 15, fill: ink })}
          <rect x="20" y="68" width="166" height="44" rx="12" fill="${c.mint}" stroke="${ink}" stroke-width="5"/>
          ${monoText(rows[0] || 'Check 1', 36, 90, { size: 13, fill: ink, anchor: 'start' })}
          <circle cx="164" cy="90" r="10" fill="${c.green}" stroke="${ink}" stroke-width="4.5"/>
          <rect x="20" y="126" width="166" height="44" rx="12" fill="${c.cream}" stroke="${ink}" stroke-width="5"/>
          ${monoText(rows[1] || 'Check 2', 36, 148, { size: 13, fill: ink, anchor: 'start' })}
          <rect x="20" y="186" width="166" height="46" rx="14" fill="${c.coral}" stroke="${ink}" stroke-width="5"/>
          ${monoText(cta, 103, 209, { size: 14, fill: '#FFFFFF' })}
        </g>
      `;
      break;
    }

    case 'hub': {
      const nodes = Array.isArray(p.nodes) ? p.nodes : ['CLI', 'Web', 'Skill'];
      const nodeColors = [c.yellow, c.sky, c.mint];
      const mascot = hasMascot
        ? renderMascot({ pack: mascotPack, x: 274, y: 88, scale: 0.92, fill: c.white, ink, limbInk, mood, pose: 'point-left', accent: c.sky })
        : `<g transform="translate(268, 150)"><circle cx="0" cy="0" r="46" fill="${c.white}" stroke="${ink}" stroke-width="6.5"/>${monoText(p.hubLabel || 'CORE', 0, 0, { size: 17, fill: ink })}</g>`;
      inner = `
        <line x1="158" y1="68" x2="226" y2="128" stroke="${limbInk}" stroke-width="6.5" stroke-linecap="round"/>
        <line x1="158" y1="150" x2="224" y2="150" stroke="${limbInk}" stroke-width="6.5" stroke-linecap="round"/>
        <line x1="158" y1="232" x2="226" y2="172" stroke="${limbInk}" stroke-width="6.5" stroke-linecap="round"/>
        ${nodes.slice(0, 3).map((label, i) => {
          const y = 40 + i * 82;
          return `
            <rect x="24" y="${y}" width="136" height="56" rx="16" fill="${nodeColors[i]}" stroke="${ink}" stroke-width="6"/>
            ${monoText(label, 92, y + 28, { size: 15, fill: ink })}
          `;
        }).join('')}
        ${mascot}
      `;
      break;
    }

    case 'scanner': {
      const label = p.label || '390px OK';
      const mascot = hasMascot
        ? renderMascot({ pack: mascotPack, x: 74, y: 90, scale: 0.88, fill: c.white, ink, limbInk, mood: 'focus', pose: 'point-right', accent: c.yellow })
        : '';
      inner = `
        ${mascot}
        <g transform="translate(${148 + shift}, 26)">
          <rect x="20" y="0" width="154" height="246" rx="26" fill="${c.white}" stroke="${ink}" stroke-width="6.5"/>
          <rect x="68" y="14" width="58" height="10" rx="5" fill="${ink}"/>
          <rect x="36" y="38" width="122" height="142" rx="14" fill="${c.sky}" stroke="${ink}" stroke-width="5"/>
          <rect x="50" y="54" width="94" height="44" rx="8" fill="${c.yellow}" stroke="${ink}" stroke-width="4.5"/>
          <line x1="52" y1="118" x2="142" y2="118" stroke="${ink}" stroke-width="5" stroke-linecap="round"/>
          <line x1="52" y1="140" x2="118" y2="140" stroke="${ink}" stroke-width="5" stroke-linecap="round"/>
          <rect x="36" y="196" width="122" height="34" rx="10" fill="${c.mint}" stroke="${ink}" stroke-width="4.5"/>
          ${monoText(label, 97, 213, { size: 13, fill: ink })}
        </g>
      `;
      break;
    }

    case 'transform': {
      const fromLabel = p.fromLabel || 'draft';
      const badge = p.badge || 'VERIFIED';
      inner = `
        <g transform="translate(16, 36)">
          <rect x="0" y="18" width="134" height="196" rx="20" fill="${c.cream}" stroke="${ink}" stroke-width="6.5"/>
          <rect x="20" y="42" width="94" height="28" rx="6" fill="none" stroke="${ink}" stroke-width="4.5" stroke-dasharray="9 7"/>
          <rect x="20" y="82" width="42" height="48" rx="6" fill="none" stroke="${ink}" stroke-width="4.5" stroke-dasharray="8 6"/>
          <rect x="72" y="82" width="42" height="48" rx="6" fill="none" stroke="${ink}" stroke-width="4.5" stroke-dasharray="8 6"/>
          <line x1="26" y1="156" x2="108" y2="156" stroke="${ink}" stroke-width="4.5" stroke-dasharray="7 7" stroke-linecap="round"/>
          ${monoText(fromLabel, 67, 190, { size: 13, fill: ink })}

          <path d="M 148 116 L 194 116 M 180 102 L 196 116 L 180 130" fill="none" stroke="${limbInk}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>

          <rect x="210" y="2" width="142" height="228" rx="22" fill="${c.white}" stroke="${ink}" stroke-width="6.5"/>
          <path d="M 232 2 L 330 2 Q 352 2 352 24 L 352 44 L 210 44 L 210 24 Q 210 2 232 2 Z" fill="${c.blue}" stroke="${ink}" stroke-width="6.5"/>
          <circle cx="232" cy="23" r="6" fill="${c.coral}"/>
          <circle cx="250" cy="23" r="6" fill="${c.yellow}"/>
          <circle cx="268" cy="23" r="6" fill="${c.mint}"/>
          <rect x="228" y="62" width="106" height="36" rx="10" fill="${c.yellow}" stroke="${ink}" stroke-width="5"/>
          <rect x="228" y="110" width="48" height="48" rx="10" fill="${c.pink}" stroke="${ink}" stroke-width="5"/>
          <rect x="286" y="110" width="48" height="48" rx="10" fill="${c.mint}" stroke="${ink}" stroke-width="5"/>
          <rect x="228" y="172" width="106" height="38" rx="19" fill="${c.green}" stroke="${ink}" stroke-width="5"/>
          ${monoText(badge, 281, 191, { size: 12, fill: '#FFFFFF' })}
        </g>
      `;
      break;
    }

    case 'terminal': {
      const cmd = p.cmd || '$ npm test';
      const sub = p.sub || 'all checks ok';
      const badge = p.badge || 'EXIT 0';
      const mascot = hasMascot
        ? renderMascot({ pack: mascotPack, x: 298, y: 88, scale: 0.88, fill: c.white, ink, limbInk, mood, pose: 'wave', accent: c.mint })
        : '';
      inner = `
        <g transform="translate(${hasMascot ? 16 : 64}, 66)">
          <rect x="16" y="0" width="210" height="148" rx="18" fill="${ink}" stroke="${ink}" stroke-width="6"/>
          <rect x="30" y="16" width="182" height="116" rx="10" fill="${c.cream}"/>
          ${monoText(cmd, 42, 46, { size: 13.5, fill: ink, anchor: 'start' })}
          ${monoText(sub, 42, 74, { size: 13.5, fill: c.green, anchor: 'start' })}
          <rect x="42" y="94" width="108" height="26" rx="8" fill="${c.mint}" stroke="${ink}" stroke-width="3.5"/>
          ${monoText(badge, 96, 107, { size: 11, fill: ink })}
          <polygon points="0,148 242,148 228,176 14,176" fill="${c.white}" stroke="${ink}" stroke-width="6" stroke-linejoin="round"/>
        </g>
        ${mascot}
      `;
      break;
    }

    case 'media': {
      const badge = p.badge || '4:5 PNG';
      const mascot = hasMascot
        ? renderMascot({ pack: mascotPack, x: 74, y: 94, scale: 0.88, fill: c.white, ink, limbInk, mood: 'smile', pose: 'point-right', accent: c.mint })
        : '';
      inner = `
        ${mascot}
        <g transform="translate(${146 + shift}, 34)">
          <rect x="0" y="0" width="212" height="162" rx="22" fill="${c.white}" stroke="${ink}" stroke-width="6.5"/>
          <rect x="18" y="20" width="108" height="84" rx="12" fill="${c.yellow}" stroke="${ink}" stroke-width="5"/>
          <polygon points="62,46 62,78 90,62" fill="${ink}"/>
          <rect x="138" y="20" width="56" height="36" rx="10" fill="${c.pink}" stroke="${ink}" stroke-width="5"/>
          <rect x="138" y="68" width="56" height="36" rx="10" fill="${c.sky}" stroke="${ink}" stroke-width="5"/>
          <line x1="22" y1="130" x2="190" y2="130" stroke="${ink}" stroke-width="6" stroke-linecap="round"/>
          <circle cx="96" cy="130" r="12" fill="${c.coral}" stroke="${ink}" stroke-width="5"/>
          <rect x="26" y="182" width="160" height="46" rx="14" fill="${c.mint}" stroke="${ink}" stroke-width="5.5"/>
          ${monoText(badge, 106, 205, { size: 14, fill: ink })}
        </g>
      `;
      break;
    }

    case 'highlight': {
      const code = p.code || 'SCOPE LOCKED';
      const mascot = hasMascot
        ? renderMascot({ pack: mascotPack, x: 292, y: 88, scale: 0.9, fill: c.white, ink, limbInk, mood, pose: 'wave', accent: c.yellow })
        : '';
      inner = `
        <g transform="translate(${hasMascot ? 16 : 68}, 42)">
          <rect x="0" y="0" width="216" height="210" rx="24" fill="${c.white}" stroke="${ink}" stroke-width="6.5"/>
          <rect x="20" y="20" width="176" height="126" rx="14" fill="${c.sky}" stroke="${ink}" stroke-width="5"/>
          <circle cx="164" cy="52" r="18" fill="${c.yellow}" stroke="${ink}" stroke-width="5"/>
          <rect x="44" y="54" width="84" height="72" rx="10" fill="${c.coral}" stroke="${ink}" stroke-width="5.5" stroke-dasharray="10 7"/>
          ${monoText(code, 108, 178, { size: 15, fill: ink })}
        </g>
        ${mascot}
      `;
      break;
    }

    case 'checklist': {
      const title = p.title || 'CHECKLIST';
      const items = Array.isArray(p.items) ? p.items : ['Repro steps', 'Root cause', 'Add test'];
      const mascot = hasMascot
        ? renderMascot({ pack: mascotPack, x: 74, y: 92, scale: 0.9, fill: c.white, ink, limbInk, mood, pose: 'point-right', accent: c.mint })
        : '';
      inner = `
        ${mascot}
        <g transform="translate(${146 + shift}, 24)">
          <rect x="0" y="0" width="204" height="250" rx="22" fill="${c.white}" stroke="${ink}" stroke-width="6.5"/>
          <rect x="28" y="22" width="148" height="36" rx="10" fill="${c.yellow}" stroke="${ink}" stroke-width="5"/>
          ${monoText(title, 102, 40, { size: 14, fill: ink })}
          ${items.slice(0, 3).map((item, i) => {
            const y = 84 + i * 54;
            return `
              <circle cx="38" cy="${y + 14}" r="14" fill="${c.mint}" stroke="${ink}" stroke-width="4.5"/>
              <path d="M 32 ${y + 14} L 37 ${y + 19} L 45 ${y + 9}" fill="none" stroke="${ink}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
              ${monoText(item, 64, y + 14, { size: 13.5, fill: ink, anchor: 'start' })}
            `;
          }).join('')}
        </g>
      `;
      break;
    }

    case 'flow': {
      const steps = Array.isArray(p.steps) ? p.steps : ['DRAFT', 'VERIFY', 'SHIP'];
      const fills = [c.cream, c.yellow, c.mint];
      const mascot = hasMascot
        ? renderMascot({ pack: mascotPack, x: 74, y: 90, scale: 0.88, fill: c.white, ink, limbInk, mood, pose: 'point-right', accent: c.sky })
        : '';
      inner = `
        ${mascot}
        <g transform="translate(${148 + shift}, 26)">
          ${steps.slice(0, 3).map((step, i) => {
            const y = i * 94;
            const arrow = i < 2
              ? `<path d="M 102 ${y + 62} L 102 ${y + 88} M 92 ${y + 78} L 102 ${y + 88} L 112 ${y + 78}" fill="none" stroke="${limbInk}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`
              : '';
            return `
              <rect x="0" y="${y}" width="204" height="58" rx="16" fill="${fills[i]}" stroke="${ink}" stroke-width="6"/>
              ${monoText(step, 102, y + 29, { size: 15, fill: ink })}
              ${arrow}
            `;
          }).join('')}
        </g>
      `;
      break;
    }

    case 'bars': {
      const badge = p.badge || 'BENCHMARK';
      const mascot = hasMascot
        ? renderMascot({ pack: mascotPack, x: 72, y: 92, scale: 0.88, fill: c.white, ink, limbInk, mood: 'wink', pose: 'point-right', accent: c.yellow })
        : '';
      inner = `
        ${mascot}
        <g transform="translate(${144 + shift}, 28)">
          <rect x="0" y="0" width="212" height="242" rx="22" fill="${c.white}" stroke="${ink}" stroke-width="6.5"/>
          <rect x="28" y="20" width="156" height="36" rx="18" fill="${c.mint}" stroke="${ink}" stroke-width="4.5"/>
          ${monoText(badge, 106, 38, { size: 13.5, fill: ink })}
          <rect x="28" y="156" width="38" height="54" rx="8" fill="${c.sky}" stroke="${ink}" stroke-width="5"/>
          <rect x="84" y="120" width="38" height="90" rx="8" fill="${c.yellow}" stroke="${ink}" stroke-width="5"/>
          <rect x="140" y="78" width="38" height="132" rx="8" fill="${c.coral}" stroke="${ink}" stroke-width="5"/>
          <line x1="18" y1="210" x2="194" y2="210" stroke="${ink}" stroke-width="6" stroke-linecap="round"/>
        </g>
      `;
      break;
    }

    case 'split': {
      const left = p.left || 'LONG DRAFT';
      const right = p.right || 'CUT 50%';
      inner = `
        <g transform="translate(18, 42)">
          <rect x="0" y="12" width="142" height="196" rx="20" fill="${c.cream}" stroke="${ink}" stroke-width="6.5"/>
          <path d="M 26 56 Q 71 42 116 56" fill="none" stroke="${ink}" stroke-width="5.5" stroke-linecap="round"/>
          <path d="M 26 92 Q 71 78 116 92" fill="none" stroke="${ink}" stroke-width="5.5" stroke-linecap="round"/>
          <path d="M 26 128 Q 71 114 116 128" fill="none" stroke="${ink}" stroke-width="5.5" stroke-linecap="round"/>
          ${monoText(left, 71, 176, { size: 13.5, fill: ink })}

          <path d="M 154 110 L 194 110 M 181 97 L 196 110 L 181 123" fill="none" stroke="${limbInk}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>

          <rect x="206" y="4" width="142" height="212" rx="20" fill="${c.white}" stroke="${ink}" stroke-width="6.5"/>
          <rect x="226" y="24" width="102" height="32" rx="10" fill="${c.yellow}" stroke="${ink}" stroke-width="4.5"/>
          ${monoText(right, 277, 40, { size: 13.5, fill: ink })}
          <circle cx="236" cy="84" r="6" fill="${c.green}"/>
          <line x1="252" y1="84" x2="324" y2="84" stroke="${ink}" stroke-width="5.5" stroke-linecap="round"/>
          <circle cx="236" cy="116" r="6" fill="${c.green}"/>
          <line x1="252" y1="116" x2="324" y2="116" stroke="${ink}" stroke-width="5.5" stroke-linecap="round"/>
          <circle cx="236" cy="148" r="6" fill="${c.green}"/>
          <line x1="252" y1="148" x2="312" y2="148" stroke="${ink}" stroke-width="5.5" stroke-linecap="round"/>
          <circle cx="236" cy="180" r="6" fill="${c.green}"/>
          <line x1="252" y1="180" x2="300" y2="180" stroke="${ink}" stroke-width="5.5" stroke-linecap="round"/>
        </g>
      `;
      break;
    }

    default:
      return renderSchematic({ preset: 'binder', props: p }, { palette, mascotPack, index, bandBg, allowCustomSvg: false });
  }

  return `<svg viewBox="0 0 380 300" class="band-svg" role="img" aria-label="${esc(visual?.alt || preset)}">${inner}</svg>`;
}
