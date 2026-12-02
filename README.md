# zachary.englhardt.com

Personal website built with [Astro](https://astro.build), [Tailwind CSS](https://tailwindcss.com), and Markdown.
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

Almost everything is Markdown in `src/content/`:

| What                | Where                                   |
| ------------------- | --------------------------------------- |
| Bio / About section | `src/content/pages/about.md`            |
| News items          | `src/content/news/*.md` (one per item)  |
| Publications        | `src/content/publications/*.md` (one per paper) |
| Name, title, links  | `src/site.ts`                           |
| Headshot            | `src/assets/headshot.jpg`               |
| PDFs, CV            | `public/pdfs/`                          |
| Paper thumbnails    | `public/images/pubs/`                   |

### Adding a paper

1. Copy `templates/publication.md` to `src/content/publications/<short-name>.md`.
2. Fill in the frontmatter (title, authors, venue, date, tags, links, citation, BibTeX).
   Write the abstract as the Markdown body below the frontmatter.
3. Drop the PDF into `public/pdfs/` and the thumbnail into `public/images/pubs/`, and
   reference them as `/pdfs/...` and `/images/pubs/...`.

Papers are sorted by `date` and grouped by year automatically. A date in the future
shows "To appear in". Frontmatter is validated against the schema in
`src/content.config.ts`, so a typo (e.g. an unknown tag or a missing title) fails
`npm run dev` / `npm run build` with a clear error.

### Adding news

Copy `templates/news.md` to `src/content/news/YYYY-MM-DD-short-name.md`, set the date,
and write a sentence or two. Newest items appear first.

## Project layout

```
src/
  content/          Markdown content (publications, news, pages)
  content.config.ts Frontmatter schemas for the content
  components/       Header, Nav, News, Publications, ...
  layouts/          HTML shell (<head>, fonts, analytics)
  pages/index.astro The single-page site, assembled from the sections
  site.ts           Profile info and tag labels
  styles/global.css Tailwind entry point and theme tokens
public/             Copied as-is (PDFs, thumbnails, favicons, CNAME)
templates/          Starting points for new papers and news items
```

## Deployment

`.github/workflows/deploy.yml` builds the site and deploys it to GitHub Pages on
every push to `main`. In the repository settings under **Pages**, set
**Source** to **GitHub Actions** (instead of "Deploy from a branch"), since the
site is no longer built by Jekyll.
