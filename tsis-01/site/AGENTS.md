# AGENTS.md — instructions for AI assistants and contributors

Read this file before changing anything in `tsis-01/site/`.

## Scope

A personal student portfolio website, built as part of a university course assignment (TSIS #01).

- **Pages (exactly five per language):** Home, Education, Projects, Contact, Privacy.
- **Languages:** Kazakh (`kk`), Russian (`ru`), English (`en`), at `/kk/`, `/ru/`, `/en/`.
- **Extra pages:** `/` (language choice) and `404.html` (not found, in all three languages).
- **Content:** only confirmed facts. The author studies Information Systems at KBTU (third year). The portfolio project shown in full is this website (a personal student project); four other websites (Orken, Teremok, Superbaby, SiteUp Studio) are linked with a neutral description and no role claim. The only contact method is the public GitHub profile.
- **Out of scope:** accounts, forms, databases, analytics, cookies, a backend, UI frameworks, extra portfolio projects.

## Technology stack

- Astro 5, static site generation (no server rendering)
- TypeScript (strict, `astro/tsconfigs/strict`)
- Plain CSS (`src/styles/global.css` plus scoped styles inside `.astro` components)
- Self-hosted OFL fonts through `@fontsource-variable/*` (Inter, JetBrains Mono, Lora italic)
- No React, Vue, Tailwind, GSAP or other UI libraries. Do not add one without asking.

## Design system

"Midnight Terminal — Violet Signal", adapted from the reference in `../docs/references/dope-security/` (read `DESIGN.md` there before changing the look).

- Canvas `#090909`, text `#f7f9fa`; secondary text `--text-muted`; hairlines instead of shadows.
- Signal Violet `#af50ff` is rationed: one violet card per page (`ProjectBloom`), the active-page underline, the status dot and the round CTA glyph. Never use it for body text.
- Type: sans (Inter) for text, italic serif (Lora) only for large display accents, mono (JetBrains Mono) for stamped uppercase labels with wide tracking.
- Radii: cards 19.2px, buttons 8px, pills full, small controls 6px.
- Never copy dope.security's logo, texts, images or branding; only the visual language.

## Commands

Run from `tsis-01/site/`:

| Command | What it does |
| --- | --- |
| `npm install` | install dependencies (needs network) |
| `npm run dev` | development server on `localhost:4321` |
| `npm run check` | type-check `.astro` and `.ts` files (`astro check`) |
| `npm run build` | static build into `dist/` |
| `npm run preview` | serve the built `dist/` locally |

Never commit `node_modules/`, `dist/`, `.astro/` or `.env` files.

## Conventions

### File layout

- `src/pages/index.astro` language choice; `src/pages/404.astro` not-found page.
- `src/pages/[lang]/*.astro` one thin file per page; each calls `getStaticPaths()` for `kk`, `ru`, `en`.
- `src/components/pages/*Content.astro` the page bodies.
- Shared parts in `src/components/`: `SiteHeader`, `SiteFooter`, `StatusBar`, `SkyBackdrop`, `BoardingPass`, `StampList`, `DisplayHeading`, `PageIntro`, `NextRow`, `ProjectBloom`.
- `src/scripts/scramble.ts` the stamped-label animation (progressive enhancement).
- `src/layouts/BaseLayout.astro` the `<html lang>`, UTF-8, title and description, skip link, header, footer.
- `src/i18n/ui.ts` the `Translation` type, the language list, the page slugs and `pagePath()`.
- `src/i18n/{kk,ru,en}.ts` the texts. One file per language, all typed as `Translation`.

### Translations

- Every visible string lives in the three dictionaries, never in a page or component.
- A new string means a new key in `ui.ts` and the same key in `kk.ts`, `ru.ts` and `en.ts`.
- Keep the structure identical across languages; do not leave a key empty.
- Keep the page slugs identical in every language (`/kk/education/`, `/ru/education/`, `/en/education/`).
- The language is only ever in the URL: no cookies, no `localStorage`.
- Machine-written Kazakh and Russian text must be reviewed by the author or a native speaker before it is treated as final.

### Code style

- Semantic HTML, one `<h1>` per page, correct heading order, `<main>` and landmarks.
- Plain CSS with the custom properties in `global.css`; mobile first; no inline styles except setting a CSS custom property (for example `--chars`).
- Large headings are `Line[]` segments in the dictionaries (`serif: true` marks the italic accent), rendered by `DisplayHeading`.
- Animations respect `prefers-reduced-motion`; the site must stay complete without JavaScript.
- Interactive elements keep a visible focus style and a target of at least 44 px.
- The mobile menu must stay usable without JavaScript (the list is visible when scripts are off).
- External links to GitHub use `rel="noopener"`; links that open a new tab use `target="_blank"`.

## Privacy constraints (must never be broken)

- Never publish the author's full name, student ID, phone number, home address, grades or private documents.
- Do not invent facts: no achievements, skills, jobs, awards, clients, project roles or contributions.
- Add portfolio projects only after the author has confirmed the project, their role and their contribution.
- Do not link to a "source code" repository until a real repository URL has been supplied. The GitHub profile `https://github.com/21xraha-knight` is a profile, not a repository.
- No analytics, tracking scripts, fonts or embeds loaded from third-party servers.

## Acceptance criteria

The site is done for a change when all of these hold (they follow AC-01 to AC-06 in `../report.md`):

1. **AC-01** On every page the language switch opens the same page in the chosen language, with the matching `lang` attribute.
2. **AC-02** The Education page states KBTU, Information Systems and the third year, and nothing else personal.
3. **AC-03** The Projects page shows only approved projects, with no unconfirmed role, status or technology claims.
4. **AC-04** The Contact page opens the GitHub profile in a new tab and shows no phone number, address or form.
5. **AC-05** At a width of 360 px no page scrolls horizontally, and the menu and language switch work by touch.
6. **AC-06** The Privacy page lists what is published, what is deliberately not published, and what the site does not do, in all three languages.
7. `npm run build` finishes without errors and every dictionary has the same keys (`npm run check` currently stops on an internal language-server error; see README).
8. No file contains a student ID, phone number, key, token or password.
