export type Lang = 'kk' | 'ru' | 'en';

export const languages: Record<Lang, string> = {
  kk: 'Қазақша',
  ru: 'Русский',
  en: 'English',
};

export const langOrder: Lang[] = ['kk', 'ru', 'en'];

export const pageSlugs = ['education', 'projects', 'contact', 'privacy'] as const;
export type PageSlug = (typeof pageSlugs)[number];

/** Every page in navigation order, including Home (''). */
export const allPages: (PageSlug | '')[] = ['', ...pageSlugs];

/** Full URL path for a given language and page slug (empty slug = language home). */
export function pagePath(lang: Lang, slug?: PageSlug | ''): string {
  const base = `/${lang}`;
  return slug ? `${base}/${slug}/` : `${base}/`;
}

/** Position of a page in the site, 1-based, for the "N° 02/05" stamp. */
export function pageNumber(slug: PageSlug | ''): number {
  return allPages.indexOf(slug) + 1;
}

/**
 * A display line made of segments. `serif: true` renders the segment in the italic
 * display serif; the rest uses the sans. Used for the large editorial headings.
 */
export interface Segment {
  text: string;
  serif?: boolean;
}
export type Line = Segment[];

export interface Nav {
  home: string;
  education: string;
  projects: string;
  contact: string;
  privacy: string;
}

export interface Translation {
  meta: {
    siteName: string;
    homeTitle: string;
    educationTitle: string;
    projectsTitle: string;
    contactTitle: string;
    privacyTitle: string;
    notFoundTitle: string;
    homeDescription: string;
    educationDescription: string;
    projectsDescription: string;
    contactDescription: string;
    privacyDescription: string;
  };
  nav: Nav;
  navAria: string;
  langSwitchLabel: string;
  mobileMenuOpen: string;
  mobileMenuClose: string;
  skipToContent: string;
  githubAction: string;
  nextLabel: string;
  home: {
    heroLines: Line[];
    heroLead: string;
    heroCta: string;
    pass: {
      label: string;
      fromLabel: string;
      from: string;
      toLabel: string;
      to: string;
      facts: string[];
      actionEducation: string;
      actionProjects: string;
    };
    directionsLabel: string;
    aboutLabel: string;
    aboutHighlight: string;
    aboutAnnotation: string;
    aboutRest: string;
    aboutBody: string;
    aboutMarkers: string[];
    projectLabel: string;
    projectCta: string;
    contactLines: Line[];
  };
  education: {
    titleLines: Line[];
    intro: string;
    universityLabel: string;
    university: string;
    majorLabel: string;
    major: string;
    yearLabel: string;
    year: string;
    routeLabel: string;
    note: string;
  };
  projects: {
    titleLines: Line[];
    intro: string;
    projectLabel: string;
    projectName: string;
    projectDesc: string;
    typeLabel: string;
    type: string;
    stackLabel: string;
    stack: string;
    languagesLabel: string;
    languagesValue: string;
    note: string;
    websitesTitle: string;
    websitesIntro: string;
    visit: string;
    newTab: string;
    items: { name: string; description: string; url: string }[];
  };
  contact: {
    titleLines: Line[];
    intro: string;
    githubLabel: string;
    githubHandle: string;
    githubCta: string;
    note: string;
  };
  privacy: {
    titleLines: Line[];
    intro: string;
    sections: { heading: string; body: string }[];
  };
  footer: {
    tagline: string;
    statusPrimary: string;
    statusSecondary: string;
    nav: string;
    langNav: string;
    rights: string;
  };
  notFound: {
    code: string;
    title: string;
    body: string;
    homeLink: string;
  };
  languageSelectTitle: string;
  languageSelectSubtitle: string;
}

import en from './en';
import ru from './ru';
import kk from './kk';

export const ui: Record<Lang, Translation> = { en, ru, kk };

export function t(lang: Lang): Translation {
  return ui[lang];
}
