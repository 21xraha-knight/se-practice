# SeatDesk (code-based version)

Reserve 1 to 4 seats for a fictional student event. Plain JavaScript (ES modules), no
dependencies, no build step. Needs Node 18+ for the tests and any modern browser for the page.

| Part | File |
| --- | --- |
| Input validation | `src/validate.js` |
| Core logic (the rules) | `src/logic.js` |
| User-facing output | `src/view.js` |
| Page wiring | `src/main.js`, `index.html` |

## Build and run

```text
cd sis-06/code
node --test test/*.test.mjs
node run-cases.mjs
python3 -m http.server 8080
# then open http://127.0.0.1:8080/index.html in a browser
```

There is nothing to install. The data lives in memory only: reloading the page resets all
seats. All events and IDs are fictional.
