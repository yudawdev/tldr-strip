import { PALETTES } from './core/palettes.js';
import { SCHEMATIC_PRESETS } from './core/schematics.js';
import { compileDeck, getSlideStyles } from './core/renderer.js';
import { validateDeck } from './core/validator.js';

const EXAMPLES = {
  en: {
    palette: 'pop-editorial',
    mascot: 'pebble',
    footer: 'MADE WITH TLDR-STRIP',
    cover: {
      title: '9 crisp AI habits that save hours every week',
      subtitle: '9 best workflows, TL;DR',
    },
    items: [
      {
        tag: 'WORKSPACES',
        title: 'Bundle context in one notebook',
        body: 'Group specs, PDFs, past notes and custom rules into a single project folder so every prompt starts warm.',
        visual: { preset: 'binder', props: { title: 'PROJECT', blocks: ['PDF', 'NOTES', '+ chats'] } },
      },
      {
        tag: 'AGENTS',
        title: 'Stage actions before approving',
        body: 'Let an agent draft calendar invites, emails and PR descriptions first, then confirm the high-stakes click yourself.',
        visual: { preset: 'panel', props: { header: 'AGENT TAB', rows: ['Calendar', 'Gmail draft'], cta: '1-TAP OK' } },
      },
      {
        tag: 'CONTEXT',
        title: 'Connect your real files safely',
        body: 'Link only the folders you need—receipts, docs or notes—so answers cite your real numbers instead of guessing.',
        visual: { preset: 'hub', props: { nodes: ['Wallet', 'Drive', 'Notes'] } },
      },
      {
        tag: 'MULTIMODAL',
        title: 'Point your camera to debug',
        body: 'Snap error lights, wiring panels or dense manuals to extract structured checklists straight into a table.',
        visual: { preset: 'scanner' },
      },
      {
        tag: 'PROTOTYPING',
        title: 'Turn napkin sketches into UI',
        body: 'Photograph a hand-drawn wireframe and ask for a working single-file prototype you can refine live in minutes.',
        visual: { preset: 'transform', props: { fromLabel: 'sketch', badge: 'LIVE APP' } },
      },
      {
        tag: 'LOCAL MODELS',
        title: 'Run open models offline',
        body: 'Keep private notes and quick drafts local on a 16 GB laptop—zero cloud latency, zero token bills on flights.',
        visual: { preset: 'terminal', props: { cmd: '$ ollama run', sub: 'gemma4:12b', badge: 'OFFLINE OK' } },
      },
      {
        tag: 'WRITING',
        title: 'Turn rough bullets into crisp copy',
        body: 'Paste messy voice memos plus your target audience to get four punchy, concrete points with strong verbs.',
        visual: { preset: 'split', props: { left: 'raw notes', right: 'SHARP' } },
      },
      {
        tag: 'PRESENTATIONS',
        title: 'Ship slides & decks from docs',
        body: 'Feed a finished memo to generate a clean visual outline and narrated overview before polishing the final story.',
        visual: { preset: 'media', props: { badge: 'SLIDES + DECK' } },
      },
      {
        tag: 'DESIGN',
        title: 'Edit one region, lock the rest',
        body: 'Isolate a single object or exact hex swatch so brand colors and layout stay untouched across every iteration.',
        visual: { preset: 'highlight', props: { code: '#FF6A4D' } },
      },
    ],
  },

  zh: {
    palette: 'pop-editorial',
    mascot: 'pip',
    footer: 'TLDR-STRIP · 开源可视化总结工具',
    cover: {
      title: '高效使用 AI 编程的\n6 个黄金习惯',
      subtitle: '6 条实战经验，TL;DR',
    },
    items: [
      {
        tag: '上下文管理',
        title: '把需求文档收进同一工作区',
        body: '把背景文档、接口定义和约束条件集中放进项目目录，每次对话直接复用，不再重复粘贴。',
        visual: { preset: 'binder', props: { title: 'SPEC', blocks: ['PRD', 'API', '+ rules'] } },
      },
      {
        tag: '人机协作',
        title: '先让 Agent 出草稿再一键确认',
        body: '先生成变更计划、测试清单和 PR 描述，关键写入与发布动作留给自己最后拍板。',
        visual: { preset: 'panel', props: { header: 'PLAN MODE', rows: ['Diff 审阅', '单测通过'], cta: 'CONFIRM' } },
      },
      {
        tag: '原型验证',
        title: '草图拍照直接生成可点原型',
        body: '纸上画出核心布局拍张照，5 分钟跑出可交互页面，先对齐体验再写后端逻辑。',
        visual: { preset: 'transform', props: { fromLabel: '纸面草图', badge: 'LIVE UI' } },
      },
      {
        tag: '本地隐私',
        title: '敏感资料用本地开源模型跑',
        body: '普通 16GB 笔记本即可离线运行轻量开源模型，处理个人财务与日记零数据外泄。',
        visual: { preset: 'terminal', props: { cmd: '$ ollama run', sub: 'local-12b', badge: 'OFFLINE OK' } },
      },
      {
        tag: '知识沉淀',
        title: '把零散踩坑笔记压成清单',
        body: '每次排障结束后把杂乱记录整理成 3 条可复用检查项，下次遇到同类报错秒级定位。',
        visual: { preset: 'checklist', props: { title: 'SOP', items: ['复现步骤', '根因定位', '预防单测'] } },
      },
      {
        tag: '视觉表达',
        title: '长文转 4:5 撞色图卡传播',
        body: '把 3000 字长文提炼成 6–9 张高对比矢量卡片，文字永不糊、收藏率比纯文字高数倍。',
        visual: { preset: 'bars', props: { badge: '高收藏结构' } },
      },
    ],
  },
};

const AI_PROMPT_TEMPLATE = `Turn the source text below into a valid JSON deck for tldr-strip (4:5 color-block visual TL;DR carousel).

Strict editorial rules:
- Pick 6, 9, or 12 highest-signal points (multiples of 3 fill every slide evenly).
- cover.title: 5-9 punchy words (never a full paragraph).
- cover.subtitle: "<N> best tips, TL;DR"
- Each item:
  - tag: 1-3 UPPERCASE words (<= 18 chars)
  - title: 3-6 words, action verb first
  - body: 14-24 words (or 30-50 CJK chars), concrete action + outcome, zero filler
  - visual: pick one preset from ["binder","panel","hub","scanner","transform","terminal","media","highlight","checklist","flow","bars","split"] with matching short props.

Return ONLY valid JSON matching this schema:
{
  "palette": "pop-editorial",
  "mascot": "pebble",
  "footer": "MADE WITH TLDR-STRIP",
  "cover": { "title": "...", "subtitle": "9 best tips, TL;DR" },
  "items": [
    {
      "tag": "CATEGORY",
      "title": "Action-first title",
      "body": "One concrete sentence explaining how and why.",
      "visual": { "preset": "binder", "props": { "title": "TOPIC", "blocks": ["A", "B", "+ more"] } }
    }
  ]
}

SOURCE TEXT:
[Paste your article, X thread, YouTube transcript, or notes here]`;

let state = {
  deck: structuredClone(EXAMPLES.en),
  tab: 'visual',
  view: 'single',
  currentSlide: 0,
  compiled: null,
};

// Inject core slide CSS once
document.getElementById('tldr-core-styles').textContent = getSlideStyles();

const paletteSelect = document.getElementById('palette-select');
const mascotSelect = document.getElementById('mascot-select');
const exampleSelect = document.getElementById('example-select');
const editorPanel = document.getElementById('editor-panel');
const stageCanvas = document.getElementById('stage-canvas');
const slideIndicator = document.getElementById('slide-indicator');
const validationStatus = document.getElementById('validation-status');
const slideSummary = document.getElementById('slide-summary');
const exportSandbox = document.getElementById('export-sandbox');

// Populate palette options
for (const [id, pal] of Object.entries(PALETTES)) {
  const opt = document.createElement('option');
  opt.value = id;
  opt.textContent = pal.name;
  paletteSelect.appendChild(opt);
}

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove('show'), 2600);
}

function renderStage() {
  const check = validateDeck(state.deck);
  if (!check.valid) {
    validationStatus.className = 'status-err';
    validationStatus.textContent = `✖ ${check.errors[0]}`;
  } else if (check.warnings.length > 0) {
    validationStatus.className = 'status-ok';
    validationStatus.textContent = `✓ Valid (${check.warnings.length} tip)`;
    validationStatus.title = check.warnings.join('\n');
  } else {
    validationStatus.className = 'status-ok';
    validationStatus.textContent = '✓ Valid deck';
    validationStatus.title = '';
  }

  state.compiled = compileDeck(state.deck);
  const total = state.compiled.slides.length;
  if (state.currentSlide >= total) state.currentSlide = Math.max(0, total - 1);

  const active = state.compiled.slides[state.currentSlide];
  slideIndicator.textContent = active
    ? `Slide ${state.currentSlide + 1} / ${total} · ${active.label}`
    : 'No slides';
  slideSummary.textContent = `${total} slides · 2160×2700`;

  if (state.view === 'single') {
    stageCanvas.innerHTML = active ? `<div class="single-viewport">${active.html}</div>` : '';
  } else {
    stageCanvas.innerHTML = `<div class="grid-viewport">${state.compiled.slides
      .map((s, idx) => `<div class="grid-card" data-jump="${idx}">${s.html}</div>`)
      .join('')}</div>`;
    stageCanvas.querySelectorAll('.grid-card').forEach((card) => {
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
  paletteSelect.value = state.deck.palette || 'pop-editorial';
  mascotSelect.value = state.deck.mascot || 'pebble';

  if (state.tab === 'json') {
    editorPanel.innerHTML = `<textarea id="json-editor" class="json-area" spellcheck="false"></textarea>`;
    const ta = document.getElementById('json-editor');
    ta.value = JSON.stringify(state.deck, null, 2);
    ta.addEventListener('input', () => {
      try {
        const parsed = JSON.parse(ta.value);
        state.deck = parsed;
        paletteSelect.value = state.deck.palette || 'pop-editorial';
        mascotSelect.value = state.deck.mascot || 'pebble';
        renderStage();
      } catch (err) {
        validationStatus.className = 'status-err';
        validationStatus.textContent = `✖ JSON: ${err.message}`;
      }
    });
    return;
  }

  const cover = state.deck.cover || { title: '', subtitle: '' };
  const items = state.deck.items || [];

  const coverBox = `
    <div class="card-box">
      <div class="card-box-head"><span>COVER SLIDE</span></div>
      <div class="field">
        <label>Headline</label>
        <input id="cov-title" value="${escAttr(cover.title || '')}" />
      </div>
      <div class="card-row-2">
        <div class="field">
          <label>Subtitle</label>
          <input id="cov-sub" value="${escAttr(cover.subtitle || '')}" />
        </div>
        <div class="field">
          <label>Last Slide Footer</label>
          <input id="cov-footer" value="${escAttr(state.deck.footer || '')}" />
        </div>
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
            <button class="btn" data-remove="${idx}" style="padding:3px 8px;font-size:11px;">Remove</button>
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
    <button id="btn-add-item" class="btn" style="width:100%;justify-content:center;">+ Add Card Item</button>
  `;

  document.getElementById('cov-title').addEventListener('input', (e) => {
    state.deck.cover = { ...(state.deck.cover || {}), title: e.target.value };
    renderStage();
  });
  document.getElementById('cov-sub').addEventListener('input', (e) => {
    state.deck.cover = { ...(state.deck.cover || {}), subtitle: e.target.value };
    renderStage();
  });
  document.getElementById('cov-footer').addEventListener('input', (e) => {
    state.deck.footer = e.target.value;
    renderStage();
  });

  editorPanel.querySelectorAll('.card-box[data-idx]').forEach((box) => {
    const idx = Number(box.dataset.idx);
    box.querySelectorAll('[data-field]').forEach((input) => {
      input.addEventListener('input', (e) => {
        const field = e.target.dataset.field;
        if (field === 'preset') {
          state.deck.items[idx].visual = { ...(state.deck.items[idx].visual || {}), preset: e.target.value };
        } else {
          state.deck.items[idx][field] = e.target.value;
        }
        renderStage();
      });
    });
  });

  editorPanel.querySelectorAll('[data-remove]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (state.deck.items.length <= 1) return;
      state.deck.items.splice(Number(btn.dataset.remove), 1);
      renderEditor();
      renderStage();
    });
  });

  document.getElementById('btn-add-item').addEventListener('click', () => {
    const n = state.deck.items.length + 1;
    state.deck.items.push({
      tag: 'NEW TIP',
      title: `Actionable point #${n}`,
      body: 'Explain the concrete takeaway in one crisp sentence so readers immediately know how to apply it.',
      visual: { preset: SCHEMATIC_PRESETS[(n - 1) % SCHEMATIC_PRESETS.length] },
    });
    renderEditor();
    renderStage();
  });
}

function setView(view) {
  state.view = view;
  document.getElementById('btn-view-single').classList.toggle('btn-primary', view === 'single');
  document.getElementById('btn-view-grid').classList.toggle('btn-primary', view === 'grid');
  renderStage();
}

async function exportSlidesPng(indices) {
  const btnOne = document.getElementById('btn-export-one');
  const btnAll = document.getElementById('btn-export-all');
  btnOne.disabled = true;
  btnAll.disabled = true;
  try {
    showToast('Loading PNG renderer…');
    const { toPng } = await import('https://esm.sh/html-to-image@1.11.13');
    await document.fonts.ready;

    for (const idx of indices) {
      const slide = state.compiled.slides[idx];
      if (!slide) continue;
      showToast(`Exporting slide ${idx + 1} / ${state.compiled.slides.length}…`);
      exportSandbox.innerHTML = slide.html;
      const node = exportSandbox.firstElementChild;
      const dataUrl = await toPng(node, {
        width: 1080,
        height: 1350,
        pixelRatio: 2,
        cacheBust: true,
      });
      const a = document.createElement('a');
      a.download = `tldr-strip-slide-${String(idx + 1).padStart(2, '0')}.png`;
      a.href = dataUrl;
      a.click();
      await new Promise((r) => setTimeout(r, 220));
    }
    showToast(`Exported ${indices.length} PNG(s) at 2160×2700!`);
  } catch (err) {
    console.error(err);
    showToast(`Export error: ${err.message}. Tip: CLI renders offline cleanly.`);
  } finally {
    exportSandbox.innerHTML = '';
    btnOne.disabled = false;
    btnAll.disabled = false;
  }
}

// Wire controls
paletteSelect.addEventListener('change', (e) => {
  state.deck.palette = e.target.value;
  if (state.tab === 'json') renderEditor();
  renderStage();
});

mascotSelect.addEventListener('change', (e) => {
  state.deck.mascot = e.target.value;
  if (state.tab === 'json') renderEditor();
  renderStage();
});

exampleSelect.addEventListener('change', (e) => {
  state.deck = structuredClone(EXAMPLES[e.target.value] || EXAMPLES.en);
  state.currentSlide = 0;
  renderEditor();
  renderStage();
});

document.querySelectorAll('.tab-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.tab = btn.dataset.tab;
    document.querySelectorAll('.tab-btn').forEach((b) => b.classList.toggle('active', b === btn));
    renderEditor();
  });
});

document.getElementById('btn-prev').addEventListener('click', () => {
  const total = state.compiled.slides.length;
  state.currentSlide = (state.currentSlide - 1 + total) % total;
  setView('single');
});

document.getElementById('btn-next').addEventListener('click', () => {
  const total = state.compiled.slides.length;
  state.currentSlide = (state.currentSlide + 1) % total;
  setView('single');
});

document.getElementById('btn-view-single').addEventListener('click', () => setView('single'));
document.getElementById('btn-view-grid').addEventListener('click', () => setView('grid'));

document.getElementById('btn-copy-prompt').addEventListener('click', async () => {
  await navigator.clipboard.writeText(AI_PROMPT_TEMPLATE);
  showToast('Copied AI prompt! Paste into ChatGPT / Claude / Gemini.');
});

document.getElementById('btn-export-one').addEventListener('click', () => {
  exportSlidesPng([state.currentSlide]);
});

document.getElementById('btn-export-all').addEventListener('click', () => {
  const all = state.compiled.slides.map((_, i) => i);
  exportSlidesPng(all);
});

// Initial boot
renderEditor();
renderStage();
