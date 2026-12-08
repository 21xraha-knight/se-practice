# AI Usage Disclosure — Week 13

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude Code (this session) | claude-opus-5 (Claude Opus 5) | the change and the regression test (Parts 3–4), the fixes after the AI review, and the text of `lab-report.md` and `submission.yml` | `app/src/availability/messages.ts`, `app/src/availability/availability.test.ts`, `app/README.md`, `app/.gitignore`, `lab-report.md`, `submission.yml`, `AI_USAGE.md` |
| Claude Code, a fresh chat with no tools | claude-sonnet-5-5 (Claude Sonnet 5.5) | the simulated AI-agent review (Part 7) | none — a chat, read-only |
| Claude Code, a fresh chat with no tools | claude-sonnet-5-5 (Claude Sonnet 5.5) | the background-agent task, with the deck's prompt (Part 8) | none — a chat |

**Every line of the change and the test was read by me before I committed it:** yes — the change is
one sentence in one switch branch and three tests; the whole thing is 49 lines in
`evidence/fix.diff`.

**My pull request was approved by a classmate, never by me or by a second account of mine:** not
yet — nobody has approved it. Gate 5 of §9.3 is `no` and the decision is NO MERGE. [STUDENT: after
a classmate approves, change this to yes.] I did not approve it myself and will not.

**My reviewer never pushed, merged or committed a suggestion in my repository:** yes — nobody other than me has touched the repository; every commit on `week-13` and `fix/duration-feedback` is mine.

**The review comments I wrote on my classmate's PR are my own, not an assistant's:** [STUDENT: answer after you review their PR. Write the comments yourself.]

**I classified every AI finding in §8.2 after checking it myself:** yes — three `confirmed` (one by running a 500-minute request, one by reading the diff, one by comparing the old and new sentences) and two `unsupported` (one by running five numeric edge cases, one by grepping the project for the old wording)

**I used another assistant as well (to write the issues, the PR description, to explain an error …):** yes
Claude Code (claude-opus-5), this session, drafted the issue text of §3.1, the pull request
description of §6, the background-agent specification of §9.2 and the reflection in §10. §10 was
therefore **drafted by the AI, not written by me alone**; [STUDENT: read it and put it in your own
words before you submit.]

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes, with the
formatting-only exception named where it appears: in §8.1 and §9.1 the two answers are indented by
two spaces so their headings are not read as worksheet headings. All runs were made in a cloud
Linux container, not on my own computer.

**Anything I accepted from the AI without fully understanding it:**
[STUDENT: fill in. A candidate: why the C3 test hard-codes 120 instead of importing
`MAX_DURATION_MINUTES` — the background-agent answer explains it in §9.1, and it is worth being
able to say it in your own words.]

Signed: Baimbetov Rakhat
Date: 8 December 2026
