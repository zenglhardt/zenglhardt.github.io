/**
 * Reads src/data/publications.bib and turns each entry into a publication.
 * Standard BibTeX fields are shown as the BibTeX on the site; the "site fields"
 * below are used for display only and are stripped from that BibTeX.
 */
import fs from 'node:fs';
import path from 'node:path';
import { initSync, parse } from '@retorquere/bibtex-parser';

export const SITE_FIELDS = ['venue', 'tags', 'selected', 'equal', 'award', 'pdf', 'video', 'project', 'code', 'slides', 'abstract'];

let ready = false;
function init() {
  if (ready) return;
  const wasm = path.resolve('node_modules/@retorquere/bibtex-parser/dist/bibtex_parser_bg.wasm');
  initSync({ module: fs.readFileSync(wasm) });
  ready = true;
}

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
const strip = (s: string) => s.replace(/[{}]/g, '');

export function loadBib(file: string) {
  init();
  // english: [] keeps titles exactly as written (no automatic sentence-casing)
  const { entries, errors } = parse(fs.readFileSync(file, 'utf8'), { english: [] });
  if (errors.length) throw new Error(`${file}: ${errors.map((e: any) => e.error ?? e).join('\n')}`);
  const pdfDir = 'public/pdfs';

  return entries.map((e: any) => {
    const f = e.fields;
    const v = e.verbatim;
    const authors = (f.author ?? []).map((a: any) => (a.name ?? [a.firstName, a.lastName].filter(Boolean).join(' ')));
    const lastNames = (f.author ?? []).map((a: any) => a.lastName ?? a.name);
    const equal = v.equal ? v.equal.split(/\s+and\s+/).map((s: string) => strip(s).trim()) : [];
    const pdfName = v.pdf ?? (fs.existsSync(path.join(pdfDir, `${e.key}.pdf`)) ? `${e.key}.pdf` : undefined);
    const month = v.month ? (isNaN(+v.month) ? MONTHS.indexOf(v.month.toLowerCase().slice(0, 3)) + 1 : +v.month) : 0;

    // The BibTeX shown on the site: standard fields only, in source order.
    const shown = Object.entries(v).filter(([k]) => !SITE_FIELDS.includes(k));
    const bibtex = `@${e.type}{${e.key},\n${shown.map(([k, val]) => `  ${k} = {${val}}`).join(',\n')}\n}`;

    return {
      id: e.key,
      title: strip(f.title ?? ''),
      authors,
      equal: authors.filter((_: string, i: number) => equal.includes(lastNames[i])),
      year: Number(v.year),
      month,
      venue: strip(v.venue ?? f.booktitle ?? f.journal ?? ''),
      venueFull: strip(f.booktitle ?? f.journal ?? v.venue ?? ''),
      tags: (v.tags ?? '').split(',').map((t: string) => t.trim()).filter(Boolean),
      selected: /^(true|yes|1)$/i.test(v.selected ?? ''),
      award: v.award,
      pdf: pdfName && `/pdfs/${pdfName}`,
      video: v.video,
      project: v.project,
      code: v.code,
      slides: v.slides,
      doi: v.doi,
      abstract: f.abstract && typeof f.abstract === 'string' ? f.abstract : v.abstract,
      bibtex,
    };
  });
}
