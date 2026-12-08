# AI Usage Disclosure — Week 12

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude Code, two fresh chats with no tools | claude-opus-5 (Claude Opus 5) | the code-based build, with the deck's implementation prompt (Task 3), sent twice: once with five words added, once word for word | it wrote no file itself; I created `app/src/availability/{types,validation,availability,messages}.ts`, `app/src/availability/availability.test.ts`, `app/src/components/AvailabilityChecker.{tsx,css}` from its first answer and edited `app/src/App.tsx` by hand |
| none | — | the low-code build (Task 4) | none: LibreOffice has no built-in AI and I used none; the formulas in `lowcode/room-availability.xlsx` are mine, written from README §3.3 |
| Claude Code, a fresh chat with no tools | claude-sonnet-5-5 (Claude Sonnet 5.5) | the comparison, with the deck's comparison prompt (Part 8) | none — a chat |
| Claude Code (this session) | claude-opus-5 (Claude Opus 5) | wiring the build together, the screenshots, the 400-case differential run, the security checks, and the text of `lab-report.md` and `submission.yml` | every file under `week-12/` |

**Every file the assistant changed in Task 3 was reviewed by me before I accepted it (§4.4):** yes
The assistant had no tools, so it changed nothing directly: every file was created after I had read
the proposal, and I rejected two of the second answer's suggestions (§4.4).

**The contract and T1–T8's expected results were committed before either build:** yes — commit `cd990c4`, `week-12: contract and test inputs before implementation`, is before `5add741` (code build) and `80385c5` (low-code build).

**No booking rule was changed to make one build pass:** yes (no rule was changed; both builds implement README §3.3 as written)

**No simulated, mocked or hand-typed result is counted as a PASS in §6:** yes — every observed value in §6 came out of the running build (the page in a browser, the spreadsheet's own recalculation)

**I tested only my own builds and my own account in §8:** yes — a local page and a local file; no scanner was pointed at anything, and no third-party service was touched

**I labelled every claim in §9.3 after checking it myself:** yes — two by opening the files, one by running `npm audit --omit=dev`, one by running the 400-case differential, one by re-running the hostile input

**I used another assistant as well (to explain an error, to draft text in lab-report.md, …):** yes
Claude Code (claude-opus-5), this session, wrote the text of `lab-report.md`, including §9.5 and the
reflection in §10, and filled `submission.yml`. §10 was therefore **drafted by the AI, not written
by me alone**; I have to read it and put it in my own words before I submit.

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes, with the
formatting-only exceptions named where they appear: in §4.3 and §9.2 the pasted answers are
indented by two spaces so their headings are not read as worksheet headings, and the long code
blocks of the assistant's answers are replaced by a one-line note each, because that code is
committed in `app/src/`. All runs were made in a cloud Linux container, not on my own computer.

**Anything I accepted from the AI without fully understanding it:**
[STUDENT: fill in. Candidates: the `never` exhaustiveness guard at the end of `messages.ts`, the
`satisfies`/`as const` typing in `types.ts`, and the `aria-live="polite"` result region in
`AvailabilityChecker.tsx`.]

Signed: Baimbetov Rakhat
Date: 8 December 2026
