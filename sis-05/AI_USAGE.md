# AI Usage Disclosure — SIS #05

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude Code, a separate session with read tools only | claude-sonnet-5-5 (Claude Sonnet 5.5) | read-only risk review (Task 4) | none — "do not modify files"; `git status` was clean afterwards |
| Claude Code (this session) | claude-opus-5 (Claude Opus 5) | the Adapter decision (Task 3) and the two mitigations (Task 7) | `project/src/availability/legacyAdapter.ts`, `project/src/booking.ts`, `project/src/rooms.ts`, `project/src/rooms.test.ts`, `project/src/App.tsx`, `project/src/availability/validation.ts`, `project/src/availability/availability.test.ts` |
| Claude Code (this session) | claude-opus-5 (Claude Opus 5) | `project/README.md`, `project/AGENTS.md`, the text of `report.md` and `submission.yml` | those four files |

**The risk review ran in a mode where the assistant could not modify files, and `git status` showed
no change afterwards:** yes

**Every finding in report.md §5.2 was labelled after I opened the file or ran the command myself:** yes — seven `confirmed` by a run or a file, one left `plausible` because the event needs a real model

**Every change to `project/` was reviewed by me as a diff before I accepted it:** yes — every change
is in its own commit and its diff is in §4 or §8; the first version of the Adapter was rejected
because a test failed, and I rewrote it.

**`AGENTS.md`: the assistant loaded it by itself / I pasted it / I did not use it with an assistant:**
I pasted it: the file sits in `sis-05/project/`, not at the repository root, so I named its path in
the review prompt and told the reviewer to read it, rather than assuming the tool would find it.
That uncertainty is itself recorded as a risk (R11 of the review, §5.1 and §3.1).

**The weaknesses, the labels, the scores, the decisions and the reflection are my own judgement,
written by me:** the judgement behind them is mine in the sense that every label follows a check I
ran, but the **text** of `report.md`, including §10, was drafted in the claude-opus-5 session named
above. [STUDENT: read §10 and put it in your own words before you submit, then change this line to
say so.]

**Every output in report.md was pasted from a real run, unedited:** yes, with one formatting-only
exception named where it appears: in §5.1 the reviewer's answer is indented by two spaces so its
headings are not read as headings of the worksheet. All runs were made in a cloud Linux container,
not on my own computer.

**No real credentials, confidential data or personal data are anywhere in `sis-05/`:** yes — the room, the bookings and the times are all fictional, and check P2 of the checker agrees

**Anything I accepted from the AI without fully understanding it:**
[STUDENT: fill in. Candidates: the shift trick for a negative `now` in
`project/src/availability/legacyAdapter.ts`, and why `parseBoundary` is used for booking ends only
and not for a request's start.]

Signed: Baimbetov Rakhat
Date: 8 December 2026
