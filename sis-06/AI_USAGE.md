# AI Usage Disclosure — SIS #06

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude Code (coding assistant) | claude-sonnet-5-5 | code-based implementation (Task 2), the spreadsheet formulas (Task 3), the three fixes, and drafting `report.md` from the real run outputs | `code/**`, `lowcode/**`, `evidence/*.png` (taken with a browser script), `report.md`, `submission.yml`, this file |
| A separate chat with no tools | claude-sonnet-5-5 as selected for the session (the chat did not display its own model name) | read-only code review (Task 5) | none — "do not modify files" |
| | | | |

**The low-code platform's built-in AI:** not used. LibreOffice Calc has none; the formulas were written by the coding assistant and checked by running them.

**The code review ran in a mode where the assistant could not modify files, and `git status`
showed no change afterwards:** yes

**Every finding in report.md §6.2 was labelled after I opened the file or ran the case myself:** yes

**The eight test cases in report.md §5 were written before I built either version:** yes

**No simulated or mocked result is counted as PASS:** yes

**I tested only my own application, on my own machine or my own free account:** yes

**The acceptance criteria, the labels, the verdicts, the threat model, the selection, the decision
and the reflection are my own judgement, written by me:** no: the coding assistant drafted a first version of each from the real run outputs, and I have to read, correct and rewrite them in my own words before submitting (see the last note)

**Every output in report.md was pasted from a real run, unedited:** yes

**No real credentials, payment details, student records or personal data are anywhere in `sis-06/`:** yes

**Anything I accepted from the AI without fully understanding it:**
The nested `IF`/`SUMPRODUCT(--ISNUMBER(FIND(MID(...ROW(INDIRECT(...)))...)))` formula in `lowcode/seatdesk.xlsx`, column F (student ID check), was written by the assistant; I tested it with the eight cases and the probe rows but I could not explain every function call on my own. In `report.md`, the first drafts of sections 2, 7, 9 and 10 (including the reflection) were written by the coding assistant from the real outputs of the runs and then handed to me; I have to read them, correct them and put my own words where they differ.

Signed: Baimbetov Rakhat
Date: 2026-12-08
