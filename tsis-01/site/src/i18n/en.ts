import type { Translation } from './ui';

const en: Translation = {
  meta: {
    siteName: 'Personal Portfolio',
    homeTitle: 'Personal Portfolio — Information Systems Student at KBTU',
    aboutTitle: 'About — Personal Portfolio',
    educationTitle: 'Education — Personal Portfolio',
    projectsTitle: 'Projects — Personal Portfolio',
    contactTitle: 'Contact — Personal Portfolio',
    privacyTitle: 'Privacy — Personal Portfolio',
    notFoundTitle: 'Page not found — Personal Portfolio',
    homeDescription:
      'Portfolio of a third-year Information Systems student at KBTU. Education, projects and contacts.',
  },
  nav: {
    home: 'Home',
    about: 'About',
    education: 'Education',
    projects: 'Projects',
    contact: 'Contact',
  },
  navAria: 'Main navigation',
  langSwitchLabel: 'Language',
  mobileMenuOpen: 'Open menu',
  mobileMenuClose: 'Close menu',
  skipToContent: 'Skip to content',
  home: {
    kicker: 'Information Systems · KBTU',
    headline: 'Building useful things with software, one project at a time.',
    intro: 'Hello — I am a third-year Information Systems student at KBTU.',
    introDetail:
      'This website is my portfolio: a place to keep track of what I study and what I build. For now it holds my education background and my first project — this site itself.',
    ctaEducation: 'View my education',
    ctaProjects: 'See projects',
    ctaGitHub: 'GitHub',
    factsTitle: 'At a glance',
    facts: [
      { label: 'University', value: 'KBTU' },
      { label: 'Major', value: 'Information Systems' },
      { label: 'Year of study', value: 'Third year' },
    ],
    exploreTitle: 'Explore the site',
    exploreEducation: 'Education',
    exploreEducationDesc: 'Where I study and what I am learning.',
    exploreProjects: 'Projects',
    exploreProjectsDesc: 'What I have built so far, starting with this website.',
    exploreContact: 'Contact',
    exploreContactDesc: 'Find me on GitHub.',
  },
  about: {
    title: 'About',
    intro: 'I am a third-year Information Systems student at KBTU.',
    detail:
      'Information Systems is the field where software, data and organisations meet. It covers how systems are designed, built and used — and that is exactly what I am studying to do. This website is a small, factual record of that path: where I study and what I make along the way.',
    factsTitle: 'Facts',
    facts: [
      { label: 'University', value: 'KBTU' },
      { label: 'Major', value: 'Information Systems' },
      { label: 'Year of study', value: 'Third year' },
    ],
    githubLabel: 'GitHub profile',
  },
  education: {
    title: 'Education',
    intro: 'My studies at KBTU, in one card.',
    cardLabel: 'Current studies',
    university: 'KBTU',
    majorLabel: 'Major',
    major: 'Information Systems',
    yearLabel: 'Year of study',
    year: 'Third year',
    note: 'This page lists my current studies only. Dates, grades and certificates are intentionally left out.',
  },
  projects: {
    title: 'Projects',
    intro: 'A small but honest collection — my first project is this website itself.',
    projectLabel: 'Project',
    projectName: 'Personal Portfolio Website',
    projectDesc:
      'A multilingual static portfolio built with Astro, TypeScript and plain CSS. It supports Kazakh, Russian and English, ships as fully static pages, and keeps to a minimal editorial design.',
    roleLabel: 'Role',
    role: 'Design and development',
    stackLabel: 'Built with',
    stack: 'Astro, TypeScript, plain CSS',
    viewSource: 'View source on GitHub',
    note: 'This is the only project listed so far. More will appear here as they are built.',
  },
  contact: {
    title: 'Contact',
    intro: 'The best way to reach me is through GitHub.',
    githubLabel: 'GitHub',
    githubHandle: '21xraha-knight',
    githubCta: 'Open GitHub profile',
    note: 'This is currently the only contact channel. There is no email address or contact form on this site.',
  },
  privacy: {
    title: 'Privacy',
    sections: [
      {
        heading: 'What this site is',
        body: 'This is a static website. Pages are generated ahead of time and served as plain files, with no accounts, forms, cookies or database behind them.',
      },
      {
        heading: 'What is collected',
        body: 'Nothing, intentionally. The site does not include analytics, tracking or advertising, and it does not ask visitors for any personal information.',
      },
      {
        heading: 'External links',
        body: 'The site links to GitHub. When you follow that link, you leave this site and GitHub handles your data under its own rules.',
      },
      {
        heading: 'Questions',
        body: 'If you have a question about this site, you can reach me through my GitHub profile.',
      },
    ],
  },
  footer: {
    tagline: 'Personal portfolio of an Information Systems student at KBTU.',
    github: 'GitHub',
    nav: 'Navigation',
    langNav: 'Languages',
    rights: 'All rights reserved.',
  },
  notFound: {
    code: '404',
    title: 'Page not found',
    body: 'The page you are looking for does not exist or has moved. You can return to the home page or pick your language.',
    backHome: 'Back to language selection',
    langHeading: 'Or continue in your language',
  },
  languageSelectTitle: 'Choose your language',
  languageSelectSubtitle: 'This site is available in three languages.',
};

export default en;
