// Site-wide profile info. Edit here to change the header and link row.
export const site = {
  name: 'Zachary Englhardt',
  title: 'Ph.D. Student in Computer Science',
  affiliation: 'Paul G. Allen School, University of Washington',
  email: 'zacharye@cs.washington.edu',
  cv: '/pdfs/cv_zacharye.pdf',
  scholar: 'https://scholar.google.com/citations?user=0iM-O98AAAAJ&hl=en',
  links: [
    { label: 'Email', href: 'mailto:zacharye@cs.washington.edu' },
    { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=0iM-O98AAAAJ&hl=en' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/zachary-englhardt/' },
    { label: 'CV (PDF)', href: '/pdfs/cv_zacharye.pdf' },
  ],
  googleAnalyticsId: 'G-3WZ2M727YE',
};

// Top menu. Pages live in src/pages/; `external` opens a file (the CV PDF).
export const nav = [
  { href: '/', label: 'About' },
  { href: '/publications/', label: 'Publications' },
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
