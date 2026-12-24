#!/usr/bin/env node
/**
 * Generates a crisp 1280x640 GitHub Social Preview banner (docs/assets/social-preview.png)
 * showcasing tldr-strip's 4:5 color-block slides.
 */

import { readFileSync, writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { captureSlides } from '../src/cli/capture.mjs';
import { getGoogleFontsLink } from '../src/core/renderer.js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const s1 = readFileSync(resolve(root, 'docs/assets/demo-en/slide-01.png')).toString('base64');
const s2 = readFileSync(resolve(root, 'docs/assets/demo-en/slide-02.png')).toString('base64');
const s3 = readFileSync(resolve(root, 'docs/assets/demo-en/slide-03.png')).toString('base64');

const html = `<!doctype html>
<html>
<head>
<meta charset="utf-8"/>
<link href="${getGoogleFontsLink()}" rel="stylesheet"/>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 1280px; height: 640px; overflow: hidden; background: #0A5A3D; }
  .banner {
    width: 1280px;
    height: 640px;
    position: relative;
    display: grid;
    grid-template-columns: 540px 1fr;
    align-items: center;
    padding: 0 56px 0 64px;
    background: #0A5A3D;
    font-family: 'Space Grotesk', sans-serif;
  }
  .bottom-bar {
    position: absolute;
    left: 0; right: 0; bottom: 0;
    height: 32px;
    background: #FFD24A;
    border-top: 4px solid #141414;
  }
  .left {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 20px;
    z-index: 2;
  }
  .pill {
    background: #FFD24A;
    color: #141414;
    border: 3.5px solid #141414;
    border-radius: 10px;
    padding: 6px 14px;
    font-family: 'JetBrains Mono', monospace;
    font-size: 16px;
    font-weight: 700;
    letter-spacing: 0.06em;
  }
  h1 {
    font-family: 'Anton', Impact, sans-serif;
    font-size: 98px;
    line-height: 0.96;
    color: #FFB3D1;
    letter-spacing: -0.01em;
  }
  .sub {
    color: #FFFFFF;
    font-size: 25px;
    font-weight: 600;
    line-height: 1.36;
    max-width: 470px;
  }
  .cmd {
    background: #141414;
    color: #A9E5B3;
    border: 3px solid #FFFFFF;
    border-radius: 12px;
    padding: 11px 18px;
    font-family: 'JetBrains Mono', monospace;
    font-size: 17px;
    font-weight: 700;
  }
  .cards {
    position: relative;
    height: 540px;
    display: flex;
    align-items: center;
    justify-content: flex-end;
  }
  .card {
    position: absolute;
    width: 300px;
    height: 375px;
    border-radius: 16px;
    border: 5px solid #141414;
    overflow: hidden;
    box-shadow: 10px 10px 0 #141414;
    background: #141414;
  }
  .card img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .c1 { right: 330px; top: 74px; transform: rotate(-5deg); z-index: 3; }
  .c2 { right: 162px; top: 96px; transform: rotate(1deg); z-index: 2; }
  .c3 { right: 0px; top: 64px; transform: rotate(5deg); z-index: 1; }
</style>
</head>
<body>
  <div class="banner">
    <div class="left">
      <span class="pill">AGENT SKILL · CLI · WEB STUDIO</span>
      <h1>tldr-strip</h1>
      <p class="sub">Turn any article, thread, or doc into bold 4:5 color-block visual TL;DR carousels.</p>
      <div class="cmd">$ npx skills add yudawdev/tldr-strip</div>
    </div>
    <div class="cards">
      <div class="card c1"><img src="data:image/png;base64,${s1}" /></div>
      <div class="card c2"><img src="data:image/png;base64,${s2}" /></div>
      <div class="card c3"><img src="data:image/png;base64,${s3}" /></div>
    </div>
    <div class="bottom-bar"></div>
  </div>
</body>
</html>`;

const outDir = resolve(root, 'docs/assets');
const [saved] = await captureSlides({
  captureHtml: html,
  slideCount: 1,
  slideWidth: 1280,
  slideHeight: 640,
  scale: 1,
  outDir,
});
// Rename slide-01.png -> social-preview.png
const { renameSync } = await import('node:fs');
const dest = resolve(outDir, 'social-preview.png');
renameSync(saved, dest);
console.log(`✓ Generated GitHub Social Preview: ${dest}`);
