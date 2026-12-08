# AI Usage Disclosure — Week 11

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude Code (a fresh chat with no tools) | claude-opus-5 (Claude Opus 5) | the feature: mock adapter, explain.ts, the button (Task 3) | it proposed `app/src/booking.ts`, `app/src/explain.ts`, `app/src/mockExplainAdapter.ts`, `app/src/explain.test.ts`, `app/src/App.tsx`; I accepted booking.ts, modified explain.ts and the tests, merged the adapter file into explain.ts and rejected its App.tsx (§4.2) |
| Claude (a fresh chat per instruction, no tools) | claude-sonnet-5-5 (Claude Sonnet 5.5) | the three prompts compared (Task 4) | none — a fresh chat per prompt |
| Claude Code, a separate session with read tools only | claude-sonnet-5-5 (Claude Sonnet 5.5) | read-only agentic review (Task 6) | none — "Do not edit files"; `git status` was clean afterwards |
| Claude Code (this session) | claude-opus-5 (Claude Opus 5) | the two fixes (Task 7), the E1-E9 suite, the page wiring, the screenshots, and the text of lab-report.md | `app/src/explain.ts`, `app/src/explain.test.ts`, `app/src/App.tsx`, `app/src/index.css`, `lab-report.md`, `submission.yml`, `AI_USAGE.md` |

**Every file the assistant changed in Task 3 was reviewed by me before I accepted it (§4.2):** yes
The assistant had no tools, so nothing was written by it directly: every file in the repository was
put there after I had read the proposal. I rejected its `App.tsx` outright (it had invented a
different room list and shipped a ternary without its `:`).

**No API key, token or provider call is anywhere in `app/src/`:** yes (checks X4 and X5 pass; there is no server folder and no `.env` in the repository)

**The review in Task 6 ran in a mode where the assistant could not edit, and `git status` showed no
change afterwards:** yes

**I labelled every finding in §7.3 after verifying it myself:** yes — V1, V2 and V5 by running them in a scratch Vitest file, V3 by rereading the test, V6 on the page; V4 stayed `plausible` because I could not reproduce it

**I used another assistant as well (to explain an error, to draft text in lab-report.md, …):** yes
Claude Code (claude-opus-5), this session, wrote the text of `lab-report.md` including §9 and §10 and
filled `submission.yml`. The reflection in §10 was therefore **drafted by the AI, not written by me
alone**; I have to read it and put it in my own words before I submit.

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes. Two
formatting-only exceptions are named where they appear: in §4.1 the assistant's five long code
blocks are replaced by a one-line note each (that code is committed in `app/src/`), and in §4.1 and
§7.2 the pasted answers are indented by two spaces so their `###` headings are not read as worksheet
headings. All runs were made in a cloud Linux container, not on my own computer.

**I can explain how explainAvailability handles a timeout and a contradicting answer, without the
assistant:** [STUDENT: write yes or no after reading app/src/explain.ts. Do not write yes unless it is true.]

**Anything I accepted from the AI without fully understanding it:**
[STUDENT: fill in. Candidates: the `AbortController` + `Promise.race` timeout in `explain.ts`, the
`CLOCK_TOKEN` / `NEGATED_POSITIVE` regular expressions, and the `satisfies readonly ReasonCode[]`
line in `booking.ts`.]

Signed: Baimbetov Rakhat
Date: 8 December 2026
