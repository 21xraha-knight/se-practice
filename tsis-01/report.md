# TSIS #01 — Report: Vibe-Coded Personal Website

**Name:** Рахат Баимбетов / Rakhat Baimbetov
**Group:**
**Date:**

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Vibe-coding platform and plan (`free` and its name) | |
| Assistant (tool) | |
| Exact model (with its version, or `not displayed`) | |
| Stack (HTML/CSS/JS, PHP, React…, and any CSS framework) | |
| Languages of the site (Kazakh, Russian, English; a mother tongue in place of one: say which) | |
| Hosting (InfinityFree, the subdomain) | |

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
| CP1 Requirements | | | | |
| CP2 Design | | | | |
| CP3 Prototype | | | | |
| CP4 Quality | | | | |
| CP5 Launch | | | | |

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
| SiteUp Studio, Superbaby, Orken and Teremok as portfolio entries | omitted | Candidates only: each is published after my explicit approval, with my exact role. The clients have granted permission for their projects. My exact role, individual contributions and technologies used in each project must be confirmed before its public portfolio description is written. |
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

---

## 5. Task 4 — vibe-coded implementation

### 5.1 The first version

**First usable output, committed unchanged:** (the commit hash)

The exact initial prompt:

```text
(paste here)
```

### 5.2 Clean-up of the generated code

What you looked for, and what you found and removed. `none found` is a result when you say how you
looked.

| Looked for | What I found and removed |
| --- | --- |
| Unused code | |
| Placeholder text | |
| Fabricated claims | |
| Exposed secrets | |
| Unnecessary packages | |

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the
first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | |
| How the switch keeps the visitor on the same page | |
| `lang` attribute per language | |
| UTF-8 and Kazakh letters checked on the deployed site | |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | | | |
| AC-02 | | | |
| AC-03 | | | |
| AC-04 | | | |
| AC-05 | | | |
| AC-06 | | | |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | | | | | | |
| T-02 | | | | | | |
| T-03 | | | | | | |
| T-04 | | | | | | |
| T-05 | | | | | | |
| T-06 | | | | | | |
| T-07 | | | | | | |
| T-08 | | | | | | |
| T-09 | | | | | | |
| T-10 | | | | | | |
| T-11 | | | | | | |
| T-12 | | | | | | |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| | | |

```text
(paste here)
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| | | | |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | | |
| Input validation | | |
| Secret handling | | |
| Authentication (`none`, or the threat model) | | |
| Graceful failure | | |
| Backup of source files | | |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | |
| Repository map | |
| Constraints | |
| Relevant files | |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

```text
(paste here)
```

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
| Public URL (https://…) | |
| Final commit | |
| Release tag | |
| Launch date | |
| Hosting limitations | |
| Known limitations | |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | | |
| Every navigation path | | |
| Every asset (images, fonts, styles) | | |
| Every form | | |
| Mobile layout | | |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->
