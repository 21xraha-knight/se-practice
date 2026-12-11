# Personal Portfolio

A small, static personal portfolio website of a third-year Information Systems student at KBTU, in **Kazakh, Russian and English**. It was built for a university course assignment (TSIS #01).

Built with Astro 5, TypeScript and plain CSS. Pages are generated at build time; there is no backend, database, account system, form, cookie or analytics script.

The visual design ("Midnight Terminal — Violet Signal") adapts the visual language of the dope.security style reference kept in `../docs/references/dope-security/`: a near-black canvas, one rationed violet accent, an editorial sans with italic-serif accents, stamped monospace labels, a boarding-pass panel and hairline dividers. No logo, text, image or branding of dope.security is used.

## Pages and languages

Each language has the same five pages:

| Page | Path |
| --- | --- |
| Home (includes the short "about" text) | `/{lang}/` |
| Education | `/{lang}/education/` |
| Projects | `/{lang}/projects/` |
| Contact | `/{lang}/contact/` |
| Privacy | `/{lang}/privacy/` |

`{lang}` is `kk`, `ru` or `en`. In addition:

- `/` lets the visitor choose a language (no automatic redirect, nothing is stored).
- `404.html` is a single not-found page with a block in each language.
- `/{lang}/about/` is no longer a page: About was merged into Home, and these three addresses redirect to the language home page.

The language switch links to the same page in the other language. The language is only in the URL.

## Requirements

- Node.js (a current LTS version) and npm.
- Dependencies are listed in `package.json` and locked in `package-lock.json`.

## Install and run

```sh
npm install        # install dependencies
npm run dev        # development server at http://localhost:4321
```

## Build and preview

```sh
npm run check      # type-check .astro and .ts files
npm run build      # static build into dist/
npm run preview    # serve dist/ locally
```

Known tooling issue: with the locked versions, `npm run check` stops with an internal error of the Astro language server (`convertToTsx is not a function`) before it reports anything. The installed `@astrojs/language-server` 2.17.4 (from `@astrojs/check` 0.9.12) calls a function that the `@astrojs/compiler` 2.13.1 pinned by Astro 5.18.2 does not export, so the versions do not match. `npm run build` completes.

Do not commit `node_modules/`, `dist/` or `.astro/`.

## How translations are organised

- `src/i18n/ui.ts` defines the `Translation` type, the language list, the page slugs and `pagePath()`.
- `src/i18n/kk.ts`, `ru.ts`, `en.ts` hold all visible text, one file per language, all typed as `Translation`, so a missing key is a type error under `npm run check`.
- Pages and components contain no hard-coded visible text; they read from the dictionary of the current language.
- To add or change a text: edit the key in `ui.ts` if needed, then the same key in all three dictionaries.

The Kazakh and Russian texts have not yet been reviewed by a native speaker.

## Project structure

```text
src/
  components/        SiteHeader, SiteFooter, StatusBar, SkyBackdrop, BoardingPass,
                     StampList, DisplayHeading, PageIntro, NextRow, ProjectBloom
  components/pages/  HomeContent, EducationContent, ProjectsContent, ContactContent, PrivacyContent
  i18n/              ui.ts (types, helpers) and kk.ts, ru.ts, en.ts
  layouts/           BaseLayout.astro (fonts, head, header, footer, status bar)
  pages/             index.astro (language choice), 404.astro, [lang]/*.astro
  scripts/           scramble.ts (stamped-label "decoding" effect)
  styles/            global.css (design tokens, type, buttons)
public/              favicon.svg, licenses/ (OFL texts of the fonts)
```

## Deployment notes (static hosting)

`npm run build` writes a self-contained static site to `dist/`. Upload the **contents** of `dist/` to the web root of any static host. Notes:

- Asset and link paths are absolute (`/favicon.svg`, `/_astro/...`, `/kk/`), so the site expects to be served from the root of its domain or subdomain, not from a sub-folder.
- `site` is not set in `astro.config.mjs`; the site uses only root-relative paths, so it is not needed.
- Serving `404.html` for unknown addresses needs hosting-side configuration, which is not part of this repository; HTTPS works on the target host (the public address loads over `https://`).
- The built `dist/` was uploaded by hand to InfinityFree and is served at https://siteup-tsis01.great-site.net/ (open when checked on 11 December 2026). On that host the unknown-address page is InfinityFree's own 404, not `404.html`, because no hosting-side configuration is in this repository.

## Licences

Direct dependencies, as recorded in `package-lock.json` (the `license` field of each package entry):

| Package | Locked version | Licence |
| --- | --- | --- |
| `astro` | 5.18.2 | MIT |
| `typescript` | 5.9.3 | Apache-2.0 |
| `@astrojs/check` | 0.9.12 | MIT |
| `@fontsource-variable/inter` | 5.3.1 | OFL-1.1 |
| `@fontsource-variable/jetbrains-mono` | 5.3.1 | OFL-1.1 |
| `@fontsource-variable/lora` | 5.3.1 | OFL-1.1 |

The lock file lists about 450 packages in total (most are MIT, others ISC, Apache-2.0, BSD and similar). Fourteen optional image-tooling binaries pulled in by Astro (`@img/sharp-*`) declare LGPL-3.0-or-later, alone or combined with other licences; they are build-time tools and are not part of the generated site. The full list can be read from `package-lock.json`.

Other assets:

- `public/favicon.svg` is a small SVG that was part of the first AI-generated version of this project; it is not taken from a third-party icon set.
- Fonts: Inter, JetBrains Mono and Lora (italic), all under the SIL Open Font License 1.1, self-hosted through the Fontsource packages above (no request to a font service). They are free substitutes for the reference's commercial faces (Whyte Inktrap, Whyte Inktrap Mono, GrandSlang), which are not used. The licence texts copied from the packages are shipped in `public/licenses/`.
- The sky background, boarding-pass panel, barcode, icons and animations are drawn in CSS and inline SVG in this repository; no photograph, image or icon library is used.
- No CSS framework or UI library is used.

## Notes for assistants

See `AGENTS.md` for the scope, conventions, privacy constraints and acceptance criteria.
