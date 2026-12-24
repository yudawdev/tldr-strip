import { PALETTES } from './core/palettes.js';
import { SCHEMATIC_PRESETS } from './core/schematics.js';
import { compileDeck, getSlideStyles, SLIDE_WIDTH, SLIDE_HEIGHT } from './core/renderer.js';
import { validateDeck } from './core/validator.js';

const EXAMPLES = {
  en: {
    palette: 'studio-pop',
    mascot: 'bot',
    footer: 'MADE WITH TLDR-STRIP',
    cover: {
      eyebrow: 'SOLO BUILDER FIELD NOTES',
      title: '6 pre-ship checks\nthat save launches',
      subtitle: 'Before you post the link',
    },
    items: [
      {
        tag: 'MOBILE FIRST',
        title: 'Open your demo on a 390px phone',
        body: 'Most launch traffic clicks from a mobile feed. Make sure the core output appears above the fold with zero clipping.',
        visual: { preset: 'scanner', props: { label: '390px OK' } },
      },
      {
        tag: 'CLEAN RUN',
        title: 'Install your own tool from scratch',
        body: 'Run your public README commands inside a brand-new empty directory. Author machines hide missing paths and cached globals.',
        visual: { preset: 'terminal', props: { cmd: '$ mkdir /tmp/test', sub: 'fresh install ok', badge: 'CLEAN ENV' } },
      },
      {
        tag: 'INPUT GUARD',
        title: 'Block exports on invalid state',
        body: 'Validate every field before rendering and disable export on errors so users never download stale or half-broken artifacts.',
        visual: { preset: 'panel', props: { header: 'PRE-FLIGHT', rows: ['Schema valid', 'Snapshot locked'], cta: 'EXPORT OK' } },
      },
      {
        tag: 'INCOGNITO QA',
        title: 'Click every public link signed out',
        body: 'Test your homepage, docs and live URLs in a private browser tab to catch expired domains, broken paths and 404 assets.',
        visual: { preset: 'checklist', props: { title: 'LINK AUDIT', items: ['HTTP 200 OK', 'Zero 404s', 'Export works'] } },
      },
      {
        tag: 'SINGLE SOURCE',
        title: 'Share one core across CLI and web',
        body: 'Keep rendering and validation in one plain ESM module so browser previews and headless exports never drift apart.',
        visual: { preset: 'hub', props: { nodes: ['Web Studio', 'Node CLI', 'Agent Skill'] } },
      },
      {
        tag: 'COPY EDIT',
        title: 'Cut half the text before posting',
        body: 'Delete empty adjectives and unverified claims. Concrete nouns, real commands and one visual proof beat a wall of hype.',
        visual: { preset: 'split', props: { left: 'long pitch', right: 'CRISP' } },
      },
    ],
  },

  zh: {
    palette: 'matcha-print',
    mascot: 'pip',
    footer: 'TLDR-STRIP · FIELD NOTES',
    cover: {
      eyebrow: 'ENGINEERING NOTES',
      title: '让 AI 稳定交付的\n6 条工程习惯',
      subtitle: '少返工的实操清单',
    },
    items: [
      {
        tag: '上下文边界',
        title: '把约束和目标写进同一份文档',
        body: '动手前先在一页里写清输入格式、边界条件和不做什么，减少对话中途反复纠偏。',
        visual: { preset: 'binder', props: { title: 'SPEC', blocks: ['SCOPE', 'RULES', 'NON-GOALS'] } },
      },
      {
        tag: '状态流转',
        title: '先把验证和发布拆成独立阶段',
        body: '让 Agent 先产出计划、测试结果与变更摘要，确认无误后再执行对外发布动作。',
        visual: { preset: 'flow', props: { steps: ['PLAN', 'VERIFY', 'PUBLISH'] } },
      },
      {
        tag: '隔离验收',
        title: '在干净目录重跑一次安装命令',
        body: '本机缓存常常掩盖路径硬编码和隐式依赖，换一个空白临时目录跑通才算真正可交付。',
        visual: { preset: 'terminal', props: { cmd: '$ cd /tmp/fresh', sub: 'verify from zero', badge: 'PASS' } },
      },
      {
        tag: '交叉评审',
        title: '发版前换一个模型挑刺',
        body: '同一个模型容易顺着自己的思路自圆其说，引入独立视角的审查能快速暴露盲区和边界漏洞。',
        visual: { preset: 'panel', props: { header: 'REVIEW', rows: ['安全边界', '移动端实测'], cta: 'FIX P0' } },
      },
      {
        tag: '故障沉淀',
        title: '把每次踩坑压缩成 3 条检查项',
        body: '修完问题后别只留长日志，把复现条件、根因和回归测试收进短清单，下次直接复用。',
        visual: { preset: 'checklist', props: { title: 'POSTMORTEM', items: ['最小复现', '根因记录', '防回归检查'] } },
      },
      {
        tag: '清晰表达',
        title: '删掉未经验证的夸张数字',
        body: '用真实截图、可运行命令和明确边界代替空泛形容词，技术内容的可信度首先来自克制。',
        visual: { preset: 'split', props: { left: '口号堆砌', right: '可验证' } },
      },
    ],
  },
};

const AI_PROMPT_TEMPLATE = `Turn the source text below into a valid JSON deck for tldr-strip (4:5 color-block visual TL;DR carousel).

Strict editorial rules:
- Pick 6, 9, or 12 highest-signal points (multiples of 3 fill every slide evenly).
- cover.eyebrow: 2-4 UPPERCASE words
- cover.title: 5-9 punchy words (use \\n for clean breaks)
- cover.subtitle: 3-6 words
- Each item:
  - tag: 1-3 UPPERCASE words (<= 22 chars)
  - title: 3-6 words, action verb first
  - body: 14-24 words (or 30-50 CJK chars), concrete action + outcome, zero unverified claims
  - visual: pick one preset from ["binder","panel","hub","scanner","transform","terminal","media","highlight","checklist","flow","bars","split"] with matching short props (do NOT use customSvg in Web Studio).

Return ONLY valid JSON matching this schema:
{
  "palette": "studio-pop",
  "mascot": "bot",
  "footer": "MADE WITH TLDR-STRIP",
  "cover": { "eyebrow": "FIELD NOTES", "title": "...", "subtitle": "..." },
  "items": [
    {
      "tag": "CATEGORY",
      "title": "Action-first title",
      "body": "One concrete sentence explaining how and why.",
      "visual": { "preset": "checklist", "props": { "title": "CHECKLIST", "items": ["Step 1", "Step 2", "Step 3"] } }
    }
  ]
}

SOURCE TEXT:
[Paste your article, X thread, transcript, or notes here]`;

// Strict separated state: draft vs. last validated snapshot
const initialDeck = structuredClone(EXAMPLES.en);
const state = {
  validDeck: initialDeck,
  validCompiled: compileDeck(initialDeck, { allowCustomSvg: false }),
  jsonDraft: JSON.stringify(initialDeck, null, 2),
  isValid: true,
  errorText: '',
  warnings: [],
  dirty: false,
  tab: 'visual',
  view: 'single',
  currentSlide: 0,
  exporting: false,
};

document.getElementById('tldr-core-styles').textContent = getSlideStyles();

const sidebar = document.getElementById('sidebar');
const paletteSelect = document.getElementById('palette-select');
const paletteSelectMobile = document.getElementById('palette-select-mobile');
const mascotSelect = document.getElementById('mascot-select');
const mascotSelectMobile = document.getElementById('mascot-select-mobile');
const exampleSelect = document.getElementById('example-select');
const exampleSelectMobile = document.getElementById('example-select-mobile');
const editorPanel = document.getElementById('editor-panel');
const stageCanvas = document.getElementById('stage-canvas');
const slideIndicator = document.getElementById('slide-indicator');
const validationStatus = document.getElementById('validation-status');
const slideSummary = document.getElementById('slide-summary');
const staleBanner = document.getElementById('stale-banner');
const exportSandbox = document.getElementById('export-sandbox');
const btnExportOne = document.getElementById('btn-export-one');
const btnExportAll = document.getElementById('btn-export-all');
const btnToggleEditor = document.getElementById('btn-toggle-editor');
const mobileExtraControls = document.getElementById('mobile-extra-controls');

// Populate palette dropdowns
for (const [id, pal] of Object.entries(PALETTES)) {
  const opt1 = document.createElement('option');
  opt1.value = id;
  opt1.textContent = pal.name;
  paletteSelect.appendChild(opt1);

  const opt2 = document.createElement('option');
  opt2.value = id;
  opt2.textContent = `Theme: ${pal.name}`;
  paletteSelectMobile.appendChild(opt2);
}

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove('show'), 2600);
}

function syncDropdowns() {
  const pal = state.validDeck.palette || 'studio-pop';
  const mas = state.validDeck.mascot ?? 'bot';
  paletteSelect.value = pal;
  paletteSelectMobile.value = pal;
  mascotSelect.value = mas;
  mascotSelectMobile.value = mas;
}

function updateExportButtons() {
  const disabled = !state.isValid || state.exporting;
  btnExportOne.disabled = disabled;
  btnExportAll.disabled = disabled;
  staleBanner.classList.toggle('show', !state.isValid);
  if (!state.isValid) {
    staleBanner.textContent = `Invalid deck (${state.errorText}) — preview paused on last valid snapshot. Export disabled until fixed.`;
  }
}

/**
 * Commit a candidate deck object through unified validator (safe Web Studio mode: allowCustomSvg=false).
 */
function applyCandidateDeck(candidate, { syncJsonDraft = true } = {}) {
  const check = validateDeck(candidate, { allowCustomSvg: false });
  if (!check.valid) {
    state.isValid = false;
    state.errorText = check.errors[0];
    state.warnings = check.warnings;
    renderStatusAndStage();
    return false;
  }

  state.validDeck = structuredClone(candidate);
  state.validCompiled = compileDeck(state.validDeck, { allowCustomSvg: false });
  state.isValid = true;
  state.errorText = '';
  state.warnings = check.warnings;
  if (syncJsonDraft) {
    state.jsonDraft = JSON.stringify(state.validDeck, null, 2);
  }
  syncDropdowns();
  renderStatusAndStage();
  return true;
}

function getTargetSingleWidth() {
  const canvasWidth = stageCanvas.clientWidth || window.innerWidth;
  const padding = window.innerWidth <= 980 ? 28 : 48;
  return Math.max(240, Math.min(486, canvasWidth - padding));
}

function renderStatusAndStage() {
  if (!state.isValid) {
    validationStatus.className = 'status-err';
    validationStatus.textContent = `✖ ${state.errorText}`;
  } else if (state.warnings.length > 0) {
    validationStatus.className = 'status-ok';
    validationStatus.textContent = `✓ Valid (${state.warnings.length} tip)`;
    validationStatus.title = state.warnings.join('\n');
  } else {
    validationStatus.className = 'status-ok';
    validationStatus.textContent = '✓ Valid deck';
    validationStatus.title = '';
  }

  updateExportButtons();

  const compiled = state.validCompiled;
  const total = compiled.slides.length;
  if (state.currentSlide >= total) state.currentSlide = Math.max(0, total - 1);

  const active = compiled.slides[state.currentSlide];
  slideIndicator.textContent = active
    ? `${state.currentSlide + 1} / ${total} · ${active.label}`
    : 'No slides';
  slideSummary.textContent = `${total} slides · 2160×2700`;

  if (state.view === 'single' || window.innerWidth <= 980) {
    const w = getTargetSingleWidth();
    const h = Math.round(w * (SLIDE_HEIGHT / SLIDE_WIDTH));
    const scale = w / SLIDE_WIDTH;
    stageCanvas.innerHTML = active
      ? `<div class="single-viewport" style="width:${w}px;height:${h}px;">${active.html}</div>`
      : '';
    const slideEl = stageCanvas.querySelector('.single-viewport > .tldr-slide');
    if (slideEl) slideEl.style.transform = `scale(${scale})`;
  } else {
    const cardW = 340;
    const cardH = Math.round(cardW * (SLIDE_HEIGHT / SLIDE_WIDTH));
    const scale = cardW / SLIDE_WIDTH;
    stageCanvas.innerHTML = `<div class="grid-viewport">${compiled.slides
      .map((s, idx) => `<div class="grid-card" data-jump="${idx}" style="width:${cardW}px;height:${cardH}px;">${s.html}</div>`)
      .join('')}</div>`;
    stageCanvas.querySelectorAll('.grid-card').forEach((card) => {
      const inner = card.querySelector('.tldr-slide');
      if (inner) inner.style.transform = `scale(${scale})`;
      card.addEventListener('click', () => {
        state.currentSlide = Number(card.dataset.jump);
        setView('single');
      });
    });
  }
}

function escAttr(str = '') {
  return String(str).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
}

function renderEditor() {
  syncDropdowns();

  if (state.tab === 'json') {
    editorPanel.innerHTML = `<textarea id="json-editor" class="json-area" spellcheck="false"></textarea>`;
    const ta = document.getElementById('json-editor');
    // Always preserve raw draft text across tab switches!
    ta.value = state.jsonDraft;
    ta.addEventListener('input', () => {
      state.dirty = true;
      state.jsonDraft = ta.value;
      try {
        const parsed = JSON.parse(ta.value);
        applyCandidateDeck(parsed, { syncJsonDraft: false });
      } catch (err) {
        state.isValid = false;
        state.errorText = `JSON syntax: ${err.message}`;
        renderStatusAndStage();
      }
    });
    return;
  }

  const deck = state.validDeck;
  const cover = deck.cover || { eyebrow: '', title: '', subtitle: '' };
  const items = deck.items || [];

  const coverBox = `
    <div class="card-box">
      <div class="card-box-head"><span>COVER SLIDE</span></div>
      <div class="card-row-2">
        <div class="field">
          <label>Eyebrow</label>
          <input id="cov-eyebrow" value="${escAttr(cover.eyebrow || '')}" />
        </div>
        <div class="field">
          <label>Last Slide Footer</label>
          <input id="cov-footer" value="${escAttr(deck.footer || '')}" />
        </div>
      </div>
      <div class="field">
        <label>Headline (use Enter for line breaks)</label>
        <textarea id="cov-title" rows="2">${escAttr(cover.title || '')}</textarea>
      </div>
      <div class="field">
        <label>Subtitle</label>
        <input id="cov-sub" value="${escAttr(cover.subtitle || '')}" />
      </div>
    </div>
  `;

  const itemsHtml = items
    .map((item, idx) => {
      const preset = item.visual?.preset || SCHEMATIC_PRESETS[idx % SCHEMATIC_PRESETS.length];
      const options = SCHEMATIC_PRESETS.map(
        (p) => `<option value="${p}" ${p === preset ? 'selected' : ''}>${p}</option>`
      ).join('');
      return `
        <div class="card-box" data-idx="${idx}">
          <div class="card-box-head">
            <span>ITEM #${idx + 1}</span>
            <button class="btn" type="button" data-remove="${idx}" style="padding:3px 8px;font-size:11px;">Remove</button>
          </div>
          <div class="card-row-2">
            <div class="field">
              <label>Category Tag</label>
              <input data-field="tag" value="${escAttr(item.tag || '')}" />
            </div>
            <div class="field">
              <label>Illustration</label>
              <select data-field="preset">${options}</select>
            </div>
          </div>
          <div class="field">
            <label>Title</label>
            <input data-field="title" value="${escAttr(item.title || '')}" />
          </div>
          <div class="field">
            <label>Body (≤25 words)</label>
            <textarea rows="2" data-field="body">${escAttr(item.body || '')}</textarea>
          </div>
        </div>
      `;
    })
    .join('');

  editorPanel.innerHTML = `
    ${coverBox}
    ${itemsHtml}
    <button id="btn-add-item" class="btn" type="button" style="width:100%;justify-content:center;">+ Add Card Item</button>
  `;

  const updateFromVisual = (mutateFn) => {
    state.dirty = true;
    const next = structuredClone(state.validDeck);
    mutateFn(next);
    applyCandidateDeck(next, { syncJsonDraft: true });
  };

  document.getElementById('cov-eyebrow').addEventListener('input', (e) => {
    updateFromVisual((d) => { d.cover = { ...(d.cover || {}), eyebrow: e.target.value }; });
  });
  document.getElementById('cov-title').addEventListener('input', (e) => {
    updateFromVisual((d) => { d.cover = { ...(d.cover || {}), title: e.target.value }; });
  });
  document.getElementById('cov-sub').addEventListener('input', (e) => {
    updateFromVisual((d) => { d.cover = { ...(d.cover || {}), subtitle: e.target.value }; });
  });
  document.getElementById('cov-footer').addEventListener('input', (e) => {
    updateFromVisual((d) => { d.footer = e.target.value; });
  });

  editorPanel.querySelectorAll('.card-box[data-idx]').forEach((box) => {
    const idx = Number(box.dataset.idx);
    box.querySelectorAll('[data-field]').forEach((input) => {
      input.addEventListener('input', (e) => {
        const field = e.target.dataset.field;
        updateFromVisual((d) => {
          if (field === 'preset') {
            d.items[idx].visual = { ...(d.items[idx].visual || {}), preset: e.target.value };
          } else {
            d.items[idx][field] = e.target.value;
          }
        });
      });
    });
  });

  editorPanel.querySelectorAll('[data-remove]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (state.validDeck.items.length <= 1) return;
      updateFromVisual((d) => { d.items.splice(Number(btn.dataset.remove), 1); });
      renderEditor();
    });
  });

  document.getElementById('btn-add-item').addEventListener('click', () => {
    if (state.validDeck.items.length >= 27) {
      showToast('Maximum 27 items per deck.');
      return;
    }
    const n = state.validDeck.items.length + 1;
    updateFromVisual((d) => {
      d.items.push({
        tag: 'NEW POINT',
        title: `Actionable point #${n}`,
        body: 'Describe the concrete step and expected outcome in one sharp sentence.',
        visual: { preset: SCHEMATIC_PRESETS[(n - 1) % SCHEMATIC_PRESETS.length] },
      });
    });
    renderEditor();
  });
}

function setView(view) {
  state.view = view;
  document.getElementById('btn-view-single').classList.toggle('btn-primary', view === 'single');
  document.getElementById('btn-view-grid').classList.toggle('btn-primary', view === 'grid');
  renderStatusAndStage();
}

function openSaveModal(dataUrl, filename) {
  const modal = document.getElementById('save-modal');
  const img = document.getElementById('save-modal-img');
  const dl = document.getElementById('save-modal-dl');
  img.src = dataUrl;
  dl.href = dataUrl;
  dl.download = filename;
  modal.classList.add('show');
}

async function exportSlidesPng(indices) {
  if (!state.isValid || state.exporting) {
    showToast('Fix validation errors before exporting.');
    return;
  }

  // Freeze an immutable snapshot so mid-export edits cannot mix versions
  const snapshotSlides = structuredClone(state.validCompiled.slides);
  state.exporting = true;
  updateExportButtons();

  try {
    showToast('Loading PNG renderer…');
    const { toPng } = await import('https://esm.sh/html-to-image@1.11.13');
    await document.fonts.ready;

    let lastDataUrl = '';
    let lastFilename = '';
    const isCompactDevice = window.innerWidth <= 980;

    for (const idx of indices) {
      const slide = snapshotSlides[idx];
      if (!slide) continue;
      showToast(`Exporting slide ${idx + 1} / ${snapshotSlides.length}…`);
      exportSandbox.innerHTML = slide.html;
      const node = exportSandbox.firstElementChild;
      const dataUrl = await toPng(node, {
        width: SLIDE_WIDTH,
        height: SLIDE_HEIGHT,
        pixelRatio: 2,
        cacheBust: true,
      });
      const filename = `tldr-strip-slide-${String(idx + 1).padStart(2, '0')}.png`;
      lastDataUrl = dataUrl;
      lastFilename = filename;

      const a = document.createElement('a');
      a.download = filename;
      a.href = dataUrl;
      a.click();
      await new Promise((r) => setTimeout(r, 220));
    }

    if (isCompactDevice && indices.length === 1 && lastDataUrl) {
      openSaveModal(lastDataUrl, lastFilename);
    }
    showToast(`Exported ${indices.length} PNG(s) at 2160×2700!`);
  } catch (err) {
    console.error(err);
    showToast(`Export failed: ${err.message}`);
  } finally {
    exportSandbox.innerHTML = '';
    state.exporting = false;
    updateExportButtons();
  }
}

function handlePaletteChange(value) {
  const next = structuredClone(state.validDeck);
  next.palette = value;
  applyCandidateDeck(next, { syncJsonDraft: state.isValid });
  if (state.tab === 'json' && state.isValid) renderEditor();
}

function handleMascotChange(value) {
  const next = structuredClone(state.validDeck);
  next.mascot = value;
  applyCandidateDeck(next, { syncJsonDraft: state.isValid });
  if (state.tab === 'json' && state.isValid) renderEditor();
}

function handleExampleSwitch(key) {
  if (state.dirty && !confirm('Replace your current edits with this example?')) {
    return;
  }
  const next = structuredClone(EXAMPLES[key] || EXAMPLES.en);
  state.dirty = false;
  state.currentSlide = 0;
  exampleSelect.value = key;
  exampleSelectMobile.value = key;
  applyCandidateDeck(next, { syncJsonDraft: true });
  renderEditor();
}

async function copyAiPrompt() {
  try {
    await navigator.clipboard.writeText(AI_PROMPT_TEMPLATE);
    showToast('Copied AI prompt! Paste into ChatGPT / Claude / Gemini.');
  } catch {
    showToast('Clipboard blocked — copy from README or open in full browser.');
  }
}

// Wire controls
paletteSelect.addEventListener('change', (e) => handlePaletteChange(e.target.value));
paletteSelectMobile.addEventListener('change', (e) => handlePaletteChange(e.target.value));
mascotSelect.addEventListener('change', (e) => handleMascotChange(e.target.value));
mascotSelectMobile.addEventListener('change', (e) => handleMascotChange(e.target.value));
exampleSelect.addEventListener('change', (e) => handleExampleSwitch(e.target.value));
exampleSelectMobile.addEventListener('change', (e) => handleExampleSwitch(e.target.value));

btnToggleEditor.addEventListener('click', () => {
  const open = sidebar.classList.toggle('mobile-open');
  mobileExtraControls.style.display = open ? 'grid' : 'none';
  btnToggleEditor.textContent = open ? 'Done' : 'Edit';
  if (open) {
    sidebar.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
});

document.querySelectorAll('.tab-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.tab = btn.dataset.tab;
    document.querySelectorAll('.tab-btn').forEach((b) => b.classList.toggle('active', b === btn));
    renderEditor();
  });
});

document.getElementById('btn-prev').addEventListener('click', () => {
  const total = state.validCompiled.slides.length;
  state.currentSlide = (state.currentSlide - 1 + total) % total;
  setView('single');
});

document.getElementById('btn-next').addEventListener('click', () => {
  const total = state.validCompiled.slides.length;
  state.currentSlide = (state.currentSlide + 1) % total;
  setView('single');
});

document.getElementById('btn-view-single').addEventListener('click', () => setView('single'));
document.getElementById('btn-view-grid').addEventListener('click', () => setView('grid'));

document.getElementById('btn-copy-prompt').addEventListener('click', copyAiPrompt);
document.getElementById('btn-copy-prompt-mobile').addEventListener('click', copyAiPrompt);

btnExportOne.addEventListener('click', () => exportSlidesPng([state.currentSlide]));
btnExportAll.addEventListener('click', () => {
  const all = state.validCompiled.slides.map((_, i) => i);
  exportSlidesPng(all);
});

document.getElementById('save-modal-close').addEventListener('click', () => {
  document.getElementById('save-modal').classList.remove('show');
});
document.getElementById('save-modal').addEventListener('click', (e) => {
  if (e.target.id === 'save-modal') e.target.classList.remove('show');
});

// Dynamically rescale preview whenever viewport width changes
const ro = new ResizeObserver(() => renderStatusAndStage());
ro.observe(stageCanvas);

// Initial boot
syncDropdowns();
renderEditor();
renderStatusAndStage();
