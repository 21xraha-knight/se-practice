# AI Usage Disclosure — TSIS #01

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced. Every claim on your website is yours.

| Tool / platform | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| | | first version (Task 4) | |
| | | agentic review (Task 7) | |
| | | translations (Task 5), if any | |
| Claude Code | Claude Opus 5.5 (`claude-opus-5-5`); Claude Pro plan | CP2 Design (11 Dec 2026): preparing and checking the sitemap, the 10 SVG wireframes, the two PlantUML sources and the architecture text | `report.md` §4.1–4.5; `design/use-case.puml`, `design/component.puml`, `design/wireframe-*.svg` (10 files) |
| Claude Code | Claude Sonnet 5.5 (`claude-sonnet-5-5`); Claude Pro plan | CP1 Requirements (11 Dec 2026) and planning for CP2: drafting the baseline, requirements, stories, backlog and content/privacy tables from the details I confirmed | `report.md` §2.1–2.4, §3.1–3.4 |
| ChatGPT | model not recorded | CP2: discussing the architecture, the choice of technologies and checking design decisions | none directly: discussion only, it wrote no file in this repository |

**CP2 (design) notes**

- **What I decided myself:** the main requirements and decisions: Astro, TypeScript and CSS with static site generation; no React, Vue or GSAP; three languages (kk, ru, en); the URLs `/kk/`, `/ru/`, `/en/` with the same English slugs; the language chosen only by the URL, no cookies and no localStorage; a language-choice root page and one multilingual 404; the five pages; SVG wireframes for desktop and mobile; PlantUML for the two diagrams; free InfinityFree hosting; GitHub as the only contact method; no full name on the website without my approval.
- **What AI prepared:** part of the technical wording of `report.md` §4, including the §4.4 trade-off texts (alternatives, pros, cons), the file and component structure, the ten SVG wireframes and the two PlantUML sources were generated with Claude Code (Opus 5.5) and reviewed by me. I confirm or rewrite the §4.4 wording in my own words before the defence.
- **Not everything here was done without AI.** The diagrams, the wireframes and much of the §4 text came out of AI-assisted work; the decisions above are mine.
- **Plans used:** Claude Pro (a paid plan) was used for the CP1 and CP2 work with Claude Code. Bolt on the Free plan is planned for CP3 and has not been used yet. I have therefore not ticked the "only free plans" statement below; I answer it myself.
- **Limits of the checks:** the PlantUML sources have not been rendered with a real PlantUML renderer yet (none was available, and nothing was installed or sent to an online service). Their syntax was checked by reading, and `tests/check_tsis.py` recognises them as a use-case and a component diagram, which does not prove they render. The SVG wireframes were opened in a browser and inspected visually. The licences of Astro (MIT) and TypeScript (Apache-2.0) in `report.md` §4.5 are provisional and still to be verified against the installed packages at CP3.

**I used only free plans and free tokens; I bought no subscription, host or domain:** yes / no

**Every fact about me on the website is true, and I checked every sentence the AI wrote about me:** yes / no

**No student ID, home address, phone number, grades or documents are published:** yes / no

**I have permission for every photo or detail about another person on the site:** yes / no

**I reviewed every translation myself; automated translation only assisted:** yes / no

**Every important finding of the agentic review was verified by me before I acted on it:** yes / no

**The requirements, the privacy decisions, the design decisions, the test verdicts, the review
decisions and the reflection are my own judgement, written by me:** yes / no

**Every prompt and response in ai-evidence.md is pasted unedited, and every test result in report.md
was observed:** yes / no

**No credentials of any kind (hosting, e-mail, platform, test accounts) are anywhere in `tsis-01/`:** yes / no

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. You will be asked to explain your code at the defence. -->

Signed: <your name>
Date:
