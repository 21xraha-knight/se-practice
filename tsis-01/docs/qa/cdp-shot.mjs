// Full-page screenshots through the Chrome DevTools Protocol of a headless Edge.
// Usage: node cdp-shot.mjs <outDir> <width>x<height> <path> [<path> ...]
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const [outDir, size, ...paths] = process.argv.slice(2);
const [width, height] = size.split('x').map(Number);
const mobile = width < 700;
const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const port = 9300 + Math.floor(Math.random() * 500);
const profile = path.join(outDir, `profile-${port}`);
fs.mkdirSync(outDir, { recursive: true });

const browser = spawn(EDGE, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

let wsUrl;
for (let i = 0; i < 50 && !wsUrl; i++) {
  await sleep(200);
  try {
    const list = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
    wsUrl = list.find((t) => t.type === 'page')?.webSocketDebuggerUrl;
  } catch {}
}
if (!wsUrl) throw new Error('no CDP endpoint');

const ws = new WebSocket(wsUrl);
await new Promise((r) => ws.addEventListener('open', r));
let id = 0;
const pending = new Map();
ws.addEventListener('message', (ev) => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pending.has(msg.id)) {
    pending.get(msg.id)(msg);
    pending.delete(msg.id);
  }
});
const send = (method, params = {}) =>
  new Promise((resolve) => {
    const n = ++id;
    pending.set(n, resolve);
    ws.send(JSON.stringify({ id: n, method, params }));
  });

await send('Page.enable');
await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile });
for (const p of paths) {
  await send('Page.navigate', { url: `http://127.0.0.1:4399${p}` });
  await sleep(1700);
  const { result } = await send('Page.getLayoutMetrics');
  const h = Math.ceil(result.cssContentSize.height);
  const shot = await send('Page.captureScreenshot', {
    format: 'png',
    captureBeyondViewport: true,
    clip: { x: 0, y: 0, width, height: Math.min(h, 9000), scale: 1 },
  });
  const name = `${size}${p.replace(/\//g, '_') || '_root'}.png`;
  fs.writeFileSync(path.join(outDir, name), Buffer.from(shot.result.data, 'base64'));
  const overflow = await send('Runtime.evaluate', { expression: `document.documentElement.scrollWidth - ${width}`, returnByValue: true });
  console.log(name, 'height', h, 'horizontal overflow px:', overflow.result.result.value);
}
ws.close();
browser.kill();
