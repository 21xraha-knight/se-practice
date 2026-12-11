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

await send('Page.enable'); await viewport(1440, 900);
const res = {};
for (const p of ['/en/education/', '/en/projects/', '/en/privacy/']) { await go(p, 3000); res[p] = await ev('document.body.innerText'); }
const edu = res['/en/education/'], prj = res['/en/projects/'], prv = res['/en/privacy/'];
console.log(JSON.stringify({
  ac02: ['KBTU', 'Information Systems', 'Third year'].every(x => edu.includes(x)),
  ac02_grades_text: /GPA|transcript/i.test(edu),
  ac03_names: ['Orken', 'Teremok', 'Superbaby', 'SiteUp Studio'].filter(n => prj.includes(n)),
  ac03_role_note: prj.includes('role and contribution in them are not described'),
  ac03_role_claim: /Design and development/.test(prj),
  ac06_published: prv.includes('Information shown on this site'),
  ac06_not_published: ['student ID', 'phone number', 'home address', 'grades'].every(x => prv.includes(x)),
  ac06_no_accounts: prv.includes('no user accounts, no forms'),
}, null, 1));
ws.close(); browser.kill();
