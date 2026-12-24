/**
 * Zero-dependency headless Chrome/Chromium CDP capture engine.
 * Renders crisp 2160x2700 (@2x) 4:5 PNG slides with full webfont & SVG support.
 */

import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createServer } from 'node:net';
import { pathToFileURL } from 'node:url';

const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  process.env.CHROMIUM_PATH,
  // macOS
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  // Linux
  '/usr/bin/google-chrome',
  '/usr/bin/google-chrome-stable',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
  '/snap/bin/chromium',
  // Windows
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
].filter(Boolean);

export function findChromeBinary() {
  for (const candidate of CHROME_CANDIDATES) {
    if (existsSync(candidate)) return candidate;
  }
  return null;
}

function getFreePort() {
  return new Promise((resolve, reject) => {
    const srv = createServer();
    srv.listen(0, '127.0.0.1', () => {
      const addr = srv.address();
      srv.close(() => resolve(addr.port));
    });
    srv.on('error', reject);
  });
}

async function waitForDevTools(port, timeoutMs = 10000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/list`);
      if (res.ok) {
        const list = await res.json();
        const page = list.find((t) => t.type === 'page' && t.webSocketDebuggerUrl);
        if (page) return page.webSocketDebuggerUrl;
      }
    } catch {
      // retry until Chrome boots
    }
    await new Promise((r) => setTimeout(r, 120));
  }
  throw new Error('Timed out waiting for headless Chrome DevTools endpoint.');
}

class CDPClient {
  constructor(wsUrl) {
    this.wsUrl = wsUrl;
    this.id = 0;
    this.pending = new Map();
    this.listeners = new Map();
  }

  connect() {
    return new Promise((resolve, reject) => {
      const ws = new WebSocket(this.wsUrl);
      this.ws = ws;
      ws.addEventListener('open', () => resolve());
      ws.addEventListener('error', (err) => reject(err));
      ws.addEventListener('message', (evt) => {
        const msg = JSON.parse(String(evt.data));
        if (msg.id && this.pending.has(msg.id)) {
          const { resolve: res, reject: rej } = this.pending.get(msg.id);
          this.pending.delete(msg.id);
          if (msg.error) rej(new Error(msg.error.message || 'CDP error'));
          else res(msg.result);
        } else if (msg.method && this.listeners.has(msg.method)) {
          for (const cb of this.listeners.get(msg.method)) cb(msg.params);
        }
      });
    });
  }

  send(method, params = {}) {
    const id = ++this.id;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  once(method, timeoutMs = 8000) {
    return new Promise((resolve) => {
      const timer = setTimeout(() => resolve(null), timeoutMs);
      const set = this.listeners.get(method) || new Set();
      const handler = (params) => {
        clearTimeout(timer);
        set.delete(handler);
        resolve(params);
      };
      set.add(handler);
      this.listeners.set(method, set);
    });
  }

  close() {
    try { this.ws?.close(); } catch {}
  }
}

/**
 * Capture every 1080x1350 slide in captureHtml to PNG files in outDir.
 */
export async function captureSlides({
  captureHtml,
  slideCount,
  slideWidth = 1080,
  slideHeight = 1350,
  scale = 2,
  outDir,
  includeFull = false,
  chromePath,
  noSandbox = false,
}) {
  const binary = chromePath || findChromeBinary();
  if (!binary) {
    throw new Error(
      'No Chrome/Chromium/Edge binary found. Set CHROME_PATH or use --html-only to render HTML preview only.'
    );
  }

  if (typeof WebSocket === 'undefined') {
    throw new Error('Node >= 22 (with built-in WebSocket) is required for CLI PNG capture. Use --html-only on Node 18–21.');
  }

  const workDir = mkdtempSync(join(tmpdir(), 'tldr-strip-'));
  const htmlPath = join(workDir, 'capture.html');
  const profileDir = join(workDir, 'profile');
  writeFileSync(htmlPath, captureHtml, 'utf8');

  const port = await getFreePort();
  const chromeArgs = [
    `--remote-debugging-port=${port}`,
    '--headless=new',
    '--disable-gpu',
    '--disable-dev-shm-usage',
    '--hide-scrollbars',
    '--no-first-run',
    '--no-default-browser-check',
    `--user-data-dir=${profileDir}`,
    'about:blank',
  ];
  if (noSandbox || process.env.TLDR_STRIP_NO_SANDBOX === '1') {
    chromeArgs.splice(3, 0, '--no-sandbox');
  }
  const chrome = spawn(binary, chromeArgs, { stdio: 'ignore' });

  let client;
  const outputs = [];
  try {
    const wsUrl = await waitForDevTools(port);
    client = new CDPClient(wsUrl);
    await client.connect();

    await client.send('Page.enable');
    await client.send('Runtime.enable');
    await client.send('Emulation.setDeviceMetricsOverride', {
      width: slideWidth,
      height: slideHeight,
      deviceScaleFactor: scale,
      mobile: false,
    });

    const loadDone = client.once('Page.loadEventFired', 8000);
    await client.send('Page.navigate', { url: pathToFileURL(htmlPath).href });
    await loadDone;

    // Wait for Google Fonts (with a clean 3.5s cap for offline environments)
    await client.send('Runtime.evaluate', {
      awaitPromise: true,
      expression: `Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 3500))])`,
    });
    await new Promise((r) => setTimeout(r, 150));

    for (let i = 0; i < slideCount; i++) {
      const { data } = await client.send('Page.captureScreenshot', {
        format: 'png',
        captureBeyondViewport: true,
        fromSurface: true,
        clip: {
          x: 0,
          y: i * slideHeight,
          width: slideWidth,
          height: slideHeight,
          scale: 1,
        },
      });
      const filename = `slide-${String(i + 1).padStart(2, '0')}.png`;
      const outPath = join(outDir, filename);
      writeFileSync(outPath, Buffer.from(data, 'base64'));
      outputs.push(outPath);
    }

    if (includeFull) {
      const { data } = await client.send('Page.captureScreenshot', {
        format: 'png',
        captureBeyondViewport: true,
        fromSurface: true,
        clip: {
          x: 0,
          y: 0,
          width: slideWidth,
          height: slideHeight * slideCount,
          scale: 1,
        },
      });
      const fullPath = join(outDir, 'full-strip.png');
      writeFileSync(fullPath, Buffer.from(data, 'base64'));
      outputs.push(fullPath);
    }

    return outputs;
  } finally {
    client?.close();
    try { chrome.kill('SIGKILL'); } catch {}
    try { rmSync(workDir, { recursive: true, force: true }); } catch {}
  }
}
