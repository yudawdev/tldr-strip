#!/usr/bin/env node
/**
 * tldr-strip CLI — Zero-dependency visual TL;DR carousel generator.
 */

import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { resolve, join, dirname, extname } from 'node:path';
import { createServer } from 'node:http';
import { fileURLToPath } from 'node:url';

import { compileDeck, renderDocument } from '../src/core/renderer.js';
import { validateDeck } from '../src/core/validator.js';
import { PALETTES } from '../src/core/palettes.js';
import { MASCOT_PACKS } from '../src/core/mascots.js';
import { captureSlides } from '../src/cli/capture.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = resolve(__dirname, '..');

function printHelp() {
  console.log(`
tldr-strip — Bold color-block 4:5 visual TL;DR carousel generator

Usage:
  tldr-strip render <deck.json> [options]   Render PNG slides + preview.html
  tldr-strip validate <deck.json>           Lint schema & word budgets
  tldr-strip init [deck.json]               Scaffold a starter deck JSON
  tldr-strip studio [--port 4173]           Launch local Web Studio

Render options:
  --out <dir>           Output directory (default: ./out)
  --palette <id>        Override palette (${Object.keys(PALETTES).join(' | ')})
  --mascot <pack>       Override mascot (${MASCOT_PACKS.join(' | ')})
  --scale <n>           Device pixel ratio: 1 = 1080x1350, 2 = 2160x2700 (default: 2)
  --full                Also export full-strip.png (vertical combined poster)
  --html-only           Skip Chrome PNG capture and only write preview.html
  --no-fonts            Offline mode (skip Google Fonts CDN links)
  --allow-custom-svg    Allow trusted customSvg blocks in local decks (off by default)
  --no-sandbox          Pass --no-sandbox to Chrome (only for root/container CI)
  --chrome <path>       Explicit Chrome/Chromium binary path
`);
}

function parseArgs(argv) {
  const args = [];
  const flags = {};
  for (let i = 0; i < argv.length; i++) {
    const token = argv[i];
    if (token.startsWith('--')) {
      const key = token.slice(2);
      const next = argv[i + 1];
      if (!next || next.startsWith('--')) {
        flags[key] = true;
      } else {
        flags[key] = next;
        i++;
      }
    } else {
      args.push(token);
    }
  }
  return { args, flags };
}

function loadDeck(filePath) {
  const abs = resolve(filePath);
  if (!existsSync(abs)) {
    console.error(`Error: File not found: ${abs}`);
    process.exit(1);
  }
  try {
    return JSON.parse(readFileSync(abs, 'utf8'));
  } catch (err) {
    console.error(`Error: Invalid JSON in ${abs}: ${err.message}`);
    process.exit(1);
  }
}

async function cmdRender(inputPath, flags) {
  if (!inputPath) {
    console.error('Error: Missing <deck.json> path.\n');
    printHelp();
    process.exit(1);
  }

  const deck = loadDeck(inputPath);
  if (flags.palette) deck.palette = flags.palette;
  if (flags.mascot) deck.mascot = flags.mascot;

  const allowCustomSvg = Boolean(flags['allow-custom-svg']);
  const check = validateDeck(deck, { allowCustomSvg });
  for (const w of check.warnings) console.warn(`  [warn] ${w}`);
  if (!check.valid) {
    for (const e of check.errors) console.error(`  [error] ${e}`);
    process.exit(1);
  }

  const outDir = resolve(flags.out || './out');
  mkdirSync(outDir, { recursive: true });

  const includeFonts = !flags['no-fonts'];
  const compiled = compileDeck(deck, { allowCustomSvg });
  const previewHtml = renderDocument(deck, { mode: 'slides', includeFonts, allowCustomSvg });
  const previewPath = join(outDir, 'preview.html');
  writeFileSync(previewPath, previewHtml, 'utf8');
  console.log(`✓ Wrote preview: ${previewPath} (${compiled.slides.length} slides)`);

  if (flags['html-only']) {
    return;
  }

  const captureHtml = renderDocument(deck, { mode: 'capture', includeFonts, allowCustomSvg });
  const scale = Math.max(1, Math.min(3, Number(flags.scale || 2)));
  console.log(`… Capturing ${compiled.slides.length} PNG slides at ${1080 * scale}×${1350 * scale} (@${scale}x)...`);
  const files = await captureSlides({
    captureHtml,
    slideCount: compiled.slides.length,
    scale,
    outDir,
    includeFull: Boolean(flags.full),
    chromePath: flags.chrome,
    noSandbox: Boolean(flags['no-sandbox']),
  });

  for (const f of files) {
    console.log(`✓ Saved PNG: ${f}`);
  }
}

function cmdValidate(inputPath, flags) {
  if (!inputPath) {
    console.error('Error: Missing <deck.json> path.');
    process.exit(1);
  }
  const deck = loadDeck(inputPath);
  const result = validateDeck(deck, { allowCustomSvg: Boolean(flags['allow-custom-svg']) });
  for (const w of result.warnings) console.warn(`⚠  ${w}`);
  for (const e of result.errors) console.error(`✖  ${e}`);
  if (result.valid) {
    const slides = (deck.cover === false ? 0 : 1) + Math.ceil(deck.items.length / 3);
    console.log(`✓ Valid deck (${deck.items.length} items → ${slides} slides, ${result.warnings.length} warnings)`);
  } else {
    process.exit(1);
  }
}

function cmdInit(targetPath = 'deck.json') {
  const dest = resolve(targetPath);
  if (existsSync(dest)) {
    console.error(`Error: ${dest} already exists.`);
    process.exit(1);
  }
  const sample = readFileSync(join(ROOT_DIR, 'examples', 'ship-checklist.json'), 'utf8');
  writeFileSync(dest, sample, 'utf8');
  console.log(`✓ Created starter deck at ${dest}`);
  console.log(`  Next: tldr-strip render ${targetPath} --out ./out`);
}

function cmdStudio(flags) {
  const port = Number(flags.port || 4173);
  const docsDir = join(ROOT_DIR, 'docs');
  const MIME = {
    '.html': 'text/html; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.mjs': 'text/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.png': 'image/png',
    '.svg': 'image/svg+xml',
  };

  const server = createServer((req, res) => {
    const urlPath = (req.url || '/').split('?')[0];
    const rel = urlPath === '/' ? 'index.html' : urlPath.replace(/^\/+/, '');
    const filePath = resolve(docsDir, rel);
    if (!filePath.startsWith(docsDir) || !existsSync(filePath)) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }
    const ext = extname(filePath);
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
    res.end(readFileSync(filePath));
  });

  server.listen(port, '127.0.0.1', () => {
    console.log(`✓ tldr-strip Web Studio running at http://127.0.0.1:${port}`);
  });
}

async function main() {
  const { args, flags } = parseArgs(process.argv.slice(2));
  const cmd = args[0];

  if (!cmd || cmd === 'help' || flags.help || flags.h) {
    printHelp();
    return;
  }

  if (cmd === 'render') await cmdRender(args[1], flags);
  else if (cmd === 'validate') cmdValidate(args[1], flags);
  else if (cmd === 'init') cmdInit(args[1]);
  else if (cmd === 'studio') cmdStudio(flags);
  else {
    console.error(`Unknown command: ${cmd}`);
    printHelp();
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(`✖ ${err.message}`);
  process.exit(1);
});
