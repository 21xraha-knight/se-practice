// Samples the boarding-pass fact rotator in a real (headless Edge) browser.
// For each viewport/language: every 100 ms for N seconds, counts facts that are
// visible inside the rotator box at the same time and checks text overflow.
// Usage: node cdp-rotator.mjs <outDir> <seconds> <reduce:0|1> <W>x<H>:<path> ...
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const [outDir, secondsArg, reduceArg, ...targets] = process.argv.slice(2);
const seconds = Number(secondsArg);
const reduce = reduceArg === '1';
fs.mkdirSync(outDir, { recursive: true });
const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const port = 9400 + Math.floor(Math.random() * 400);
const browser = spawn(EDGE, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${path.join(outDir, 'p' + port)}`, '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let wsUrl;
for (let i = 0; i < 50 && !wsUrl; i++) {
  await sleep(200);
  try { wsUrl = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find((t) => t.type === 'page')?.webSocketDebuggerUrl; } catch {}
}
const ws = new WebSocket(wsUrl);
await new Promise((r) => ws.addEventListener('open', r));
let id = 0; const pending = new Map();
ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } });
const send = (method, params = {}) => new Promise((res) => { const n = ++id; pending.set(n, res); ws.send(JSON.stringify({ id: n, method, params })); });
const ev = async (expr) => (await send('Runtime.evaluate', { expression: expr, returnByValue: true })).result.result.value;

// Visible = opacity > 0.05 AND its box intersects the rotator's (clipped) box by > 4px.
const PROBE = `(() => {
  const box = document.querySelector('.rotator').getBoundingClientRect();
  const items = [...document.querySelectorAll('.rotator-item')];
  const vis = items.map((el, i) => {
    const r = el.getBoundingClientRect();
    const op = parseFloat(getComputedStyle(el).opacity);
    const inter = Math.min(r.bottom, box.bottom) - Math.max(r.top, box.top);
    return { i, op: +op.toFixed(2), inter: Math.round(inter), text: el.textContent.trim() };
  }).filter((v) => v.op > 0.05 && v.inter > 4);
  const overflow = items.some((el) => el.scrollHeight > el.clientHeight + 1) || document.querySelector('.rotator').scrollHeight > Math.ceil(box.height) + 1;
  return { n: vis.length, vis, overflow, boxH: Math.round(box.height) };
})()`;

await send('Page.enable');
if (reduce) await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
const summary = [];
for (const target of targets) {
  const [size, p] = target.split(':');
  const [width, height] = size.split('x').map(Number);
  await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width < 700 });
  await send('Page.navigate', { url: `http://127.0.0.1:4399${p}` });
  await sleep(150);
  const t0 = Date.now();
  let maxN = 0, samples = 0, overflowSeen = false, worst = null;
  const sequence = [];
  const shotsAt = reduce ? [800] : [300, 1700, 3200, 3600, 5000, 10800, 24000];
  let shotIdx = 0;
  while (Date.now() - t0 < seconds * 1000) {
    const r = await ev(PROBE);
    samples++;
    if (r.n > maxN) { maxN = r.n; worst = { t: Date.now() - t0, ...r }; }
    if (r.overflow) overflowSeen = true;
    const label = r.vis.map((v) => v.i).join('+') || '-';
    if (sequence.at(-1)?.label !== label) sequence.push({ t: Date.now() - t0, label });
    if (shotIdx < shotsAt.length && Date.now() - t0 >= shotsAt[shotIdx]) {
      // Screenshot the boarding pass only.
      const rect = await ev(`(() => { const r = document.querySelector('.pass').getBoundingClientRect(); return { x: r.x + scrollX, y: r.y + scrollY, w: r.width, h: r.height }; })()`);
      const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: rect.x, y: rect.y, width: rect.w, height: rect.h, scale: 1 } });
      fs.writeFileSync(path.join(outDir, `${size}${p.replace(/\//g, '_')}${reduce ? 'reduce' : ''}_t${shotsAt[shotIdx]}.png`), Buffer.from(shot.result.data, 'base64'));
      shotIdx++;
    }
    await sleep(100);
  }
  const line = `${size} ${p} reduce=${reduce}: samples=${samples} max-visible-at-once=${maxN} overflow=${overflowSeen} rotatorHeight=${worst?.boxH}`;
  summary.push(line);
  console.log(line);
  console.log('  visible sequence (ms: item index):', sequence.slice(0, 14).map((s) => `${s.t}:${s.label}`).join('  '));
  if (maxN > 1) console.log('  worst sample:', JSON.stringify(worst));
}
ws.close(); browser.kill();
