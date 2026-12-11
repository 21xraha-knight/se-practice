# AI Usage Disclosure — TSIS #01

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced. Every claim on your website is yours.

| Tool / platform | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Bolt.new | Model not recorded (unknown); Free plan, as stated by the author | first version (Task 4): by the author's statement Bolt.new was used only for a trial and an approximate first generation, and all later development was done without Bolt. Its output was committed unchanged as `4ee9c19` ("tsis-01: first AI output, unchanged", 11 Dec 2026 20:19 Almaty). This commit is the preserved baseline and is not modified. The exact initial prompt is not stored in the repository | `site/` (32 files in `4ee9c19`, including `.bolt/memory.md`) |
| Claude Code | Claude Sonnet 5.5 (`claude-sonnet-5-5`); Claude Pro plan | agentic review (Task 7): read-only audit of the first output against the requirements, the design, accessibility, privacy and security (11 Dec 2026, 20:21 Almaty); see `ai-evidence.md` | none (read-only) |
| Bolt.new, then Claude Code | Bolt.new as above; Claude Sonnet 5.5 (Stage 1) and Claude Opus 5.5 (redesign); Claude Pro plan | translations (Task 5): Bolt wrote the first kk / ru / en texts; Claude Code rewrote and added kk / ru / en texts in Stage 1 (Privacy, Projects, Home) and in the redesign (hero, boarding pass, page titles). Not yet reviewed by a native speaker | `site/src/i18n/kk.ts`, `ru.ts`, `en.ts` |
| Claude Code | Claude Opus 5.5 (`claude-opus-5-5`); Claude Pro plan | CP2 Design (11 Dec 2026): preparing and checking the sitemap, the 10 SVG wireframes, the two PlantUML sources and the architecture text | `report.md` §4.1–4.5; `design/use-case.puml`, `design/component.puml`, `design/wireframe-*.svg` (10 files) |
| Claude Code | Claude Sonnet 5.5 (`claude-sonnet-5-5`); Claude Pro plan | CP1 Requirements (11 Dec 2026) and planning for CP2: drafting the baseline, requirements, stories, backlog and content/privacy tables from the details I confirmed | `report.md` §2.1–2.4, §3.1–3.4 |
| ChatGPT | model not recorded | CP2: discussing the architecture, the choice of technologies and checking design decisions | none directly: discussion only, it wrote no file in this repository |
| Claude Code | Claude Sonnet 5.5 (`claude-sonnet-5-5`); Claude Pro plan | Stage 1 critical fixes after the first output (11 Dec 2026, 20:33 Almaty): Privacy link and text, Projects without an unconfirmed role or source link, About merged into Home, multilingual root and 404 pages, mobile menu without JavaScript, `site/README.md` and `site/AGENTS.md` | `site/src/` (i18n, header, footer, layout, Home, Projects, root, 404; About route removed), `site/astro.config.mjs`, `site/README.md`, `site/AGENTS.md`, `report.md` §4 deviation note |
| Claude Code | Claude Sonnet 5.5 (`claude-sonnet-5-5`); Claude Pro plan | Reference workspace for the redesign (11 Dec 2026, 21:03 Almaty) | `docs/references/dope-security/README.md` |
| Claude Code | Claude Opus 5.5 (`claude-opus-5-5`); Claude Pro plan | Redesign "Midnight Terminal" on the dope.security reference (11 Dec 2026, 21:08 Almaty): design tokens, new components, landing-style Home, self-hosted OFL fonts, browser checks | `site/src/` (most files), `site/package.json`, `site/package-lock.json`, `site/public/licenses/`, `site/README.md`, `site/AGENTS.md`, `report.md` §4 |
| Claude Code | Claude Opus 5.5 (`claude-opus-5-5`); Claude Pro plan | Fixing the production build (missing font packages in `node_modules`) and the overlapping facts in the hero boarding pass, with checks in a headless browser; a calmer sky (11 Dec 2026, 21:29 and 21:34 Almaty) | `site/src/components/BoardingPass.astro`, `site/src/components/SkyBackdrop.astro` |
| Claude Code | Claude Opus 5.5 (`claude-opus-5-5`); Claude Pro plan | Final acceptance check and documentation from recorded facts (11 Dec 2026, 21:43 Almaty): this file, `ai-evidence.md`, `report.md` factual sections, `submission.yml` confirmed fields, `docs/qa/` | the files named in this row |

**CP2 (design) notes**

- **What I decided myself:** the main requirements and decisions: Astro, TypeScript and CSS with static site generation; no React, Vue or GSAP; three languages (kk, ru, en); the URLs `/kk/`, `/ru/`, `/en/` with the same English slugs; the language chosen only by the URL, no cookies and no localStorage; a language-choice root page and one multilingual 404; the five pages; SVG wireframes for desktop and mobile; PlantUML for the two diagrams; free InfinityFree hosting; GitHub as the only contact method; no full name on the website without my approval.
- **What AI prepared:** part of the technical wording of `report.md` §4, including the §4.4 trade-off texts (alternatives, pros, cons), the file and component structure, the ten SVG wireframes and the two PlantUML sources were generated with Claude Code (Opus 5.5) and reviewed by me. I confirm or rewrite the §4.4 wording in my own words before the defence.
- **Not everything here was done without AI.** The diagrams, the wireframes and much of the §4 text came out of AI-assisted work; the decisions above are mine.
- **Plans used:** the author named Claude Pro as the plan used for the Claude Code work (CP1, CP2, Stage 1, the redesign and the fixes). In the final declaration (2026-12-11) the author states that only free plans were used and that no subscription, host or domain was bought for this assignment. These two statements conflict unless Claude Pro was an existing subscription not bought for it; the author must confirm which is true before the defence. Bolt.new was on the Free plan, as stated by the author.
- **Limits of the checks:** the PlantUML sources have not been rendered with a real PlantUML renderer yet (none was available, and nothing was installed or sent to an online service). Their syntax was checked by reading, and `tests/check_tsis.py` recognises them as a use-case and a component diagram, which does not prove they render. The SVG wireframes were opened in a browser and inspected visually. The licences of Astro (MIT) and TypeScript (Apache-2.0) in `report.md` §4.5 are provisional and still to be verified against the installed packages at CP3.

**After CP2 (implementation) notes**

- **Baseline:** `4ee9c19` holds the first Bolt.new output exactly as generated. All later changes are separate changes on top of it.
- **Sources of this record:** the commit history, the files in the repository and the local Claude Code session transcript (a JSON Lines file in the author's `.claude/projects/` folder). The model of every Claude Code reply is taken from that transcript.
- **Not available:** the exact prompt given to Bolt.new and Bolt's model name are not stored and are unknown. ChatGPT's model was not recorded. The Claude Code work after 21:43 on 2026-12-11 (project links, the live-site tests, this declaration) is not in `ai-evidence.md`: its prompts contain personal data that must not be committed.
- **Checks run by Claude Code:** the production build, static checks of the built HTML and checks in a headless Microsoft Edge (layout at 360, 768 and 1440 px, menu, no-JavaScript mode, the boarding-pass animation). Their outputs are kept in `docs/qa/`. They are automated checks, not the author's own test verdicts.

**I used only free plans and free tokens; I bought no subscription, host or domain:** yes (author's statement of 2026-12-11; see the note on Claude Pro above)

**Every fact about me on the website is true, and I checked every sentence the AI wrote about me:** yes (author's statement of 2026-12-11)

**No student ID, home address, phone number, grades or documents are published:** yes (the student ID is only in the private `submission.yml`; a scan of `site/` and of the built pages found none)

**I have permission for every photo or detail about another person on the site:** yes (no photographs; the four linked websites: the author stated earlier that the clients granted permission)

**I reviewed every translation myself; automated translation only assisted:** yes (author's statement of 2026-12-11; no second reviewer recorded)

**Every important finding of the agentic review was verified by me before I acted on it:** yes / no

**The requirements, the privacy decisions, the design decisions, the test verdicts, the review
decisions and the reflection are my own judgement, written by me:** yes / no

**Every prompt and response in ai-evidence.md is pasted unedited, and every test result in report.md
was observed:** yes / no

**No credentials of any kind (hosting, e-mail, platform, test accounts) are anywhere in `tsis-01/`:** yes (a scan for keys, tokens and passwords found none)

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. You will be asked to explain your code at the defence. -->

Signed: <your name>
Date:
