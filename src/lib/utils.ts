export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}

/** Words per minute used for estimated reading time. */
export function readingTime(markdown: string): number {
  const words = markdown.replace(/```[\s\S]*?```/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export function formatDate(iso: string, locale = 'en-GB'): string {
  const d = new Date(iso + 'T12:00:00');
  return d.toLocaleDateString(locale, { day: 'numeric', month: 'short', year: 'numeric' });
}

/** Format MM/YYYY as "Apr 2026". */
export function formatMonth(mmYYYY: string, locale = 'en-GB'): string {
  const [m, y] = mmYYYY.split('/');
  if (!y) return mmYYYY;
  const d = new Date(Number(y), Number(m) - 1, 1);
  return d.toLocaleDateString(locale, { month: 'short', year: 'numeric' });
}

export function normalize(s: string): string {
  return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}
