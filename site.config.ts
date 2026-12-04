// Site-wide configuration (user-owned).
// Edit this file to customize your identity, navigation, topic filters, SEO, and optional features.
import { defineSiteConfig } from './src/lib/config';

export default defineSiteConfig({
  // Production site URL (used for canonical URLs, Open Graph, sitemap.xml, and robots.txt).
  url: 'https://zachary.englhardt.com',
  // Set to '/<repo-name>' if deploying to https://<username>.github.io/<repo-name>/.
  base: '/',

  profile: {
    name: 'Zachary Englhardt',
    shortName: 'Z. Englhardt',
    authorNames: ['Zachary Englhardt'],
    title: 'CS Ph.D. Student @ UW',
    location: 'Seattle, WA',
    affiliation: 'Paul G. Allen School of Computer Science & Engineering, University of Washington',
    email: 'zacharye@cs.washington.edu',
    // Filename inside src/assets/ (supports .jpg, .jpeg, .png, .webp, .avif), or null to omit photo.
    photo: 'headshot.jpg',
    photoAlt: 'Photo of Zachary Englhardt',
    links: [
      { label: 'Email', icon: 'mail', href: 'mailto:zacharye@cs.washington.edu' },
      { label: 'Scholar', icon: 'scholar', href: 'https://scholar.google.com/citations?user=0iM-O98AAAAJ&hl=en' },
      { label: 'GitHub', icon: 'github', href: 'https://github.com/zenglhardt' },
      { label: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com/in/zachary-englhardt/' },
    ],
  },

  // Top navigation menu. Internal Markdown pages live in src/content/pages/<slug>.md.
  nav: [
    { label: 'About', href: '/' },
    { label: 'Publications', href: '/publications/' },
    { label: 'Contact', href: '/contact/' },
    { label: 'CV', href: '/pdfs/CV_ZacharyEnglhardt.pdf', external: true },
  ],

  // Homepage News section (reads src/data/news.yaml).
  news: {
    enabled: true,
    heading: 'News',
    initialCount: 5,
  },

  // Publications page (reads src/data/publications.bib).
  publications: {
    enabled: true,
    heading: 'Publications',
    scholarUrl: 'https://scholar.google.com/citations?user=0iM-O98AAAAJ&hl=en',
    // Topic filter tabs in display order; keys match `tags` in publications.bib.
    tags: {
      ai: 'AI/ML',
      health: 'Health',
      hardware: 'Hardware',
      sustainability: 'Sustainability',
    },
  },

  seo: {
    description:
      "Zachary Englhardt is a CS Ph.D. student at the University of Washington's Paul G. Allen School, working on health sensing and conversational AI.",
    themeColor: '#ffffff',
    googleAnalyticsId: 'G-3WZ2M727YE',
  },

  fonts: {
    // Self-hosted Geist fonts are loaded via src/styles/theme.css.
    // To use Google Fonts instead, paste the CSS2 URL here and update --font-sans / --font-mono in src/styles/theme.css.
    googleFontsUrl: undefined,
    preload: [],
  },

  customIcons: {},

  footer: {
    copyrightName: 'Zachary Englhardt',
    note: '',
  },
});
