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
| Application (name, and what it does in one line) | |
| The feature (one line) | |
| Starting version (`new`, or the commit hash of the unchanged starting version) | |
| Code-based stack (language, framework) | |
| Low-code platform and plan | |
| Assistant (tool) | |
| Exact model (with its version, or `not displayed`) | |
| Environment (OS, browser, editor, runtime versions) | |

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
| Input validation | | |
| Core logic | | |
| User-facing output | | |

### 3.2 Build and run

The commands, exactly as in `code/README.md`:

```text
(paste here)
```

### 3.3 Demonstration

<!-- Name the screenshot(s) in evidence/ (code-....png) and say what each shows. Write below this line -->

### 3.4 AI prompts, edits and my own decisions

**Kind:** `prompt` (what you asked), `edit` (a substantive change to the AI's output) or `decision`
(a choice you made yourself). At least three rows, at least one `prompt` and one `decision`.

| # | Kind | What | Why |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |
| 3 | | | |

---

## 4. Task 3 — low-code implementation

### 4.1 Platform

| | |
| --- | --- |
| Platform | |
| Plan (`free` and its name) | |
| Built-in AI used? (`no` / `yes`: what it generated) | |
| Export in `lowcode/` (the file names, or `none`: see `lowcode/README.md`) | |

### 4.2 Configuration

How each part of the contract (§2.3) is configured in the builder.

| Part | How I configured it |
| --- | --- |
| Inputs | |
| Rules | |
| Outputs | |
| Sample data | |
| Expressions | |

### 4.3 Restrictions and workarounds

| Restriction | Workaround |
| --- | --- |
| | |

### 4.4 Incomplete, mocked or simulated

<!-- Everything in the low-code version that is incomplete, mocked or simulated, clearly labelled.
     "None" only if it is true. Write below this line -->

---

## 5. Task 4 — common test suite

At least eight cases, T1–T8, written **before** either version was built. They run in this order against a fresh start (all events empty); a rejected request never changes state, so T3-T5 and T8 leave E1 at the 8 seats that T1 left. **Category:** `normal`,
`boundary`, `invalid`, `repeated`, `error`, every one at least once. **Verdict:** `PASS`, `FAIL`,
`SIMULATED` or `NOT RUN`. A simulated result is never `PASS`.

| ID | Category | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | normal | E1, `S100`, seats `2` | accepted, `Reserved 2 seats. 8 left.`, E1 remaining 8 | | | | |
| T2 | boundary | E2, `S200`, seats `4` (the maximum, and exactly the capacity of E2) | accepted, `Reserved 4 seats. 0 left.`, E2 remaining 0 | | | | |
| T3 | boundary | E1, `S101`, seats `0` (one below the minimum) | rejected `invalid_seats`, `Choose 1 to 4 seats.`, E1 remaining stays 8 | | | | |
| T4 | invalid | E1, `S102`, seats `abc` | rejected `invalid_seats`, `Choose 1 to 4 seats.`, E1 remaining stays 8 | | | | |
| T5 | invalid | E1, student ID empty, seats `2` | rejected `invalid_student`, `Student ID must be 3 to 12 letters or digits.`, E1 remaining stays 8 | | | | |
| T6 | repeated | the T1 request again: E1, `S100`, seats `2` | rejected `duplicate`, `You already have a reservation for this event.`, E1 remaining stays 8 | | | | |
| T7 | error | E3, `S300`, seats `4` (E3 has only 3 seats) | rejected `full`, `Only 3 seats left for this event.`, E3 remaining stays 3 | | | | |
| T8 | invalid | E1, student ID `<script>alert(1)</script>`, seats `2` | rejected `invalid_student`, `Student ID must be 3 to 12 letters or digits.`, E1 remaining stays 8, no script runs | | | | |

---

## 6. Task 5 — agentic code review

### 6.1 The review

How you made sure the assistant made no automatic changes, and what it was given:

<!-- Write below this line -->

What you sent, exactly:

```text
(paste here)
```

The answer, pasted unedited:

```text
(paste here)
```

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1…).

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |

### 6.3 The first fix

**Finding:** #?

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```text
(paste here)
```

The re-test (the real output, or the T-cases run again and their results):

```text
(paste here)
```

### 6.4 The second fix

**Finding:** #?

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```text
(paste here)
```

The re-test (the real output, or the T-cases run again and their results):

```text
(paste here)
```

---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | |
| Trust boundaries | |
| Attack surfaces | |
| Likely misuse | |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | | | |
| Injection or XSS | | | |
| Permissions | | | |
| Public sharing | | | |
| Secrets | | | |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | | | |
| DAST | | | |
| SCA | | | |

### 7.4 Agent tool permissions and prompt-injection exposure

<!-- At least 30 words: what the coding assistant could read, run and change, and where text a
     user types could reach a model as instructions. Write below this line -->

---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 8.2 Comparison matrix

Evidence, not opinions. **Test pass count** as `N/M`, exactly as your §5 table counts it.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | | | |
| Customization | | | |
| Maintainability | | | |
| Security controls | | | |
| Portability / versioning | | | |
| Cost | | | |

### 8.3 My selection

**Selected:** code-based / low-code

<!-- At least 40 words: why, for THIS feature, from the evidence above. Write below this line -->

---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | |
| Fixes | |
| Remaining limitations | |
| Residual security risks | |

### 9.2 Release decision

**Decision:** Ready / Ready with conditions / Not ready

<!-- Keep one answer above. Ready is not allowed while a code-based case in section 5 is FAIL.
     Then at least 30 words: why, naming the findings or test cases it rests on. -->

<!-- Write your justification below this line -->

---

## 10. Reflection

<!-- 150-200 words, in your own words, without the assistant: how useful the AI was, which of its
     suggestions were wrong, and what you verified yourself.
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) found that seats=2.5 was accepted (finding 1,
     confirmed by T5). It also claimed the counter could go negative; T7 showed it cannot." -->

<!-- Write your reflection below this line -->

**Next improvement:**

---

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |
