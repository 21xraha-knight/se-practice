# SIS #06 — Report

**Name:** Baimbetov Rakhat
**Group:** Monday 16:00 - 19:00
**Date:** 2026-12-08

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Application (name, and what it does in one line) | SeatDesk: a small page where a student reserves seats for a fictional student-club event |
| The feature (one line) | Reserve 1 to 4 seats for an event: validate the request, refuse duplicates and over-capacity requests, show the seats left |
| Starting version (`new`, or the commit hash of the unchanged starting version) | new (commit 14a9d26 is the empty starting point) |
| Code-based stack (language, framework) | JavaScript (ES modules), no framework, no dependencies; Node's built-in test runner; plain HTML page |
| Low-code platform and plan | LibreOffice Calc spreadsheet with formulas (saved as .xlsx, also opens in Google Sheets); free, no account |
| Assistant (tool) | Claude Code for the implementation; a separate chat with no tools for the read-only review |
| Exact model (with its version, or `not displayed`) | claude-sonnet-5-5 (the review chat's own model name was not displayed to me) |
| Environment (OS, browser, editor, runtime versions) | Linux (Anthropic cloud sandbox), Google Chrome headless via Playwright, edited through Claude Code's file tools, Node v22.23.5, Python 3.13.18, LibreOffice 24.2.7.2 |

---

## 2. Task 1 — baseline and requirements

### 2.1 User, problem, feature and scope

<!-- 150-250 words: who uses it, what problem it solves, what the feature does, what is in scope
     and what is out of scope. Write below this line -->

SeatDesk is a small tool for the organizer of a student club event. Students who want to attend an event, such as a robotics night or a chess final, currently write to the organizer in a chat, and the organizer counts seats by hand. That produces double bookings, people asking for ten seats at once, and nobody knowing how many places are really left. The feature in this SIS is the seat reservation itself: a student chooses an event, types a student ID and asks for between one and four seats. The system checks the request, and either accepts it and shows how many seats remain, or rejects it with one clear reason in plain words. A student who already holds a reservation for the same event cannot reserve again, and a request larger than the remaining seats is refused without changing anything. In scope: three fictional events with fixed capacities, the validation of the three inputs, the six outcomes of the contract, and the remaining-seat counter for the current session. Out of scope: accounts and login, payments, e-mail confirmations, cancelling a reservation, saving data between sessions, an administrator screen, and any real student records; all names and IDs in the demonstration are invented. The same feature is built twice, once in JavaScript and once as a spreadsheet, so both can be tested against the same eight cases.

### 2.2 Acceptance criteria

Four to six, AC1–AC6. **Kind:** `normal`, `invalid input` or `failure`. At least one `invalid input`
and one `failure`.

| ID | Observable criterion | Kind | How I check it |
| --- | --- | --- | --- |
| AC1 | A valid request (an event, a 3-12 character ID, 1-4 seats) is accepted, the page says how many seats were reserved and the remaining-seat number for that event goes down by exactly that amount. | normal | Case T1 and T2: read the message and the remaining number before and after. |
| AC2 | A request for 0 or any other number outside 1-4, or text that is not a whole number, shows `Choose 1 to 4 seats.` and changes no remaining-seat number. | invalid input | Case T3 (0 seats) and T4 (`abc`): compare the remaining numbers before and after. |
| AC3 | An empty or unsafe student ID (empty, or containing characters such as `<` and `>`) is rejected with `Student ID must be 3 to 12 letters or digits.` and is never shown as markup. | invalid input | Case T5 (empty) and T8 (a script tag): read the message, look at the page for any executed script. |
| AC4 | Sending the same student and event a second time is rejected as a duplicate with `You already have a reservation for this event.` and the remaining number does not move. | failure | Case T6: repeat the T1 request and compare remaining seats. |
| AC5 | A request for more seats than remain is rejected with the number that is left (`Only 3 seats left for this event.`) and nothing is reserved. | failure | Case T7: ask for 4 seats on the 3-seat event. |

### 2.3 Feature contract

| Part | Specification |
| --- | --- |
| Inputs (types, allowed ranges) | `eventId`: one of `E1` (Robotics Night, 10 seats), `E2` (Chess Final, 4 seats), `E3` (Career Talk, 3 seats). `studentId`: text, after trimming spaces 3-12 characters, letters and digits only, compared without regard to case. `seats`: text typed by the user that must be a whole number written with digits only, from 1 to 4 (so `2.5`, `1e0`, `0x2`, `-1` and `abc` are not allowed). |
| Outputs | A result with `accepted` (true/false), a `reason` code, a `message` for the user and `remaining` (the seats left for that event after the decision). Reason codes: `invalid_event`, `invalid_student`, `invalid_seats`, `duplicate`, `full`, `accepted`. |
| Rules | Checked in this order, the first that applies decides: 1 the event must exist (`invalid_event`); 2 the student ID must be valid (`invalid_student`); 3 the seats must be a whole number 1-4 (`invalid_seats`); 4 the same student ID (case-insensitive) must not already hold an accepted reservation for the event (`duplicate`); 5 the seats must not exceed the remaining seats (`full`); otherwise the reservation is accepted and `remaining` goes down by `seats`. A rejected request changes nothing. |
| Error feedback | `invalid_event`: `Choose an event from the list.` `invalid_student`: `Student ID must be 3 to 12 letters or digits.` `invalid_seats`: `Choose 1 to 4 seats.` `duplicate`: `You already have a reservation for this event.` `full`: `Only N seats left for this event.` (`This event is full.` when none are left). `accepted`: `Reserved N seats. M left.` |

Example data, at least three rows:

| # | Input | Expected result |
| --- | --- | --- |
| 1 | E1, `S100`, 2 | accepted, `Reserved 2 seats. 8 left.`, remaining 8 |
| 2 | E2, `S200`, 4 | accepted, `Reserved 4 seats. 0 left.`, remaining 0 |
| 3 | E3, `S300`, 4 | rejected `full`, `Only 3 seats left for this event.`, remaining 3 |

---

## 3. Task 2 — code-based implementation

### 3.1 Structure

The file in `code/` for each part (add the function name if you like: `code/logic.js: decide`).

| Part | File in `code/` | What it does |
| --- | --- | --- |
| Input validation | `src/validate.js` (`validateRequest`) | checks event, student ID and seats in contract order and returns a clean request or a reason code; no DOM, no state |
| Core logic | `src/logic.js` (`createStore`, `reserve`) | applies the duplicate and capacity rules, updates the seats left, returns `{accepted, reason, remaining}`; no text for the user |
| User-facing output | `src/view.js` (`messageFor`, `renderResult`, `renderRemaining`) | turns a result into the contract's message and puts it on the page with `textContent` |

### 3.2 Build and run

The commands, exactly as in `code/README.md`:

```text
cd sis-06/code
node --test test/*.test.mjs
node run-cases.mjs
python3 -m http.server 8080
# then open http://127.0.0.1:8080/index.html in a browser
```

### 3.3 Demonstration

<!-- Name the screenshot(s) in evidence/ (code-....png) and say what each shows. Write below this line -->

`evidence/code-accepted.png` shows the page after T1 (E1, S100, 2 seats): the green message `Reserved 2 seats. 8 left.` and the seats-left list with E1 at 8 of 10. `evidence/code-duplicate.png` shows the same page after T6, the same request again: the red message `You already have a reservation for this event.` and E1 still at 8. Both were taken from the real page served on my own machine and driven with a browser script.

### 3.4 AI prompts, edits and my own decisions

**Kind:** `prompt` (what you asked), `edit` (a substantive change to the AI's output) or `decision`
(a choice you made yourself). At least three rows, at least one `prompt` and one `decision`.

| # | Kind | What | Why |
| --- | --- | --- | --- |
| 1 | decision | I chose a seat reservation with three inputs and one ordered rule list, and wrote the eight cases before building anything (commit a52b01b) | the rules must be expressible with spreadsheet formulas too, and cases written after the code tend to test what was built |
| 2 | prompt | I asked the assistant to implement the contract of 2.3 as plain ES modules with validation, logic and view in three files, no dependencies, plus a page that shows the result as text | to get the three-part structure the task asks for and to keep the software supply chain empty |
| 3 | decision | The seats left live in memory only: no localStorage, no file, no server | keeps the scope small and avoids storing anything about students, even invented ones |
| 4 | prompt | I sent the code, the contract and the five areas to a separate chat with no tools and told it not to change anything | an independent read-only review of code the assistant itself wrote the first version of |
| 5 | edit | After findings 2 and 3 I replaced `Number(raw.seats)` with a digits-only pattern plus a range check, and `events[id]` with `Object.hasOwn` | the first draft accepted `1e0`, `0x2` and `constructor`, see 6.2 |
| 6 | decision | I made `02` invalid for seats, as the spreadsheet already does | the contract says digits only; one rule for both versions keeps T-cases identical |

---

## 4. Task 3 — low-code implementation

### 4.1 Platform

| | |
| --- | --- |
| Platform | LibreOffice Calc spreadsheet with formulas (also opens in Google Sheets) |
| Plan (`free` and its name) | free (LibreOffice Calc, installed locally, no account; Google Sheets free Google account for sharing) |
| Built-in AI used? (`no` / `yes`: what it generated) | no: the platform has no built-in AI here; the formulas were written by the coding assistant and checked by running them |
| Export in `lowcode/` (the file names, or `none`: see `lowcode/README.md`) | `seatdesk.xlsx`, `requests.csv`, `events.csv`, `formulas.txt`, `README.md` |

### 4.2 Configuration

How each part of the contract (§2.3) is configured in the builder.

| Part | How I configured it |
| --- | --- |
| Inputs | Sheet `Requests`, columns B (eventId, with a drop-down list taken from sheet `Events`, warning style), C (studentId) and D (seats, formatted as text so `abc`, `02` and `1e0` stay text) |
| Rules | Helper columns E (event exists: `MATCH`), F (student ID valid: length 3-12 and every character found in A-Z/0-9 with `FIND`), G (seats is one character from `1234`), H (duplicate: `COUNTIFS` over the rows above with the same event, upper-cased trimmed ID and reason `accepted`), I (capacity minus `SUMIFS` of earlier accepted seats), J (reason, nested `IF` in contract order) |
| Outputs | Column J the reason code, K the message text, L the seats left after the decision; sheet `Events` column D shows the seats left per event |
| Sample data | Sheet `Events` holds E1 10, E2 4, E3 3 seats; sheet `Requests` rows 2-9 hold the eight requests T1-T8 |
| Expressions | `MATCH`, `FIND`, `MID`/`ROW(INDIRECT())` inside `SUMPRODUCT`, `COUNTIFS`, `SUMIFS`, nested `IF`; all 83 formulas are listed in `lowcode/formulas.txt` |

### 4.3 Restrictions and workarounds

| Restriction | Workaround |
| --- | --- |
| A spreadsheet has no form and no mutable state: a request is a row, and the seats left are computed from the accepted rows above | each row sees only the accepted rows above it, so the rows must be processed top to bottom, which is how the cases were laid out |
| There is no regular-expression check that works the same in LibreOffice and Google Sheets | the student ID is checked character by character with `FIND` against `A-Z0-9` after `UPPER(TRIM())` |
| The drop-down in column B can only warn, not forbid, a value outside the list | the warning style keeps the invalid-event case testable, and column E turns it into `invalid_event` |
| An .xlsx file has no readable diff in git | `formulas.txt` and the CSV exports are committed next to it so a change can be seen as text |

### 4.4 Incomplete, mocked or simulated

<!-- Everything in the low-code version that is incomplete, mocked or simulated, clearly labelled.
     "None" only if it is true. Write below this line -->

Nothing in the outputs is simulated: columns E to N are formulas and their values were recalculated by LibreOffice when the file was exported. What is incomplete: it is not a form, so there is no submit button and no live page, the eight requests are rows I entered, there is no persistence between users, and there is no login. It was run in LibreOffice only; I did not open it in Google Sheets, so I have not verified that all 83 formulas give the same values there.

---

## 5. Task 4 — common test suite

At least eight cases, T1–T8, written **before** either version was built. They run in this order against a fresh start (all events empty); a rejected request never changes state, so T3-T5 and T8 leave E1 at the 8 seats that T1 left. **Category:** `normal`,
`boundary`, `invalid`, `repeated`, `error`, every one at least once. **Verdict:** `PASS`, `FAIL`,
`SIMULATED` or `NOT RUN`. A simulated result is never `PASS`.

| ID | Category | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | normal | E1, `S100`, seats `2` | accepted, `Reserved 2 seats. 8 left.`, E1 remaining 8 | accepted, remaining 8, message `Reserved 2 seats. 8 left.` | PASS | accepted, remaining after 8, message `Reserved 2 seats. 8 left.` | PASS |
| T2 | boundary | E2, `S200`, seats `4` (the maximum, and exactly the capacity of E2) | accepted, `Reserved 4 seats. 0 left.`, E2 remaining 0 | accepted, remaining 0, message `Reserved 4 seats. 0 left.` | PASS | accepted, remaining after 0, message `Reserved 4 seats. 0 left.` | PASS |
| T3 | boundary | E1, `S101`, seats `0` (one below the minimum) | rejected `invalid_seats`, `Choose 1 to 4 seats.`, E1 remaining stays 8 | invalid_seats, `Choose 1 to 4 seats.`, remaining 8 | PASS | invalid_seats, `Choose 1 to 4 seats.`, remaining after 8 | PASS |
| T4 | invalid | E1, `S102`, seats `abc` | rejected `invalid_seats`, `Choose 1 to 4 seats.`, E1 remaining stays 8 | invalid_seats, `Choose 1 to 4 seats.`, remaining 8 | PASS | invalid_seats, `Choose 1 to 4 seats.`, remaining after 8 | PASS |
| T5 | invalid | E1, student ID empty, seats `2` | rejected `invalid_student`, `Student ID must be 3 to 12 letters or digits.`, E1 remaining stays 8 | invalid_student, `Student ID must be 3 to 12 letters or digits.`, remaining 8 | PASS | invalid_student, same message, remaining after 8 | PASS |
| T6 | repeated | the T1 request again: E1, `S100`, seats `2` | rejected `duplicate`, `You already have a reservation for this event.`, E1 remaining stays 8 | duplicate, `You already have a reservation for this event.`, remaining 8 | PASS | duplicate, same message, remaining after 8 | PASS |
| T7 | error | E3, `S300`, seats `4` (E3 has only 3 seats) | rejected `full`, `Only 3 seats left for this event.`, E3 remaining stays 3 | full, `Only 3 seats left for this event.`, remaining 3 | PASS | full, same message, remaining after 3 | PASS |
| T8 | invalid | E1, student ID `<script>alert(1)</script>`, seats `2` | rejected `invalid_student`, `Student ID must be 3 to 12 letters or digits.`, E1 remaining stays 8, no script runs | invalid_student, `Student ID must be 3 to 12 letters or digits.`, remaining 8; in the page no dialog opened (DAST, 7.3) | PASS | invalid_student, same message, remaining after 8; the text sits in a cell, nothing runs | PASS |

Observed results come from real runs: the code-based column from `node run-cases.mjs` and the same cases in `node --test` (11 tests with the three regression tests of section 6), the low-code column from the recalculated `lowcode/requests.csv`. The code-based output of `node run-cases.mjs`, as it came out after the three fixes:

```text
T1 input={"eventId":"E1","studentId":"S100","seats":"2"}
   -> accepted=true reason=accepted remaining=8 message="Reserved 2 seats. 8 left."
T2 input={"eventId":"E2","studentId":"S200","seats":"4"}
   -> accepted=true reason=accepted remaining=0 message="Reserved 4 seats. 0 left."
T3 input={"eventId":"E1","studentId":"S101","seats":"0"}
   -> accepted=false reason=invalid_seats remaining=8 message="Choose 1 to 4 seats."
T4 input={"eventId":"E1","studentId":"S102","seats":"abc"}
   -> accepted=false reason=invalid_seats remaining=8 message="Choose 1 to 4 seats."
T5 input={"eventId":"E1","studentId":"","seats":"2"}
   -> accepted=false reason=invalid_student remaining=8 message="Student ID must be 3 to 12 letters or digits."
T6 input={"eventId":"E1","studentId":"S100","seats":"2"}
   -> accepted=false reason=duplicate remaining=8 message="You already have a reservation for this event."
T7 input={"eventId":"E3","studentId":"S300","seats":"4"}
   -> accepted=false reason=full remaining=3 message="Only 3 seats left for this event."
T8 input={"eventId":"E1","studentId":"<script>alert(1)</script>","seats":"2"}
   -> accepted=false reason=invalid_student remaining=8 message="Student ID must be 3 to 12 letters or digits."
```

---

## 6. Task 5 — agentic code review

### 6.1 The review

How you made sure the assistant made no automatic changes, and what it was given:

<!-- Write below this line -->

I opened a separate chat with no tools at all, so it could not read, run or change anything in the repository; it was given only the pasted text of seven files (five sources, the HTML page and the test file) at commit 37c6ce6, the contract in one paragraph and the five areas. The prompt says it may not modify, create, delete or run anything. `git status --short` for `code/` was empty before I sent it, and the first change in `code/` afterwards was the regression test file that I wrote myself, after the answer arrived.

What you sent, exactly:

```text
Do not use any tools at all: answer only from the text below, in plain text.

You are doing a read-only code review. You may not modify, create, delete or run anything: do not edit any file and do not make any change, only read the code below and answer in text.

The project is "SeatDesk", a small web page where a student reserves 1 to 4 seats for a fictional event. Contract it was meant to follow: seats is text that must be a whole number written with digits only, 1 to 4; student ID is 3-12 letters or digits after trimming, compared without regard to case; the event must be one of E1, E2, E3; rules are checked in the order event, student, seats, duplicate, capacity; a rejected request changes nothing.

Review it across these five areas: correctness, security, maintainability, testing and failure handling. For each finding give: the area, the file and line, what is wrong, how someone could reproduce it, and a severity. Give your honest list; if you are unsure about something, say it is uncertain. Do not pad the list.

The files (line numbers added) follow.
[seven files pasted whole with line numbers, as they were at commit 37c6ce6: code/src/events.js, validate.js, logic.js, view.js, main.js, code/index.html and code/test/cases.test.mjs]
```

The answer, pasted unedited:

```text
# SeatDesk code review (read-only, from the text provided)

Nothing was run. All findings come from reading the code, and the reproductions are traced by hand. The case-insensitive duplicate bug and the prototype-key bug are certain from the code. For the seats-parsing bug, I'm confident about how `Number()` coerces strings, but I'm reading "digits only" strictly.

## Correctness

**1. Duplicate check is case-sensitive (high)**
- File: `code/src/logic.js:16`
- The contract says student IDs are compared without regard to case. The code compares `r.studentId === studentId` exactly, and `validate.js` never normalizes case.
- Reproduce: reserve E1 as `S100` with 1 seat, then reserve E1 as `s100`. The second request is accepted when it should return `duplicate`. One student can take seats up to capacity by varying case.

**2. Seats parsing accepts text that is not digits only (medium)**
- File: `code/src/validate.js:13-14`
- `Number(raw.seats)` converts many non-digit strings to valid integers:
  - `" 2 "`, `"2\n"`, `"+2"`, `"2.0"`, `"1e0"`, `"0x2"`, `"0b11"` all pass.
  - Non-string input also passes, for example `true` (becomes 1) or `[2]` (becomes 2).
- Reproduce: type `0x3` or `1e0` in the Seats field and submit, and the reservation is accepted. The contract says seats is text written with digits only.
- A check like `/^[0-9]+$/` before conversion would fix it. `"02"` would still be accepted, which I read as allowed because it is digits only.

**3. Prototype property names pass the event check and corrupt the store (medium; low if only the UI can reach it)**
- Files: `code/src/validate.js:6`, `code/src/logic.js:5-7, 20, 23`
- `!events[raw.eventId]` is truthy for inherited keys such as `"constructor"`, `"toString"` and `"__proto__"`.
- Reproduce: call `reserve(store, {eventId:'constructor', studentId:'abc', seats:'1'})`.
  - `store.remaining['constructor']` is an inherited function.
  - `seats &gt; function` is false, so the capacity check passes.
  - `-=` then sets `remaining.constructor` to `NaN`.
  - A reservation is recorded for a non-existent event, and the store is now corrupted.
- The shipped `&lt;select&gt;` only offers E1-E3. This is reachable through the console, a test, or any future caller of `reserve`.
- Fix: use `Object.hasOwn(events, id)`, or build the maps with `Object.create(null)` or a `Map`.

**4. The `remaining` value on an invalid-event rejection can be an inherited property (low, uncertain)**
- File: `code/src/logic.js:13`
- `store.remaining[raw.eventId] ?? null` returns `null` for an unknown id like `"zzz"`. For `"__proto__"` it returns `Object.prototype` instead. That is not visible in the UI because `invalid_event` ignores `n`. It is the same root cause as finding 3.

The rule order (event, student, seats, duplicate, capacity) is implemented correctly. Rejections do not mutate the store, because mutation happens only at `logic.js:23-24`.

## Security

**5. No exploitable XSS found, and the main protection is sound (informational)**
- Files: `code/src/view.js:16, 27`, `code/src/main.js:15`
- All output goes through `textContent`, and `dataset.reason` only receives internal reason strings. Test T8 covers the script-tag case at the logic level.
- Findings 1-3 are the real input-handling problems. They are integrity issues, not injection.

**6. All rules are enforced only in the browser (low, uncertain)**
- Files: `code/src/main.js`, `code/src/logic.js`
- The store is client-side memory, so anyone can call `reserve` from devtools or edit state. If this is a demo with no server, that is by design. If it is meant to model real reservations, the enforcement belongs on a server.

## Maintainability

**7. Limits and rule text are duplicated (low)**
- Files: `code/src/view.js:6-7`, `code/src/validate.js:10`, `code/index.html:20, 26`
- `MIN_SEATS` and `MAX_SEATS` live in `events.js`, but "1 to 4" is hard-coded in the messages, the heading and the label.
- The 3 and 12 limits are only in the regex and the message.
- Changing a limit requires edits in several places, and the text can drift from the rule.

**8. The store's internals are exposed to the view and renderers (low)**
- Files: `code/src/logic.js:7`, `code/src/view.js:22-29`
- `renderRemaining` reads `store.remaining` directly, and `reserve` takes a bare mutable object. This is part of why finding 3 could corrupt state silently. A small accessor or a frozen/validated store would be safer.

## Testing

**9. Tests share one store and depend on order (medium)**
- File: `code/test/cases.test.mjs:8`
- T3, T4, T5, T6 and T8 assert `remaining === 8`, which holds only if T1 ran first. Running any test alone, or in a different order, fails.
- Most rejection tests check only `remaining`, not that `reservations` is unchanged, so "a rejected request changes nothing" is only weakly verified.

**10. The suite passes while findings 1-3 are present (medium)**
- There are no tests for:
  - case-insensitive duplicates (`S100` vs `s100`)
  - trimming of the student ID (`" S100 "`)
  - non-digit seats strings (`"1e0"`, `"0x2"`, `" 2"`, `"2.0"`, `"+2"`)
  - out-of-range seats (`"5"`, `"-1"`)
  - an invalid event id, including `"constructor"`
  - rule precedence (for example, a bad event together with bad seats; a duplicate on a full event)
  - the `"This event is full."` message for 0 left, or the singular "1 seat" wording
- This gives false confidence.

**11. The DOM layer is untested (low)**
- Files: `code/src/view.js:15-29`, `code/src/main.js`
- `renderResult`, `renderRemaining` and the form wiring have no tests. Only `messageFor` is covered.
- The tests cite "report.md section 5", which I cannot see, so I can't judge whether they match it. I also saw no `package.json` or test script in the files provided, so that is uncertain.

## Failure handling

**12. No guard around the submit handler (low)**
- File: `code/src/main.js:20-29`
- If `reserve` throws, for example from a `TypeError` on a null request or any future bug, the handler aborts. The result box keeps its old message, the user gets no error, and the page looks as if nothing happened.
- `messageFor`'s `default` case ("Something went wrong") is only reached for unknown reasons, never for exceptions.
- A try/catch that renders a generic failure message would fix this.

**13. Missing DOM elements fail at load time (low, uncertain)**
- File: `code/src/main.js:7-10`
- If an element id is missing or renamed, `select.appendChild` throws at module load and the page is dead with no visible message.

**14. State is in memory only (low, uncertain)**
- File: `code/src/logic.js:7`
- Reloading the page clears all reservations. This is acceptable for a fictional demo but worth stating as a limitation.

## Priority

Fix findings 1, 2 and 3 first, then add the missing tests from 10 and make the tests independent (9).
```

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1…).

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | The duplicate check compares student IDs with case, so `S100` then `s100` both get seats | correctness | I opened `code/src/logic.js:16` and ran both requests on a fresh store | confirmed | `code/src/logic.js:16`: `["accepted","accepted"]` for `S100` then `s100`; fixed in commit 81ca91f, test `finding 1` in `code/test/regression.test.mjs` |
| 2 | `Number(raw.seats)` accepts text that is not digits only | correctness | I opened `code/src/validate.js:13` and ran seven inputs on fresh stores | confirmed | `code/src/validate.js:13`: `" 2 "`, `"1e0"`, `"0x2"`, `"+2"`, `"2.0"`, `"2\n"` and `"02"` were all `accepted`; fixed in commit 74e9216, test `finding 2` |
| 3 | `events[raw.eventId]` is truthy for `constructor` and `__proto__`, so a request for a non-existent event is accepted and the store is corrupted | security | I opened `code/src/validate.js:6` and called `reserve` with `eventId: 'constructor'` | confirmed | `code/src/validate.js:6`: `accepted`, one reservation recorded, remaining for that key `NaN` (JSON `null`); fixed in commit dc53416, test `finding 3` |
| 4 | For an unknown event the rejection returns `Object.prototype` as `remaining` | correctness | I ran `reserve` with `__proto__` | unsupported | the claim does not match what I saw: the request was not rejected at all, it was `accepted` (same root cause as 3), and with the fix it is `invalid_event` with `remaining` null |
| 5 | Tests share one store and depend on the order, so one test run alone fails | testing | I ran `node --test --test-name-pattern="T3" test/cases.test.mjs` | confirmed | `code/test/cases.test.mjs:8`: T3 alone fails, `expected: 8` `actual: 10`; not fixed, kept as a limitation because section 5 defines the cases as one sequence |
| 6 | All rules are enforced in the browser only, so anyone can call `reserve` from the console | security | I read `code/src/main.js` and `code/src/logic.js`; there is no server | plausible | true by design for a client-side demo, but I did not open the console and exploit it, so I cannot call it reproduced |
| 7 | "1 to 4" is repeated in the messages, the heading and the label | maintainability | I searched `code/` for the text `1 to 4` | confirmed | `code/src/view.js:7`, `code/index.html:20` and `code/index.html:26`; not fixed, low impact |
| 8 | A throw inside `reserve` would leave the page silent because the submit handler has no `try/catch` | failure handling | I ran `reserve(store, null)` and read `code/src/main.js:20` | plausible | the function throws `TypeError`, but the form always passes strings, so I could not make the page do it; not reproduced through the page |

### 6.3 The first fix

**Finding:** #1

**What I changed, and why:** `validateRequest` now returns the student ID in upper case, so the duplicate check in `logic.js` compares `S100` and `s100` as the same student, as the contract says. One line changed; the check itself is untouched. I added a regression test that fails on the old code.

The diff (`git diff`), or `not feasible` and why:

```text
diff --git a/sis-06/code/src/validate.js b/sis-06/code/src/validate.js
index d7832f1..25105ba 100644
--- a/sis-06/code/src/validate.js
+++ b/sis-06/code/src/validate.js
@@ -14,5 +14,5 @@ export function validateRequest(raw, events) {
   if (!Number.isInteger(seats) || seats < MIN_SEATS || seats > MAX_SEATS) {
     return { ok: false, reason: 'invalid_seats' };
   }
-  return { ok: true, value: { eventId: raw.eventId, studentId, seats } };
+  return { ok: true, value: { eventId: raw.eventId, studentId: studentId.toUpperCase(), seats } };
 }
```

The re-test (the real output, or the T-cases run again and their results):

```text
before: F1 S100 then s100 (1 seat each) -> ["accepted","accepted"]
after:  F1 S100 then s100 (1 seat each) -> ["accepted","duplicate"]
node --test test/*.test.mjs after this fix: tests 9, pass 9, fail 0 (T1-T8 still pass)
```

### 6.4 The second fix

**Finding:** #3

**What I changed, and why:** the event check now uses `Object.hasOwn(events, id)` and requires a string, so `constructor`, `__proto__` and similar names are `invalid_event`; the rejection branch of `reserve` reads `remaining` the same safe way. Finding 2 (seats parsed with a digits-only pattern, commit 74e9216) was fixed between the two; its diff is in git and its test is `finding 2`.

The diff (`git diff`), or `not feasible` and why:

```text
diff --git a/sis-06/code/src/logic.js b/sis-06/code/src/logic.js
index 643eda7..4a3f847 100644
--- a/sis-06/code/src/logic.js
+++ b/sis-06/code/src/logic.js
@@ -10,7 +10,7 @@ export function createStore(events) {
 export function reserve(store, raw) {
   const checked = validateRequest(raw, store.events);
   if (!checked.ok) {
-    return { accepted: false, reason: checked.reason, remaining: store.remaining[raw.eventId] ?? null };
+    return { accepted: false, reason: checked.reason, remaining: Object.hasOwn(store.remaining, raw.eventId) ? store.remaining[raw.eventId] : null };
   }
   const { eventId, studentId, seats } = checked.value;
   const already = store.reservations.some((r) => r.eventId === eventId && r.studentId === studentId);
diff --git a/sis-06/code/src/validate.js b/sis-06/code/src/validate.js
index ce74799..cb012ec 100644
--- a/sis-06/code/src/validate.js
+++ b/sis-06/code/src/validate.js
@@ -3,7 +3,8 @@
 import { MIN_SEATS, MAX_SEATS } from './events.js';
 
 export function validateRequest(raw, events) {
-  if (!events[raw.eventId]) {
+  // own keys only: events['constructor'] and events['__proto__'] are truthy on a plain object
+  if (typeof raw.eventId !== 'string' || !Object.hasOwn(events, raw.eventId)) {
     return { ok: false, reason: 'invalid_event' };
   }
   const studentId = String(raw.studentId ?? '').trim();
```

The re-test (the real output, or the T-cases run again and their results):

```text
before: F3 eventId=constructor -> ["accepted",null,1]
after:  F3 eventId=constructor -> ["invalid_event",null,0]
node --test test/*.test.mjs after the three fixes:
ok 1 - T1 normal: 2 seats on E1
ok 2 - T2 boundary: 4 seats fill E2 exactly
ok 3 - T3 boundary: 0 seats is rejected
ok 4 - T4 invalid: seats "abc"
ok 5 - T5 invalid: empty student ID
ok 6 - T6 repeated: the T1 request again
ok 7 - T7 error: 4 seats on the 3-seat event
ok 8 - T8 invalid: script tag as student ID
ok 9 - finding 1: S100 then s100 on the same event is a duplicate
ok 10 - finding 2: seats must be digits only, 1 to 4
ok 11 - finding 3: inherited property names are not events
# tests 11
# pass 11
# fail 0
```

---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | the seat counts per event and the list of who holds a reservation (fictional IDs); the integrity of the rules, since a wrong count means a person without a seat or a seat given twice |
| Trust boundaries | the three form fields (typed by anyone) into `validate.js`; for the spreadsheet, the cells in `Requests` that anyone with edit rights can overwrite; the assistant's chat, which sees pasted code |
| Attack surfaces | the student ID text field, the seats text field, the event drop-down value (the browser lets a user change it), the browser console where `reserve` is callable, a shared spreadsheet link |
| Likely misuse | taking more seats than allowed by changing the case of the same ID (finding 1) or typing `1e0`/`0x2` (finding 2); sending `constructor` as the event (finding 3); script text in the student ID; a very long string; editing a formula in a shared sheet |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | `validate.js` for what it accepts and `view.js` for how results reach the page | issue | `Number()` parsing accepted seven non-digit texts (finding 2) and the event lookup accepted `constructor` (finding 3); both fixed and re-tested, output is `textContent` only (`code/src/view.js:16`) |
| Injection or XSS | a search of `code/` for `innerHTML`, `eval`, `new Function`, `document.write`; the DAST run of 7.3 with script and image-tag text | ok | no match for any dangerous call; six hostile inputs, no dialog, no injected element, no page error (7.3) |
| Permissions | who can do what: the page has no login and `reserve` is callable from the console | issue | finding 6, plausible: the rules run in the browser only, so this is a demo without access control; not exploited |
| Public sharing | whether either version is published or shared | n/a | the page was served only on 127.0.0.1 and the spreadsheet is a local file; if the sheet were shared as "anyone with the link can edit", anyone could change formulas, so it would need view-only sharing |
| Secrets | a search of `code/` and `lowcode/` for keys and tokens; the checker's C2 test | ok | no `.env`, no key-like string; the app has no API and needs no key |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | reading the source, by eye or with a linter, for risky patterns without running the program | `grep` for `innerHTML`, `eval`, `new Function`, `document.write`, `fetch`, `localStorage` in `code/src` and `index.html`, and `npx eslint@9` with `no-eval`, `no-implied-eval`, `no-new-func`, `no-script-url`, `no-undef`, `eqeqeq` over `src`, `test` and `run-cases.mjs` | no match for any pattern (grep exit 1); eslint exit 0 with no warning or error; the SAST did not see findings 1-3, which are logic errors |
| DAST | running your own program and feeding it hostile input to watch what it does | a browser script against my own page on 127.0.0.1 with `<script>alert(1)</script>`, `"><img src=x onerror=alert(2)>`, 5000 characters, seats `-1`, a 20-digit number and `<b>2</b>`; output below | all six rejected with the contract message, no dialog fired, no injected element, no page error |
| SCA | checking the third-party packages a project uses for known vulnerabilities | `code/package.json` lists no dependencies; I ran `npm audit` | n/a: no third-party dependencies, so there is nothing to scan; `npm audit` itself stopped with `ENOLOCK` because there is no lockfile to audit |

DAST output, from the page after the three fixes:

```text
'<script>alert(1)</script>' '2' -> Student ID must be 3 to 12 letters or digits. | injected elements: 0
'"><img src=x onerror=alert(2)>' '2' -> Student ID must be 3 to 12 letters or digits. | injected elements: 0
'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAA' '2' -> Student ID must be 3 to 12 letters or digits. | injected elements: 0
'S100' '-1' -> Choose 1 to 4 seats. | injected elements: 0
'S100' '99999999999999999999' -> Choose 1 to 4 seats. | injected elements: 0
'S100' '<b>2</b>' -> Choose 1 to 4 seats. | injected elements: 0
dialogs fired: [] page errors: []
```

### 7.4 Agent tool permissions and prompt-injection exposure

<!-- At least 30 words: what the coding assistant could read, run and change, and where text a
     user types could reach a model as instructions. Write below this line -->

The coding assistant that wrote the code could read and edit files in my working copy and run shell commands in a sandbox whose network goes through an allow-list; it had no passwords, tokens or access to my accounts, and the repository holds only fictional data. The review chat had no tools at all and could only answer in text, so it could not change anything. The app has no model in it: nothing a user types in the student ID or seats field is ever sent to an AI, so there is no prompt-injection path from the page. The exposure that does exist is in my own workflow: text in a pasted file, for example a comment, could try to instruct the reviewing assistant, so I read its answer critically and reproduced every finding myself.

---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

Whole minutes of wall-clock time, taken from the commit timestamps and the tool timings of the session. The assistant typed the code and the formulas, so these are not the minutes a person would need by hand.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 1 | 1 |
| Implementation | 1 | 2 |
| Debugging | 1 | 1 |
| Testing | 3 | 1 |

### 8.2 Comparison matrix

Evidence, not opinions. **Test pass count** as `N/M`, exactly as your §5 table counts it.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | 8/8 | 8/8 | section 5; the same eight cases give the same outputs on both sides |
| Customization | free-form: a new rule is a few lines in `logic.js`, the page layout and messages are fully mine | limited to what cell formulas express: no form, no button, the layout is a grid | 6 rules in 6 formula columns (E to J); the "message" column needed one 411-character nested `IF` (`lowcode/formulas.txt`) |
| Maintainability | rules, checks and text in three small files with 11 automated tests | one sheet of 83 formulas, no tests of its own; a change means editing every row's formula | `code/src/*.js` is 115 lines; the spreadsheet cannot be run by `node --test` |
| Security controls | no dangerous calls found by SAST, six hostile inputs rejected, but 3 logic defects found by review (fixed) | no code execution at all and the checks were right from the start: the same edge inputs (`1e0`, `0x2`, `02`, `s100` after `S100`, `constructor`) were all handled correctly | probe rows run through the sheet: `invalid_seats` for `" 2 "`, `1e0`, `0x2`, `02`, `2.0`; `duplicate` for `s100`; `invalid_event` for `constructor`; the sheet's risk is sharing and edit rights |
| Portability / versioning | plain text files, a readable git diff for each fix, runs on any machine with Node and a browser | one binary .xlsx, opens in Excel, LibreOffice and Google Sheets, no readable diff (`formulas.txt` was added for that) | three fixes are three small diffs in git; the sheet has one file and one commit |
| Cost | 0: free runtime, no packages, no account | 0: LibreOffice is free, no account, no subscription | no paid plan was used on either side |

### 8.3 My selection

**Selected:** code-based

<!-- At least 40 words: why, for THIS feature, from the evidence above. Write below this line -->

For this feature I would keep the code-based version. Both versions passed all eight cases, so the cases do not separate them, but the code has automated tests, a git history where each of the three fixes is a small diff, and it can grow into a real page with persistence and a server check. The spreadsheet got the edge cases right without being told, which is a real point in its favour, and I would use it for a one-off headcount. But it has no form, no tests and no readable diff, and a reservation service needs all three.

---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | five confirmed: findings 1 (case-sensitive duplicates), 2 (seats parsed with `Number`), 3 (`constructor` accepted as an event), 5 (tests share one store), 7 (the 1-to-4 text repeated) |
| Fixes | findings 1, 2 and 3 fixed in commits 81ca91f, 74e9216 and dc53416, each with a regression test that failed before; findings 5 and 7 left as they are |
| Remaining limitations | seats left are kept in memory and reset on reload; there is no server, no login and no cancel; the tests of section 5 depend on running in order; the DOM layer has no test of its own |
| Residual security risks | finding 6, plausible: anyone can call `reserve` from the browser console, so the rules would have to run on a server for real use; a shared spreadsheet with edit rights could be altered; the spreadsheet was not opened in Google Sheets |

### 9.2 Release decision

**Decision:** Ready with conditions

<!-- Keep one answer above. Ready is not allowed while a code-based case in section 5 is FAIL.
     Then at least 30 words: why, naming the findings or test cases it rests on. -->

<!-- Write your justification below this line -->

The code-based version passes T1 to T8 and the three regression tests, and the three real defects (findings 1, 2 and 3) are fixed, so it is fine as a classroom demo. I do not call it plain Ready because finding 6 is still open: the rules run only in the browser and the seats are not stored, so it must not be used to hand out real seats until the same checks run on a server and the data is saved.

---

## 10. Reflection

<!-- 150-200 words, in your own words, without the assistant: how useful the AI was, which of its
     suggestions were wrong, and what you verified yourself.
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) found that seats=2.5 was accepted (finding 1,
     confirmed by T5). It also claimed the counter could go negative; T7 showed it cannot." -->

<!-- Write your reflection below this line -->

The assistant wrote the first version of both builds quickly, and my eight cases passed on both, which is exactly why they were not enough. The review chat then found three real bugs that none of T1 to T8 touches: S100 and s100 got two reservations, 0x2 and 1e0 were accepted as seats, and constructor was accepted as an event. I checked each one by running it before I believed it. One claim was wrong: for finding 4 the reviewer said an unknown event is rejected with a strange remaining value, but I ran it and the request was accepted, so I labelled it unsupported. Two of its findings I could not reproduce through the page, so they stayed plausible. The spreadsheet surprised me, because its simple formulas already handled all of those inputs correctly. The part I trust least is my own list of cases: I would add the weird-input cases next time before building. I also did not open the spreadsheet in Google Sheets.

**Next improvement:** move the rules behind a small server and save the reservations, then run the same eight cases plus the three regression cases against it.

---

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | Claude Code (coding assistant), 2026-12-08 |
| Exact model | claude-sonnet-5-5 |
| Prompt (summary) | build the contract of section 2.3 as plain ES modules: validation, logic and view in three files, no dependencies, a page, a runner for the eight cases, and a spreadsheet with formulas for the same rules |
| Output I used | `code/src/*.js`, `code/index.html`, `code/test/cases.test.mjs`, `code/run-cases.mjs`, `lowcode/seatdesk.xlsx` and the formulas in it |
| Problems I found in it | the first `node --test test/` command failed on Node 22 (it treated the folder as a module); the result box stayed hidden until I set `hidden = false`; later the review found `Number()` parsing, a case-sensitive duplicate check and the `events[id]` lookup, all defects in this output |
| Changes I made | the test command became `node --test test/*.test.mjs`; `box.hidden = false` was added; the three defects were fixed in commits 81ca91f, 74e9216 and dc53416 with regression tests |
| Verification sources | the eight cases of section 5 run on both versions, `node --test` (11 tests), the Playwright run on the real page, `lowcode/requests.csv` recalculated by LibreOffice |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | a separate chat with no tools, 2026-12-08 |
| Exact model | claude-sonnet-5-5 as selected for the session; the chat itself did not display its model name |
| Prompt (summary) | read-only review of the seven pasted files against the contract, across correctness, security, maintainability, testing and failure handling, with file, line, reproduction and severity |
| Output I used | findings 1, 2 and 3 (confirmed and fixed), findings 5 and 7 (confirmed), findings 6 and 8 (plausible), and finding 4 as unsupported |
| Problems I found in it | finding 4 said an unknown event is rejected with `Object.prototype` as the remaining value, but the request was accepted; its answer contains the text `&gt;` and `&lt;` where the code has `>` and `<`; it said it saw no package.json, which was true of what it was given |
| Changes I made | none from the assistant: it could not touch files; I made the fixes myself after reproducing each finding |
| Verification sources | a repro script run on the code before and after (output in 6.3 and 6.4), `node --test --test-name-pattern`, `grep` for the repeated text, the DAST script |

### 11.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | every check of `tests/check_sis.py` passes on the final commit |
