# AGENTS.md — instructions for a coding agent working in this repository

Read this before you change anything here. Everything below is about the project in this folder.

## Purpose

A single-page availability checker for one fictional room, Room A-101. The user supplies a start
time, a duration in minutes, the current time and whether the room is blocked; the app answers
Available or Unavailable with one of six reason codes and a sentence. It is a **read-only checker**:
it books nothing, stores nothing and sends nothing anywhere. All data is fictional.

## Architecture

| File | Responsibility |
| --- | --- |
| `src/availability/types.ts` | the six reason codes and the request / decision / result types |
| `src/availability/validation.ts` | parsing `"HH:MM"` and rule 1 (is the request usable at all) |
| `src/availability/availability.ts` | **the decision**: the six rules in order, the frozen bookings B1 and B2, `checkAvailability`, `overlaps` |
| `src/availability/messages.ts` | one sentence per reason code; it reads a decision and never makes one |
| `src/components/AvailabilityChecker.tsx` | the form and the result card (no rule may live here) |
| `src/booking.ts` | the older start-and-end checker, `canBook` / `availabilityReason`, kept because 28 tests depend on it |
| `src/explain.ts` | the optional explanation feature: a mock adapter, a timeout and a deterministic fallback |
| `src/App.tsx` | puts both checkers on the page |

The rule layer is pure: no clock, no network, no mutation of its inputs. Keep it that way.

## Setup

```bash
node --version    # 18 or newer
npm install
```

## Safe commands

Every one of these exists and is expected to work from a clean clone:

```bash
npm install        # install dependencies from package-lock.json
npm test           # vitest run - the whole suite, 82 tests, must be green
npx vitest run     # the same thing
npm run build      # tsc && vite build - the type check and the production build
npx tsc --noEmit   # the type check on its own
npm run dev        # the dev server on http://localhost:5173
npm run preview    # serve the built dist/
```

There is **no `npm run lint`**: the project has no ESLint configuration. Do not invent one in
passing; if linting is wanted, propose it as its own change.

## Coding conventions

- TypeScript, strict mode. No `any`, no `@ts-ignore`; if the types fight you, say so.
- Keep the three layers apart: **validation → rules → presentation**. A rule belongs in
  `availability.ts`, a sentence in `messages.ts`, and nothing that decides belongs in a component.
- The rules stay pure: no `Date.now()`, no `fetch`, no module-level state. `now` is always an input.
- Never mutate `bookings` or any request object. The bookings are frozen on purpose.
- The six reason codes are a closed set. Adding a seventh means updating `REASON_CODES` and every
  `switch`, and the `never` guard in `messages.ts` will tell you where.
- Two-space indentation, single quotes, semicolons: match the file you are in.

## Test expectations

- `npm test` must be green **before** you call a change done: 82 tests today, and the count may only
  go up.
- A behaviour change needs a test. A bug fix needs a test that **fails before the fix**; paste that
  failing run in the change description.
- Never delete, skip (`.skip`), focus (`.only`) or weaken an existing test to make a change pass. If
  a test is wrong, say why in words and wait for a human.
- `npx tsc --noEmit` must be clean as well; `npm run build` runs it for you.

## Forbidden actions

- **Never commit secrets.** No API key, token, password or `.env` file, in any form, in any file,
  including test fixtures and screenshots. There is no key in this project and there must not be
  one: a real model would live behind a server, never in `src/`.
- **Never deploy to production.** Do not publish, release, push to a hosting provider or run any
  deploy script. Building into `dist/` locally is fine.
- **Never run destructive commands.** No `rm -rf`, no `git push --force`, no `git reset --hard` on
  someone else's work, no rewriting history, no dropping or renaming files outside the change you
  were asked for.
- **Never change dependencies without review.** Do not add, remove or upgrade a package, and do not
  edit `package.json` or `package-lock.json`, unless a human asked for exactly that change in this
  task. `npm audit fix --force` is forbidden: it would move Vitest outside its pinned range.

## Review gate

Every change reaches `main` through a pull request that a human reads and approves. An agent may
open the pull request, but may not approve or merge its own work, and may not push to `main`.
