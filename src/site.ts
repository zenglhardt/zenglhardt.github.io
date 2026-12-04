// Site-wide profile info. Edit here to change the header and link row.
export const site = {
  name: 'Zachary Englhardt',
  title: 'CS Ph.D. Student @ UW',
  location: 'Seattle, WA',
  affiliation: 'Paul G. Allen School of Computer Science & Engineering, University of Washington',
  email: 'zacharye@cs.washington.edu',
  cv: '/pdfs/CV_ZacharyEnglhardt.pdf',
  scholar: 'https://scholar.google.com/citations?user=0iM-O98AAAAJ&hl=en',
  links: [
    { label: 'Email', icon: 'mail', href: 'mailto:zacharye@cs.washington.edu' },
    { label: 'Scholar', icon: 'scholar', href: 'https://scholar.google.com/citations?user=0iM-O98AAAAJ&hl=en' },
    { label: 'GitHub', icon: 'github', href: 'https://github.com/zenglhardt' },
    { label: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com/in/zachary-englhardt/' },
  ],
  googleAnalyticsId: 'G-3WZ2M727YE',
};

// Top menu. Pages live in src/pages/; `external` opens a file (the CV PDF).
export const nav = [
  { href: '/', label: 'About' },
  { href: '/publications/', label: 'Publications' },
  { href: '/contact/', label: 'Contact' },
  { href: site.cv, label: 'CV', external: true },
];

// Topic filters on the Publications page, in this order.
// Keys are what you write in a paper's `tags` field in publications.bib.
export const tagLabels: Record<string, string> = {
  ai: 'AI/ML',
  health: 'Health',
  hardware: 'Hardware',
  sustainability: 'Sustainability',
};

// How many news items About shows before "Show all".
export const NEWS_SHOWN = 5;

// External http(s) links and PDFs open in a new tab; internal routes and mailto: stay in tab.
export const externalAttrs = (href: string) =>
  /^https?:\/\/|\.pdf(?:$|[?#])/i.test(href) ? ({ target: '_blank', rel: 'noopener noreferrer' } as const) : {};
