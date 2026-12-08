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
| Starting point (`week-11`, `week-10`, `week-08` or `new`) | |
| Baseline commit — Part 1, step 5 | |
| Code-based stack (language, framework, test runner) | |
| Low-code builder | |
| Assistant (tool) | |
| Its exact model (with its version, or `not displayed`) | |
| Where the code build ran (Bolt.new / my computer / Codespace) | |

---

## 2. Task 1 — the baseline

### 2.1 The frozen version

| | |
| --- | --- |
| Current version (commit hash) | |
| The availability function (file and name) | |
| The booking data the page holds now | |
| The behaviour I expect, in one sentence | |

### 2.2 The existing checks

The command you ran and its **real** output, before any change. A project with no checks yet: write
`none:` and why, in the block.

```text
(paste here)
```

### 2.3 The baseline screenshot

<!-- What evidence/baseline.png shows. Write below this line -->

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
| `start` | a time `HH:MM`, the same day | `<input type="time">` bound to `start` | cell B4, formatted HH:MM |
| `durationMinutes` | a whole number of minutes | `<input type="number" min=1 step=1>` | cell B5, a plain number |
| `roomBlocked` | yes / no | a checkbox | cell B6, a yes/no dropdown (data validation) |
| `now` | a time `HH:MM` (09:00 in the tests) | `<input type="time">`, default 09:00 | cell B2, 09:00 |
| `bookings` | the fixed list B1 10:00-11:00 and B2 14:00-15:00, never changed by a check | the `ROOMS` constant in `App.tsx` | rows 10-11 of the sheet, read-only to the formulas |
| `isAvailable` | true / false | the green "Available" or red "Unavailable" line | cell B14, `=IF(reasonCode="available",TRUE,FALSE)` |
| `reasonCode` | one of `invalid_time`, `past_time`, `too_long`, `room_blocked`, `overlap`, `available` | printed under the status as `reasonCode: ...` | cell B13, the nested IF chain |
| `message` | the sentence the student sees | the line under the status, from `messageFor(reasonCode)` | cell B15, a lookup of the same six sentences |

---

## 4. Task 3 — the code-based build

### 4.1 Three parts

| Part | File in `app/` (and function) | What it does |
| --- | --- | --- |
| Validation | | |
| Availability calculation | | |
| UI display | | |

### 4.2 How to run it

```text
(paste here)
```

### 4.3 The implementation prompt and the answer

What you sent, exactly (the deck's prompt with `[environment]` replaced, and the contract if you sent
it):

```text
(paste here)
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
(paste here)
```

### 4.4 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| | | | |
| | | | |

### 4.5 Desktop and narrow screens

<!-- What evidence/code-desktop.png and evidence/code-narrow.png show, and anything you changed so the
     page works at phone width. Write below this line -->

---

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | |
| Plan (must be a free one: say so) | |
| Built-in AI used (`no`, or `yes` and for what) | |
| Export (what is in `lowcode/`) | |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | |
| Duration control | |
| Room-status control | |
| Current-time control | |
| Bookings data (where B1 and B2 live) | |
| Availability workflow (the rules, in order) | |
| Expressions or scripts (paste each one) | |

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| | |

### 5.4 Incomplete, mocked or simulated

<!-- Name every part of the low-code build that is not real. "None" only if true. Write below this line -->

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min | Available · `available` | | | | |
| T2 | 10:30, 60 min | Unavailable · `overlap` | | | | |
| T3 | 11:30, 60 min, blocked = yes | Unavailable · `room_blocked` | | | | |
| T4 | 11:30, 0 min | validation error · `invalid_time` | | | | |
| T5 | 11:30, 121 min | validation error · `too_long` | | | | |
| T6 | 08:00, 30 min | validation error · `past_time` | | | | |
| T7 | 13:00, 60 min (ends when B2 starts) | Available · `available` | | | | |
| T8 | run T1-T7, then look at the bookings | still exactly B1 and B2 · `unchanged` | | | | |

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | | |
| Unresolved defects (a number) | | |

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | | |
| How it is exported | | |
| How it is version-controlled | | |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| | |
| | |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | | | | |
| Permissions and public sharing | | | | |
| Secrets | | | | |
| Connector access | | | | |
| Dependency and platform updates (SCA) | | | | |
| Safe manual runtime checks (DAST) | | | | |

**Only my own builds and my own account were tested:** yes / no

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | | | |
| Build and repair time | | | |
| Customization | | | |
| Security controls | | | |
| Versioning / portability | | | |
| Ongoing cost | | | |

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
(paste here)
```

The answer, unedited:

```text
(paste here)
```

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| | | |
| | | |
| | | |

### 9.4 My recommendation

**Recommended:** code-based / low-code

<!-- At least 40 words, citing your own numbers from §6, §7 and §8. Write below this line -->

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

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
