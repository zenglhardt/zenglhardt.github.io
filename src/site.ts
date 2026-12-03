// Site-wide profile info. Edit here to change the header.
export const site = {
  name: 'Zachary Englhardt',
  pronouns: 'he/him',
  title: 'Ph.D. Student in Computer Science',
  affiliation: [
    'Paul G. Allen School of Computer Science & Engineering',
    'University of Washington',
  ],
  links: [
    { label: 'Email', href: 'mailto:zacharye@cs.washington.edu' },
    { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=0iM-O98AAAAJ&hl=en' },
    { label: 'CV', href: '/pdfs/cv_zacharye.pdf' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/zachary-englhardt/' },
  ],
  googleAnalyticsId: 'G-3WZ2M727YE',
};

// Top menu. Each entry is a page in src/pages/.
export const nav = [
  { href: '/', label: 'About' },
  { href: '/publications/', label: 'Publications' },
  { href: '/contact/', label: 'Contact' },
];

// Labels for publication tags (keys must match the schema in content.config.ts).
export const tagLabels: Record<string, string> = {
  ai: 'AI/ML',
  health: 'Health',
  hardware: 'Hardware',
  sustainability: 'Sustainability',
};
