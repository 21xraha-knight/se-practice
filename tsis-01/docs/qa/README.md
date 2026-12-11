# QA checks run with Claude Code

Automated checks that Claude Code (Claude Opus 5.5) ran on 11 December 2026 against a local
production build. They are evidence of what was observed, not the author's own test verdicts
(report §7.2 is for those).

| File | What it checks |
| --- | --- |
| `dist-static-check.py` | Built HTML: one `<h1>`, title, description, internal links, `lang`, same-page language links, GitHub `rel`, no removed claims or private data, no `<img>` without `alt`, no cookies or `localStorage` |
| `cdp-shot.mjs` | Full-page screenshots in headless Microsoft Edge and horizontal overflow at a given width |
| `cdp-menu-test.mjs` | Mobile menu: open, Escape, focus return, reset on resize; navigation without JavaScript |
| `cdp-rotator.mjs` | Boarding-pass facts: how many are visible at once, every 100 ms; reduced-motion mode |
| `2026-12-11-final-run.log` | Output of the run (51 page views, menu tests, rotator, static check) |

How they were run (Windows, Node 24, Python 3, Microsoft Edge; no extra packages):

```text
cd tsis-01/site && npm run build
cd dist && python -m http.server 4399 --bind 127.0.0.1      # in a second terminal
node cdp-shot.mjs <outDir> 360x780 / /404.html /kk/ /kk/education/ ...   # also 768x1024, 1440x900
node cdp-menu-test.mjs <outDir>
node cdp-rotator.mjs <outDir> 12 0 1440x900:/en/ 768x1024:/ru/ 360x780:/kk/
node cdp-rotator.mjs <outDir> 2 1 360x780:/ru/
cd tsis-01/site/dist && python ../../docs/qa/dist-static-check.py
```

Limits: one browser engine only (Chromium-based Edge, headless); the site was served locally,
not from the hosting; no Lighthouse, W3C validator or axe run; no test with another person.
