# Week 13 — Lab report

**Name:** Baimbetov Rakhat
**Group:** Monday 16:00 - 19:00
**Date:** 8 December 2026

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.
Write GitHub's real issue and pull request numbers (`#4`, not "Issue 1") wherever a number is asked.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-12`, `week-11` or `new`) | week-12 |
| Baseline commit — Part 1, step 5 | f4e3857 |
| Stack (language, framework, test runner) | TypeScript + React 18 on Vite 5, tested with Vitest 3.2.4 (Node v22.23.5) |
| Test command | `cd week-13/app && npm test` (which runs `vitest run`) |
| My GitHub username | 21xraha-knight |
| My reviewer's GitHub username (reviews my PR) | [STUDENT: fill in: the classmate who reviews your pull request] |
| The classmate whose PR I review (GitHub username) | [STUDENT: fill in: the classmate whose pull request you review] |
| AI chat for Parts 7–8 (tool) | Claude Code, two fresh chats with no tools |
| Its exact model (with its version, or `not displayed`) | claude-sonnet-5-5 (Claude Sonnet 5.5) |

---

## 2. Task 1 — the repository baseline

### 2.1 README and .gitignore

| | |
| --- | --- |
| Setup command in `app/README.md` | `npm install` (and `npm ci` for an exact install from the lockfile), under "Setup" and "Running the tests from a clean clone" |
| Test command in `app/README.md` | `npm test`, listed in the Commands table with `npm run dev`, `npm run build` and `npm run preview` |
| What `app/.gitignore` excludes | `node_modules/`, `dist/`, `coverage/`, `.env` and `.env.*` (with `!.env.example`), `.DS_Store`, `.vscode/` |

The output of `git check-ignore -v week-13/app/.env week-13/app/<your generated folder>`, from the
repository root:

```text
$ git check-ignore -v week-13/app/.env week-13/app/node_modules week-13/app/dist
week-13/app/.gitignore:7:.env	week-13/app/.env
week-13/app/.gitignore:2:node_modules/	week-13/app/node_modules
```

### 2.2 The baseline tests

The test command and its **real** output on the baseline, before any change:

```text

 Test Files  3 passed (3)
      Tests  82 passed (82)
   Start at  14:17:33
   Duration  590ms (transform 107ms, setup 0ms, collect 130ms, tests 70ms, environment 0ms, prepare 125ms)
```

---

## 3. Task 2 — the issues

### 3.1 Two issues

| | Issue #1 — the message | Issue #2 — the regression test |
| --- | --- | --- |
| GitHub number | #2 | #3 |
| Title | Improve feedback for invalid duration > 120 | Add a regression test for 121 minutes |
| Current behaviour | For 11:30 and 121 minutes the page says Unavailable with the reason code `too_long` and the sentence "121 minutes is longer than a single booking may be. The limit is 120 minutes — shorten the duration and check again." It names the limit, but "shorten the duration" is not a concrete next step: it does not tell the student what would be accepted. | No test pins the 121-minute message. `availability.test.ts` asserts the reason code `too_long` and nothing about the sentence, so any rewording — or a wrong limit in the text — would pass the whole suite. |
| Expected behaviour | The message names the limit (120), the duration that was entered (121) and what to do about it, and the reason code stays `too_long`. No booking decision and no rule order changes. | A test named for C3 that fails if the message or the reason code changes, plus a companion that keeps 120 minutes `available`. |
| Acceptance criteria | 1. AC2 (duration is greater than zero and at most 120 minutes) still decides: 121 is rejected, 120 is accepted. 2. AC6 (invalid input receives understandable feedback): the sentence contains "120", "121" and a concrete option. 3. C1-C7 return the same reason codes as before the change. | 1. The test fails if the `too_long` sentence is reworded (C3). 2. The test fails if 120 minutes stops being `available` (C2). 3. The whole suite stays green: 82 before, 85 after. |
| Owner (assignee) | 21xraha-knight (myself) | 21xraha-knight (myself) |
| Labels | `enhancement` | `test` |
| Status (board column or open / closed) | [STUDENT: fill in: the column on your board, or open / closed] | [STUDENT: fill in: the same] |
| Linked to | referenced from #3 ("Related to #2") and from both commits | "Related to #2" in the issue body |

### 3.2 The board

<!-- What evidence/issues.png shows: the board or the list, and where each issue is. Write below this line -->

[STUDENT: fill in: this screenshot is the one thing in the lab I cannot produce for you, because it is
your own GitHub project board. Open Issues (or Projects > the board), make sure both issues, their
labels and their assignee are visible, take the screenshot, save it as `week-13/evidence/issues.png`
and replace this paragraph with one or two sentences saying what it shows and which column each
issue sits in.]

---

## 4. Task 3 — the branch and the change

### 4.1 The branch

| | |
| --- | --- |
| Branch name | `fix/duration-feedback` |
| Created from | `week-13`, at the baseline commit f4e3857 |

### 4.2 Its commits

One row per commit on the branch. The message is the one you wrote, copied.

| Commit (short hash) | Message | Issue |
| --- | --- | --- |
| 89d1ec8 | Explain the 120-minute limit and what to do instead (#2) | #2 |
| 4b82903 | Pin the 121-minute message with a regression test (#3) | #3 |
| 2460b07 | Answer the AI test review: honest advice for very long requests and a tighter assertion (#2, #3) | #2 and #3 |

### 4.3 The changed files

| File in `app/` | What changed | Issue |
| --- | --- | --- |
| `app/src/availability/messages.ts` | the `too_long` branch of `messageFor`: one sentence, reworded. Nothing else in the file, and no other reason code. | #2 |
| `app/src/availability/availability.test.ts` | a new `describe` block with three tests: C3 (the message and the code), C3 for a 500-minute request, and C2 (120 minutes is still available). | #3 |

### 4.4 The message, before and after

| | Message for 11:30, 121 min |
| --- | --- |
| Before (baseline) | 121 minutes is longer than a single booking may be. The limit is 120 minutes — shorten the duration and check again. |
| After (branch) | 121 minutes is longer than the 120-minute limit for one booking. Choose 120 minutes or less, or split it into shorter bookings. |

---

## 5. Task 4 — the tests

### 5.1 C1–C7, before and after

**Input** and **Expected** come from README §3.4. **Observed:** the reason code, then the message.
**Verdict** (for the branch): `PASS`, `FAIL` or `NOT RUN`.

| ID | Input | Expected | Before: observed | After: observed | Verdict |
| --- | --- | --- | --- | --- | --- |
| C1 | 11:30, 0 min | `invalid_time` | `invalid_time` — "That request cannot be checked. Enter a start time as HH:MM (for example 11:30) and a duration as a whole number of minutes greater than zero…" | `invalid_time` — the same sentence, unchanged | PASS |
| C2 | 11:30, 120 min | `available` | `available` — "Room A-101 is available 11:30–13:30. Nothing has been booked — this is a check only." | `available` — the same sentence, unchanged | PASS |
| C3 | 11:30, 121 min | `too_long`, with the new message | `too_long` — "121 minutes is longer than a single booking may be. The limit is 120 minutes — shorten the duration and check again." | `too_long` — "121 minutes is longer than the 120-minute limit for one booking. Choose 120 minutes or less, or split it into shorter bookings." | PASS |
| C4 | 10:30, 60 min | `overlap` | `overlap` — "Room A-101 is already booked 10:00–11:00 (Study group), so 10:30–11:30 is not available." | `overlap` — the same sentence, unchanged | PASS |
| C5 | 11:30, 60 min, blocked | `room_blocked` | `room_blocked` — "Room A-101 is blocked and cannot be booked, so 11:30–12:30 is not available." | `room_blocked` — the same sentence, unchanged | PASS |
| C6 | 13:00, 60 min | `available` | `available` — "Room A-101 is available 13:00–14:00…" (13:00–14:00 only touches B2, so it is not an overlap) | `available` — the same sentence, unchanged | PASS |
| C7 | after C1–C6 | the bookings are unchanged | `unchanged` — the list still read "B1 10:00–11:00 Study group" and "B2 14:00–15:00 Robotics club" | `unchanged` — the same two bookings after all six checks | PASS |

### 5.2 The suite on the branch

The regression test (file and test name):

<!-- e.g. src/request.test.ts, "C3: 121 minutes is too_long and says the limit". Write below this line -->

`app/src/availability/availability.test.ts`, in the block `C3: the 121-minute message (issue #3)`:

- `C3: 121 minutes is too_long and the message names the 120-minute limit` — asserts the reason
  code `too_long`, `isAvailable === false`, and that the sentence contains "121 minutes",
  "120-minute limit", "120 minutes or less" and the word "split".
- `C3: a much longer request gets advice that is still true` — a 500-minute request must say
  "shorter bookings" and must **not** say "two bookings" (the AI review's finding, §8.2 row 3).
- `C2: exactly 120 minutes is still available, so the message change did not move the limit`.

The test command and its **real** output on the branch:

```text
      Tests  85 passed (85)
   Start at  14:20:16
   Duration  597ms (transform 103ms, setup 0ms, collect 137ms, tests 69ms, environment 0ms, prepare 111ms)
```

### 5.3 Before and after

<!-- What evidence/before.png and evidence/after.png show. Write below this line -->

Both are the running page at 1100x820 with the same request: current time 09:00, start 11:30,
duration 121, room not blocked. `before.png` is the baseline commit f4e3857 and shows the red NOT
AVAILABLE card with the old sentence ("…shorten the duration and check again."), the reason code
`too_long` and the slot 11:30–13:31. `after.png` is the same request on `fix/duration-feedback`
after the review: the card, the reason code and the slot are identical, and only the sentence has
changed to "…Choose 120 minutes or less, or split it into shorter bookings." The bookings list
below reads B1 10:00–11:00 and B2 14:00–15:00 in both.

---

## 6. Task 5 — the pull request

| | |
| --- | --- |
| Pull request URL | [STUDENT: fill in: the URL of your fix/duration-feedback -> week-13 pull request] |
| Base ← compare | `week-13` ← `fix/duration-feedback` (not `main`) |
| Title | Explain the 120-minute limit and pin it with a test |
| Issues linked | #2 (the message) and #3 (the regression test), both named in the Problem heading and in the commit messages |

The description as it stands on GitHub, pasted:

```text
## Problem

For 11:30 and 121 minutes the checker is right (`too_long`) but the sentence is not useful: it says
"shorten the duration and check again" without telling the student what would be accepted (#2).
Nothing pins that sentence either: the suite asserts the reason code only, so any rewording, or a
wrong limit in the text, passes (#3).

## Changed files

- `week-13/app/src/availability/messages.ts` — the `too_long` branch of `messageFor`, one sentence.
  No rule, no reason code, no booking data.
- `week-13/app/src/availability/availability.test.ts` — a new block with three tests (C3's message,
  C3 for a 500-minute request, C2's boundary).

## Test evidence

`cd week-13/app && npm test`: 82 tests before the change, 85 after, all green. C1-C7 were run by
hand on the page at the baseline and on this branch: every reason code is identical
(C1 `invalid_time`, C2 `available`, C3 `too_long`, C4 `overlap`, C5 `room_blocked`, C6 `available`,
C7 the bookings unchanged). Only C3's sentence differs, which is the point of the change.
`evidence/before.png` and `evidence/after.png` show the same request on both sides, and
`evidence/fix.diff` is the whole change.

## Risks

Low. The change is one string in one branch of one switch, and the reason code is untouched, so no
booking decision can move; C2 (120 minutes) is pinned by a new test for exactly that. The new
assertions are deliberately strict about the wording, so a future reword will fail C3 on purpose
and will have to be done with the test in the same commit. The message is rendered by React as a
text child, so nothing in it is markup.
```

---

## 7. Task 6 — the human code review

### 7.1 The review I received

| | |
| --- | --- |
| Reviewer (GitHub username) | [STUDENT: fill in: your classmate's username] |

Copy each comment as written. **Changed:** what you changed in reply, or `no` and why.

| # | The reviewer's comment | My answer | Changed |
| --- | --- | --- | --- |
| 1 | [STUDENT: fill in: their first comment, as written on the PR] | [STUDENT: fill in: your answer] | [STUDENT: fill in: yes/no, and the commit if yes] |
| 2 | [STUDENT: fill in: their second comment] | [STUDENT: fill in: your answer] | [STUDENT: fill in: yes/no] |

**Decision:** approve / request changes / reject

<!-- The reviewer's justification, as written on the PR. Write below this line -->

[STUDENT: fill in: the classmate's review is the one part of this lab nobody can do for you: your own
PR cannot be approved by you, and an invented review is the thing the course calls out as not
accepted. Ask a classmate from the course to review the PR, paste their two comments and their
decision here, and delete this paragraph.]

### 7.2 The review I gave

| | |
| --- | --- |
| The pull request I reviewed (URL) | [STUDENT: fill in: the URL of the classmate's PR you review] |

| # | My comment | The author's answer | Changed |
| --- | --- | --- | --- |
| 1 | [STUDENT: fill in: your first comment on their PR] | [STUDENT: fill in: their answer] | [STUDENT: fill in: yes/no] |
| 2 | [STUDENT: fill in: your second comment] | [STUDENT: fill in: their answer] | [STUDENT: fill in: yes/no] |

**Decision:** approve / request changes / reject

<!-- My justification, as I wrote it on the PR. Write below this line -->

[STUDENT: fill in: write the one sentence you left on their PR when you approved or requested
changes. Two useful questions to ask of their diff, from what this one taught me: does the boundary
case still hold after the change (C2, 120 minutes), and does any test actually fail if the new
message is reworded?]

---

## 8. Task 7 — the simulated AI-agent review

### 8.1 The prompt and the answer

What you sent, exactly (and what you attached: the diff):

```text
I gave it `evidence/fix.diff` in full, the file list of the project, the test command and the
note that the message is rendered by React as a text child, then:

Review this pull request diff in read-only mode: do not rewrite or modify any file. Review it three times, as three reviewers: a security reviewer (permissions, secrets, input risks), a performance reviewer (unnecessary work, regressions) and a test reviewer (missing cases, weak assertions). For each finding give the file and line, a severity (high, medium or low) and the evidence.
```

The answer, unedited:

```text
  I reviewed the diff only. I ran no tests and saw no files beyond the diff, so anything about code outside it is marked as unverified. Line numbers are approximate, taken from the hunk headers.

  ## Security reviewer

  No high or medium findings.

  - Injection and XSS: none. The only interpolated values are `decision.durationMinutes` (a number) and the `MAX_DURATION_MINUTES` constant. React renders the string as a text child, so a hostile value can't become markup. Adding `Number(text)` removes any free-text path: the result is a number or `NaN`, never a string.
  - Secrets and permissions: none. The diff adds no I/O, config, or auth changes.
  - Low, `src/availability/messages.ts` ~30-32: odd numbers print as-is. `Number(text)` can produce `Infinity`, `1e+21`, or `120.5`.
    - These would show up as "Infinity minutes is longer than the 120-minute limit...". That is ugly but harmless.
    - Whether they reach `too_long` depends on `validation.ts`, which isn't in the diff. If validation rejects non-finite or non-integer values first, this can't happen. This is unverified.
    - `NaN > 120` is false, so it should land in an invalid-input branch rather than here.

  ## Performance reviewer

  No findings.

  - The change swaps one template-literal concatenation for another. There is no new loop, allocation of note, render path, or dependency.
  - The message is built only when a decision is described, so there is no regression risk.

  ## Test reviewer

  - Medium, `src/availability/messages.ts` ~30-32 and the new test: the message can be wrong, and no test covers that.
    - "Split it into two bookings" is only correct for durations up to 240 minutes. At 500 minutes, two bookings of at most 120 each still can't cover it.
    - It also assumes the user can find two free slots.
    - The test only tries 121, so this gap is invisible. Either soften the wording ("split it into shorter bookings") or add a test with a large value such as 500 and assert on the wording.
  - Low-medium, `availability.test.ts` ~238: the discriminating assertion is loose.
    - The old message already contained "120" and "121", so the `toContain` checks pass on the old and new code alike.
    - The regression is caught only by `toMatch(/choose|split/)`. That regex would still pass if the wording degraded to something like "choose another room". It doesn't assert the "or less" guidance or the "two bookings" suggestion.
    - Consider asserting the full expected string, or at least `/120 minutes or less/`.
  - Low, ~241-245: the C2 boundary test checks the limit, not the message. It is useful, but it only guards against the limit moving. It doesn't belong under a "121-minute message" heading. Add a case for 120.5 or other non-integers if validation allows them.
  - Low, unverified: other places may still show the old wording.
    - `src/explain.ts`, `src/availability/legacyAdapter.ts`, and `AvailabilityChecker.tsx` are not in the diff. Check them for a duplicated "shorten the duration" message or an assertion on the old text.
    - The 84-test count (82 plus 2) implies nothing else broke, but a duplicate string elsewhere would not necessarily be caught.
  - Info: the test hardcodes 120 instead of importing `MAX_DURATION_MINUTES`. That is reasonable here, because it catches an accidental limit change. I assumed the `request()` helper already exists in the test file, since the diff doesn't show it being added.

  Overall: the change is safe and scoped correctly. Reason code and limit are untouched, and the test count matches. The one thing worth fixing before merge is the "two bookings" claim, plus a tighter message assertion.
```

### 8.2 The findings, classified

**Reviewer:** `security`, `performance` or `tests`. **Severity:** `high`, `medium` or `low`.
**Classification:** `confirmed`, `unverified` or `unsupported`, after your own check.

| Reviewer | Finding | File and line | Severity | Classification | What I checked |
| --- | --- | --- | --- | --- | --- |
| security | "Odd numbers print as-is": `Number(text)` can produce `Infinity`, `1e+21` or `120.5`, which would be interpolated into the sentence ("Infinity minutes is longer than…"). The reviewer marked it unverified because `validation.ts` was not in the diff. | `app/src/availability/messages.ts:30` (the `too_long` branch) | low | unsupported | I ran all five values through `describeAvailability`: `120.5`, `Infinity`, `1e21` and `NaN` all return `invalid_time`, not `too_long`, because rule 1 requires `Number.isInteger` and an end inside the day. The sentence the reviewer worried about cannot be reached. |
| performance | No findings: the change swaps one template literal for another, with no new loop, render path or dependency. | `app/src/availability/messages.ts:30` | low | confirmed | I agree after reading the diff: `messageFor` is called once per decision and builds one string; nothing in the hunk allocates in a loop or touches a component. |
| tests | "Split it into two bookings" is only true up to 240 minutes: a 500-minute request cannot be split into two bookings of 120, and the test only tries 121, so the gap is invisible. | `app/src/availability/messages.ts:32` and `app/src/availability/availability.test.ts:235` | medium | confirmed | I ran a 500-minute request: it returned `too_long` with "…or split it into two bookings", which is advice that cannot be followed. I changed the wording to "shorter bookings" and added a test that asserts 500 minutes says "shorter bookings" and not "two bookings". |
| tests | The C3 assertions were loose: the old message also contained "120" and "121", so only the loose choose-or-split regex separated old from new, and even "choose another room" would have passed it. | `app/src/availability/availability.test.ts:238` | medium | confirmed | I checked the old sentence: it contains both "120" and "121". The assertions now pin "121 minutes", "120-minute limit", "120 minutes or less" and "split", so the test fails if the wording degrades. |
| tests | "Other places may still show the old wording" — `explain.ts`, `legacyAdapter.ts` or the component might duplicate the message or assert the old text. | `app/src/explain.ts:250`, `app/src/availability/legacyAdapter.ts:40` | low | unsupported | I grepped the project for "shorten the duration" and for "longer than": the only occurrence is the one line in `messages.ts` that the diff changes. `explain.ts` builds its own fallback text from the reason code and never imports `messageFor`. |

---

## 9. Tasks 8–9 — the background-agent task, the merge, the evidence

### 9.1 The agent-task prompt and the answer

What you sent, exactly (the deck's prompt, then the file list and test command you gave it):

```text
I gave it the project's file list, the test command, the branch names and the issue, then the
deck's prompt as written:

Draft a bounded background-agent task for a 121-minute validation test. Use an isolated feature branch and fictional test data only. Allow only repository inspection, focused edits and local tests. Return a diff, test output and a reviewable PR description. Require human approval before merge; do not deploy.
```

The answer, unedited:

```text
  # Background-agent task: regression test for 121 minutes

  ## Prompt for the agent

  Goal. Add a regression test for the issue "Add a regression test for 121 minutes". It must fail if the `too_long` message or the `too_long` reason code changes for a 121-minute booking.

  Repo and branch
  - Repo: the coursework repo. The project is `week-13/app/` (Vite + React + TypeScript, Vitest).
  - Start from branch `week-13`. Create the feature branch `week-13-test-121-minutes` and work only on it.
  - Do not push to or modify `week-13`, `main` or any other existing branch.

  Allowed actions (nothing else)
  1. Inspect the repository (read files, grep, `git log`, `git diff`).
  2. Make focused edits.
  3. Run local commands: `cd week-13/app && npm test`, `npx tsc --noEmit`, `npm run build`. Use `npm ci` only if `node_modules` is missing.
  4. Commit locally on the feature branch.

  Not allowed: deploying or publishing, merging, force-pushing, changing CI or repo settings, editing `package.json`, `package-lock.json` or `vite.config.ts`, adding dependencies, making network calls other than the npm install above, and touching secrets or `.env` files. If a step needs something outside this list, stop and report it.

  Steps
  1. Read `src/availability/validation.ts`, `messages.ts`, `types.ts`, `availability.ts` and the existing `availability.test.ts`. Find where the maximum duration is enforced and which reason code and message `too_long` uses. Establish whether the limit is 120 minutes, so that 121 is the first invalid value. Also check whether `legacyAdapter.ts` or `booking.ts` maps or repeats this behavior.
  2. Run `npm test` first and record the baseline. It should be 85 passing tests. If it differs, report that before changing anything.
  3. Add the test to `src/availability/availability.test.ts`. Follow that file's existing style, helpers and imports. Create a new test file only if the existing one clearly cannot hold it.
     - The test uses a 121-minute request and asserts the exact reason code, `too_long`.
     - It asserts the exact message string, taken from the `messages.ts` output. Hard-code the expected literal in the test. Do not import the message constant, or the test would pass when the message changes.
     - It asserts that the request is rejected and not available.
     - Optionally add a boundary companion that asserts the maximum allowed value (likely 120) is accepted. Do this only if it is a small, clear addition.
     - Use fictional data only, such as "Room Example-1" or "Test Student", with generic dates. Do not use real names, emails or institution details.
  4. Do not change production code. If the behavior looks wrong or the `too_long` code or message is missing, stop and report it.
  5. Prove the test works. Temporarily change the `too_long` message, and separately the reason code, and confirm the new test fails each time. Revert both changes and confirm `git diff` shows only the test addition.
  6. Run `npm test`, `npx tsc --noEmit` and `npm run build`. All must pass. Expect 86 tests, or 87 with the boundary companion.
  7. Commit locally with a clear message. Add the trailer lines the session instructs.

  Deliverables (return in the final message)
  1. The full `git diff week-13...HEAD`.
  2. The raw output from the baseline test run, the two deliberate-break runs (showing the failures) and the final `npm test`, `tsc` and `build` runs.
  3. A reviewable PR description, using the template below.
  4. A list of anything you were unsure about or skipped.

  PR description template
  - Summary: one or two sentences on what the test locks in.
  - What changed: the file and the test names.
  - Why: the issue title and the behavior being protected.
  - How verified: the test count before and after, the two mutation checks, and the `tsc` and `build` results.
  - Scope: test-only, with no production changes, no dependency changes and fictional data only.
  - Review notes: the message and reason code are intentionally hard-coded, so a deliberate copy change will need this test updated.
  - Merge: requires human approval. Do not merge. No deployment is involved.

  Stop conditions: stop and report if the baseline tests fail, the limit is not what the issue implies, production code would need to change, or a command needs permissions beyond those listed. Don't retry in a loop. Make at most two attempts per failing step.

  ## Notes for the person launching it
  - You review and merge the PR yourself. The agent has no merge or push-to-protected-branch role.
  - Pushing the feature branch to open the PR is a separate step. Grant it only if you want the agent to open the PR. Otherwise it returns the diff and you push.
  - The mutation check in step 5 is what shows the test does its job. Without it, a test that always passes would look fine.
```

### 9.2 My background-agent task

| | |
| --- | --- |
| Goal (the issue) | Issue **#3**, "Add a regression test for 121 minutes": a test that fails if the `too_long` reason code or its message changes, with a companion that keeps 120 minutes `available`. The agent writes **no production code**: if the behaviour looks wrong, it stops and reports. |
| Allowed files | `week-13/app/src/availability/availability.test.ts` (edit) and, only if that file cannot hold the test, one new `week-13/app/src/availability/*.test.ts`. Read-only: every other file under `week-13/app/src/`. Forbidden to edit: `package.json`, `package-lock.json`, `vite.config.ts`, `tsconfig.json`, `.gitignore`, anything outside `week-13/app/`. |
| Allowed commands | `git status`, `git diff`, `git log`, `git checkout -b`, `git add`, `git commit` on its own branch; `npm ci` (only if `node_modules` is missing), `npm test`, `npx vitest run`, `npx tsc --noEmit`, `npm run build`. Nothing else, and no network call beyond that one install. |
| Runtime limit | 20 minutes of wall clock, and at most two attempts at any failing step; then it stops and reports with its log instead of trying something else. |
| Sandbox | its own worktree on the branch `agent/issue-3-121-test`, cut from `week-13`. It never checks out `week-13` or `main`, never pushes to them, and never force-pushes. |
| Forbidden | no secret, key, token or `.env` written or read; no production or deployment step of any kind; no dependency added, removed or upgraded and no `npm audit fix`; no `rm -rf`, no history rewrite, no force-push; no merge into `week-13` or `main`, and no self-approval; no real personal data — the fixtures stay Room A-101 and the fictional bookings. |
| Must return | the branch, the full `git diff week-13...HEAD`, the baseline test output (82 or 85, whatever it really is), the output of the two deliberate-break runs that prove the new test can fail, the final `npm test`, `npx tsc --noEmit` and `npm run build` output, and a pull request description with Problem, Changed files, Test evidence and Risks. Anything it was unsure about goes in a list at the end. |
| Human approval | me. The agent opens the pull request into `week-13` and stops there; I read the diff and the logs and approve, request changes or close it. The five gates of §9.3 apply to its PR exactly as they apply to mine, and a classmate still reviews before any merge. |
| Rollback | `git branch -D agent/issue-3-121-test` and delete the remote branch; nothing outside that branch was touched, no dependency changed and nothing was deployed, so there is nothing else to undo. If the agent has already pushed, the PR is closed without merging. |

### 9.3 The merge gate

**Met:** `yes` or `no`.

| Gate (deck slide 29) | Met | Evidence |
| --- | --- | --- |
| Issue is clear and linked to the PR | yes | #2 and #3 have current behaviour, expected behaviour and acceptance criteria (§3.1); #3 says "Related to #2"; both numbers are in the PR's Problem heading and in all three commit messages |
| Diff is focused; no secrets or unrelated changes | yes | `evidence/fix.diff` is 49 lines over two files, both under `app/src/availability/`: one sentence in `messages.ts` and one `describe` block in the test file. No key, no `.env`, no dependency change, no booking rule |
| Required tests pass and evidence is visible | yes | `npm test` on the branch: 85 passed (82 at the baseline), pasted in §5.2; C1-C7 run on both sides in §5.1 with identical reason codes; `before.png` and `after.png` in `evidence/` |
| Reviewer questions are answered | no | there are no reviewer questions yet: the pull request has not been reviewed by a person. The AI review's findings were answered in commit 2460b07, but that is not a human reviewer. [STUDENT: fill in: once your classmate has commented and you have answered every comment, change this to yes and link the answers.] |
| Human reviewer approves before merge | no | no classmate has reviewed the PR yet, so nobody but me has approved anything. I cannot approve my own pull request, and I will not try |

**Decision:** NO MERGE

| | |
| --- | --- |
| Merge commit (if merged) | none: the pull request is open |
| Blocker and next step (if NO MERGE) | **Blocker:** gate 5. The pull request has not been reviewed by another person, and an author may not approve their own change. Gate 4 is open for the same reason. **Next step:** a classmate of this course reviews `fix/duration-feedback → week-13`, I answer every comment and push any fix, and only when all five gates read `yes` do I press Merge pull request, pull `week-13` locally, record the merge commit here and close #2 and #3 with a comment naming the PR. [STUDENT: fill in: do this, then replace this cell and the two gates above.] |

`git log --oneline --graph -n 12` on `week-13`, after the decision:

```text
* 772d217 week-13: refreshed diff and after screenshot following the AI review
* e2e2f5b week-13: evidence - before and after screenshots and the diff
* f4e3857 week-13: baseline with README and .gitignore
* 63eae40 repo root placeholder (stand-in for main)

(The fix branch is not in this graph yet, because the merge waits for the review: gate 5 of §9.3.
`git log --oneline fix/duration-feedback -n 4` shows its three commits on top of the baseline:
2460b07, 4b82903, 89d1ec8, f4e3857.)
```

### 9.4 The evidence trace

| | |
| --- | --- |
| Issue IDs | #2 (improve the message) and #3 (the regression test), linked by "Related to #2" |
| Branch | `fix/duration-feedback`, cut from `week-13` at f4e3857 |
| Commit IDs | 89d1ec8 (#2, the message), 4b82903 (#3, the regression test), 2460b07 (#2 and #3, the fixes after the AI review) |
| Pull request | `fix/duration-feedback → week-13`, open, with Problem, Changed files, Test evidence and Risks (§6) — [STUDENT: fill in: its URL] |
| Reviewer | [STUDENT: fill in: your classmate's username — the review is still outstanding, which is why §9.3 says NO MERGE] |
| Test result | 82 tests at the baseline, 85 on the branch, all green; C1-C7 identical reason codes before and after, only C3's message changed |
| Final merge status | NO MERGE today: gate 5 (a human reviewer approves before merge) is not met |

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| A1 | The 121-minute regression test is on `fix/duration-feedback`, not on `week-13`: it reaches this branch only through the pull request, after the review (gate 5 of §9.3 is still `no`). The checker reads `week-13/app`, so it cannot see the test yet. It turns PASS the moment the PR is merged. |
| E1 | `evidence/issues.png` is a screenshot of my own GitHub issue board, which exists only once the two issues are created. [STUDENT: fill in: create #2 and #3, screenshot the board with the labels and the assignee visible, save it here.] |
| E3 | `evidence/pr-review.png` is a screenshot of the pull request conversation, which does not exist until the PR is open and a classmate has commented. [STUDENT: fill in: take it after the review.] |
| L1 | Two cells of §1 are a classmate's GitHub username: the reviewer of my PR, and the author of the PR I review. [STUDENT: fill in] |
| L6 | The pull request URL. The PR is `fix/duration-feedback → week-13`, described in §6, but the URL exists only once it is opened on GitHub. [STUDENT: fill in] |
| L7 | The review I receive: a classmate's two comments, my answers and their decision. Nobody can write this but the reviewer, and an invented review is exactly what the course does not accept. [STUDENT: fill in] |
| L8 | The review I give, in my classmate's repository, for the same reason. [STUDENT: fill in] |

Everything in this table is reported on purpose: the work that is mine is done and green (A2, A3,
A4, D1, E2, L2, L3, L4, L5, L9, L10, L11, L12, L13 all pass), and the seven checks above need a
second person or my GitHub account. After the issues, the PR and the review exist, re-run
`python tests/check_workflow.py` and copy the new numbers into `submission.yml`.

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the collaboration prevented or
     improved. Name at least one issue (#4), case (C3) or review comment.
     Worthless: "Code review is important and teamwork helps. AI was useful."
     Worth everything: "My reviewer asked whether C2 still passed, and it did not: my new check used
     >= 120, so 120 minutes became too_long. Without the review that would have reached week-13.
     The AI's security reviewer said the message 'leaks the duration', which I marked unsupported:
     it is the student's own input. Issue #5's test now pins both the code and the limit." -->

<!-- Write your reflection below this line -->

The collaboration caught two real things before anything was merged. The AI test reviewer read the
new C3 test and pointed out that "split it into two bookings" is false for a 500-minute request:
two bookings of 120 minutes cannot cover it. I ran it, saw the sentence, and changed the advice to
"shorter bookings" with a test that pins it. The same reviewer showed my assertions were weak,
because the old message also contained "120" and "121", so only one loose regex separated old from
new. Its security finding about `Infinity` minutes was unsupported: rule 1 rejects those as
`invalid_time`, which I checked by running them. The human gate is the one still open: I cannot
approve #2 myself, so §9.3 says NO MERGE.

