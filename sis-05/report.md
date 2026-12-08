# SIS #05 — Report

**Name:** Baimbetov Rakhat
**Group:** Monday 16:00 - 19:00
**Date:** 8 December 2026

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup and the project

| | |
| --- | --- |
| Project (name, and what it does in one line) | Smart Campus Room Availability Checker: a one-page checker that answers Available or Unavailable, with a reason code and a sentence, for one fictional room |
| Language and stack | TypeScript, React 18, Vite 5, Vitest 3.2.4, Node v22.23.5 |
| Where it comes from (my own / Smart Campus / other: say what) | my own Smart Campus project, the state it had at the end of Week 12, copied in unchanged; everything written in this report is new work for SIS 05 |
| Baseline commit — the project brought in unchanged (§3 of the README) | bb7729c |
| Assistant (tool) | Claude Code: one read-only session for the risk review, and this session for the rest |
| Exact model (with its version, or `not displayed`) | claude-sonnet-5-5 (Claude Sonnet 5.5) for the read-only review; claude-opus-5 (Claude Opus 5) for the writing and the changes |
| Where I ran the commands (my computer / Codespace / Bolt terminal / …) | a cloud Linux container, not my own computer |

---

## 2. Task 1 — baseline and context

### 2.1 Repository map

Real paths in `project/`.

| Part | Where (paths) and what it does |
| --- | --- |
| Entry points | `project/index.html` loads `src/main.tsx`, which renders `src/App.tsx`; `App.tsx` puts two checkers on one page |
| Modules | `src/availability/validation.ts` (parsing and rule 1), `src/availability/availability.ts` (the six rules, the fixed bookings), `src/availability/messages.ts` (one sentence per code), `src/availability/types.ts` (the codes and types), `src/components/AvailabilityChecker.tsx` (the form and the result card), `src/booking.ts` (the older minute-based `canBook`), `src/explain.ts` (the optional mock-model explanation with its timeout and fallback) |
| Dependencies (and where they are declared) | `project/package.json`: react and react-dom 18.3 as dependencies; @types/react, @types/react-dom, @vitejs/plugin-react, typescript 5.5, vite 5.4 and vitest pinned to 3.2.4 as devDependencies. Exact versions are in `project/package-lock.json`. No other third-party code. |
| Tests | `src/booking.test.ts` (28), `src/explain.test.ts` (19), `src/availability/availability.test.ts` (35 at the baseline). All Vitest, all pure: no DOM, no network, no clock. |
| Build / run scripts | `package.json` scripts: `dev` (vite), `build` (`tsc && vite build`), `preview`, `test` (`vitest run`). There is no `lint` script and no CI configuration anywhere. |

### 2.2 Commands

At least three. **Kind:** `test`, `lint`, `type`, `build` or `run`. **Exists:** `yes` / `no`.
**Result:** `pass`, `fail`, `missing` or `not run` (say why in the note).

| Command | Kind | Exists | Result | Note |
| --- | --- | --- | --- | --- |
| `npm test` (`vitest run`) | tests | yes | pass | 82 tests in 3 files, 0 failed (§2.3) |
| `npx tsc --noEmit` | type check | yes | pass | no output, exit 0; it is also the first half of `npm run build` |
| `npm run build` | build | yes | pass | `tsc && vite build`, built in 591 ms, `dist/assets/index-DDXl7NOu.js` 159.41 kB |
| `npm run lint` | lint | no | missing | the project has no lint script and no ESLint configuration; npm answers "Missing script: lint" |
| `npm audit` | dependency scan | yes | fail | 5 vulnerabilities (2 moderate, 1 high, 2 critical), all through `tinypool` under Vitest; `npm audit --omit=dev` reports 0 |
| `npm run dev` | run | yes | pass | Vite serves the page; I used it for the checks in §5.2 |

### 2.3 Baseline output

The **real** output of the baseline test run (or of running the program, if there were no tests):

```text

 Test Files  3 passed (3)
      Tests  82 passed (82)
   Start at  14:03:32
   Duration  688ms (transform 119ms, setup 0ms, collect 168ms, tests 75ms, environment 0ms, prepare 127ms)
```

### 2.4 Weaknesses and missing checks

At least three. **Evidence:** a file and line, or a command and its output. **Kind:** `fact` (you saw
it) or `assumption` (not yet shown).

| # | Weakness or missing check | Evidence | Kind |
| --- | --- | --- | --- |
| 1 | The same room is checked by two different rule implementations with two different booking lists, so the page can give two answers at once | `src/App.tsx` held `ROOMS` with only `{start:600,end:660}` while `src/availability/availability.ts` holds B1 **and** B2; I ran `canBook({start:855,end:885,now:540,blocked:false,bookings:[{start:600,end:660}]})` → `true`, and `checkAvailability` for the same 14:15-14:45 → `overlap` | fact |
| 2 | No lint and no formatter: the conventions in `AGENTS.md` are not machine-checked | `npm run lint` → "Missing script: lint"; `ls project` shows no `.eslintrc*` or `eslint.config.*`; `tsconfig.json` has `strict` but not `noUnusedLocals` or `noUncheckedIndexedAccess` | fact |
| 3 | No CI: nothing runs the tests or the type check on a push, so every gate in `AGENTS.md` depends on a human remembering | there is no `.github/` directory in the repository and no workflow file (`ls -a` of the repository root) | fact |
| 4 | A stored booking may not end at "24:00", although a request may: `parseTime` rejects hour 24 and the same function parses the bookings | `src/availability/validation.ts`; with a booking `{start:'23:00',end:'24:00'}`, `checkAvailability('11:30', 60)` returned `invalid_time` instead of `available` | fact |
| 5 | No test touches the React layer, so "no rule may live in a component" is unenforced | no test file imports `App` or `AvailabilityChecker`; `vite.config.ts` has no `test` block and jsdom is not installed | fact |
| 6 | The duration field accepts anything `Number()` accepts, so `1e2` becomes 100 minutes and `0x3C` becomes 60 | `src/components/AvailabilityChecker.tsx` uses `Number(trimmed)`; I ran `Number('1e2')` → 100 and `Number('0x3C')` → 60, and the page answered "available 11:30-13:10" for `1e2` | fact |
| 7 | The explanation validator would accept an invented person or duration once a real model replaces the mock | `src/explain.ts` checks polarity, length, sentences and clock tokens only; nothing compares the text with `reasonCode`. I did not wire a real model, so this is reasoning about the code, not an observation | assumption |

### 2.5 Acceptance criteria

Three to five things that must still be true after every change, and how you check each one.

| ID | Must remain true | How I check it (a test, a command, a step) |
| --- | --- | --- |
| AC1 | The six reason codes and the order of the rules stay exactly as the contract says: invalid_time, past_time, too_long, room_blocked, overlap, available | `npm test`: the precedence tests in `src/availability/availability.test.ts` and the 28 tests of `src/booking.test.ts` |
| AC2 | Both checkers on the page answer the same way about Room A-101 | `npm test`: `src/rooms.test.ts`, which compares `canBook` and `checkAvailability` on the same request |
| AC3 | A check never changes the bookings | `npm test`: the purity tests (`does not mutate the request or the booking list`) and the frozen `FIXED_BOOKINGS` |
| AC4 | The whole suite is green and the type check is clean before any change is called done | `npm test` (86 tests after Task 7) and `npx tsc --noEmit` |
| AC5 | No key, token or `.env` reaches the repository, and no provider SDK or URL appears under `project/src/` | `grep -rnE "VITE_[A-Z_]*(KEY|TOKEN|SECRET)\|api\\.openai\\.com\|sk-" project/src` finds nothing; `python tests/check_sis.py` check P2 |

---

## 3. Task 2 — agent instructions

### 3.1 The file and how the assistant reads it

| | |
| --- | --- |
| File (`project/AGENTS.md` or `project/CLAUDE.md`) | `project/AGENTS.md` |
| Created or improved? | created: the project had no agent instructions at the baseline commit |
| Does the assistant load it by itself? (`yes` / `no, I pasted it` / `not sure, I pasted it`) | not sure, I pasted it: the file sits in `sis-05/project/`, not at the repository root, so I named it in the review prompt and told the reviewer to read it, rather than assuming the tool would find it (this is risk R11 in §6.1) |

### 3.2 What it covers

Where each topic is in the file (the heading, or the line).

| Topic | Where in the file |
| --- | --- |
| Purpose | heading "Purpose": what the app answers, and that it books and stores nothing |
| Architecture | heading "Architecture": a table of every file and its responsibility, and the rule that the rule layer stays pure |
| Setup | heading "Setup": the Node version and `npm install` |
| Safe commands | heading "Safe commands": `npm install`, `npm test`, `npx vitest run`, `npm run build`, `npx tsc --noEmit`, `npm run dev`, `npm run preview`, and the explicit note that there is **no** `npm run lint` |
| Coding conventions | heading "Coding conventions": strict TypeScript, the three layers, pure rules, no mutation of the bookings, the closed set of six codes |
| Test expectations | heading "Test expectations": green before done, a failing test first for a bug fix, never skip, focus or weaken a test, `tsc` clean |
| Forbidden actions | heading "Forbidden actions": never commit secrets, never deploy to production, never run destructive commands, never change dependencies without review (including `npm audit fix --force`); plus a "Review gate" heading: an agent may not approve or merge its own work |

---

## 4. Task 3 — a focused pattern decision

### 4.1 The maintainability problem

<!-- One problem: the file and lines, and why it makes the code harder to change. Write below this line -->

The same five rules are written twice. `src/booking.ts` had its own `availabilityReason` over
minutes after midnight (the range check, `start > now`, `end - start > 120`, `blocked`, and a loop
with `start < b.end && end > b.start`), and `src/availability/availability.ts` has
`checkAvailability` over `"HH:MM"` and a duration with exactly the same five rules in the same
order. The constants exist twice as well: `MAX_BOOKING_MINUTES` and `MINUTES_IN_DAY` in
`booking.ts`, `MAX_DURATION_MINUTES` and `MINUTES_IN_DAY` in `availability/validation.ts`, and two
separate `REASON_CODES` arrays in different orders.

It makes the code harder to change because every rule change is two edits in two shapes, and
nothing fails if you only make one: the 28 tests of `booking.test.ts` cover the old copy and the
35 tests of `availability.test.ts` cover the new one, so each copy keeps its own tests green while
the two drift apart. The reviewer's R2 says the same thing, and R1 is what that drift already
produced in the data.

### 4.2 The pattern I evaluated

<!-- Strategy, Adapter, or another you can name; what it would change for this problem. Write below this line -->

**Adapter.** The two sides are not two interchangeable behaviours, which is what Strategy is for:
they are *one* behaviour behind *two* interfaces, a minute-based one and a string-and-duration one.
That is the shape Adapter is meant for. An adapter converts a minute request into the current
contract's request, lets the one rule module decide, and hands the reason code back, so
`too_long`, `room_blocked` and `overlap` exist in one place.

Strategy would have been the wrong tool here: there is no second strategy to choose between, and
introducing one would add an interface, a registry and indirection for a single implementation.

### 4.3 My decision, before and after

**Decision:** applied

<!-- Why, and the structure before and after (functions, modules, or a diagram in a code block). Write below this line -->

I applied it, in one focused refactoring: a new `src/availability/legacyAdapter.ts` with
`reasonForMinutes(request)`, and `availabilityReason` in `booking.ts` is now one line that calls
it. No test was touched and no rule was reworded.

```text
before
  App.tsx ─ canBook ─ availabilityReason ──► rules written here  (range, now, 120, blocked, overlap)
  AvailabilityChecker ─ checkAvailability ─► rules written again (rule 1, now, 120, blocked, overlap)

after
  App.tsx ─ canBook ─ availabilityReason ─► reasonForMinutes (adapter)
                                                  │  converts minutes to "HH:MM" + duration
                                                  ▼
  AvailabilityChecker ─────────────────────► checkAvailability  ◄── the only copy of rules 3, 4, 5
```

Two checks stay in the adapter, and I say so in its comment rather than hiding it: a request whose
times fall outside one day, and the `start > now` comparison, because the old interface allows a
negative `now` that no `"HH:MM"` string can express. They are rules 1 and 2 of the same order, so
the answer is unchanged — which the 28 tests prove. Where `now` is negative the adapter shifts the
whole request by the same number of minutes before delegating; a shift leaves the duration and
every overlap relation untouched, so rules 3, 4 and 5 answer identically.

### 4.4 The acceptance criteria still hold

The real output of the same checks, run after the decision:

```text
      Tests  82 passed (82)
   Start at  14:08:58
   Duration  643ms (transform 116ms, setup 0ms, collect 156ms, tests 71ms, environment 0ms, prepare 120ms)
```

---

## 5. Task 4 — read-only AI risk review

### 5.1 The review

How you made sure the assistant could not modify files, and what it was given:

<!-- Write below this line -->

It ran as a separate Claude Code session (claude-sonnet-5-5) with **read tools only**: it could read
files and search, and the prompt told it that it must not modify, create or delete anything and
must not run any command that writes. It was pointed at `sis-05/project` and asked to read the
README, `AGENTS.md`, `package.json`, `package-lock.json`, `tsconfig.json`, `vite.config.ts` and
every source and test file. I also gave it the results of the commands I had run myself (82 tests
passing, `tsc` clean, the build, the missing lint script, the `npm audit` numbers, no CI), because
it was not allowed to run them. After it finished, `git status` showed no change.

What you sent, exactly:

```text
You are a read-only risk reviewer for a small TypeScript project. You must not modify, create or
delete any file, and you must not run any command that writes anything (no installs, no formatters,
no git commands other than reading). Reading files and reading the repository is all you may do.

The project is at sis-05/project. Read at least: README.md, AGENTS.md, package.json,
package-lock.json (just the top), tsconfig.json, vite.config.ts, src/App.tsx, src/booking.ts,
src/booking.test.ts, src/explain.ts, src/explain.test.ts, src/availability/*.ts and
src/components/AvailabilityChecker.tsx.

Known facts you may rely on (I ran these myself, you may not run them):
- npm test -> 82 tests pass (3 files).
- npx tsc --noEmit -> no errors.
- npm run build -> succeeds.
- npm run lint -> the script does not exist.
- npm audit -> 5 vulnerabilities (2 moderate, 1 high, 2 critical), all through tinypool under
  Vitest; npm audit --omit=dev -> 0.
- There is no CI configuration anywhere in the repository and no GitHub Actions workflow.

Your task: propose the risks of letting an autonomous coding agent work in this repository, and the
risks of the code itself. Cover at least these five categories: correctness, maintainability,
security, dependency, agent operations. Propose at least eight candidate risks, each with: the
category, the exact file (and line or function) it is about or "missing: <the check that does not
exist>", the cause, the event that could happen, the consequence, how I could verify it myself (a
command or a file to open), and how likely you think it is.

Two hard rules for your answer:
1. Do not modify anything. You are read-only; after you finish, git status must show no change.
2. Do not invent test results. You have not run the tests and you must not claim any run, any
   output or any passing or failing test as something you observed. If you believe a test would
   fail, say that it is a hypothesis and give me the command to check it.
```

The answer, pasted unedited:

```text
  Read-only risk review of /home/claude/rp/sis-05/project

  I only read files. I ran no tests, builds or git commands that write. I observed nothing at run time. The facts you gave me (82 tests pass, tsc clean, build succeeds, no lint script, 5 audit findings via tinypool, no CI) are taken as given. Every other claim comes from reading the code. Where I say "hypothesis", I give a command or file you can use to check it. Line numbers refer to the files as I read them.

  I read: README.md, AGENTS.md, package.json, the top of package-lock.json, tsconfig.json, vite.config.ts, index.html, src/main.tsx, src/App.tsx, src/booking.ts, src/explain.ts, src/availability/*.ts (including the test), src/components/AvailabilityChecker.tsx, and the whole of src/booking.test.ts and src/explain.test.ts. I also read the repo root README, .gitignore and git log.

  Context from that reading:
  - The git root is /home/claude/rp, not the project folder.
  - .gitignore lists node_modules/, dist/ and .env.
  - grep finds no .skip, .only or .todo in src today.

  R1. Two implementations of the same rules, with different booking data (correctness)
  - Where: src/App.tsx line 10 (ROOMS, A-101 has only {600,660}) against src/availability/availability.ts (FIXED_BOOKINGS has B1 and B2). The rules are also duplicated in src/booking.ts availabilityReason and src/availability/availability.ts checkAvailability.
  - Cause: The page shows a Week 12 checker and a Week 11 checker for the same "Room A-101". They keep separate rule code and separate booking lists, and nothing ties them together.
  - Event: A user checks 14:15 for 30 minutes on both cards. I expect the legacy card to say Available, because it has no B2, and the new card to say overlap.
  - Consequence: The same room gets contradictory answers on one page. The mock explanation feature explains the legacy decision, not the new one.
  - Verify: Compare the two lines above. To check my expectation, run npm run dev and try 14:15 for 30 minutes on both cards, or call canBook({start:855,end:885,now:540,blocked:false,bookings:[{start:600,end:660}]}). This is a hypothesis from reading, not an observation.
  - Likelihood: High. It follows directly from the data in the files.

  R2. The rule duplication will drift when an agent changes one side (maintainability, agent operations)
  - Where: src/booking.ts and src/availability/types.ts / validation.ts define the reason codes, MAX_BOOKING_MINUTES (120) and MINUTES_IN_DAY twice. AGENTS.md says "adding a seventh code means updating REASON_CODES", but there are two REASON_CODES arrays, in different orders.
  - Cause: The legacy checker is "kept because 28 tests depend on it". explain.ts imports ReasonCode from the legacy booking.ts.
  - Event: An agent follows AGENTS.md literally, edits only availability/types.ts, and passes everything. The never guard in messages.ts only covers the new set.
  - Consequence: A silent divergence between the two code sets.
  - Verify: grep -rn "REASON_CODES\|MAX_BOOKING_MINUTES\|MAX_DURATION_MINUTES" src.
  - Likelihood: Medium to high on the next rule change.

  R3. A booking that ends at 24:00 would make every request invalid_time (correctness, latent)
  - Where: src/availability/validation.ts, parseTime (the pattern allows hours 00-23 only) used by validateRequest on each booking. The test at availability.test.ts asserts parseTime('24:00') is null.
  - Cause: A request may end at 24:00 (end_past_midnight allows 1440). A booking is parsed with the same function and may not.
  - Event: Someone adds a booking such as 23:00-24:00 to the data.
  - Consequence: validateRequest returns booking_not_a_time, so every check reports invalid_time. That is the wrong reason code for the user, and no booking can be added without this failing.
  - Verify: Call checkAvailability with a booking {id:'B3',label:'x',start:'23:00',end:'24:00'}. This is a hypothesis; check it with a one-off script, not a repo file.
  - Likelihood: Low today (the data is frozen and fictional). Medium once bookings become editable.

  R4. The duration field accepts values that are not plain whole minutes (correctness)
  - Where: src/components/AvailabilityChecker.tsx, Number(trimmed).
  - Cause: Number() accepts "1e2", "0x3C", "+60" and "60.0" as valid integers.
  - Event: A user types 1e2 or 0x3C.
  - Consequence: I expect it to be read as 100 or 60 minutes. The result card would then show a slot for a duration the user did not visibly type. The impact is small.
  - Verify: npm run dev, type 1e2 in Duration. Or read Number('1e2') in any JS console. There is no component test for this (see R7).
  - Likelihood: Low impact, high probability if anyone tries it.

  R5. The explanation validator checks polarity and clock times only (security / correctness)
  - Where: src/explain.ts validateExplanation, UNSAFE_TEXT, NEGATIVE_MARKERS and POSITIVE_MARKERS.
  - Cause: It checks length, sentence count, "available" versus "unavailable" words, clock tokens and a four-digit run. It does not check that the stated reason matches reasonCode, or that room names, people, or durations are absent. The injection filter is an English regex denylist, for example "ignore (all|any)? previous" and not "ignore the previous".
  - Event: A real adapter replaces the mock. The model returns "Room A-101 is unavailable because Prof. Smith booked it for 90 minutes."
  - Consequence: I expect this to pass every check and be shown as "model, checked against the rules". It names an invented person, an invented duration and a possibly wrong reason. React escapes the text, so XSS risk is low. The risk is misleading content, and only once a real model is wired in.
  - Verify: Hypothesis. Add a temporary test calling validateExplanation({explanation:'...'}, input) with that sentence and see whether .ok is true.
  - Likelihood: Low now (mock only). Medium to high after a real adapter.

  R6. The review gate and test-count rule exist only as prose (agent operations)
  - Where: missing: any CI, pre-commit hook, branch protection config, CODEOWNERS or required-check definition. AGENTS.md "Review gate" and "Test expectations" are the only controls.
  - Cause: The rules "never delete or skip a test", "the count may only go up" and "never edit package.json" depend on the agent complying.
  - Event: An agent weakens an assertion, adds trivial tests to keep the count at 82+, or edits package.json while it is busy fixing something else.
  - Consequence: Nothing automated catches it. Only a human reading the diff would.
  - Verify: ls -a /home/claude/rp/.github (I saw none). For branch protection, check the hosting provider settings; I cannot see them from files.
  - Likelihood: Medium. It is an unguarded failure, not a likely one.

  R7. Tests do not cover the React layer or the rule that components hold no logic (maintainability)
  - Where: missing: component and UI tests. vite.config.ts has no test block (no jsdom). A grep of the test files finds no import of AvailabilityChecker or App.
  - Cause: Tests cover only the pure modules.
  - Event: An agent puts logic into App.tsx (it already holds toMinutes, fmt and an error path) or breaks a handler.
  - Consequence: tsc and the 82 tests could still pass. AGENTS.md's "no rule may live here" is unenforced. There is also an existing smell: App.tsx sets an error for start >= end but does not return, so the result card and the error show together.
  - Verify: grep -rn "AvailabilityChecker\|from './App'" src/*.test.ts src/availability/*.test.ts. For the smell, npm run dev, set Start 12:00 and End 11:00, click Check.
  - Likelihood: Medium.

  R8. No lint or static rules, although AGENTS.md states conventions (maintainability / agent operations)
  - Where: missing: ESLint or formatter config. tsconfig.json has strict but not noUnusedLocals, noUncheckedIndexedAccess or noImplicitReturns.
  - Cause: "No any, single quotes, semicolons, two-space indentation" are not machine-checked. App.tsx already uses non-null assertions (ROOMS.find(...)!) and unchecked destructuring (const [h, m] = ...).
  - Event: An agent adds an any or inconsistent style; the build still succeeds.
  - Consequence: Convention drift, noisy diffs. grep shows no any or @ts-ignore in non-test source today, so this is preventive.
  - Verify: grep -rnE "\bany\b|@ts-ignore" src.
  - Likelihood: Medium over time.

  R9. npm install is listed as a "safe command" but can rewrite the lockfile (dependency / agent operations)
  - Where: AGENTS.md "Safe commands" (npm install) against its "Never edit package-lock.json" rule. package.json has no engines field and there is no .nvmrc.
  - Cause: npm install may update package-lock.json if it differs from the manifest or the npm version differs. npm ci would not.
  - Event: An agent runs npm install on another Node or npm version, and the lockfile changes in the diff.
  - Consequence: An unreviewed dependency or lockfile change, which the rules forbid.
  - Verify: After a fresh install, run git status and git diff --stat package-lock.json. Compare with npm ci.
  - Likelihood: Low to medium.

  R10. Dev-toolchain vulnerabilities and a tempting forced fix (dependency)
  - Where: package.json pins "vitest": "3.2.4" exactly; package-lock.json (tinypool 1.1.1).
  - Cause: The 5 audit findings are all through tinypool, and npm audit --omit=dev reports 0, per your facts. Vite is 5.4.21, an older major.
  - Event: An agent sees "5 vulnerabilities" and runs npm audit fix --force or bumps vitest. AGENTS.md forbids this, but nothing enforces it.
  - Consequence: A major toolchain jump that could change test behavior, or tests run under a vulnerable worker pool.
  - Verify: npm audit (read-only report), npm ls tinypool, npm view vitest version.
  - Likelihood: Exposure low. Chance of an agent trying the forced fix medium.

  R11. Documentation drift in the agent instructions (agent operations / maintainability)
  - Where: src/explain.ts says "No adapter in app/src/", but there is no app/ folder in the project. The AGENTS.md and README hard-code "82 tests" and "28" and "19" per file. AGENTS.md is in sis-05/project/, while the git root is /home/claude/rp.
  - Cause: Numbers and paths are written by hand in prose.
  - Event: A test is added or moved. An agent started from the repo root may not read sis-05/project/AGENTS.md, depending on the tool, which is a hypothesis.
  - Consequence: An agent may treat "82" as a hard limit, or never see the forbidden-actions list.
  - Verify: grep -rn "82\|app/src" README.md AGENTS.md src.
  - Likelihood: Medium.

  R12. Weak assertions in the new-checker tests (correctness / test quality)
  - Where: src/availability/availability.test.ts, expect(result.message).toContain('available').
  - Cause: An unavailable message also contains the substring "available" ("not available").
  - Event: A change makes the messages wrong (for example available code with a "not available" sentence).
  - Consequence: That assertion would not catch it. Only the isAvailable assertions beside it would.
  - Verify: Open the lines. I expect a mutation check to show the gap, but that is a hypothesis.
  - Likelihood: Medium. The consequence is limited by the neighboring assertions.

  Summary table
  R1 correctness, high, App.tsx / availability.ts
  R2 maintainability, med-high, booking.ts / availability/types.ts
  R3 correctness (latent), low-med, validation.ts parseTime
  R4 correctness, low impact, AvailabilityChecker.tsx
  R5 security, low now / med-high later, explain.ts validateExplanation
  R6 agent operations, medium, missing: CI, hooks, protection
  R7 maintainability, medium, missing: UI tests, App.tsx
  R8 maintainability, medium, missing: lint, stricter tsconfig.json
  R9 dependency, low-med, AGENTS.md / package.json
  R10 dependency, exposure low, package.json / lockfile
  R11 agent operations, medium, AGENTS.md / explain.ts
  R12 test quality, medium, availability.test.ts

  Not verified. No test, build or command was run by me. Everything marked "hypothesis" or "I expect" needs one of the commands above. I did not check hosting-side settings (branch protection, secrets), so R6 could be partly mitigated outside the repository.
```

### 5.2 The findings, investigated

At least **five**, across at least **three** categories: `correctness`, `maintainability`, `security`,
`dependency`, `agent operations`. **Label:** `confirmed`, `plausible` or `unsupported`.

| # | Finding (short) | Category | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | R1: two rule implementations with two different booking lists, so the page can answer twice about one room | correctness | I ran both checkers on 14:15 for 30 minutes in a scratch Vitest file: `canBook(...)` with the page's list returned `true`, `checkAvailability` with `FIXED_BOOKINGS` returned `overlap` | confirmed | the two answers above; it is the same room on the same page |
| 2 | R3: a stored booking that ends at "24:00" makes every request `invalid_time` | correctness | I called `checkAvailability('11:30', 60 min)` with a booking `{start:'23:00',end:'24:00'}` | confirmed | the reason code came back `invalid_time`, where `available` is correct: `parseTime` rejects hour 24 and the bookings are parsed with it |
| 3 | R6 and R8: the review gate, the test rules and the coding conventions exist only as prose; no CI, no hooks, no lint | agent operations | `ls -a` at the repository root (no `.github/`), `npm run lint` (missing script), and `ls project` (no ESLint config) | confirmed | nothing automated would catch a weakened test, an edited `package.json` or an `any`; only a human reading the diff |
| 4 | R10: 5 advisories in the dev toolchain, and `npm audit fix --force` is the tempting wrong move | dependency | `npm audit` and `npm audit --omit=dev` | confirmed | 5 vulnerabilities (2 moderate, 1 high, 2 critical) through `tinypool` under Vitest; 0 with `--omit=dev`, so nothing vulnerable ships, and the fix npm offers would move Vitest outside its pinned range |
| 5 | R4: the duration field accepts anything `Number()` accepts | correctness | typed `1e2` into the running page, and ran `Number('1e2')` and `Number('0x3C')` | confirmed | the page answered "available 11:30-13:10" for `1e2`; `Number('0x3C')` is 60 |
| 6 | R12: `expect(result.message).toContain('available')` is a weak assertion | maintainability | reread `src/availability/availability.test.ts` and checked the substring: `'Room A-101 is not available'.includes('available')` is `true` | confirmed | the assertion would also pass for a message that says the opposite of the decision |
| 7 | R5: once a real model replaces the mock, the explanation validator would accept an invented person or duration | security | reread `validateExplanation` in `src/explain.ts`: it checks length, sentence count, polarity words, clock tokens and four-digit runs, and nothing else | plausible | no real adapter exists, so I could not produce the event; the gap in the checks is visible in the code, the consequence is not reproducible today |
| 8 | R7: "no rule may live in a component" is unenforced, and `App.tsx` sets an error without returning | maintainability | `grep` for an import of `App` or `AvailabilityChecker` in the test files (none), and reread `App.tsx` lines 56-62 | confirmed | the suite has no DOM test at all, and the `start >= end` branch sets the message and then carries on to compute and show a result as well |

---

## 6. Task 5 — risk register

### 6.1 The register

At least five risks, at least two `confirmed`. **Component:** a path in `project/`, or
`missing: <check>`. **Score = L × I.**

| ID | Category | Cause → event → consequence | Component | Evidence | Status | L | I | Score | Mitigation | Owner | Verification plan |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | correctness | Two rule copies with two booking lists (cause) → the page answers Available on one card and Unavailable on the other for the same request (event) → a student trusts the wrong answer and the explanation describes a decision the page did not make (consequence) | `project/src/App.tsx` (its own `ROOMS`) and `project/src/availability/availability.ts` (`FIXED_BOOKINGS`) | `canBook` said `true` and `checkAvailability` said `overlap` for 14:15-14:45 (§5.2 row 1) | confirmed | 3 | 2 | 6 | derive the page's bookings from the one source, and add a test that compares both checkers | me | `npm test`: `src/rooms.test.ts` must fail before the change and pass after |
| R2 | maintainability | The five rules and their constants are written twice (cause) → a rule is changed on one side only, and both suites stay green (event) → the two checkers drift apart silently (consequence) | `project/src/booking.ts` and `project/src/availability/` | two `REASON_CODES` arrays, two `MINUTES_IN_DAY`, two copies of the 120-minute rule; the reviewer's R2, confirmed by reading | confirmed | 3 | 2 | 6 | the Adapter of §4: one rule module behind both interfaces | me | `npm test` stays at 82+ green with `availabilityReason` delegating; `grep` shows one copy of rules 3-5 |
| R3 | correctness | `parseTime` rejects hour 24 and also parses the stored bookings (cause) → someone adds a booking that ends at 24:00 (event) → every check answers `invalid_time`, so the room looks broken (consequence) | `project/src/availability/validation.ts` | with a 23:00-24:00 booking, an 11:30 request returned `invalid_time` (§5.2 row 2) | confirmed | 2 | 3 | 6 | a `parseBoundary` used for booking ends only, and two tests named for the risk | me | `npm test`: the two `R3` tests fail before the change and pass after |
| R4 | agent operations | Every gate lives in `AGENTS.md` prose, with no CI, hook or branch protection (cause) → an agent weakens a test, edits `package.json` or pushes straight to the branch (event) → nothing catches it until a human reads the diff, and perhaps not then (consequence) | `missing: CI, pre-commit hook, branch protection, CODEOWNERS` | no `.github/` in the repository; `npm run lint` is a missing script | confirmed | 2 | 3 | 6 | a CI workflow running `npm ci`, `npx tsc --noEmit` and `npm test` on every push, plus a required review | me | the workflow file exists and a pull request shows the check; **not done in this SIS** |
| R5 | dependency | Five advisories reach the dev toolchain through `tinypool` under Vitest (cause) → an agent runs `npm audit fix --force` to clear them (event) → Vitest moves outside its pinned range and the suite's behaviour changes under a human's feet (consequence) | `project/package.json`, `project/package-lock.json` | `npm audit`: 5 vulnerabilities (2 moderate, 1 high, 2 critical); `npm audit --omit=dev`: 0 | confirmed | 2 | 2 | 4 | `AGENTS.md` forbids the forced fix by name; upgrade Vitest deliberately, in its own reviewed change | me | `npm audit --omit=dev` stays at 0; the lockfile does not change in an unrelated diff |
| R6 | security | The explanation validator checks polarity, length and clock times only (cause) → a real model replaces the mock and writes "Prof. Smith booked it for 90 minutes" (event) → an invented person and duration are shown as a checked explanation (consequence) | `project/src/explain.ts` | the checks in `validateExplanation` are visible in the code; no real adapter exists, so I could not produce the event | plausible | 2 | 2 | 4 | keep the mock; before any real adapter, require the text to match the reason code and reject digits that are not the request's | me | a test that feeds the sentence above to `validateExplanation` and expects `ok: false` |
| R7 | maintainability | No test touches the React layer (cause) → a rule is written into a component, or a handler breaks (event) → `tsc` and the suite still pass and nobody notices (consequence) | `missing: component tests (no jsdom, no @testing-library)` | no test file imports `App` or `AvailabilityChecker`; `App.tsx` already sets its error and carries on to show a result as well | confirmed | 2 | 2 | 4 | add jsdom and one component test per card, and fix the `start >= end` branch to return | me | the new test fails before the fix; **not done in this SIS** |

### 6.2 The top two for action

Two confirmed risks, highest score first, each with the evidence that justifies its score.

1. **R1** — score 6 (likelihood 3, impact 2), confirmed: the two checkers on the page gave
   contradictory answers for the same request (14:15 for 30 minutes was `true` from `canBook` and
   `overlap` from `checkAvailability`). It is first because a user can see it today, with no
   change to the project and no agent involved.
2. **R3** — score 6 (likelihood 2, impact 3), confirmed: a stored booking ending at `"24:00"`
   makes every request answer `invalid_time`, which I reproduced. Its impact is higher than R1's,
   its likelihood lower, because the booking data is frozen today; it is second for that reason.

(R2 and R4 also score 6. R2 is handled by the pattern decision of §4 rather than by a mitigation
of its own, and R4 needs CI, which §9.1 designs and §9.2 makes a condition of release.)

---

## 7. Task 6 — agent-readiness audit

### 7.1 The rows

`yes` or `no`, and the evidence (README §10).

| Row | What | yes / no | Evidence |
| --- | --- | --- | --- |
| 1a | Tests, one command | yes | `npm test` runs the whole suite in one command: 86 tests, 4 files, green (§8.3) |
| 1b | Lint or type check | yes | there is no linter, but `npx tsc --noEmit` is a configured type check with `strict: true`, and `npm run build` runs it first |
| 1c | Build or run from a clean copy | yes | `npm install && npm run build` from a clean copy: `tsc && vite build`, built in 557 ms into `dist/` |
| 1d | Pinned dependencies | yes | `project/package-lock.json` is committed, and `vitest` is pinned exactly to `3.2.4` in `package.json` |
| 2a | README accurate | yes | I wrote `project/README.md` in Task 1 and ran every command in it; it also states that `npm run lint` does not exist, which is the one thing a stranger would otherwise try |
| 2b | Reproducible setup | yes | Node 18+, `npm install`, then `npm test` or `npm run dev`; no key, no account, no service, no database |
| 2c | `AGENTS.md` with safe commands and forbidden actions | yes | `project/AGENTS.md`, seven headings, every listed command exists, and the four forbidden actions are named explicitly |
| 3a | CI | no | there is no `.github/` directory and no workflow anywhere in the repository; nothing runs on a push (risk R4) |
| 3b | Logging an agent can read | yes | the commands an agent would run are the evidence: `vitest` prints the failing test, its file and the diff of expected and received, and `tsc` prints file, line and code. There is no runtime logging in the app itself, which is fair for a page with no server. |
| 3c | Security safeguards | no | `npm audit` exists but nothing runs it automatically, there is no secret scanning, and the one input validation that exists is the app's own `validateRequest`; the duration field still accepts `1e2` (risk R4 of the review) |
| 3d | Review gate before merge | yes | `project/AGENTS.md` has a "Review gate" heading: every change reaches `main` through a pull request a human approves, and an agent may not approve or merge its own work. It is prose, not enforcement, which is exactly risk R4. |

### 7.2 The level and the missing evidence

**Level:** 2

Level 1 is 4 of 4 (1a, 1b, 1c, 1d). Level 2 is 3 of 3 (2a, 2b, 2c). Level 3 is 2 of 4 (3b and 3d
yes, 3a and 3c no) = 50%, which is below the 80% the rule asks for, so the project reaches Level 2
and not Level 3.

**Missing evidence for the next level:**

<!-- Name the rows and what would have to exist. -->

For Level 3 the two missing rows are **3a (CI)** and **3c (security safeguards)**, and both would
have to be `yes`, since 3 of 4 (75%) is still under 80%.

- **3a** needs a workflow file, for example `.github/workflows/ci.yml`, that runs `npm ci`,
  `npx tsc --noEmit` and `npm test` on every push and pull request, and a branch rule that makes
  that check required before a merge.
- **3c** needs `npm audit --omit=dev` in the same workflow so a shipped vulnerability fails the
  build, a secret scan over the history (gitleaks or the provider's own), and a tightened input
  path so a duration like `1e2` is rejected rather than quietly read as 100.
- **3d** would then be enforced rather than promised, because the required check and the review
  would both live in the repository settings instead of only in `AGENTS.md`.
-

---

## 8. Task 7 — two mitigations and verification

### 8.1 The first mitigation

**Risk:** R1

**What I changed, and what I rejected from the assistant's proposal:** I moved the page's room data
into a new `src/rooms.ts` that derives Room A-101's bookings from `FIXED_BOOKINGS`, the single
source, and `App.tsx` now imports it instead of declaring its own list. The reviewer's suggestion
was broader: delete the legacy checker, or merge the two modules. I rejected that, for two reasons.
It would mean touching the 28 tests of `booking.test.ts`, which `AGENTS.md` forbids and which would
destroy the evidence that the Adapter of §4 kept the behaviour; and the lab asks for *minimal*
mitigations. Deriving one list from the other removes the contradiction the user can see, in nine
lines, and leaves the deletion as a later, reviewable change.

The test that fails before the fix (or why a test is not feasible):

```text
[32m- Expected[39m
[31m+ Received[39m

[32m- false[39m
[31m+ true[39m

 ❯ src/rooms.test.ts:29:20
     27|       bookings: FIXED_BOOKINGS,
     28|     });
     29|     expect(legacy).toBe(current.isAvailable);
       |                    ^
     30|     expect(legacy).toBe(false);
     31|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed (2)
   Start at  14:09:17
   Duration  254ms (transform 51ms, setup 0ms, collect 54ms, tests 11ms, environment 0ms, prepare 41ms)
```

The diff (`git diff`):

```text
diff --git a/sis-05/project/src/App.tsx b/sis-05/project/src/App.tsx
index ec85afd..c9a81ee 100644
--- a/sis-05/project/src/App.tsx
+++ b/sis-05/project/src/App.tsx
@@ -2,14 +2,7 @@ import { useState } from 'react';
 import AvailabilityChecker from './components/AvailabilityChecker';
 import { canBook, availabilityReason, type ReasonCode } from './booking';
 import { explainAvailability, createMockAdapter, type ExplainResult } from './explain';
-
-type Interval = { start: number; end: number };
-type Room = { id: string; name: string; blocked: boolean; bookings: Interval[] };
-
-const ROOMS: Room[] = [
-  { id: 'a101', name: 'Room A-101', blocked: false, bookings: [{ start: 600, end: 660 }] },
-  { id: 'b204', name: 'Room B-204', blocked: false, bookings: [] },
-];
+import { ROOMS } from './rooms';
 
 const toMinutes = (value: string) => {
   const [h, m] = value.split(':').map(Number);
diff --git a/sis-05/project/src/rooms.ts b/sis-05/project/src/rooms.ts
new file mode 100644
index 0000000..e07ddb3
--- /dev/null
+++ b/sis-05/project/src/rooms.ts
@@ -0,0 +1,24 @@
+import { FIXED_BOOKINGS } from './availability/availability';
+
+export type PageInterval = { start: number; end: number };
+export type PageRoom = { id: string; name: string; blocked: boolean; bookings: PageInterval[] };
+
+const toMinutes = (hhmm: string): number => {
+  const [h, m] = hhmm.split(':').map(Number);
+  return h * 60 + m;
+};
+
+/**
+ * The rooms the page shows. Room A-101's bookings are derived from the single
+ * source of truth (FIXED_BOOKINGS), so the two checkers on the page cannot
+ * answer differently about the same room (risk R1).
+ */
+export const ROOMS: PageRoom[] = [
+  {
+    id: 'a101',
+    name: 'Room A-101',
+    blocked: false,
+    bookings: FIXED_BOOKINGS.map((b) => ({ start: toMinutes(b.start), end: toMinutes(b.end) })),
+  },
+  { id: 'b204', name: 'Room B-204', blocked: false, bookings: [] },
+];
```

### 8.2 The second mitigation

**Risk:** R3

**What I changed, and what I rejected from the assistant's proposal:** I added `parseBoundary` to
`src/availability/validation.ts` and used it for **booking ends only**: it accepts `"24:00"` and
otherwise defers to `parseTime`. A request still may not *start* at 24:00, and `parseTime` is
unchanged, so the test that asserts `parseTime('24:00')` is `null` still passes. What I rejected
was the obvious one-character version, relaxing `parseTime`'s regex to allow hour 24 everywhere:
that would let a student enter a start time of 24:00, which is not a time of day in this contract,
and it would have broken an existing test rather than adding one.

The test that fails before the fix (or why a test is not feasible):

```text
Received: [31m"invalid_time"[39m

 ❯ src/availability/availability.test.ts:251:31
    249|       bookings: [{ id: 'B3', label: 'late session', start: '23:00', en…
    250|     });
    251|     expect(result.reasonCode).toBe('overlap');
       |                               ^
    252|   });
    253| });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 35 passed (37)
   Start at  14:09:43
   Duration  243ms (transform 61ms, setup 0ms, collect 72ms, tests 12ms, environment 0ms, prepare 43ms)
```

The diff (`git diff`):

```text
diff --git a/sis-05/project/src/availability/validation.ts b/sis-05/project/src/availability/validation.ts
index f48df4f..2cc2b9f 100644
--- a/sis-05/project/src/availability/validation.ts
+++ b/sis-05/project/src/availability/validation.ts
@@ -6,7 +6,11 @@ export const MAX_DURATION_MINUTES = 120;
 /** Strict "HH:MM" on a 24-hour clock, 00:00 through 23:59. */
 const TIME_PATTERN = /^([01]\d|2[0-3]):([0-5]\d)$/;
 
-/** "HH:MM" -> minutes since midnight, or null if it is not a valid time. */
+/**
+ * "HH:MM" -> minutes since midnight, or null if it is not a valid time.
+ * A booking may END at "24:00" (the edge of the day), which `parseTime` rejects because a
+ * request may not START there; `parseBoundary` is the variant used for stored bookings (R3).
+ */
 export function parseTime(value: unknown): number | null {
   if (typeof value !== 'string') return null;
   const match = TIME_PATTERN.exec(value.trim());
@@ -25,6 +29,12 @@ export function formatTime(minutes: number): string {
   return `${hh}:${mm}`;
 }
 
+/** Like parseTime, but "24:00" is accepted: a stored booking may end at the edge of the day. */
+export function parseBoundary(value: unknown): number | null {
+  if (typeof value === 'string' && value.trim() === '24:00') return MINUTES_IN_DAY;
+  return parseTime(value);
+}
+
 export interface ParsedBooking {
   readonly booking: Booking;
   readonly startMinutes: number;
@@ -73,7 +83,7 @@ export function validateRequest(request: AvailabilityRequest): ValidationOutcome
   const bookings: ParsedBooking[] = [];
   for (const booking of request.bookings) {
     const bookingStart = parseTime(booking.start);
-    const bookingEnd = parseTime(booking.end);
+    const bookingEnd = parseBoundary(booking.end);
     if (bookingStart === null || bookingEnd === null) {
       return { ok: false, problem: 'booking_not_a_time' };
     }
```

### 8.3 The final checks

The real output of the final test run (and any other check you ran):

```text

 Test Files  4 passed (4)
      Tests  86 passed (86)
   Start at  14:10:05
   Duration  844ms (transform 110ms, setup 0ms, collect 167ms, tests 76ms, environment 1ms, prepare 185ms)

dist/assets/index-lE3qQoyr.css    3.33 kB │ gzip:  1.15 kB
dist/assets/index-BOwWTdxi.js   159.90 kB │ gzip: 51.63 kB
✓ built in 557ms
```

Tests and checks I did not run, and why:

<!-- Write below this line. "None" only if it is true. -->

- **No component or DOM test** was run, because the project has no jsdom environment and I did not
  add one (risk R7). The `start >= end` branch of `App.tsx` is still checked only by hand.
- **No CI run**, because there is no CI (risk R4). Everything in §8.3 was run locally, by me, in
  the container.
- **No lint run**: there is no linter to run (§2.2).
- **`npm audit fix` was not run**, deliberately: it would move Vitest outside its pinned range, and
  `AGENTS.md` forbids it (risk R5).
- **No real-model test of the explanation feature** (risk R6): there is no adapter to test, and
  wiring one would need a key and a server, which this project must not have.
- **No mutation testing**, so the weak assertion found as finding 6 in §5.2 is still only a reading,
  not a measurement.

### 8.4 Updated scores and what remains

| ID | L before | I before | Score before | L after | I after | Score after | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | 3 | 2 | 6 | 1 | 2 | 2 | the page's bookings are now derived from `FIXED_BOOKINGS`; `src/rooms.test.ts` failed before the change (§8.1) and the 86-test run is green after it. The likelihood is not 0 because a future edit could hard-code a list again, and no CI would catch it. |
| R3 | 2 | 3 | 6 | 1 | 2 | 2 | a booking ending at 24:00 now gives `available`, and an overlapping request still gives `overlap`: the two `R3` tests failed before the change and pass after. The impact is no longer "every check is broken", only an edge of the day; the likelihood remains above 0 because nothing stops a future booking with other malformed times. |
| R2 | 3 | 2 | 6 | 2 | 2 | 4 | the Adapter of §4 leaves rules 3, 4 and 5 in one module, so most of the drift is gone; rules 1 and 2 still exist in two shapes (the adapter's own range and `now` checks), which is why the score falls but does not disappear. |

**Remaining limitations and trade-offs:**

<!-- Write below this line -->

R4 (no CI, no enforcement) and R7 (no component tests) are untouched and keep their scores: both
need work that is larger than a minimal mitigation, and I would rather report them than claim a
control I did not build. R6 stays `plausible` by definition: there is no real model to test
against.

The two changes also cost something. `src/rooms.ts` adds a module and a conversion (`"HH:MM"` back
to minutes) that exists only because the legacy checker speaks minutes; it is the price of not
deleting the old checker yet. `parseBoundary` means the project now has two time parsers with
slightly different rules, which is exactly the kind of near-duplicate that R2 warns about, so it
carries a comment saying why it exists and is used in exactly one place. The adapter of §4 shifts
the whole request when `now` is negative; that is correct for rules 3, 4 and 5, but it is a trick,
and the comment says so — the honest long-term fix is to delete the minute-based interface
entirely, with its 28 tests ported, in a change of its own.

---

## 9. Tasks 8–9 — background-agent safeguards and the release decision

### 9.1 A hypothetical background-agent task

| Safeguard | For this project |
| --- | --- |
| The task | "Add a CI workflow that runs `npm ci`, `npx tsc --noEmit` and `npm test` on every push and pull request, and make the suite's result visible on the pull request." It is the top unmitigated risk (R4), it touches no rule, and its success is machine-checkable. |
| Isolation (branch or worktree) | its own branch `agent/ci-workflow`, cut from `sis-05`, in a worktree of its own; never `main`, never `sis-05` itself, and no force-push |
| Allowed files | `.github/workflows/ci.yml` (new) and `sis-05/project/README.md` (one paragraph about CI). Nothing under `project/src/`, no test file, no `package.json`, no `package-lock.json`, no `AGENTS.md`. |
| Commands | `npm ci`, `npm test`, `npx tsc --noEmit`, `npm run build`, `git add`, `git commit`, `git push` of its own branch. Read-only git otherwise. |
| Time limit | 20 minutes of wall clock and at most 3 attempts at a green run; after that it stops and reports, with its log, instead of trying something else |
| Prohibited operations | no `npm install` (only `npm ci`), no dependency added, removed or upgraded, no `npm audit fix`, no deploy or publish, no secret or token written anywhere (the workflow needs none), no `rm -rf`, no history rewrite, no force-push, no change to any test, no merge and no self-approval |
| Required artifacts | a change summary in plain words, the full `git diff`, the output of `npm test` and `npx tsc --noEmit` before and after, the build result, the workflow file itself, and a short risk note saying what it could not verify (for example that the workflow really runs on the provider, which only a push can show) |
| Human approval, failure and rollback | the agent opens a pull request into `sis-05` and stops. I read the diff and the logs and approve or reject; the agent may not approve or merge its own work (`AGENTS.md`, "Review gate"). If any required check fails or the time limit is reached, the agent stops and reports rather than widening the change. Rollback is `git branch -D agent/ci-workflow` plus deleting the remote branch: nothing outside that branch was ever touched, and no release happened, so there is nothing else to undo. |

### 9.2 Release decision

**Decision:** CONDITIONAL

<!-- Keep one word above. GO is not allowed while any confirmed risk still scores 6 or more.
     Then 80-150 words: the test evidence, the register, the readiness level. Name at least two
     risk IDs. -->

<!-- Write your justification below this line -->

Every check I can run is green: 86 tests, `tsc` clean, the build succeeds, `npm audit --omit=dev`
reports 0. **R1** and **R3**, both confirmed at 6, were fixed and re-scored to 2, each with a test
that failed first, and the Adapter brought R2 from 6 to 4. GO is not available: the project is at
readiness Level 2, and **R4** (no CI, no enforced review gate) is confirmed and still scores 6 —
the one risk that makes every other control a promise rather than a check. So CONDITIONAL, on two
conditions, both owned by me: the CI workflow of §9.1 before any agent is let near this repository,
and a component test for the `App.tsx` error path (R7, score 4) before students see the page.

---

## 10. AI reflection

<!-- 200-300 words, in your own words, without the assistant. Answer all four:
     1. Which assistant and model did you use, and what context did it receive?
     2. One useful AI suggestion, and one inaccurate, weak or unverified one.
     3. What did you personally check, and how did the tests change your decisions?
     4. Did AGENTS.md improve the process? What should improve next?
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) got the README, AGENTS.md and the diff. Its R1,
     eval on the shares field, was right: test_R1 failed before the fix. Its claim that the tests
     were flaky was unsupported: ten runs, ten passes." -->

<!-- Write your reflection below this line -->

I used two Claude Code sessions. The review in §5 ran on claude-sonnet-5-5 with read tools only; it
received the project folder, the README, AGENTS.md, package.json, the lockfile, tsconfig, every
source and test file, and the output of the commands I had already run. The changes were made in a
claude-opus-5 session that could edit files.

The useful suggestion was R1: the page holds two rule implementations with two different booking
lists. I had read both files and not seen it. Two lines in a scratch test proved it: `canBook` said
Available for 14:15-14:45 while `checkAvailability` said `overlap`, for the same room on one page.
The weak one was R5, that the explanation validator would show an invented person. The gap is real,
but there is no real model in the project, so I could not make the event happen; I labelled it
`plausible`, not confirmed.

What I checked myself: every one of the eight findings in §5.2, by opening the file, running the
code in a scratch Vitest file, or typing into the running page. The tests changed two decisions. I
had expected to fix R1 by deleting the legacy checker, as the reviewer suggested; writing the test
first showed me the contradiction comes from the *data*, not the rules, so nine lines fixed it
without touching 28 tests. The R3 test made me reject the one-character fix.

AGENTS.md helped most by being written before the review: the reviewer quoted it back at me and
found that its "safe command" `npm install` contradicts its own rule about the lockfile. What should
improve next is enforcement, not prose: the CI workflow of §9.1.


---

## 11. AI evidence appendix

At least **three** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | Claude Code, 8 December 2026 |
| Exact model | claude-sonnet-5-5 (Claude Sonnet 5.5), read tools only |
| Prompt (summary) | the read-only risk review of §5.1: read the project and propose at least eight risks in five categories, with the file, cause, event, consequence and how I could verify each; modify nothing; invent no test results |
| Output I used | twelve candidate risks, R1 to R12, each with a verification step. Eight of them became the findings of §5.2 and five became register entries R1, R2, R3, R4 and R6. |
| Problems I found in it | it could not run anything, so every claim was a reading: R1, R3 and R4 needed my own runs before they could be called confirmed, and R5 could not be reproduced at all. It also referred to line numbers that do not match my copy of the files, and one of its claims (that an agent might never read `AGENTS.md` from the repository root) is about my tooling, which it cannot see. |
| Changes I made | none to the code from this exchange: it was read-only and so was I at that point. It shaped the register and `AGENTS.md`'s weak spot (R9, `npm install` against the lockfile rule). |
| How I verified it | I ran each claim: a scratch Vitest file for R1, R3, R4 and R12, `ls -a` for the missing CI, `npm run lint` for the missing script, `npm audit` and `npm audit --omit=dev` for the dependency claim. `git status` after the review showed no change, which is how I know it stayed read-only. |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | Claude Code (this session), 8 December 2026 |
| Exact model | claude-opus-5 (Claude Opus 5) |
| Prompt (summary) | the pattern decision of §4: the same five rules exist twice, over minutes and over "HH:MM" plus a duration; evaluate Strategy and Adapter against that, and apply at most one focused refactoring without touching a test |
| Output I used | the Adapter: `src/availability/legacyAdapter.ts` with `reasonForMinutes`, and `availabilityReason` reduced to one line that calls it |
| Problems I found in it | the first version delegated everything, and one of the 28 existing tests failed at once: `R1a AC1: start 0 is allowed when now = -1`. A negative `now` has no "HH:MM" form, so the delegated rule 2 answered `past_time` where the old contract says the slot is free. The lesson is that the two interfaces are not equivalent at their edges, which no amount of reading had shown me. |
| Changes I made | I kept rules 1 and 2 in the adapter and added the shift: when `now` is negative the whole request is moved by the same number of minutes before delegating, which leaves the duration and every overlap relation untouched. The comment in the file says why. |
| How I verified it | `npx tsc --noEmit` clean and `npm test` back to 82 of 82 green, with no test file changed (§4.4). The failing run before the shift is what told me the first version was wrong. |

### 11.3 Exchange 3

| | |
| --- | --- |
| Tool and date | Claude Code (this session), 8 December 2026 |
| Exact model | claude-opus-5 (Claude Opus 5) |
| Prompt (summary) | the two mitigations of §8: fix the confirmed R1 and R3 with the smallest change that works, each with a test named for the risk that fails before the fix |
| Output I used | `src/rooms.ts` deriving the page's bookings from `FIXED_BOOKINGS`, `src/rooms.test.ts` with two `R1` tests, `parseBoundary` in `validation.ts`, and two `R3` tests in `availability.test.ts` |
| Problems I found in it | the first draft of the R1 test was written against the fixed code, so it passed immediately and proved nothing. I threw it away, put the old hard-coded list back, ran the test to see it fail (that run is in §8.1), and only then applied the fix. The draft of the R3 fix also started as "let `parseTime` accept 24:00", which would have broken the existing `parseTime('24:00')` test; I narrowed it to booking ends. |
| Changes I made | I wrote both fixes myself after the failing runs: `src/rooms.ts` plus the import in `App.tsx` for R1, and `parseBoundary` used for booking ends only for R3; I rejected the wider changes (deleting the legacy checker, relaxing `parseTime`) for the reasons in 8.1 and 8.2. |
| How I verified it | each mitigation has its failing run pasted in §8.1 and §8.2 and its diff; the final state is 86 tests green, `tsc` clean and the build succeeding (§8.3), and `git log` shows one commit per mitigation. |

### 11.4 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | the last run of `python tests/check_sis.py` reported 23 PASS, 0 FAIL, 0 ERROR |
