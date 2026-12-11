// Interaction tests for the mobile menu and the no-JavaScript fallback, via CDP.
import { spawn } from 'node:child_process';
import path from 'node:path';

const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const port = 9900 + Math.floor(Math.random() * 90);
const profile = path.join(process.argv[2], `profile-${port}`);
const browser = spawn(EDGE, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let wsUrl;
for (let i = 0; i < 50 && !wsUrl; i++) {
  await sleep(200);
  try { wsUrl = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find((t) => t.type === 'page')?.webSocketDebuggerUrl; } catch {}
}
const ws = new WebSocket(wsUrl);
await new Promise((r) => ws.addEventListener('open', r));
let id = 0; const pending = new Map();
ws.addEventListener('message', (ev) => { const m = JSON.parse(ev.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } });
const send = (method, params = {}) => new Promise((res) => { const n = ++id; pending.set(n, res); ws.send(JSON.stringify({ id: n, method, params })); });
const ev = async (expr) => (await send('Runtime.evaluate', { expression: expr, returnByValue: true })).result.result.value;
const state = () => ev(`({expanded: document.querySelector('[data-menu-toggle]').getAttribute('aria-expanded'), panel: getComputedStyle(document.getElementById('mobile-panel')).display, toggle: getComputedStyle(document.querySelector('[data-menu-toggle]')).display})`);
const results = [];
const check = (name, ok, detail) => { results.push(`${ok ? 'PASS' : 'FAIL'}  ${name}  ${JSON.stringify(detail)}`); };

await send('Page.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
await send('Page.navigate', { url: 'http://127.0.0.1:4399/ru/education/' }); await sleep(1500);
let s = await state();
check('mobile, JS on: menu closed at load', s.expanded === 'false' && s.panel === 'none' && s.toggle !== 'none', s);
await ev(`document.querySelector('[data-menu-toggle]').click()`); await sleep(200);
s = await state();
check('click opens the panel', s.expanded === 'true' && s.panel === 'block', s);
const labels = await ev(`[...document.querySelectorAll('#mobile-panel li a')].map(a => a.textContent.trim().replace(/\\s+/g,' '))`);
check('panel lists the five pages', labels.length === 5, labels);
await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
await sleep(200);
s = await state();
const focused = await ev(`document.activeElement.hasAttribute('data-menu-toggle')`);
check('Escape closes and returns focus to the button', s.expanded === 'false' && s.panel === 'none' && focused, { ...s, focused });
await ev(`document.querySelector('[data-menu-toggle]').click()`); await sleep(150);
await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false }); await sleep(300);
s = await state();
check('resize to desktop resets the menu', s.expanded === 'false' && s.panel === 'none' && s.toggle === 'none', s);
const desktopNav = await ev(`getComputedStyle(document.querySelector('.main-nav')).display`);
check('desktop shows the main navigation', desktopNav !== 'none', desktopNav);
const name = await ev(`document.querySelector('.lang-switch a').textContent.replace(/\\s+/g,' ').trim()`);
check('language link accessible name contains visible "KK"', name.startsWith('KK'), name);

// No JavaScript: the menu list must be visible, the toggle hidden.
await send('Emulation.setScriptExecutionDisabled', { value: true });
await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
await send('Page.navigate', { url: 'http://127.0.0.1:4399/kk/projects/' }); await sleep(1500);
s = await ev(`({panel: getComputedStyle(document.getElementById('mobile-panel')).display, toggle: getComputedStyle(document.querySelector('[data-menu-toggle]')).display, jsClass: document.documentElement.classList.contains('js'), stamp: document.querySelector('.stamp-text')?.textContent.trim()})`);
check('mobile, JS off: list visible, toggle hidden, labels plain', s.panel === 'block' && s.toggle === 'none' && !s.jsClass, s);

console.log(results.join('\n'));
ws.close(); browser.kill();
