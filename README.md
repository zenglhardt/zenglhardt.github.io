# zachary.englhardt.com

Personal website built with [Astro](https://astro.build), [Tailwind CSS](https://tailwindcss.com), with self-hosted Geist and Geist Mono fonts from [Fontsource](https://fontsource.org).
The live site is at [zachary.englhardt.com](https://zachary.englhardt.com).

## Running locally

The Node version is pinned in `.nvmrc`. Using [nvm](https://github.com/nvm-sh/nvm):

```bash
# 1. Install nvm (skip if you already have it), then restart your terminal
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/master/install.sh | bash

# 2. Install and switch to the Node version in .nvmrc
nvm install
nvm use

# 3. Install dependencies
npm install

# 4. Start the dev server (hot reloads on save) at http://localhost:4321
npm run dev
```

Other commands:

| Command           | What it does                                              |
| ----------------- | --------------------------------------------------------- |
| `npm run build`   | Build the static site into `dist/`                        |
| `npm run preview` | Serve the built `dist/` locally to check it before deploy |
| `npm run check`   | Type-check and validate all Markdown frontmatter          |

## Editing content

| What                | Where                                                  |
| ------------------- | ------------------------------------------------------ |
| Bio / About page    | `src/content/pages/about.md`                           |
| Contact page        | `src/content/pages/contact.md`                         |
| Top menu            | `nav` in `src/site.ts`                                 |
| News shown before "Show all" | `NEWS_SHOWN` in `src/site.ts`                 |
| News                | `src/data/news.yaml` (one file, newest first)          |
| Publications        | `src/data/publications.bib` (one file)                 |
| Paper teasers       | `src/assets/teasers/<citation-key>.png`, made with `npm run teaser` |
| CV (and optional PDFs) | `public/pdfs/`                                       |
| Name, title, links, topic tags | `src/site.ts`                               |
| Headshot            | `src/assets/headshot.jpg`                              |
| Colors and fonts    | `@theme` in `src/styles/global.css`                    |

### Adding a paper

1. Paste the BibTeX entry (from ACM, IEEE, Google Scholar, Zotero...) into
   `src/data/publications.bib`. Give it a short key in lowercase with dashes,
   e.g. `millimobile`.
2. Add any of these site fields to the entry (BibTeX tools ignore fields they don't know; the `%` notes below are explanations, don't paste them):

   ```bibtex
     venue    = {MobiCom 2023},          % short label shown on the site
     tags     = {hardware, ai},          % keys from tagLabels in src/site.ts
     equal    = {Johnson and Englhardt}, % last names of equal-contribution authors
     award    = {Best Paper},
     hidden   = {true},                  % keep the entry but leave it off the site
     paper    = {https://...},           % hosted paper URL (ACM DL, arXiv, ACL Anthology...)
     pdf      = {other-name.pdf},        % optional local PDF in public/pdfs/ if no hosted paper URL
     video    = {https://...}, project = {https://...}, code = {https://...}, slides = {https://...},
     abstract = {...},                   % write 19\% (escaped) for a percent sign
   ```
3. Make the teaser with `npm run teaser -- path/to/figure.png <key>`, which is
   picked up automatically by citation key. The script trims white margins and
   any box drawn around the figure, then centres it on a white 16:10 canvas so
   every teaser fills its frame the same way. Add `--photo` for a photo (fills
   the frame, cropping the edges) and `--crop left,top,width,height` (source
   pixels) to use one panel of a busy figure: teasers show at about 176px wide,
   so one clear panel reads better than a whole figure.
4. *(Optional)* If the paper isn't hosted externally (`paper = {https://...}`),
   save a local PDF at `public/pdfs/<key>.pdf` (or set `pdf` to another
   filename in `public/pdfs/`).

Papers are sorted by `year` and `month`. The build fails with a clear message for mistakes
like a duplicate key, a missing PDF, an unknown tag, a bad month, `selected` that
isn't true/false, or an `equal` name that doesn't match exactly one author.

### Adding news

Add an item at the top of `src/data/news.yaml`:

```yaml
- date: 2025-06-16
  text: >-
    Joined Google as a student researcher. Markdown [links](https://example.com) work.
  pub: millimobile   # optional: links to that paper on the Publications page
```

## Project layout

```
src/
  data/             publications.bib and news.yaml
  loaders/          Code that reads those two files into Astro collections
  content/pages/    The bio and contact text (Markdown)
  content.config.ts Schemas that validate publications and news
  components/       News, NewsItem, Publication
  layouts/          Every page's frame: <head>, sticky menu, footer, analytics
  pages/            index (About + News), publications, contact, 404
  site.ts           Name, title, links, menu, topic filters
  styles/global.css Tailwind setup, fonts, colors
public/             Copied as-is (PDFs, favicons, CNAME)
```

## Deployment

`.github/workflows/deploy.yml` builds the site and deploys it to GitHub Pages on
every push to `main`. In the repository settings under **Pages**, set
**Source** to **GitHub Actions** (instead of "Deploy from a branch"), since the
site is no longer built by Jekyll.

## License

The site source code and layout are licensed under the [MIT License](LICENSE). Personal content, including bio text, headshot, CV, and publication teaser figures, is excluded from the MIT license (all rights reserved, or copyright of the respective publishers).
