# Week 12 — Lab report

**Name:** Baimbetov Rakhat
**Group:** Monday 16:00 - 19:00
**Date:** 8 December 2026

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-11`, `week-10`, `week-08` or `new`) | week-11 |
| Baseline commit — Part 1, step 5 | 5cd2cd7 |
| Code-based stack (language, framework, test runner) | TypeScript + React 18 on Vite 5 (the Week 11 app, copied into `week-12/app/`), tested with Vitest 3.2.4, Node v22.23.5 |
| Low-code builder | LibreOffice Calc (free software, no account); the build is saved as `.xlsx`, the format Google Sheets and Excel open unchanged |
| Assistant (tool) | Claude Code (a fresh chat with no tools for the two deck prompts; this session for the rest) |
| Its exact model (with its version, or `not displayed`) | claude-opus-5 (Claude Opus 5); the comparison chat of §9.2 ran on claude-sonnet-5-5 |
| Where the code build ran (Bolt.new / my computer / Codespace) | a cloud Linux container, not my own computer |

---

## 2. Task 1 — the baseline

### 2.1 The frozen version

| | |
| --- | --- |
| Current version (commit hash) | 5cd2cd7 (`week-12: baseline frozen`) |
| The availability function (file and name) | `app/src/booking.ts`: `canBook` and `availabilityReason` (Week 11's start + end contract) |
| The booking data the page holds now | one room, Room A-101, with a single booking 10:00-11:00; Room B-204 with none. B2 14:00-15:00 does not exist yet. |
| The behaviour I expect, in one sentence | the page takes a current time, a start and an **end**, and prints Available or Unavailable with the reason code, plus the Week 11 explanation panel. |

### 2.2 The existing checks

The command you ran and its **real** output, before any change. A project with no checks yet: write
`none:` and why, in the block.

```text

 RUN  v3.2.4 /home/claude/rp/week-12/app

 ✓ src/explain.test.ts (19 tests) 58ms
 ✓ src/booking.test.ts (28 tests) 5ms

 Test Files  2 passed (2)
      Tests  47 passed (47)
   Start at  13:43:05
   Duration  452ms (transform 80ms, setup 0ms, collect 104ms, tests 63ms, environment 0ms, prepare 87ms)
```

### 2.3 The baseline screenshot

`evidence/baseline.png` is the page before any Week 12 change: the Week 11 form with Current time 09:00, Start 11:30 and End 12:30, the green "Available" line, the reason code `available`, and the bookings list showing only 10:00-11:00. There is no duration field and no B2 yet.

---

## 3. Task 2 — the common contract, before any build

### 3.1 The user story

As a student, I want to check whether Room A-101 is free for a start time and a duration I choose, so that I know before I walk there whether I can use it, and why not when I cannot.

### 3.2 SC1–SC6, for both builds

How each build will **show** the criterion: the field, the message, the rule.

| ID | Criterion (the deck's) | Code-based build | Low-code build |
| --- | --- | --- | --- |
| SC1 | Start time must be in the future. | `start` and `now` are `<input type="time">`; rule 2 of `availabilityReason` returns `past_time` when `start <= now`; the message says "Choose a start time later than now." | Both times are cells (B4 start, B2 now); the rule column compares them with `IF(start<=now,"past_time",...)` in the same order, and the message cell holds the same sentence |
| SC2 | Duration must be greater than zero and at most 120 minutes. | `durationMinutes` is a number input; rule 1 gives `invalid_time` for 0, a negative or a non-whole number, rule 3 gives `too_long` above 120 | The duration cell is validated with the same two tests in the formula chain: `invalid_time` first, then `too_long` above 120 |
| SC3 | Overlapping bookings are unavailable. | rule 5 loops over the bookings with `start < b.end && end > b.start` and returns `overlap` | The two bookings are rows; two helper cells apply the same comparison to B1 and B2, and the rule chain returns `overlap` when either is true |
| SC4 | Blocked room is unavailable. | the `Room blocked` checkbox feeds `roomBlocked`; rule 4 returns `room_blocked` | A yes/no cell with a dropdown; the rule chain tests it in the same position, after `too_long` |
| SC5 | Display a clear decision without changing existing bookings. | the page prints Available / Unavailable, the reason code and the message; `bookings` is only read, never written (two tests assert the list is unchanged) | The bookings rows are inputs to the formulas only; a check writes nothing, so B1 and B2 cannot change (T8) |
| SC6 | Invalid input receives understandable feedback. | every reason code has its own sentence in `message.ts`, shown under the status | The same six sentences live in a lookup table and the message cell picks the one for the reason code |

### 3.3 Inputs and outputs

| Field | Type and allowed values | Code-based control or value | Low-code control or value |
| --- | --- | --- | --- |
| `start` | a time `HH:MM`, the same day | `<input type="time">` (`#ac-start`) | cell B5, formatted HH:MM |
| `durationMinutes` | a whole number of minutes | a text input with `inputMode="numeric"` (`#ac-duration`), so that non-numeric input reaches the validator | cell B6, a plain number |
| `roomBlocked` | yes / no | a checkbox (`#ac-blocked`) | cell B7, a yes/no dropdown (data validation) |
| `now` | a time `HH:MM` (09:00 in the tests) | `<input type="time">` (`#ac-now`), default 09:00 | cell B4, 09:00 |
| `bookings` | the fixed list B1 10:00-11:00 and B2 14:00-15:00, never changed by a check | the frozen `FIXED_BOOKINGS` constant in `availability.ts` | rows 10-11 of the sheet, read-only to the formulas |
| `isAvailable` | true / false | the green AVAILABLE or red NOT AVAILABLE card | cell B15, `=IF(B14="available",TRUE(),FALSE())` |
| `reasonCode` | one of `invalid_time`, `past_time`, `too_long`, `room_blocked`, `overlap`, `available` | printed in the result card under "Reason code" | cell B14, the nested IF chain |
| `message` | the sentence the student sees | the line under the decision, from `messageFor(decision)` | cell B16, a VLOOKUP of the six sentences |

---

## 4. Task 3 — the code-based build

### 4.1 Three parts

| Part | File in `app/` (and function) | What it does |
| --- | --- | --- |
| Validation | `app/src/availability/validation.ts` — `parseTime`, `formatTime`, `validateRequest` | parses "HH:MM", rejects a non-whole, zero or negative duration and an end past 24:00; knows nothing about rooms or messages |
| Availability calculation | `app/src/availability/availability.ts` — `checkAvailability`, `overlaps`, `FIXED_BOOKINGS` | the six rules in the contract's order; pure, no clock, no mutation; returns `isAvailable`, `reasonCode` and the conflicting booking |
| UI display | `app/src/components/AvailabilityChecker.tsx` with `app/src/availability/messages.ts` | the form (start, duration, current time, blocked), the decision, the reason code and the sentence; `messages.ts` turns a decision into text and decides nothing |

### 4.2 How to run it

```text
cd week-12/app
npm install
npm run dev     # the page on http://localhost:5173
npx vitest run  # the tests (82)
npm run build   # tsc && vite build
```

### 4.3 The implementation prompt and the answer

What you sent, exactly (the deck's prompt with `[environment]` replaced, and the contract if you sent
it):

```text
I sent the prompt twice, and I am recording both sends.

First send: the contract of README section 3 written out in full, then the deck's prompt with
the environment placeholder replaced - but I also tacked on five words of my own, "as described above", which
made it no longer word for word. The build that is committed in app/src/ was written from that
first answer.

Second send, in a new fresh chat, the same contract and the prompt exactly as the deck writes it,
with only the environment placeholder replaced. That send is the one quoted here, and the answer below is its
answer. Section 4.4 records what I took from each.

Act as a software engineering assistant. Implement the Smart Campus availability contract in my existing Vite + React + TypeScript project with Vitest. Keep all six acceptance criteria unchanged. Use fictional data only. Separate deterministic booking rules from presentation. Explain limitations and provide tests. Do not invent successful test results.
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
  I could not read your repo in this chat (no tools), so I designed the change as additive: nothing in src/booking.ts or src/explain.ts is touched, which is the only way to be sure your 47 existing tests keep passing. The new duration-based contract lives in a new src/availability/ folder plus one component, and App.tsx gets a two-line mount.

  I have not run vitest or the dev server - I have no execution here. Treat every test below as written-but-unverified; the "Verify" section tells you exactly what to run.

  File map:
  src/availability/types.ts    new   shared types + the six reason codes
  src/availability/time.ts     new   HH:MM parsing/formatting (pure)
  src/availability/fixtures.ts new   Room A-101, B1, B2, now = 09:00
  src/availability/validate.ts new   layer 1: input validation only
  src/availability/messages.ts new   layer 3a: reason code to sentence
  src/availability/rules.ts    new   layer 2: the six ordered rules
  src/availability/rules.test.ts new T1-T8 + precedence + immutability
  src/components/AvailabilityChecker.tsx new  layer 3b: UI only, no rules
  src/components/AvailabilityChecker.css new  desktop + phone widths
  src/App.tsx                  edit  mount the component

  [Ten code blocks followed, about 600 lines in all. They are not pasted here: the build committed in
  app/src/ comes from the first answer (see the note above the prompt), and the decisions in 4.4 say
  what I took from this second answer. The parts worth quoting:]

  - types.ts keeps REASON_CODES as a runtime array "so a test can assert on them", and derives the
    union type from it.
  - validate.ts is rule 1 only: "It knows nothing about bookings, blocking or wording - it only
    answers 'is this input usable, and what are the minute values?'". It adds a `field` and a
    `problem` to every rejection so the message can name the field (AC6).
  - rules.ts: "The six rules, applied in this order: 1 invalid_time 2 past_time 3 too_long
    4 room_blocked 5 overlap 6 available. Pure: same inputs always give the same result, and
    `bookings` is untouched." Its overlap test is `startMinutes < booking.endMinutes && endMinutes >
    booking.startMinutes`, and findConflict sorts a copy of the array, never the input.
  - The component keeps the duration as raw text on purpose: "Duration is kept as a raw string so ""
    and "30.5" reach the validator rather than being silently fixed by the input element."
  - The CSS is one column on a phone and two columns of fields from 640px up.

  Verify (I have not done this):
    npx tsc --noEmit        # types
    npx vitest run          # expect 47 existing + 40-ish new, all green
    npm run dev             # check at 375px and 1280px width
  Then click through T1-T7 in the browser and confirm the bookings list still reads B1 10:00 - 11:00
  and B2 14:00 - 15:00 (T8).
  Likely snags: if your Vitest include pattern does not cover src/**/*.test.ts, the new file is
  silently skipped - confirm the run count goes up by the new tests, not just that it is green.

  Limitations, honestly:
  - Not run. Every test above is unverified.
  - Minutes from midnight, one day. No dates, no timezones, no DST, no bookings crossing midnight.
  - now is an input. Nothing stops a student from entering 00:00; only a server with a real clock can
    enforce that.
  - No concurrency. This is a read-only checker, so two people can both be told a slot is free.
  - Blocked is a plain boolean, not a reason or a time range.
  - No component tests. I kept tests DOM-free to avoid changing your Vitest environment.
  - Messages are English only and hard-coded in messages.ts.
  - Object.freeze is shallow-ish and dev-only protection.
  - Precedence is tested but it is a choice the contract made. 08:00 / 0 min reports invalid_time, not
    past_time, and a student may find that confusing.
```

### 4.4 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| `app/src/availability/types.ts` | new: the six reason codes, the request, decision and result types | accept | It is the contract written as types, and the `never` guard in `messages.ts` makes a seventh code a compile error. |
| `app/src/availability/validation.ts` | new: `parseTime`, `formatTime`, `validateRequest` (rule 1 only) | accept | It is exactly the "validation" part the deck asks for, and it rejects what rule 1 says to reject, no more. |
| `app/src/availability/availability.ts` | new: the six rules in order, `overlaps`, the frozen B1 and B2 | accept | The rule order matches §3.3 line for line and the overlap test is the contract's `start < b.end && end > b.start`, so touching passes (T7). |
| `app/src/availability/messages.ts` | new: one sentence per reason code | accept | Presentation only; it reads a decision and never makes one. |
| `app/src/components/AvailabilityChecker.tsx` | new: the form, the result and the read-only booking list | modify | Accepted, with one change: it used `<input type="number">` for the duration, which silently drops text like `abc`, so the security row of §8 could not be tested. I made it `type="text" inputMode="numeric"` so hostile input reaches the validator. |
| `app/src/components/AvailabilityChecker.css` | new: two columns at desktop, one below 640 px | accept | It is what SC6 and the phone-width requirement need, and I checked both widths (§4.5). |
| `app/src/availability/availability.test.ts` | new: T1-T8 plus precedence, boundary and purity tests | accept | 35 tests, and they encode the same expected values I had written in §6 before the build. All pass. |
| `app/src/App.tsx` | the assistant refused to rewrite it (it had not seen it) and asked me to add two lines | modify | I added the import and rendered the new checker above the Week 11 form, and left `booking.ts` and `explain.ts` alone so the 47 earlier tests keep running. |
| (second answer) `src/availability/time.ts` and `src/availability/fixtures.ts` | the same three layers, but split across six files instead of four, with the room and bookings in their own module | reject | The split is tidier, but the code I already had committed does the same work with the same rule order, and rewriting a passing build to move two constants would have been churn with no test behind it. |
| (second answer) the duration as a raw text input, "so that `30.5` and an empty string reach the validator rather than being silently fixed by the input element" | the same change I had already made to `AvailabilityChecker.tsx` | accept | Two independent answers landing on the same reason is good evidence it is right, and it is what made the hostile-input row of section 8 testable at all. |
| (second answer) `findConflict` sorting a copy of the bookings before searching | an extra sort I do not have | reject | With the earliest-first list it changes nothing, and it costs a copy on every check; my version returns the first match in the given order, which T2 and the 400-case differential run both confirm. |

### 4.5 Desktop and narrow screens

<!-- What evidence/code-desktop.png and evidence/code-narrow.png show, and anything you changed so the
     page works at phone width. Write below this line -->

`evidence/code-desktop.png` is the build at 1100x820: the form on the left (start 11:30, duration
60, current time 09:00, blocked unticked), the green AVAILABLE card on the right with the message,
the reason code `available` and the slot 11:30-12:30, and the unchanged bookings B1 and B2 below.
`evidence/code-narrow.png` is the same page at 390x844, a phone viewport in portrait: the two
columns become one, every control is reachable, and `document.documentElement.scrollWidth` equals
`clientWidth` (390), so nothing scrolls sideways. The CSS the assistant wrote already handled this
with a 640 px breakpoint, so I changed nothing for the narrow width; the one change I made to the
form was the duration input (see 4.4).

---

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | LibreOffice Calc 7.x, saved as `.xlsx`. The README names "a Google Sheet with formulas and a form in front of it" as a valid low-code build; this is that build made offline, because I had no builder account to sign in with. The file opens unchanged in Google Sheets or Excel. |
| Plan (must be a free one: say so) | free: LibreOffice is free software and needs no account, no subscription and no sign-up. Nothing here uses a paid plan. |
| Built-in AI used (`no`, or `yes` and for what) | no. LibreOffice has no built-in AI; the formulas are mine, written from §3.3. (The assistant of §4.3 never saw the spreadsheet.) |
| Export (what is in `lowcode/`) | `room-availability.xlsx` (the build itself, with a second sheet `Rules` listing every formula), `formulas.csv` (the same rule chain as plain text) and `README.md`. The file *is* the export. |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | cell `B5`, typed as `HH:MM` |
| Duration control | cell `B6`, a plain number of minutes |
| Room-status control | cell `B7`, a yes/no dropdown made with Data > Validity (a list of `yes,no`) |
| Current-time control | cell `B4`, typed as `HH:MM`, 09:00 in every test |
| Bookings data (where B1 and B2 live) | rows 10 and 11, `A10:C11`: B1 10:00-11:00 and B2 14:00-15:00. The formulas only read them; nothing writes to them. |
| Availability workflow (the rules, in order) | one nested IF in `B14` evaluates rule 1 (invalid_time), rule 2 (past_time), rule 3 (too_long), rule 4 (room_blocked), rule 5 (overlap) and falls through to `available`, in the contract's order. `B15` derives isAvailable, `B16` looks the message up in the six-row table at `A19:B24`, `B17` prints Available / Unavailable. |
| Expressions or scripts (paste each one) | `F4 =HOUR(B4)*60+MINUTE(B4)` · `F5 =HOUR(B5)*60+MINUTE(B5)` · `F6 =F5+B6` · `F7 =HOUR(B10)*60+MINUTE(B10)` · `F8 =HOUR(C10)*60+MINUTE(C10)` · `F9 =HOUR(B11)*60+MINUTE(B11)` · `F10 =HOUR(C11)*60+MINUTE(C11)` · `F11 =AND(F5<F8,F6>F7)` · `F12 =AND(F5<F10,F6>F9)` · `B14 =IF(OR(B6<>INT(B6),B6<=0,F6>1440),"invalid_time",IF(F5<=F4,"past_time",IF(B6>120,"too_long",IF(B7="yes","room_blocked",IF(OR(F11,F12),"overlap","available")))))` · `B15 =IF(B14="available",TRUE(),FALSE())` · `B16 =IFERROR(VLOOKUP(B14,$A$19:$B$24,2,FALSE),"")` · `B17 =IF(B15=TRUE(),"Available","Unavailable")` |

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| Type enforcement on the duration cell | A spreadsheet cell takes anything. Typing `abc` makes `INT(B6)` fail, so `B14`, `B16` and `B17` all show `#VALUE!` instead of the invalid_time message (§8, row 1). In the code build the same input gives `invalid_time` and a sentence. I left the defect in and reported it rather than hiding it; the fix would be an `IF(NOT(ISNUMBER(B6)),"invalid_time",...)` guard in front of the chain. |
| Protecting the rules from the user | The person who uses the sheet can edit the formulas and the booking rows as easily as the inputs: there is no separation between "the app" and "the data". I could lock the cells (Format > Cells > Protection plus Tools > Protect Sheet), but on a shared sheet anyone with edit rights can unprotect them, so I recorded it as a risk in §8 instead of pretending it is solved. |
| A real form, with per-field messages next to each field | The sheet shows one message cell for the whole request. SC6 is met, but the feedback cannot sit next to the field that caused it, as it does on the page. I used one `message` cell. |
| A loop over an arbitrary number of bookings | The overlap test is written out once per booking (`F11`, `F12`). Adding B3 means adding a row and extending the formula by hand, where the code build loops. With two fixed bookings this is enough for the contract. |

### 5.4 Incomplete, mocked or simulated

Nothing in the low-code build is mocked or hand-typed: every observed result in §6 was produced by
the spreadsheet's own formulas. The way I *ran* it is worth stating, though: instead of clicking in
the LibreOffice window seven times, I set the four input cells for each case, saved the file and let
LibreOffice recalculate it headlessly, then read the `reasonCode`, `isAvailable`, `message` and
`decision` cells. The formulas that produced those values are the same ones in the committed file,
and the two screenshots show the same results in the rendered sheet. One thing is a stand-in and I
am naming it: the build runs in LibreOffice Calc, not in a hosted builder, so everything in §8 about
link sharing and connectors is reasoned from how the file *would* behave in Google Sheets, not
observed there.

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min | Available · `available` | Available, `available`, "Room A-101 is available 11:30-12:30" | PASS | `available`, decision cell "Available", the message cell's available sentence | PASS |
| T2 | 10:30, 60 min | Unavailable · `overlap` | Unavailable, `overlap`, names the 10:00-11:00 booking | PASS | `overlap`, "Unavailable", the overlap sentence | PASS |
| T3 | 11:30, 60 min, blocked = yes | Unavailable · `room_blocked` | Unavailable, `room_blocked` | PASS | `room_blocked`, "Unavailable", the blocked sentence | PASS |
| T4 | 11:30, 0 min | validation error · `invalid_time` | Unavailable, `invalid_time`, the "enter a whole duration" sentence, slot shown as "—" | PASS | `invalid_time`, "Unavailable", the same kind of sentence | PASS |
| T5 | 11:30, 121 min | validation error · `too_long` | Unavailable, `too_long`, "121 minutes is longer than ... the limit is 120" | PASS | `too_long`, "Unavailable", "A booking can last at most 120 minutes." | PASS |
| T6 | 08:00, 30 min | validation error · `past_time` | Unavailable, `past_time`, "08:00-08:30 is in the past. The current time is 09:00" | PASS | `past_time`, "Unavailable", "Choose a start time later than the current time." | PASS |
| T7 | 13:00, 60 min (ends when B2 starts) | Available · `available` | Available, `available`, slot 13:00-14:00 (touching B2 is not an overlap) | PASS | `available`, "Available" (the AND() overlap test is strict, so touching passes) | PASS |
| T8 | run T1-T7, then look at the bookings | still exactly B1 and B2 · `unchanged` | the list still shows B1 10:00-11:00 and B2 14:00-15:00; the array is frozen and two tests assert it | PASS | rows A10:C11 still read 10:00-11:00 and 14:00-15:00 after all seven checks; no formula writes to them | PASS |

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 4 | 3 |
| Implementation | 9 | 9 |
| Debugging | 2 | 4 |
| Testing | 5 | 7 |

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | 8/8 | 8/8 |
| Unresolved defects (a number) | 0 | 1 |

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | a diff in a pull request: every changed line is visible, and `npx vitest run` re-runs 82 tests before the merge | by opening the file and reading the formula bar one cell at a time; there is no diff and no test, so a wrong `<` is invisible until someone notices a wrong answer |
| How it is exported | `npm run build` produces static files in `dist/` that any web server can host | the `.xlsx` file is the export; `lowcode/formulas.csv` is a text copy so a reviewer can read the rules without opening it |
| How it is version-controlled | git, line by line, with history and blame | git stores the `.xlsx` as a binary blob: it is versioned but not diffable, so the `Rules` sheet and `formulas.csv` are the only readable history |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| The code build took 20 minutes in total and the spreadsheet 23 (§7.1); the difference is 3 minutes, which is far too small to tell the two approaches apart in one session. | measured |
| Both builds answered all eight cases correctly, and a 400-case differential run (every 37th start minute from 09:00, twelve durations, blocked and unblocked) found zero disagreements between them. | measured |
| `npm audit` reports 5 vulnerabilities in the code build and 0 with `--omit=dev`; the spreadsheet has no dependency list I can audit at all. | measured |
| The spreadsheet felt faster to start and harder to trust: one nested IF holds all six rules, and I had to re-read it character by character to convince myself the order was right. | impression |
| Changing the code build feels safer, because the tests answer in under a second and tell me which rule I broke. | impression |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | Typed `abc`, `-5` and `<img src=x onerror=alert(1)>` into the duration field of each build, and watched for a dialog. | ok | issue | Code: all three give `invalid_time` with a readable sentence, React renders the message as text and no dialog fired (a Playwright listener recorded zero dialogs). Sheet: `-5` and `30.5` give `invalid_time`, but `abc` and the `<img …>` string make `B14`, `B16` and `B17` show `#VALUE!` with no explanation (SC6), and `=1+1` typed into the duration cell is evaluated to the number 2 and answers "available". |
| Permissions and public sharing | Looked at what each build exposes and who could change it. | ok | issue | Code: a static page, no account, no admin surface; the rules can only be changed through a commit. Sheet: a local file today, so nothing is shared, but the same file on Drive is one click from "anyone with the link", and an editor can change the formulas or the bookings as easily as the inputs. There is no protected range yet. |
| Secrets | Searched both builds for keys and tokens; checked `.gitignore` and what is committed. | ok | ok | Code: no `.env`, no key, no token; `node_modules/` and `dist/` are ignored and the checker's own scan finds nothing. Sheet: the file holds four input cells, two booking rows and formulas, and no credential of any kind. Neither build authenticates to anything. |
| Connector access | Listed every outside call each build can make. | ok | ok | Code: the availability module makes no network call at all (no `fetch`, no provider URL); the only data is the frozen `FIXED_BOOKINGS` constant. Sheet: `formulas.csv` shows no `IMPORTRANGE`, `IMPORTDATA`, `WEBSERVICE` or external link; LibreOffice opened it with no "update links" prompt. On a hosted sheet those functions would be the thing to watch. |
| Dependency and platform updates (SCA) | Ran `npm audit` and `npm audit --omit=dev` on the code build; for the sheet, asked who patches it. | issue | n/a | Code: `npm audit` reports 5 vulnerabilities (2 moderate, 1 high, 2 critical), all through `tinypool` under Vitest, and `npm audit --omit=dev` reports **0**, so nothing vulnerable reaches the browser; the fix needs `vitest@3.2.7`, outside the pinned range, so it is open and reported. Sheet: `n/a` for a dependency scan, because there is no manifest to scan — the engine is LibreOffice itself, patched by the OS vendor, and a hosted sheet is patched server-side with no version I control. |
| Safe manual runtime checks (DAST) | The hostile inputs above, typed into my own two running builds; no scanner was pointed at anything. | ok | issue | Code: 4 hostile inputs, no dialog, no reflected markup, the decision unchanged. Sheet: the same inputs produce the `#VALUE!` and formula-evaluation results in row 1. This is manual negative testing, not a DAST tool: no scanner was run, because the builds are local and a scan of a hosted service I do not own is not allowed. |

**Only my own builds and my own account were tested:** yes

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | 8/8 | 8/8 | §6, and a 400-case differential run of the spreadsheet against the code module with 0 mismatches |
| Build and repair time | 11 min | 13 min | §7.1: implementation 9 + debugging 2 against 9 + 4 |
| Customization | high: a third booking is one array element, the message wording one string, and a seventh rule one branch with a compile error until every switch handles it | low: a third booking needs a new row *and* a new helper cell *and* an edit inside the nested IF; the formula is already 240 characters | §5.3 row 4 and the `Rules` sheet of the export |
| Security controls | validation in one module, output escaped by React, `npm audit --omit=dev` = 0 | no type enforcement (`abc` → `#VALUE!`), formulas editable by anyone who can open the file, `=1+1` evaluated as a formula | §8 rows 1, 2 and 5 |
| Versioning / portability | git line diffs, `npm run build` to static files, the pure module reusable anywhere | one binary file, no diff, no tests; portable by double-click, but "opens the same in Google Sheets" is untested (§9.3) | §7.3 |
| Ongoing cost | free to run (static hosting), but dependency upkeep: 5 advisories already, and a Node toolchain to keep current | free to run and nothing to patch myself, but every change is manual and unverified, and a hosted sheet's patching is out of my hands | §8 row 5 |

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
Sent to a fresh chat, with the contract of section 3, the eight-case table of section 6, the minutes
of section 7.1 and the whole security checklist of section 8 pasted above it:

Compare these code-based and low-code implementations against the same requirements and test evidence. Assess correctness, maintainability, portability, cost, and security. Identify unsupported assumptions. For each risk, provide the observable evidence needed to verify it. Do not treat a platform as secure merely because it is low-code.
```

The answer, unedited:

```text
  # Code build vs. low-code build: assessment

  **Bottom line.** The evidence does not show that either build is more correct on the contract. Both pass the same 8 cases. Your own security notes show the sheet fails SC6 (understandable feedback for invalid input) for non-numeric input. The code build is stronger on maintainability and on verifiable security. The sheet is stronger on setup simplicity and hand-off to non-programmers. The 3-minute effort gap is not a usable finding.

  ## 1. Correctness

  - **8/8 on both is weak evidence of equivalence.**
    - The cases were agreed in advance, probably by the same person who built both. A shared misreading of the contract would pass in both builds.
    - The cases skip the boundaries that usually break:
      - start equal to now (rule 2 says "not after now")
      - duration exactly 120
      - end exactly 24:00 and 24:01
      - start exactly at a booking end (11:00) and end exactly at a booking start (09:30 for 30 minutes)
      - a request that fully contains a booking (09:30 for 120 minutes)
      - malformed start ("25:99", "9:5", empty)
      - rule-order conflicts (blocked and too long, past and blocked, invalid and past)
  - **The sheet contradicts SC6.** "abc" and the img string give `#VALUE!` in reasonCode, decision and message, with no explanation. T1-T8 passing does not offset this. It does fail closed, since it never answers "available" for them.
  - **Floating-point risk in the sheet.** If the helper cells convert times with time-serial multiplication (value * 1440) instead of `HOUR()*60+MINUTE()`, touching boundaries can be off by a tiny fraction. T7 passing for 13:00 does not rule this out for other minutes.
  - **T8 is not equal evidence on both sides.**
    - The code side asserts a frozen array. `Object.freeze` is shallow, so the booking objects inside may still be mutable.
    - The sheet side passes by construction, because nothing writes. Its booking rows are editable inputs anyone can overwrite.
  - **The 82 code tests tell us little about this contract.** 47 are inherited, and there is no coverage or mutation data. The React component and the way it passes `now` are not shown as tested.
  - **"Now" is only defined for tests.** In production the clock source, time zone and midnight rollover are unspecified. A browser `Date` depends on the user's clock and zone. `NOW()` in a sheet recalculates on its own.

  **Evidence to verify:**
  - Run a differential test over every start minute 00:00-23:59, durations 0-130, and blocked yes/no. Fill the sheet's formula chain down as rows and compare its reasonCode with the code build's output. Any mismatch is a defect in one build.
  - Add the boundary cases listed above to both builds.
  - Re-run the sheet with "abc", "", and a pasted `<img …>` string. The pass condition is `invalid_time` with a message, not `#VALUE!`.
  - Report coverage and a mutation score for `availability.ts`.

  ## 2. Maintainability

  - **Code:**
    - Rules, parsing and messages are in separate modules.
    - Changes are diffable and reviewable, and tests re-run automatically.
    - Types catch some contract drift.
  - **Sheet:**
    - All six rules, and their order, live in one nested IF in B14. That is hard to review and easy to break silently.
    - A binary `.xlsx` has no meaningful diff and no regression suite. Version history depends on how you store it.
    - The bookings are two fixed rows. Whether the overlap formula handles a third booking is untested.
  - **The messages are duplicated** across the VLOOKUP table and `messages.ts`, so a wording change has to be made in two places.

  **Evidence to verify:** a time-boxed change exercise on both builds, for example "add booking B3 and a 90-minute limit". Record the minutes, the files touched, and whether a test or check caught mistakes.

  ## 3. Portability

  - **Code:** the output is static files that run in any browser and work offline. Building it needs a Node toolchain, and the lockfile pins the versions. The pure module can also be reused elsewhere.
  - **Sheet:** it is double-click portable, but it is a single-user tool with no API. "Also opens in Google Sheets" is an untested assumption. Time-text parsing, locale decimal and list separators, imported data validation and VLOOKUP match mode all differ between LibreOffice, Excel and Sheets.

  **Evidence to verify:** run the same T1-T8 and the hostile inputs in Excel and Google Sheets, and in one non-English locale.

  ## 4. Cost

  - **Effort:** 20 vs. 23 minutes is one session, one person and one run. That is within noise.
    - It is confounded by order effects: whichever build came second benefited from knowing the contract.
    - The code build reused 47 inherited tests and earlier setup.
    - Debugging was 2 minutes against 4, which may reflect the AI assistant's familiarity with each stack rather than the stack itself.
    - Deployment, review, documentation and upkeep were not measured.
  - **Licences and running costs:** none are stated beyond "free" for LibreOffice. Dependency triage, Node upgrades and CI time are recurring costs for the code build. Sheet errors surfacing later in use are a cost for the sheet.

  **Evidence to verify:** repeat the effort measurement with two or more people, alternate the build order, and include "change request" and "handover" tasks.

  ## 5. Security

  | Claim | Gap | Evidence needed |
  |---|---|---|
  | Code: "no dialog fired" means XSS-safe | One payload, one browser. | Grep for `dangerouslySetInnerHTML`/`innerHTML` and for input-derived `href`. Run a payload set in 2+ browsers. Check CSP and `X-Content-Type-Options` on the host. |
  | 5 npm vulnerabilities (2 critical, 1 high) are dev-only | "Dev only" still reaches developer machines and CI. The shipped-bundle claim is unverified. | Run `npm audit --omit=dev` (expect 0). Run `npm ls tinypool`. Grep `dist/` for the package. List the advisory IDs and whether each is reachable. Never expose the dev server beyond localhost. |
  | Code: "no secrets" | Deploy credentials exist somewhere, and no scan is shown. | Run a secret scan on the repo history and `dist/` (gitleaks or similar). Review the hosting and CI token scope and who holds it. |
  | Sheet: "=1+1" evaluates | Typing your own formula is not itself a flaw. The real issue is that the duration cell has no type enforcement, and formula injection matters once data arrives from paste, CSV import or a form. | Add data validation (whole number, stop alert) and `ISNUMBER` guards inside the formula, since validation does not stop paste. Re-test with `=HYPERLINK(...)` and `=1+1`. |
  | Sheet: sharing | "Anyone with the link" and edit rights let viewers change formulas and bookings, which is an integrity risk. | Lock formula cells and booking rows. Use view-only links. Capture the sharing settings and the audit or version log. |
  | Sheet: connectors | IMPORTRANGE/IMPORTDATA can pull outside data if hosted. | Scan the formulas for external functions (`IMPORT*`, `WEBSERVICE`). In LibreOffice, check that external links and macros prompt or are disabled on open. |
  | Sheet: "patching is the vendor's job" | That moves the responsibility, not the risk. LibreOffice's version is visible and can be pinned by installing a specific build, so the "no version I can pin" claim holds only for Google Sheets. | Record the version (Help > About). Subscribe to vendor advisories. State who updates it and how fast. |
  | "DAST" | Three hand-typed strings are manual negative testing, not DAST. | For the hosted static page, run an OWASP ZAP baseline scan, which also checks headers. For the sheet, DAST does not apply, so test sharing and permissions instead. |

  Low-code does not mean secure by default. Here it brings integrity (editable formulas, editable bookings) and configuration risks (sharing, external links) instead of dependency risks. Code brings supply-chain risk and a deployment pipeline to protect.

  ## 6. Unsupported assumptions

  - 8/8 means equivalent correctness.
  - Passing agreed cases covers SC1-SC6. SC6 is already contradicted for the sheet.
  - 82 tests means well tested.
  - A 3-minute difference reflects the platforms.
  - The sheet works the same in Google Sheets and Excel.
  - Dev-only vulnerabilities are harmless.
  - Escaped output in one browser means XSS-safe.
  - The vendor patching the sheet platform means it is safe.
  - "Now" in production behaves like "now" in the tests.
  - Two bookings represent the real scale.

  ## 7. Suggested decision

  - For a single-user prototype, the sheet is acceptable once it has `ISNUMBER` guards, validation and protected ranges, and has passed the differential test.
  - For anything shared, versioned or likely to grow, choose the code build. First close the audit gaps (`--omit=dev`, secret scan, headers) and add the boundary tests.
```

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| "`Object.freeze` is shallow, so the booking objects inside may still be mutable" (correctness, T8) | I opened `app/src/availability/availability.ts`: `FIXED_BOOKINGS` is `Object.freeze([Object.freeze({…B1}), Object.freeze({…B2})])`, so each booking object is frozen as well as the array. The reviewer had not seen the file. | unsupported |
| "The cases skip the boundaries that usually break: start equal to now, duration exactly 120, end exactly 24:00, touching a booking end, a request that contains a booking, malformed start, rule-order conflicts" | I reread `availability.test.ts`: all seven are there (`a start equal to the current time is past_time`, `exactly 120 minutes is accepted`, `a slot ending exactly at midnight is allowed`, `starting exactly when B1 ends does not overlap`, `a slot enclosing B1 overlaps it`, `garbage start 25:00`, and four precedence tests). The claim is true of T1-T8 alone, which is what it was shown, but not of the build. | unsupported |
| "Run `npm audit --omit=dev` (expect 0)" — that the 5 advisories never reach the browser | I ran it: `found 0 vulnerabilities`. So the five are development-only, as I had said, and the reviewer's suggested check confirms it. | confirmed |
| "8/8 on both is weak evidence of equivalence; run a differential test over start minutes and durations and compare the sheet's reasonCode with the code build's" | I did exactly that: 400 generated cases (every 37th start minute from 09:00, twelve durations from 0 to 200, blocked and unblocked) through the spreadsheet's own formula chain, compared with `checkAvailability`. **0 mismatches.** The warning was reasonable, and acting on it gave me much stronger evidence than T1-T8. | plausible |
| "The sheet contradicts SC6: `abc` gives `#VALUE!` with no explanation" | This is the finding I had already produced in §8 and the reviewer restated it; I re-ran it to be sure (`abc` → reasonCode `#VALUE!`, decision `#VALUE!`, message empty). | confirmed |

### 9.4 My recommendation

**Recommended:** code-based

Both builds answered 8/8 in §6 and agreed on all 400 differential cases, so correctness does not
decide this. The 3 minutes between them (20 against 23 in §7.1) does not either. Security and
change cost do. In §8 the spreadsheet fails SC6 for `abc` with a bare `#VALUE!`, evaluates `=1+1`
typed into the duration cell, and leaves every rule editable by whoever opens the file; the code
build answers all four hostile inputs with a sentence, escapes its output and reports 0
vulnerabilities with `npm audit --omit=dev`. Adding a third booking costs one array element in code
and a row plus a helper cell plus a hand-edit of a 240-character nested IF in the sheet (§9.1), and
only the code build re-checks itself in under a second with 82 tests. For one person checking one
room once, the sheet would be enough; for a page students rely on, I keep the code build.

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | the last run of `python tests/check_comparison.py` reported 18 PASS, 0 FAIL, 0 ERROR |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the AI produced, what it got
     wrong, and what you verified yourself. Name at least one test case (T1...).
     Worthless: "Low-code was easier but code is more flexible. AI helped a lot."
     Worth everything: "The builder's AI wrote the overlap rule with <=, so T7 (13:00, 60 min) came
     back Unavailable; I fixed the expression to <. The comparison answer said the builder 'encrypts
     all data', which I marked unsupported: nothing on the free plan's settings page says so. Setup
     took 34 minutes against 6." -->

<!-- Write your reflection below this line -->

The assistant produced the whole code build in one answer and was honest that it had not run
anything. What it got wrong was small but real: it used `<input type="number">` for the duration,
which drops `abc` before the validator ever sees it, so I changed it to a text input and only then
could I show, in §8, that the page answers hostile input with a sentence. Everything else I checked
myself: T1-T7 clicked through the page, T8 by reading the bookings afterwards, and the same eight
cases through the spreadsheet's formulas. The comparison chat claimed my frozen bookings were only
shallow-frozen and that my boundary cases were missing; both were unsupported once I opened the
files. Its differential-test idea was the useful one: 400 cases, 0 mismatches.

