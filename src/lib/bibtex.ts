import type { Publication } from '../types';

/** "Romero-Arjona, M." stays as is; "Saman Barakat" becomes "Barakat, Saman". */
function toBibAuthor(name: string): string {
  if (name.includes(',')) return name.trim();
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return name;
  const last = parts.pop();
  return `${last}, ${parts.join(' ')}`;
}

function esc(value: string): string {
  return value.replace(/&/g, '\\&').replace(/%/g, '\\%').replace(/_/g, '\\_').replace(/–/g, '--');
}

export function toBibTeX(p: Publication): string {
  const type =
    p.type === 'Journal' ? 'article' : p.type === 'Preprint' ? 'misc' : 'inproceedings';
  const fields: Array<[string, string | undefined]> = [
    ['title', `{${esc(p.title)}}`],
    ['author', p.authors.map(toBibAuthor).join(' and ')],
    [type === 'article' ? 'journal' : type === 'inproceedings' ? 'booktitle' : 'howpublished', esc(p.venue)],
    ['year', String(p.year)],
    ['volume', p.volume],
    ['number', p.issue],
    ['pages', p.pages?.replace(/–/g, '--')],
    ['publisher', p.publisher],
    ['doi', p.doi],
    ['url', p.url],
  ];
  const body = fields
    .filter(([, v]) => v)
    .map(([k, v]) => `  ${k} = {${v}}`)
    .join(',\n');
  return `@${type}{${p.id},\n${body}\n}`;
}

export function downloadText(filename: string, text: string, mime = 'text/plain'): void {
  const blob = new Blob([text], { type: `${mime};charset=utf-8` });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
