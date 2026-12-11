# Project memory

## Product intent & audience

- Personal portfolio website for a third-year Information Systems student at KBTU (Kazakhstan).
- Audience: recruiters, peers, and general visitors; English-speaking and Kazakh/Russian-speaking visitors.
- First version ships as a fully static, deployable site with strictly factual content only.

## Brand personality & voice

- Professional, modern, minimal, premium editorial tone.
- Fact-only content: no invented bio, skills, awards, projects, or contact details beyond confirmed info (KBTU, Information Systems major, third-year status, GitHub profile `21xraha-knight`).

## Visual design & UX direction

- Deep navy / graphite backgrounds, off-white and cool-gray text/surfaces, restrained blue accent.
- Strong typographic hierarchy, generous whitespace, clean navigation, refined cards with subtle borders.
- CSS-only abstract visuals and simple original SVG; no stock photos or decorative imagery.
- Responsive: horizontal desktop nav, spacious hero; mobile uses an accessible menu toggle, stacked cards, no horizontal overflow.
- Subtle CSS transitions/animations; respect `prefers-reduced-motion`.
- Accessibility: semantic HTML, correct heading order, skip link, visible focus states, descriptive link text, sufficient contrast, keyboard-accessible mobile nav.
- Custom 404 page with link back to language selection.

## Decisions, constraints & rationale

- Stack: Astro + TypeScript + plain CSS, static output (SSG). No React/Vue/Angular, no backend, DB, auth, analytics, or tracking. Real runnable project with package.json and dev/check/build scripts.
- i18n structure: `/` is a language picker (Қазақша, Русский, English); localized roots `/kk/`, `/ru/`, `/en/` with identical English slugs (`/about/`, `/education/`, `/projects/`, `/contact/`, `/privacy/`) — 20 pages total.
- Language switcher (KK/RU/EN) preserves the current page; per-language pages generated via a shared script since they follow one pattern; translations live in dictionary files, not duplicated page code.
- Correct `lang` attribute per page; UTF-8 for Kazakh/Cyrillic.
- Contact page shows only GitHub; Projects shows only the portfolio itself; Privacy states the static site uses no accounts, forms, cookies, or DB.
- Pages share one layout plus reusable components; separation of layouts, components, dictionaries, styles, and static assets.
- Note: the `check` tool errored internally; `build` is the validated quality gate.
- No authentication or secure storage is used (fully static site).

## Open questions & assumptions

- No real dates, grades, or graduation year for Education — timeline/card omits dates until provided.
- Only one project (the portfolio) exists; more projects expected in future versions.
- Hosting target not yet chosen; site assumes basic static hosting.
- No photo/avatar per instructions; unclear if one will be added later.
- Whether a contact email or other channels will be added once confirmed.