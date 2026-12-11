// Tests against the PUBLIC site in headless Microsoft Edge (CDP). Prints a JSON result per test
// and writes the evidence screenshots. Usage: node live-tests.mjs <baseUrl> <evidenceDir> <profileDir>
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const [base, evidenceDir, profileDir] = process.argv.slice(2);
fs.mkdirSync(evidenceDir, { recursive: true });
const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const port = 9600 + Math.floor(Math.random() * 300);
const browser = spawn(EDGE, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${path.join(profileDir, 'p' + port)}`, '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let wsUrl;
for (let i = 0; i < 60 && !wsUrl; i++) {
  await sleep(200);
  try { wsUrl = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find((t) => t.type === 'page')?.webSocketDebuggerUrl; } catch {}
}
const ws = new WebSocket(wsUrl);
await new Promise((r) => ws.addEventListener('open', r));
let id = 0; const pending = new Map();
ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } });
const send = (method, params = {}) => new Promise((res) => { const n = ++id; pending.set(n, res); ws.send(JSON.stringify({ id: n, method, params })); });
const ev = async (expr) => { const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true }); return r.result.result.value; };
const viewport = (w, h) => send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 700 });
const go = async (p, wait = 2500) => { await send('Page.navigate', { url: base + p }); await sleep(wait); };
const shot = async (file) => {
  const r = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(evidenceDir, file), Buffer.from(r.result.data, 'base64'));
};
const out = {};
await send('Page.enable'); await send('Network.enable');

const pages = []; for (const l of ['kk', 'ru', 'en']) for (const p of ['', 'education/', 'projects/', 'contact/', 'privacy/']) pages.push(`/${l}/${p}`);

// ---- evidence screenshots (viewport captures of the public URL)
await viewport(1440, 900); await go('/en/', 3500); await shot('launch-desktop.png');
for (const l of ['kk', 'ru', 'en']) { await go(`/${l}/`, 3500); await shot(`lang-${l}.png`); }
await viewport(390, 844); await go('/en/', 3500); await shot('launch-mobile.png');

// ---- per-page facts at three widths
const facts = {}; const overflow = {};
for (const [w, h] of [[360, 780], [768, 1024], [1440, 900]]) {
  await viewport(w, h);
  for (const p of ['/', ...pages, '/404-does-not-exist/']) {
    await go(p, 1500);
    const f = await ev(`({lang: document.documentElement.lang, h1: document.querySelectorAll('h1').length, title: document.title, forms: document.querySelectorAll('form,input,textarea,select').length, noAlt: [...document.images].filter(i => !i.hasAttribute('alt')).length, cookie: document.cookie, charset: document.characterSet, over: document.documentElement.scrollWidth - ${w}, path: location.pathname, httpsOk: location.protocol === 'https:'})`);
    overflow[`${w} ${p}`] = f.over;
    if (w === 1440) facts[p] = f;
  }
}
out.overflow = { views: Object.keys(overflow).length, nonzero: Object.entries(overflow).filter(([, v]) => v > 0) };
out.facts = facts;

// ---- T: navigation and language switching by real clicks (desktop)
await viewport(1440, 900);
const nav = [];
await go('/en/', 2500);
for (const label of ['Education', 'Projects', 'Contact', 'Privacy', 'Home']) {
  await ev(`[...document.querySelectorAll('.main-nav a')].find(a => a.textContent.trim() === ${JSON.stringify(label)}).click()`);
  await sleep(1800);
  nav.push(await ev(`location.pathname + ' | h1=' + document.querySelector('h1').textContent.trim().replace(/\\s+/g,' ').slice(0,40)`));
}
out.navClicks = nav;
const sw = [];
await go('/ru/projects/', 2500);
await ev(`[...document.querySelectorAll('.lang-switch a')].find(a => a.getAttribute('hreflang') === 'kk').click()`); await sleep(1800);
sw.push(await ev(`location.pathname + ' lang=' + document.documentElement.lang`));
await ev(`[...document.querySelectorAll('.lang-switch a')].find(a => a.getAttribute('hreflang') === 'en').click()`); await sleep(1800);
sw.push(await ev(`location.pathname + ' lang=' + document.documentElement.lang`));
await go('/en/privacy/', 2500);
await ev(`[...document.querySelectorAll('.site-footer a[hreflang="ru"]')][0].click()`); await sleep(1800);
sw.push(await ev(`location.pathname + ' lang=' + document.documentElement.lang`));
out.langClicks = sw;
// language links of every language page point to the same page
const swAll = [];
for (const p of pages) {
  await go(p, 900);
  const bad = await ev(`(() => { const m = location.pathname.match(/^\\/(kk|ru|en)\\/(.*)$/); return [...document.querySelectorAll('a[hreflang]')].filter(a => a.pathname !== '/' + a.getAttribute('hreflang') + '/' + m[2]).map(a => a.pathname); })()`);
  if (bad.length) swAll.push([p, bad]);
}
out.langLinksWrong = swAll;
// root language choice
await go('/', 2500);
out.root = await ev(`({links: [...document.querySelectorAll('main a')].map(a => a.pathname)})`);

// ---- links on Projects (all languages)
out.projectLinks = {};
for (const l of ['kk', 'ru', 'en']) {
  await go(`/${l}/projects/`, 1500);
  out.projectLinks[l] = await ev(`[...document.querySelectorAll('a.site-link')].map(a => ({href: a.href, target: a.target, rel: a.rel}))`);
}
await go('/en/contact/', 1500);
out.contactLink = await ev(`[...document.querySelectorAll('main a[href^="https://github.com"]')].map(a => ({href: a.href, target: a.target, rel: a.rel}))`);

// ---- assets: every resource the page loaded must be OK (fetch each same-origin resource)
out.assets = {};
for (const p of ['/', '/kk/', '/ru/projects/', '/en/privacy/', '/404-does-not-exist/']) {
  await go(p, 2500);
  out.assets[p] = await ev(`(async () => { const urls = performance.getEntriesByType('resource').map(r => r.name).filter(u => u.startsWith(location.origin)); const bad = []; for (const u of urls) { try { const r = await fetch(u); if (!r.ok) bad.push(u + ' ' + r.status); } catch (e) { bad.push(u + ' ' + e.message); } } const fonts = [...document.fonts].filter(f => f.status === 'loaded').map(f => f.family); return {requests: urls.length, bad, fontsLoaded: [...new Set(fonts)]}; })()`);
}

// ---- mobile menu, Escape, skip link (live)
await viewport(390, 844); await go('/ru/education/', 2500);
const menu = {};
menu.closedAtLoad = await ev(`getComputedStyle(document.getElementById('mobile-panel')).display`);
await ev(`document.querySelector('[data-menu-toggle]').click()`); await sleep(300);
menu.open = await ev(`getComputedStyle(document.getElementById('mobile-panel')).display + ' expanded=' + document.querySelector('[data-menu-toggle]').getAttribute('aria-expanded')`);
await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 }); await sleep(300);
menu.afterEscape = await ev(`getComputedStyle(document.getElementById('mobile-panel')).display + ' focusOnButton=' + document.activeElement.hasAttribute('data-menu-toggle')`);
out.menu = menu;
await viewport(1440, 900); await go('/en/', 2500);
await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 }); await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 }); await sleep(300);
out.firstTab = await ev(`({cls: document.activeElement.className, text: document.activeElement.textContent.trim(), left: Math.round(document.activeElement.getBoundingClientRect().left)})`);

// ---- error handling and redirect
await go('/en/does-not-exist/', 2500);
out.notFound = await ev(`({title: document.title, h1: document.querySelector('h1')?.textContent.trim(), langBlocks: [...document.querySelectorAll('li[lang]')].map(l => l.lang), body: document.body.innerText.slice(0, 80).replace(/\\s+/g, ' ')})`);
await go('/kk/about/', 2500);
out.aboutRedirect = await ev(`location.pathname`);
await go('/en/', 1500);
out.cookiesAfterLoad = await ev(`document.cookie`);
out.localStorage = await ev(`localStorage.length`);

console.log(JSON.stringify(out, null, 1));
ws.close(); browser.kill();
