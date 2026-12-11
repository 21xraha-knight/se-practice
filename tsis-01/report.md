# TSIS #01 — Report: Vibe-Coded Personal Website

**Name:** Рахат Баимбетов / Rakhat Baimbetov
**Group:** Monday 16:00-19:00 (as given by the author)
**Date:** 2026-12-11

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Vibe-coding platform and plan (`free` and its name) | Bolt.new, free plan: used only for a trial and an approximate first generation (author's statement), committed unchanged as `4ee9c19`. All later development was done without Bolt, with Claude Code in VS Code (plans: see `AI_USAGE.md`) |
| Assistant (tool) | Bolt.new (trial first generation only); Claude Code (all later development, documents and checks); ChatGPT for discussion only |
| Exact model (with its version, or `not displayed`) | Claude Code: Claude Sonnet 5.5 (`claude-sonnet-5-5`) for CP1, CP2 planning, the review and Stage 1; Claude Opus 5.5 (`claude-opus-5-5`) for the CP2 design, the redesign, the project links, the fixes and the final checks (from the session transcript). Bolt.new: model not recorded |
| Stack (HTML/CSS/JS, PHP, React…, and any CSS framework) | Astro 5 (static output), TypeScript, plain CSS; self-hosted OFL fonts (Inter, JetBrains Mono, Lora); no CSS framework, no UI library |
| Languages of the site (Kazakh, Russian, English; a mother tongue in place of one: say which) | Kazakh, Russian, English |
| Hosting (InfinityFree, the subdomain) | InfinityFree free plan; address `siteup-tsis01.great-site.net`; `dist/` uploaded by hand by the author |

---

## 2. Task 1 — requirements baseline and Agile plan

### 2.1 Baseline

| | |
| --- | --- |
| Target audience | Classmates, the lecturer, potential employers and internship contacts. They are reading in Kazakh, Russian or English, on a laptop or a phone, and want a quick, honest picture of a 3rd-year Information Systems student. |
| User goals | Visitors want to (1) read the site in their own language, (2) see my university, major and year, (3) see an example of my work, (4) reach me through a safe channel, and (5) know what personal data the site does and does not publish. |
| Scope | A static website in Kazakh, Russian and English, on a free InfinityFree subdomain over HTTPS (preferred name: siteup; availability is checked at deployment), separate from the SiteUp Studio website and its domain site-up.kz. Pages: Home/About, Education (KBTU, Information Systems, 3rd year), Projects/Portfolio, Contact (a link to my GitHub profile) and a Privacy statement. The portfolio shows only items I explicitly approve, each with my exact role. Candidates: this website, SiteUp Studio (my own web studio) and the client projects Superbaby, Orken and Teremok. Possible categories: web development, UI/UX, frontend development, academic Information Systems projects and technical skills; a category appears only with an approved, evidenced entry. Achievements, interests and plans are added only if I supply verified text; none are planned for iteration 1. My full name is not shown on the website until I approve the final design. |
| Constraints | Individual work; free plans and free tokens only (no paid host, domain or subscription); free InfinityFree hosting (static files or PHP); HTTPS required; three complete languages; truthful content only; the TSIS deadline is Friday 11 December 2026, 23:59 (Almaty). |
| Risks | Oversharing personal data; false or exaggerated claims in AI-generated text, including overstating my role in a project; unreviewed or wrong machine translation, especially Kazakh; the free SSL certificate being slow to issue; free AI tokens running out; little approved portfolio content making the site look thin; confusion between this portfolio and the SiteUp Studio site, and the preferred subdomain being unavailable or mistaken for the studio's own site; the short time before the deadline. |
| Exclusions | No login or authentication; no database; no contact form; no photograph (for now); no previous school; no student ID, phone number, home address, grades or private documents; no full name on the website until I approve the final design; no portfolio project I have not approved, and no claim beyond my actual role and contribution; no SiteUp Studio website content or domain (this portfolio is a separate project); no paid services. |

### 2.2 Requirements

At least 8 functional requirements:

| ID | Functional requirement |
| --- | --- |
| FR-01 | The site has the pages Home/About, Education, Projects, Contact and Privacy, reachable from one navigation menu that appears on every page. |
| FR-02 | Every page has a language switch (Kazakh, Russian, English); choosing a language opens the same page in that language and never returns the visitor to the home page. |
| FR-03 | The Home/About page gives a short introduction stating that I study Information Systems in my 3rd year at KBTU, and nothing that I have not verified as true. |
| FR-04 | The Education page states the university (KBTU), the major (Information Systems) and the year (3rd year); it does not show grades, a student ID or a previous school. |
| FR-05 | The Projects page lists only portfolio items I have explicitly approved. Each entry gives the project name, my exact role and contribution, the technologies and a status, and makes no claim I cannot evidence; a client project appears only where the client has given permission and I have approved the entry. |
| FR-06 | The Contact page offers one method only: a link to my GitHub profile (https://github.com/21xraha-knight) that opens in a new tab; it shows no phone number, home address or contact form. |
| FR-07 | The Privacy page, in all three languages, states which data the site publishes and which it never publishes, and that the site has no login or form and stores nothing about visitors itself. |
| FR-08 | Every page declares its language (`lang` attribute kk, ru or en), uses UTF-8, and has a page title and description in that language; no full name appears in titles or metadata until I approve the final design. |
| FR-09 | A visitor who opens a missing address sees a custom not-found page, in the current language where it can be determined, with a link back to the home page. |
| FR-10 | If a Technical skills section is shown, it lists only skills backed by a named project or coursework. |

At least 6 non-functional requirements. **Quality:** responsiveness, usability, accessibility,
privacy, security, performance, maintainability: all seven covered between them.

| ID | Quality | Non-functional requirement (measurable) |
| --- | --- | --- |
| NFR-01 | Responsiveness | At viewport widths from 360 px to 1920 px every page shows no horizontal scrolling and no clipped text; checked in browser developer tools at 360, 768 and 1280 px. |
| NFR-02 | Usability | Any page is reachable from any other in at most 2 clicks, and the language switch is visible without scrolling on every page; navigation labels have the same structure in all three languages. |
| NFR-03 | Accessibility | Every image has meaningful alt text in the page language; all controls work with the keyboard and show a visible focus; text contrast is at least 4.5:1; the Lighthouse accessibility score is at least 90 for each language. |
| NFR-04 | Privacy | The pages and source contain no student ID, phone number, home address, grades, private documents, photograph of me or anyone else, or full name before I approve it; checker W3 passes. |
| NFR-05 | Security | The site is served only over HTTPS; the repository contains no keys, passwords or .env files (checker W2 passes); the site has no login and no data-collecting form; external links use rel="noopener noreferrer". |
| NFR-06 | Performance | Each page transfers under 1 MB, images are compressed, site/ stays under 25 MB, and the Lighthouse performance score is at least 85 on mobile for the deployed site. |
| NFR-07 | Maintainability | All visible texts of the three languages are kept in separate per-language files rather than three copies of each page, so one change is one edit per language; site/AGENTS.md records the commands and conventions. |

### 2.3 User stories and acceptance criteria

At least 6 stories:

| ID | As a … I want … so that … |
| --- | --- |
| US-01 | As a visitor who reads Kazakh, Russian or English, I want to switch the language on any page and stay on that page, so that I can read the whole site in my own language. |
| US-02 | As a lecturer or classmate, I want to see the owner's university, major and year, so that I know the study background of the author. |
| US-03 | As a potential employer, I want to see which projects the author built and in what role, so that I can judge their web and IT work without being misled. |
| US-04 | As an internship contact, I want a safe way to reach the author, so that I can follow their work on GitHub without the site exposing private contact data. |
| US-05 | As a visitor on a phone, I want every page to fit my screen, so that I can read it and use the menu and language switch without zooming or sideways scrolling. |
| US-06 | As a visitor, I want to see what personal data the site does and does not publish, so that I can trust it. |

At least one criterion per story, in Given / When / Then:

| ID | Story | Given | When | Then |
| --- | --- | --- | --- | --- |
| AC-01 | US-01 | A visitor is on any page of the site in Russian | they choose Kazakh in the language switch | the same page opens in Kazakh with `lang="kk"`, and its navigation labels and title are in Kazakh. |
| AC-02 | US-02 | a visitor opens the Education page in English | the page has loaded | it states KBTU, Information Systems and 3rd year, and shows no grades, student ID or previous school. |
| AC-03 | US-03 | a visitor opens the Projects page | they read a portfolio entry | it shows the project name, my role, the technologies and the status; only projects I approved appear, and nothing is claimed beyond my actual contribution. |
| AC-04 | US-04 | a visitor is on the Contact page | they select the GitHub link | my public GitHub profile (github.com/21xraha-knight) opens in a new tab, and the page shows no phone number, home address or contact form. |
| AC-05 | US-05 | a visitor opens any page at a phone width of 360 px | the page has loaded and they use the menu and the language switch by touch | all content fits without horizontal scrolling and both controls work. |
| AC-06 | US-06 | a visitor opens the Privacy page in any of the three languages | they read it | it lists what is published (university, major, year, the portfolio projects I approved, the GitHub link), what is never published (student ID, phone, address, grades, documents), and says the site has no login or form. |

### 2.4 Backlog

**Priority:** `must`, `should` or `could`. **Iteration:** 1, 2, … (at least two).

| Item | Stories / requirements | Priority | Iteration | Status |
| --- | --- | --- | --- | --- |
| Page structure, navigation and not-found page | FR-01, FR-09, NFR-02 | must | 1 | todo |
| Per-language text files and the language switch | FR-02, FR-08, US-01, NFR-07 | must | 1 | todo |
| Home/About and Education content | FR-03, FR-04, US-02 | must | 1 | todo |
| Projects page with approved, evidenced entries | FR-05, US-03 | must | 1 | todo |
| Permission and role check for each portfolio item. My exact role, individual contributions and technologies used in each project must be confirmed before its public portfolio description is written. | FR-05, FR-10, NFR-04 | must | 1 | todo |
| GitHub contact link and Privacy statement | FR-06, FR-07, US-04, US-06, NFR-04 | must | 1 | todo |
| InfinityFree account, subdomain availability check (preferred: siteup) and SSL request | NFR-05 | must | 1 | todo |
| Responsive layout for phone and desktop | US-05, NFR-01 | should | 2 | todo |
| Accessibility pass (alt text, focus, contrast) | NFR-03 | should | 2 | todo |
| Image compression and performance check | NFR-06 | should | 2 | todo |
| Security and clean-up review of the release | NFR-05 | should | 2 | todo |
| Subtle CSS animations | NFR-02 | could | 2 | todo |
| Interests, achievements or plans sections, only with verified text | FR-03 | could | 2 | todo |
| Technical skills section, evidence only | FR-10 | could | 2 | todo |

### 2.5 Checkpoints

The commit you pushed for each checkpoint, and what changed since the previous one. *Questions asked*
is optional: a question you asked me, and the answer, if any.

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | 2026-12-11 | `f797412`, `eb5f389` | none | Requirements baseline, FR, NFR, stories with Given/When/Then, backlog in two iterations, content inventory and privacy classification (§2–§3); the assignment template files and checkers added |
| CP2 Design | 2026-12-11 | `31697cc` | none | Sitemap, ten SVG wireframes (desktop and mobile), use-case and component diagrams in PlantUML, architecture, design decisions, reused components (§4); CP2 AI usage recorded |
| CP3 Prototype | 2026-12-11 | `4ee9c19` | none | First Bolt.new output committed unchanged in `site/` (Astro + TypeScript + CSS, kk / ru / en) |
| CP4 Quality | 2026-12-11 | `7847695` | none | Source of the site in `site/`: Stage 1 fixes, Midnight Terminal redesign, four project links; checks and tests recorded in §7 |
| CP5 Launch | 2026-12-11 | `7847695` | none | The site built from the source of this commit was uploaded by hand to InfinityFree and is live; evidence screenshots, live-site tests (§7.2, §9.2), declaration. The release tag has not been created |

---

## 3. Task 2 — content, privacy and ethics

### 3.1 Content inventory

Every page section, photograph, icon, certificate or external item. **kk / ru / en:** `yes` when that
language version exists (`n/a` for an image without text).

| Item | kk | ru | en | Source and owner | Licence or permission |
| --- | --- | --- | --- | --- | --- |
| Home/About introduction text | planned | planned | planned | Written by me; any AI-drafted wording is checked by me | Own text |
| Education section (KBTU, Information Systems, 3rd year) | planned | planned | planned | Facts supplied by me | Own statement; no document published |
| Portfolio entry: this personal website | planned | planned | planned | My own project; description written by me | Own work; reused components and licences are listed in 4.5 |
| Portfolio entry: SiteUp Studio (my web studio, https://site-up.kz) | planned | planned | planned | My own web studio project; the link is external, the description is written by me | Own project; included only if I approve it, with my role as I state it. My exact role, individual contributions and technologies used in each project must be confirmed before its public portfolio description is written. |
| Portfolio entries: client projects Superbaby, Orken, Teremok | planned | planned | planned | Client websites I worked on; descriptions written by me, stating my actual role and contribution | The clients have granted permission to publish them in my portfolio; each is included only if I approve it. My exact role, individual contributions and technologies used in each project must be confirmed before its public portfolio description is written. |
| Project screenshots (optional) | n/a | n/a | n/a | Taken from my approved projects only | Used only for approved projects; client material only under the clients' permission |
| Technical skills list (optional) | planned | planned | planned | Written by me; each skill tied to a named project or coursework | Own statement; left out where I have no evidence |
| GitHub link on the Contact page | planned | planned | planned | External link to my own public GitHub profile, https://github.com/21xraha-knight | My own profile; link only |
| Privacy statement | planned | planned | planned | Written by me | Own text |
| Navigation, button and metadata labels | planned | planned | planned | Written by me; any AI translation help is disclosed in AI_USAGE.md and reviewed by me | Own text |

### 3.2 Personal details

**Decision:** `public`, `private` (behind real authentication) or `omitted`. At least one `omitted`.

| Detail | Decision | Why |
| --- | --- | --- |
| University (KBTU) | public | It is the core of the education section and is true. |
| Major (Information Systems) and year (3rd year) | public | True and relevant to the audience; no document is published to prove it. |
| GitHub profile link (github.com/21xraha-knight) | public | Approved by me as my only public contact method; it exposes no private data. |
| This personal website as a portfolio project | public | My own work. |
| Previous school | omitted | Not needed for the site's goals; I chose not to publish it. |
| Student ID | omitted | A private identifier; it is never published, in the pages or in the URL. |
| Phone number | omitted | Private; the contact method does not need it. |
| Home address | omitted | Private and unnecessary. |
| Grades and private documents (certificates, ID, transcripts) | omitted | Not published as text or files, per the assignment rules. |
| Photograph of myself | omitted | I decided to publish no photo for now. No photo of another person is used, so no permission is needed. |
| SiteUp Studio, Superbaby, Orken and Teremok: links and one-line neutral descriptions | public | Approved by the author on 2026-12-11 (final sprint): the Projects page lists the four live websites with a link each and a one-line description of the site itself, and states that my role and contribution are not described. No role, technology, result or client statement is made. My exact role, individual contributions and technologies used in each project must still be confirmed before any fuller public description is written. |
| Full name (Рахат Баимбетов / Rakhat Baimbetov) | omitted | Used in this report only; it is not shown on the website until I approve the final design. |

### 3.3 Privacy and ethical risks

| Risk | What could go wrong on my site | What I did about it |
| --- | --- | --- |
| Oversharing | I could publish a student ID, phone, address, grades, a previous school or my full name before I approve it, or leave such data in file metadata or comments. | Those details are classified as omitted in 3.2; the checker's W3 scan and a manual review of the files before each checkpoint; contact is a GitHub link only. |
| Copyright | Reused images, fonts, icons or templates, or client or third-party material (screenshots, logos, code), could infringe a licence or a client's rights. | I use only my own work and client projects the clients have permitted; every reused component is listed with its licence in 4.5; each portfolio entry is approved by me before it is published. |
| False claims | AI-generated text could invent awards, skills or a job, or overstate my role in a project, for example by presenting client work as solely mine or the SiteUp Studio as larger than it is. | Each portfolio entry states my exact role and contribution and skills need named evidence; I read every sentence the AI writes about me and remove anything I cannot verify; the clean-up in 5.2 checks for this. |
| Bias in generated text | Generated or machine-translated text could carry stereotypes, flatter me unrealistically, or be wrong or awkward in Kazakh. | I review every translation myself in 6.2 and keep the tone factual and neutral; automated translation only assists. |
| Account security | A weak or leaked InfinityFree, GitHub or AI-platform account could let someone change the site or read secrets. | No credentials are committed anywhere; I use strong, unique passwords with two-factor authentication where offered; the site has no login of its own. |

### 3.4 Contact method

<!-- The method, and why it exposes no unnecessary personal data. Write below this line -->

The only contact method is a link to my public GitHub profile, https://github.com/21xraha-knight. It exposes no phone number, home address, student ID or private e-mail address, it needs no contact form and stores no visitor data on the site, and I decide what my GitHub profile shows.

---

## 4. Task 3 — software design and UML

### 4.1 Sitemap and wireframes

```text
/                          Root: language choice (Қазақша / Русский / English), no redirect, nothing stored
/kk/                       Home/About        FR-01, FR-03, US-02
  /kk/education/           Education         FR-04, US-02, AC-02
  /kk/projects/            Projects          FR-05, FR-10, US-03, AC-03
  /kk/contact/             Contact           FR-06, US-04, AC-04
  /kk/privacy/             Privacy           FR-07, US-06, AC-06
/ru/                       Home/About        (same five pages, same English slugs)
  /ru/education/
  /ru/projects/
  /ru/contact/
  /ru/privacy/
/en/                       Home/About        (same five pages, same English slugs)
  /en/education/
  /en/projects/
  /en/contact/
  /en/privacy/
/404.html                  One multilingual not-found page: kk, ru and en blocks, links to /kk/, /ru/, /en/   FR-09

Language switch (FR-02, FR-08, US-01, AC-01): /{a}/{page}/ -> /{b}/{page}/, e.g. /ru/projects/ -> /kk/projects/.
  Visible labels KK / RU / EN, as in the wireframes; at implementation each link gets its full language name
  (Қазақша, Русский, English) as accessible text through aria-label or an equivalent.
  Plain links built at compile time; the URL is the only language state (no cookie, no localStorage).
Navigation (FR-01, NFR-02): every page links to the other four pages of its language in one click;
  the footer repeats Privacy and the GitHub link.
External: https://github.com/21xraha-knight, opened in a new tab (FR-06, US-04).
Every page at every width: header (title, navigation, language switch), main, footer (US-05, AC-05, NFR-01).
```

| Wireframe | File in `design/` |
| --- | --- |
| Desktop | `wireframe-desktop-home.svg`, `wireframe-desktop-education.svg`, `wireframe-desktop-projects.svg`, `wireframe-desktop-contact.svg`, `wireframe-desktop-privacy.svg` (1280 px) |
| Mobile | `wireframe-mobile-home.svg`, `wireframe-mobile-education.svg`, `wireframe-mobile-projects.svg`, `wireframe-mobile-contact.svg`, `wireframe-mobile-privacy.svg` (360 px; the Home file also shows the open menu) |

### 4.2 Diagrams

| Diagram | Kind | File in `design/` |
| --- | --- | --- |
| Behaviour | use-case (PlantUML) | `use-case.puml` |
| Structure | component (PlantUML) | `component.puml` |

### 4.3 Architecture

| | |
| --- | --- |
| Page or component structure | Astro static site (SSG) in TypeScript and CSS. Five page templates in `src/pages/[lang]/` (`index`, `education`, `projects`, `contact`, `privacy`) are built for kk, ru and en through `getStaticPaths()`, giving 15 pages, plus `src/pages/index.astro` (root language choice) and `src/pages/404.astro`. Every page uses `layouts/BaseLayout.astro` (html `lang`, `meta charset="utf-8"`, title, description, hreflang alternates), which renders the shared components `SkipLink`, `Header` (with `Nav` and `LanguageSwitcher`) and `Footer`; Projects also uses `ProjectCard`. |
| Navigation | `Nav` is generated from `src/data/pages.ts` for the current language, so every page links to the other four in one click (NFR-02); the current page carries `aria-current="page"`. On desktop the five links sit in the header; below 768 px they collapse behind a Menu button (`aria-expanded`, a few lines of TypeScript), and without JavaScript the list stays visible. The footer repeats Privacy and the GitHub link. |
| Language switching | The language lives only in the URL: `/kk/`, `/ru/`, `/en/` with the same English slugs. `LanguageSwitcher` renders three plain links computed at build time by `pathFor(lang, page)` in `src/i18n/utils.ts`, so `/ru/projects/` links to `/kk/projects/` and `/en/projects/` (FR-02, AC-01). The links show the visible labels KK, RU and EN, as in the wireframes; at implementation each link gets its full language name (Қазақша, Русский, English) as accessible text through `aria-label` or an equivalent, and carries `lang` and `hreflang`; no cookie, no localStorage, no script. |
| Storage | No database, no backend, no visitor data. Texts live in typed dictionaries `src/i18n/kk.ts`, `ru.ts`, `en.ts` that implement one `Dictionary` type (`types.ts`), so a missing key is a type error when the project is type-checked; portfolio entries live in `src/data/projects.ts` with an `approved` flag and only approved entries are rendered (FR-05). Static files (favicon, `.htaccess`, `robots.txt`) live in `public/`. |
| Stack | Astro with static output, TypeScript (strict `tsconfig`), plain CSS; no React, Vue, GSAP or CSS framework. |
| Styling (CSS) | `src/styles/tokens.css` (custom properties: colours, spacing, type scale) and `src/styles/global.css` (reset, base typography, `:focus-visible`, `prefers-reduced-motion`); component styles sit in each `.astro` file and are scoped by Astro. Mobile-first: base styles for 360 px, `min-width` media queries for wider screens; system font stack. |
| Root page / | `src/pages/index.astro`: a static page with three links (Қазақша, Русский, English) and one explanatory line in each language; no automatic redirect and no stored choice. |
| Not-found page (404) | `src/pages/404.astro` builds `dist/404.html`: one page with short kk, ru and en blocks, each with its own `lang` attribute, and links to `/kk/`, `/ru/`, `/en/`. It is served for unknown addresses through `ErrorDocument 404 /404.html` in `public/.htaccess`, if InfinityFree supports it (to be verified before CP5). |
| Build | `npm run build` (`astro build`) writes the static site to `dist/`: `kk/`, `ru/` and `en/` with an `index.html` per page (`build.format: 'directory'`, `trailingSlash: 'always'`), the root `index.html`, `404.html`, `_astro/` (bundled CSS and the menu script) and the files of `public/`; `npm run preview` checks it locally. The source, not `dist/` and not `node_modules/`, is kept in `tsis-01/site/`. |
| Deployment | The contents of `dist/` are uploaded to `htdocs/` of the free InfinityFree subdomain through the File Manager or FTP and served over HTTPS. To verify before upload: `.htaccess` support, directory index for `/kk/.../`, file and size limits, SSL issuance, and whether `siteup` is available. |
| Client-side scripts | Only the mobile Menu toggle; the language switch, navigation, root page and 404 work without JavaScript. |

**Implementation deviations from this design (recorded after the first Bolt output `4ee9c19`, Stage 1 fixes):** the design above is the CP2 design and is left as written. The implementation differs from it as follows.

- The first Bolt output had a sixth page, About. About was merged into Home, so the implementation has the designed five pages again; `/{lang}/about/` now redirects to the language home page (configured in `astro.config.mjs`, not yet verified by a build).
- Component and file names differ from the names used above: `SiteHeader.astro` and `SiteFooter.astro` instead of `Header`, `Nav`, `LanguageSwitcher`, `Footer`; `components/pages/*Content.astro`; one `i18n/ui.ts` plus the three dictionaries; one `styles/global.css`. There is no `data/` folder, no `ProjectCard`, no `tokens.css`.
- Privacy is linked from the footer on every page, not from the header menu, because a fifth header link may not fit in Russian at narrow desktop widths (not measured).
- The Projects page shows the portfolio project with a type ("personal student project") and the technologies found in the repository; the wireframe's role, contribution and status fields are not shown until they are confirmed.
- **Four project links (final sprint, 2026-12-11):** the Projects page now also lists Orken, Teremok, Superbaby and SiteUp Studio as live websites (links open in a new tab with `rel="noopener noreferrer"`), each with a neutral one-line description taken from the site's own title, and the statement that the author's role and contribution are not described. No screenshots were added (none existed). The Privacy page and the boarding-pass line were updated accordingly.
- Not implemented yet: `public/.htaccess` (404 and HTTPS) and `trailingSlash: 'always'` (the config uses `'ignore'`).
- **Visual redesign (after Stage 1):** the look was rebuilt on the dope.security style reference (`docs/references/dope-security/`): near-black canvas, one rationed violet accent, sans with italic-serif display accents, stamped monospace labels, a boarding-pass panel in the Home hero, hairline rows and a fixed status bar. Home became a landing page (hero, the four other pages as stamped rows, About, the project card, a contact band); the five pages per language, the URLs and the language switch are unchanged. New components: `SkyBackdrop`, `BoardingPass`, `StampList`, `DisplayHeading`, `PageIntro`, `NextRow`, `ProjectBloom`, `StatusBar`. Nothing from dope.security's logo, texts or images is used.
- This changes design decision 5 above: instead of the system font stack, three OFL fonts (Inter, JetBrains Mono, Lora italic) are now self-hosted from the site itself, still with no request to a third-party font server. `hreflang` alternates are now in `<head>`.

### 4.4 Design decisions

At least two.

| # | Decision | Alternative considered | Trade-off |
| --- | --- | --- | --- |
| 1 | Generate the 15 language pages from five `src/pages/[lang]/` templates with `getStaticPaths()` and a small own `pathFor()` helper | Astro's built-in i18n routing (`i18n` in `astro.config.mjs`), or 15 hand-written page files | Pro: one template per page, so the structure is identical in kk, ru and en (NFR-07), and the routing is explicit and easy to explain. Con: about twenty lines of own URL helpers instead of Astro's ready-made ones. Why: 15 copies would break NFR-07, and the built-in routing adds implicit redirects whose behaviour depends on the Astro version. |
| 2 | Same English slugs in every language (`/kk/education/`) | Localised slugs (`/kk/bilim/`, `/ru/obrazovanie/`) | Pro: the switch only swaps the language prefix, so it cannot lose the page (FR-02, AC-01). Con: the URL is not in the page language, which is slightly worse for kk and ru readers and search. Why: keeping the visitor on the same page is a requirement; local-language URLs are not. |
| 3 | The language lives only in the URL; the root `/` is a static language choice | Remember the language in a cookie or localStorage, or redirect `/` by the browser language | Pro: nothing is stored about visitors, so the Privacy page stays true (FR-07, NFR-05), and it works without JavaScript. Con: a visitor who opens `/` chooses the language again on each visit. Why: privacy and simplicity are worth one extra click. |
| 4 | One multilingual 404 page | Three 404 pages, one per language, chosen by `.htaccess` rules per folder or by a script | Pro: one static file that does not depend on hosting rules or JavaScript, and every visitor can read it. Con: the visitor sees three short texts instead of one. Why: a static host cannot reliably know the language of a broken address, and FR-09 asks for the language only where it can be determined. |
| 5 | System font stack and CSS-only motion | A web font (self-hosted or Google Fonts) and GSAP animations | Pro: no font or script download, no third-party request exposing visitors' IP addresses, no extra licence (NFR-06, NFR-04). Con: typography differs slightly between operating systems, and the Kazakh letters ә ғ қ ң ө ұ ү һ і must be checked on real devices. Why: the performance and privacy targets matter more than a custom typeface. |

### 4.5 Reused components

A template, a CSS framework, an icon set, a font, a library. Write `none` in the first cell if there
is none.

| Component | Where it is used | Licence |
| --- | --- | --- |
| Astro (framework and static build) | The whole site: pages, layouts, components, build to `dist/` | MIT (provisional: to be verified against the installed package at CP3) |
| TypeScript | Dictionaries, data files, helpers and the menu script | Apache-2.0 (provisional: to be verified against the installed package at CP3) |
| npm packages installed with Astro (build time only, not shipped to visitors) | Build tooling in `node_modules/` | Open-source licences of each package; listed from `package-lock.json` at CP3 |
| System font stack (no font files) | All text | Not redistributed: the visitor's installed fonts are used |
| Menu icon and favicon (planned, not created yet) | Header (mobile Menu button) and browser tab | Own work: to be created as SVG at CP3 |
| Inter (font, via `@fontsource-variable/inter` 5.3.1; added after CP2) | Body text, navigation, headings | OFL-1.1 (package metadata and its LICENSE file, copied to `site/public/licenses/`) |
| JetBrains Mono (font, via `@fontsource-variable/jetbrains-mono` 5.3.1; added after CP2) | Stamped uppercase labels | OFL-1.1 (package metadata and its LICENSE file, copied to `site/public/licenses/`) |
| Lora italic (font, via `@fontsource-variable/lora` 5.3.1; added after CP2) | Italic display accents | OFL-1.1 (package metadata and its LICENSE file, copied to `site/public/licenses/`) |
| dope.security style reference (Refero export, added after CP2) | Visual language only: tokens, layout ideas; not shipped | Reference material in `docs/references/dope-security/`; terms of use to be checked by the author |

---

## 5. Task 4 — vibe-coded implementation

### 5.1 The first version

**First usable output, committed unchanged:** `4ee9c19`

Bolt.new was used only for a trial and an approximate first generation (author's statement). The exact initial prompt was not saved and is not available, so the block below stays unfilled rather than reconstructed.

The exact initial prompt:

```text
(paste here)
```

### 5.2 Clean-up of the generated code

What you looked for, and what you found and removed. `none found` is a result when you say how you
looked.

| Looked for | What I found and removed |
| --- | --- |
| Unused code | The separate About route and component and dead code in the header (`isHome`, `isActive`) were removed in Stage 1; the redesign replaced the remaining first-output components. Kept on purpose for now: `.bolt/`, `.codesandbox/`, `.vscode/` from the first output |
| Placeholder text | The Astro Starter Kit README in `site/` (template text and badges) was replaced with a project README; the placeholder `site: 'https://example.com'` was removed from `astro.config.mjs` |
| Fabricated claims | Removed the unconfirmed role "Design and development", the "View source on GitHub" button that linked to the profile and not to a repository, and the "first project" wording; Projects now shows only this website as a personal student project. Checked by a search of the built pages (`docs/qa/dist-static-check.py`) |
| Exposed secrets | None found: `tests/check_tsis.py` W2 (key patterns, `.env`) and a search of `site/` for keys, tokens and passwords |
| Unnecessary packages | None removed: the first output depends only on `astro`, `@astrojs/check` and `typescript`. Three font packages were added later on purpose (self-hosted OFL fonts) |

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the
first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| Main navigation: Home | navigation | Басты бет | Главная | Home |
| Main navigation: Privacy | navigation | Құпиялық | Конфиденциальность | Privacy |
| Skip link | navigation | Мазмұнға өту | Перейти к содержимому | Skip to content |
| Mobile menu button | button | Мәзір / Жабу | Меню / Закрыть | Menu / Close |
| GitHub contact action | button | GitHub профилін ашу | Открыть профиль GitHub | Open GitHub profile |
| Home page title | metadata | Жеке портфолио — KBTU-дің ақпараттық жүйелер студенті | Личное портфолио — студент KBTU, информационные системы | Personal Portfolio — Information Systems Student at KBTU |
| Education page description | metadata | Ағымдағы оқу: KBTU, «Ақпараттық жүйелер», үшінші курс. | Текущая учёба: «Информационные системы» в KBTU, третий курс. | Current studies: Information Systems at KBTU, third year. |
| Year of study | content | Үшінші курс | Третий курс | Third year |
| Not-found heading | content | Бет табылмады | Страница не найдена | Page not found |
| Language choice heading | content | Тілді таңдаңыз | Выберите язык | Choose your language |

There is no `validation` row: the site has no form and therefore no validation message.

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | The author states (11 December 2026) that they checked the Kazakh and Russian texts themselves; no native-speaker or tool review is recorded. The texts were drafted by AI (Bolt.new in the first version, Claude Code later) |
| How the switch keeps the visitor on the same page | The header and footer language links are generated at build time with `pagePath(language, current page)`, so `/ru/projects/` links to `/kk/projects/` and `/en/projects/`. On the built site every language link of the 15 language pages points to the same page (`docs/qa/dist-static-check.py`) |
| `lang` attribute per language | `<html lang="kk">`, `lang="ru"`, `lang="en"` on the `/kk/`, `/ru/`, `/en/` pages; the root and 404 pages use `lang="en"` with a `lang` attribute on each language block |
| UTF-8 and Kazakh letters checked on the deployed site | Yes, on the public site: every page reports UTF-8 (`document.characterSet`) and the Kazakh pages render ә ғ қ ң ө ұ ү һ і with the self-hosted fonts (screenshot `evidence/lang-kk.png`; `docs/qa/live-run-2026-12-11.json`) |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | FR-02, FR-08 | T-03, T-04 | PASS |
| AC-02 | FR-04 | T-13 | PASS |
| AC-03 | FR-05 | T-13, T-06 | PASS |
| AC-04 | FR-06 | T-06, T-07 | PASS |
| AC-05 | NFR-01, FR-01 | T-05, T-08 | PASS |
| AC-06 | FR-07 | T-13, T-12 | PASS |

### 7.2 Executed tests

The tests below were run against the public site by Claude Code in a headless browser on 2026-12-11 (scripts and raw results in `docs/qa/`); the author has not run manual tests. At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | navigation | Open /en/ and click Education, Projects, Contact, Privacy and Home in the header menu | Each click opens that page with its own heading | /en/education/ "Where I study", /en/projects/ "What I build", /en/contact/ "Get in touch", /en/privacy/ "On privacy", /en/ home | PASS | Microsoft Edge (Chromium, headless), Windows, public site; run by Claude Code through the DevTools protocol on 2026-12-11, not by hand |
| T-02 | navigation | Open the root address; open the removed address /kk/about/ | The root offers /kk/, /ru/, /en/; the removed About address leads to the Kazakh home page | Root links: /kk/ /ru/ /en/; /kk/about/ ended at /kk/ | PASS | Microsoft Edge (Chromium, headless), Windows, public site; run by Claude Code through the DevTools protocol on 2026-12-11, not by hand |
| T-03 | language switching | On /ru/projects/ click KK, then EN; on /en/privacy/ click Русский in the footer | The same page opens in the chosen language with the matching html lang | /kk/projects/ lang=kk; /en/projects/ lang=en; /ru/privacy/ lang=ru | PASS | Microsoft Edge (Chromium, headless), Windows, public site; run by Claude Code through the DevTools protocol on 2026-12-11, not by hand |
| T-04 | language switching | On all 15 language pages read every language link, html lang and encoding | Every language link points to the same page in its language; lang equals the URL language; UTF-8 | No wrong link on 15 pages; lang matched on all 15; encoding UTF-8 | PASS | Microsoft Edge (Chromium, headless), Windows, public site; run by Claude Code through the DevTools protocol on 2026-12-11, not by hand |
| T-05 | responsive layout | Load the 17 pages at 360, 768 and 1440 px and measure horizontal overflow | No horizontal scrolling | 51 page views, 0 px overflow in every one | PASS | Microsoft Edge (Chromium, headless), Windows, public site; run by Claude Code through the DevTools protocol on 2026-12-11, not by hand |
| T-06 | links | Read the four project links on /kk/, /ru/, /en/ Projects and the GitHub link on Contact; request the four sites and GitHub | Links open in a new tab with noopener; the targets answer | 12 project links: target=_blank, rel="noopener noreferrer"; GitHub: target=_blank, rel="me noopener"; all five addresses answered HTTP 200 | PASS | Microsoft Edge (Chromium, headless), Windows, public site; run by Claude Code through the DevTools protocol on 2026-12-11, not by hand |
| T-07 | forms | Search all 17 public pages for form, input, textarea and select elements | None (no contact form, FR-06) | 0 such elements on every page | PASS | Microsoft Edge (Chromium, headless), Windows, public site; run by Claude Code through the DevTools protocol on 2026-12-11, not by hand |
| T-08 | accessibility | Press Tab once on /en/; open the phone menu on /ru/education/ and press Escape; count h1 and images without alt on 17 pages | First focus is a visible skip link; Escape closes the menu and returns focus; one h1 per page; no image without alt | Skip link first (left 16 px); menu block then none, focus back on the button; h1 = 1 on all pages; 0 images without alt. Not a full audit (no axe or Lighthouse) | PASS | Microsoft Edge (Chromium, headless), Windows, public site; run by Claude Code through the DevTools protocol on 2026-12-11, not by hand |
| T-09 | browser compatibility | Check the site in a second browser engine (Firefox or Safari) as well as Edge | Works in more than one engine | Only Microsoft Edge (Chromium), desktop and phone-width emulation, was used; no second engine was tested | FAIL | Microsoft Edge (Chromium, headless), Windows, public site; run by Claude Code through the DevTools protocol on 2026-12-11, not by hand |
| T-10 | error handling | Open the unknown address /en/does-not-exist/ on the public site | The site's own three-language not-found page (FR-09) | InfinityFree's own page "404 Not Found - InfinityFree" (path /errors/404/), English only; the built 404.html is not served by the host | FAIL | Microsoft Edge (Chromium, headless), Windows, public site; run by Claude Code through the DevTools protocol on 2026-12-11, not by hand |
| T-11 | deployed-site | Open the public address; fetch every same-origin asset requested by /, /kk/, /ru/projects/, /en/privacy/; check that fonts loaded | Loads over HTTPS; every asset answers OK; the three fonts load | HTTPS; 11-14 requests per page, none failed; Inter, JetBrains Mono and Lora loaded | PASS | Microsoft Edge (Chromium, headless), Windows, public site; run by Claude Code through the DevTools protocol on 2026-12-11, not by hand |
| T-12 | deployed-site | Read document.cookie and localStorage on the live pages | No cookie set by this site's own code; localStorage empty | Only the cookie __test, set by InfinityFree's anti-bot layer, on every page; localStorage empty. The host's own 404 page also sets _ga cookies | PASS | Microsoft Edge (Chromium, headless), Windows, public site; run by Claude Code through the DevTools protocol on 2026-12-11, not by hand |
| T-13 | content check | Read the visible text of /en/education/, /en/projects/, /en/privacy/ | Education: KBTU, Information Systems, third year; Projects: the four sites with the sentence that the author's role is not described, no role claim; Privacy: what is shown, what is not published, no accounts or forms | All three as expected; no GPA or transcript text; no "Design and development" | PASS | Microsoft Edge (Chromium, headless), Windows, public site; run by Claude Code through the DevTools protocol on 2026-12-11, not by hand |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| `npm run build` (Astro 5.18.2) | Production build of all routes | 17 pages built, no errors (plus three redirect pages for the removed `/about/`) |
| `docs/qa/dist-static-check.py` | Built HTML: headings, titles, descriptions, links, `lang`, language links, private data, removed claims, `alt`, cookies | 17 content pages, no problems |
| `docs/qa/cdp-shot.mjs` (headless Microsoft Edge) | Horizontal overflow of 17 pages at 360, 768 and 1440 px | 0 px on all 51 page views |
| `docs/qa/cdp-menu-test.mjs` | Mobile menu, Escape, focus return, resize, no-JavaScript mode | 8 of 8 checks passed |
| `docs/qa/cdp-rotator.mjs` | Boarding-pass facts visible at once; reduced motion | 1 at a time with animation; 3 as a list with reduced motion |
| `npm run check` (`@astrojs/check` 0.9.12) | TypeScript and Astro diagnostics | Did not run: stops with an internal error (`convertToTsx is not a function`); installed `@astrojs/language-server` 2.17.4 does not match the `@astrojs/compiler` 2.13.1 pinned by Astro 5.18.2. Re-run on 2026-12-11 23:16 with the same result |
| `docs/qa/live-tests.mjs`, `live-content.mjs` (headless Microsoft Edge) | The public site: navigation, language switch, overflow at 360/768/1440 px, links, forms, assets, fonts, cookies, 404, menu, page text | Results in T-01 to T-13 above; raw data in `docs/qa/live-run-2026-12-11.json` |

Excerpt of the outputs of 11 December 2026; the full log is `docs/qa/2026-12-11-final-run.log`. No Lighthouse, W3C validator or axe run has been made yet.

```text
21:45:46 [build] 17 page(s) built in 883ms
21:45:46 [build] Complete!
360x780_kk_.png height 3979 horizontal overflow px: 0
768x1024_ru_privacy_.png height 2754 horizontal overflow px: 0
1440x900_en_.png height 3650 horizontal overflow px: 0
PASS  mobile, JS on: menu closed at load  {"expanded":"false","panel":"none","toggle":"flex"}
PASS  Escape closes and returns focus to the button  {"expanded":"false","panel":"none","toggle":"flex","focused":true}
PASS  mobile, JS off: list visible, toggle hidden, labels plain  {"panel":"block","toggle":"none","jsClass":false,"stamp":"Байланыс"}
1440x900 /en/ reduce=false: samples=98 max-visible-at-once=1 overflow=true rotatorHeight=67
360x780 /ru/ reduce=true: samples=16 max-visible-at-once=3 overflow=false rotatorHeight=117
content pages checked: 17 (+3 redirect pages) | problems: none
```

### 7.4 Manual user test

No test with another person was done (author's statement, 2026-12-11). The table below is intentionally left empty.

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| | | | |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | Works on the public address | `https://siteup-tsis01.great-site.net/` loads over HTTPS in a browser (T-11); certificate details were not inspected beyond that |
| Input validation | Not applicable | The site has no form or input field (no `<form>`, `<input>` or `<textarea>` in the built pages) |
| Secret handling | No secrets in the repository | `check_tsis.py` W2 passes on a clean copy; `.env` files are git-ignored. The only private identifier committed is the student ID in `submission.yml`, as the checker requires; it is not in `site/` or on the website |
| Authentication (`none`, or the threat model) | none | Static site without accounts or login (§2.1 exclusions) |
| Graceful failure | Partly | Unknown addresses show InfinityFree's own English 404, not the site's three-language `404.html` (T-10, FAIL); the menu and all pages work without failing assets (T-11); no images that can break |
| Backup of source files | Git, local and on GitHub | Branch `tsis-01` is pushed to `origin` (`github.com/21xraha-knight/se-practice`); the built `dist/` was also kept as a ZIP outside the repository |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | The prompts pasted the confirmed decisions and asked Claude to read `report.md` §2 (FR, NFR, stories, criteria); see `ai-evidence.md` exchanges 1, 4 and 5 |
| Repository map | The prompts gave the repository path, the branch `tsis-01`, the working folder `tsis-01/` and the folders `site/`, `design/`, `docs/`; Claude listed the files before editing |
| Constraints | Every prompt listed constraints: keep `4ee9c19`, no commits, no personal data, no invented facts, no paid services, no new dependencies unless needed |
| Relevant files | The prompts named the files to read: the assignment README, `report.md`, the checkers, `site/src/` components and dictionaries, `package.json`, and the reference files in `docs/references/dope-security/` |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

The prompt of the read-only review of the first output (`ai-evidence.md`, exchange 3), as sent:

````text
We are continuing TSIS-01 in the existing repository.

Repository:
C:\Users\Рахат\Documents\se-practice

Current branch: tsis-01

Important commits:
- CP1: f797412
- CP2: 31697cc
- First Bolt output, committed unchanged: 4ee9c19

PROJECT RULES:
1. The commit 4ee9c19 is the preserved original Bolt output. Never rewrite, amend, reset, or remove it.
2. All further work must happen in new commits.
3. Work only inside tsis-01/ unless explicitly instructed otherwise.
4. Never touch tsis-01-source/ or work/.
5. Do not invent personal facts, achievements, skills, work experience, awards, or project contributions.
6. Do not publish my full name, student ID, phone, address, grades, or private documents.
7. Keep Astro + TypeScript + plain CSS + static site generation.
8. Preserve Kazakh, Russian and English versions.
9. Do not deploy or publish anything.
10. Do not spend money or use paid external services.

CURRENT CHECKER BASELINE:
python tests/check_tsis.py
Result: 11 PASS, 15 FAIL, 0 ERROR.

TASK — AUDIT ONLY. DO NOT EDIT FILES.

Inspect:
- tsis-01/site/
- tsis-01/report.md
- tsis-01/AI_USAGE.md
- tsis-01/ai-evidence.md
- tsis-01/design/

Evaluate the current website against the existing requirements and design.

Report:
1. Current architecture and route structure.
2. Visual and UX problems, prioritised by severity.
3. Mobile responsiveness risks.
4. Translation completeness and consistency risks.
5. Accessibility issues.
6. Technical/build risks.
7. Privacy and security risks.
8. Exact files that should be changed for each proposed fix.
9. A bounded improvement plan in three stages: critical, visual refinement, final QA.

Do not change any files.
Do not run destructive commands.
Do not install dependencies.
Do not generate a new design yet.

At the end, provide a concise audit report with evidence from the actual source files.
````

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | https://siteup-tsis01.great-site.net/ |
| Final commit | `7847695` (the source of the site in `site/`) |
| Release tag | none: `tsis-01-release` has not been created or pushed |
| Launch date | The first upload date was not recorded; the site was first checked live on 2026-12-11 |
| Hosting limitations | The host serves its own English 404 page (which loads Google Analytics cookies and third-party fonts) instead of `404.html`; the host sets the cookie `__test` on every page (anti-bot layer); the Privacy page says only that the site's own code sets no cookies and that the host may keep logs |
| Known limitations | No test with another person; tested in one browser engine (Chromium-based Edge); no Lighthouse, W3C or axe run; `npm run check` fails with a tooling error; reflection, AI-exchange evaluations, §8.3 decisions and the exact Bolt.new prompt are not written; the Privacy text does not mention the host's `__test` cookie; `.bolt/`, `.codesandbox/`, `.vscode/` from the first output remain in `site/` |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | PASS | kk, ru, en pages and the root load; lang, switch and UTF-8 checked (T-03, T-04, T-11) |
| Every navigation path | PASS | Header menu to all five pages, the footer switch and the removed About address (T-01, T-02, T-03) |
| Every asset (images, fonts, styles) | PASS | No failed request on five pages; three fonts loaded; the site has no images (T-11) |
| Every form | PASS | The site has no form; none found on 17 pages (T-07) |
| Mobile layout | PASS | No horizontal overflow at 360 px on 17 pages; phone menu and Escape work (T-05, T-08); screenshot `evidence/launch-mobile.png` |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| A1 | `ai-evidence.md` has seven verbatim exchanges from the session transcript, but the author's own evaluations (20+ words each) are not written; exchange 3 also contains the text "(paste here)" inside Claude's reply, which the checker reads as an unfilled template |
| L7 | The exact initial prompt given to Bolt.new was not saved and is not available (§5.1) |
| L8 | §6.1 asks for a `validation` element, but the site has no form and therefore no validation message; inventing one would be untrue. The other elements are listed in all three languages |
| L11 | No test with another person was done (§7.4) |
| L13 | The review prompt in §8.2 does not name maintainability, and the author's decisions on accepted, corrected and rejected suggestions (§8.3) are not written |
| L15 | The reflection (§10) must be written by the author in their own words; it is not written |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->
