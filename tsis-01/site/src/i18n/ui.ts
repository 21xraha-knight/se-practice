export type Lang = 'kk' | 'ru' | 'en';

export const languages: Record<Lang, string> = {
  kk: 'Қазақша',
  ru: 'Русский',
  en: 'English',
};

export const defaultLang: Lang = 'en';

export const pageSlugs = ['about', 'education', 'projects', 'contact', 'privacy'] as const;
export type PageSlug = (typeof pageSlugs)[number];

/** Full URL path for a given language and page slug (empty slug = language home). */
export function pagePath(lang: Lang, slug?: PageSlug | ''): string {
  const base = `/${lang}`;
  return slug ? `${base}/${slug}/` : `${base}/`;
}

export interface Nav {
  home: string;
  about: string;
  education: string;
  projects: string;
  contact: string;
}

export interface Translation {
  meta: {
    siteName: string;
    homeTitle: string;
    aboutTitle: string;
    educationTitle: string;
    projectsTitle: string;
    contactTitle: string;
    privacyTitle: string;
    notFoundTitle: string;
    homeDescription: string;
  };
  nav: Nav;
  navAria: string;
  langSwitchLabel: string;
  mobileMenuOpen: string;
  mobileMenuClose: string;
  skipToContent: string;
  home: {
    kicker: string;
    headline: string;
    intro: string;
    introDetail: string;
    ctaEducation: string;
    ctaProjects: string;
    ctaGitHub: string;
    factsTitle: string;
    facts: { label: string; value: string }[];
    exploreTitle: string;
    exploreEducation: string;
    exploreEducationDesc: string;
    exploreProjects: string;
    exploreProjectsDesc: string;
    exploreContact: string;
    exploreContactDesc: string;
  };
  about: {
    title: string;
    intro: string;
    detail: string;
    factsTitle: string;
    facts: { label: string; value: string }[];
    githubLabel: string;
  };
  education: {
    title: string;
    intro: string;
    cardLabel: string;
    university: string;
    majorLabel: string;
    major: string;
    yearLabel: string;
    year: string;
    note: string;
  };
  projects: {
    title: string;
    intro: string;
    projectLabel: string;
    projectName: string;
    projectDesc: string;
    roleLabel: string;
    role: string;
    stackLabel: string;
    stack: string;
    viewSource: string;
    note: string;
  };
  contact: {
    title: string;
    intro: string;
    githubLabel: string;
    githubHandle: string;
    githubCta: string;
    note: string;
  };
  privacy: {
    title: string;
    sections: { heading: string; body: string }[];
  };
  footer: {
    tagline: string;
    github: string;
    nav: string;
    langNav: string;
    rights: string;
  };
  notFound: {
    code: string;
    title: string;
    body: string;
    backHome: string;
    langHeading: string;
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
