/**
 * Astro content loader for src/data/publications.bib.
 *
 * Standard BibTeX fields make up the copyable BibTeX shown on the site.
 * The SITE_FIELDS below are used for display only and are stripped from it.
 * Teasers are found by citation key in src/assets/teasers/<key>.<ext>;
 * PDFs in public/pdfs/<key>.pdf unless a `pdf` field names another file.
 */
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import type { Loader } from 'astro/loaders';
import { initSync, parse } from '@retorquere/bibtex-parser';

export const SITE_FIELDS = ['venue', 'tags', 'selected', 'hidden', 'equal', 'award', 'pdf', 'paper', 'video', 'project', 'code', 'slides', 'abstract'];
const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
const strip = (s: string) => s.replace(/[{}]/g, '').trim();

let wasmReady = false;
function initParser(root: string) {
  if (wasmReady) return;
  // The package exports its WASM binary as a public subpath.
  const require = createRequire(path.join(root, 'package.json'));
  initSync({ module: fs.readFileSync(require.resolve('@retorquere/bibtex-parser/bibtex_parser_bg.wasm')) });
  wasmReady = true;
}

/** Copyable BibTeX: standard fields only, months kept as BibTeX month macros. */
function toBibtex(type: string, key: string, verbatim: Record<string, string>, input: string) {
  // keep the fields in the order they were written in the .bib
  const pos = (k: string) => input.search(new RegExp(`\\b${k}\\s*=`, 'i'));
  const lines = Object.entries(verbatim)
    .filter(([k]) => !SITE_FIELDS.includes(k))
    .sort(([a], [b]) => pos(a) - pos(b))
    .map(([k, v]) => {
      if (k === 'month' && /^\d{1,2}$/.test(v)) return `  month = ${MONTHS[+v - 1]}`;
      return `  ${k} = {${v}}`;
    });
  return `@${type}{${key},\n${lines.join(',\n')}\n}`;
}

export function parseBib(file: string, root: string) {
  initParser(root);
  const src = fs.readFileSync(file, 'utf8');
  // english: [] keeps titles exactly as written (no automatic sentence-casing)
  const { entries, errors } = parse(src, { english: [] });
  const problems: string[] = errors.map((e: any) => String(e.error ?? e));
  const seen = new Set<string>();
  const pdfDir = path.join(root, 'public/pdfs');

  const pubs = entries.map((e: any) => {
    const f = e.fields;
    const v: Record<string, string> = e.verbatim;
    const where = `${path.basename(file)} @${e.type}{${e.key}}`;
    const err = (msg: string) => problems.push(`${where}: ${msg}`);

    if (seen.has(e.key)) err('duplicate citation key');
    seen.add(e.key);
    if (!/^[a-z0-9][a-z0-9-]*$/.test(e.key)) err('use lowercase letters, digits and dashes for the key (it names the teaser and PDF files)');

    const authors: string[] = (f.author ?? []).map((a: any) => a.name ?? [a.firstName, a.lastName].filter(Boolean).join(' '));
    const lastNames: string[] = (f.author ?? []).map((a: any) => a.lastName ?? a.name);
    const equalNames = v.equal ? v.equal.split(/\s+and\s+/).map(strip) : [];
    for (const n of equalNames) {
      const hits = lastNames.filter((l) => l === n).length;
      if (hits !== 1) err(`equal: "${n}" matches ${hits} authors (use the author's last name exactly as in author)`);
    }

    let month = 0;
    if (v.month) {
      month = /^\d+$/.test(v.month) ? +v.month : MONTHS.indexOf(v.month.toLowerCase().slice(0, 3)) + 1;
      if (month < 1 || month > 12) err(`month "${v.month}" is not a month`);
    }
    if (v.selected && !/^(true|false)$/i.test(v.selected)) err(`selected must be true or false, got "${v.selected}"`);
    if (v.hidden && !/^(true|false)$/i.test(v.hidden)) err(`hidden must be true or false, got "${v.hidden}"`);

    let pdf: string | undefined;
    if (v.pdf) {
      if (!fs.existsSync(path.join(pdfDir, v.pdf))) err(`pdf: public/pdfs/${v.pdf} does not exist`);
      pdf = `/pdfs/${v.pdf}`;
    } else if (fs.existsSync(path.join(pdfDir, `${e.key}.pdf`))) {
      pdf = `/pdfs/${e.key}.pdf`;
    }

    return {
      id: e.key,
      title: strip(f.title ?? ''),
      authors,
      equal: authors.filter((_, i) => equalNames.includes(lastNames[i])),
      year: Number(v.year),
      month,
      venue: strip(v.venue ?? f.booktitle ?? f.journal ?? ''),
      venueFull: strip(f.booktitle ?? f.journal ?? v.venue ?? ''),
      tags: (v.tags ?? '').split(',').map((t) => t.trim()).filter(Boolean),
      selected: /^true$/i.test(v.selected ?? ''),
      award: v.award,
      pdf,
      paper: v.paper,
      video: v.video,
      project: v.project,
      code: v.code,
      slides: v.slides,
      doi: v.doi,
      abstract: typeof f.abstract === 'string' ? f.abstract : undefined,
      bibtex: toBibtex(e.type, e.key, v, e.input),
      hidden: /^true$/i.test(v.hidden ?? ''),
    };
  });

  if (problems.length) throw new Error(`Problems in publications.bib:\n  ${problems.join('\n  ')}`);
  // hidden = {true} keeps an entry in the file (checked like the rest) but off the site.
  return pubs.filter((p) => !p.hidden).map(({ hidden, ...p }) => p);
}

/** Loader: re-reads the .bib on every edit during `npm run dev`. */
export function bibLoader(relPath: string): Loader {
  return {
    name: 'bibtex',
    load: async ({ store, parseData, config, watcher, logger }) => {
      const root = fileURLToPath(config.root);
      const file = path.join(root, relPath);
      const sync = async () => {
        const pubs = parseBib(file, root);
        const parsed = await Promise.all(pubs.map(async (p) => ({ id: p.id, data: await parseData({ id: p.id, data: p }) })));
        store.clear(); // only after everything parsed and validated
        for (const p of parsed) store.set(p);
      };
      await sync();
      watcher?.add(file);
      watcher?.on('change', async (changed) => {
        if (path.resolve(changed) !== file) return;
        try { await sync(); logger.info('Reloaded publications.bib'); } catch (e) { logger.error(String(e)); }
      });
    },
  };
}
