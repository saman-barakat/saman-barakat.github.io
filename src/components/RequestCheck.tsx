import { useState } from 'react';
import { Check, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageProvider';
import { cn } from '../lib/utils';
import Link from './Link';

/**
 * Hero demo: a tiny, in-browser version of the research behind the IDL Tool Suite.
 * Rules link neighbouring parameters, so each one is drawn as an arc between two rows.
 */
const params = [
  { name: 'category', value: 'books' },
  { name: 'query', value: 'seville' },
  { name: 'sort', value: 'price' },
  { name: 'minPrice', value: '10' },
  { name: 'maxPrice', value: '50' },
] as const;
type Name = (typeof params)[number]['name'];
type Request = Record<Name, boolean>;

const rules: { idl: string; from: number; to: number; ok: (r: Request) => boolean; fix: Name; message: string }[] = [
  { idl: 'Or(category, query);', from: 0, to: 1, ok: (r) => r.category || r.query, fix: 'query', message: 'Send a category or a query.' },
  { idl: 'IF sort THEN query;', from: 1, to: 2, ok: (r) => !r.sort || r.query, fix: 'query', message: 'Sorting needs a query.' },
  { idl: 'AllOrNone(minPrice, maxPrice);', from: 3, to: 4, ok: (r) => r.minPrice === r.maxPrice, fix: 'maxPrice', message: 'Send both prices, or neither.' },
];

const ROW = 44;

export default function RequestCheck() {
  const { t } = useLanguage();
  const [request, setRequest] = useState<Request>({ category: false, query: true, sort: true, minPrice: true, maxPrice: false });
  const broken = rules.filter((rule) => !rule.ok(request));
  const valid = broken.length === 0;
  const url = params.filter((p) => request[p.name]).map((p) => `${p.name}=${p.value}`).join('&');

  const correct = () =>
    setRequest((current) => rules.reduce((next, rule) => (rule.ok(next) ? next : rule.fix === 'maxPrice' ? { ...next, minPrice: true, maxPrice: true } : { ...next, [rule.fix]: true }), current));

  return (
    <section aria-labelledby="request-check-title" className="min-w-0 rounded-lg bg-surface p-5 text-fg [--ring:var(--accent)] sm:p-7">
      <h2 id="request-check-title" className="text-xl font-bold">{t('Can you send a valid request?')}</h2>
      <p className="mt-1.5 text-[15px] leading-relaxed text-muted">
        {t('Web API parameters often depend on each other. My PhD was about making those rules explicit, so software can check them.')}
      </p>

      <div className="mt-4 flex">
        <fieldset className="w-52 min-w-0 sm:w-56">
          <legend className="sr-only">{t('Request parameters')}</legend>
          {params.map((p) => (
            <label key={p.name} style={{ height: ROW }} className="flex cursor-pointer items-center gap-3 font-mono text-[15px]">
              <input
                type="checkbox"
                checked={request[p.name]}
                onChange={(e) => { const on = e.target.checked; setRequest((r) => ({ ...r, [p.name]: on })); }}
                className="size-5 shrink-0 accent-[var(--accent)]"
              />
              <span className={request[p.name] ? '' : 'text-subtle'}>
                {p.name}
                {request[p.name] && <span className="text-muted">={p.value}</span>}
              </span>
            </label>
          ))}
        </fieldset>
        <svg width="64" height={ROW * params.length} viewBox={`0 0 64 ${ROW * params.length}`} fill="none" aria-hidden className="shrink-0">
          {rules.map((rule) => {
            const ok = rule.ok(request);
            const y1 = ROW * (rule.from + 0.5) + 5;
            const y2 = ROW * (rule.to + 0.5) - 5;
            const mid = (y1 + y2) / 2;
            return (
              <g key={rule.idl} stroke={ok ? 'var(--ok)' : 'var(--bad)'} className="transition-[stroke]">
                <path d={`M6 ${y1} C58 ${y1 - 4} 58 ${y2 + 4} 6 ${y2}`} strokeWidth="2.5" strokeDasharray={ok ? undefined : '4 5'} />
                <circle cx="6" cy={y1} r="3.5" fill="var(--surface)" strokeWidth="2.5" />
                <circle cx="6" cy={y2} r="3.5" fill="var(--surface)" strokeWidth="2.5" />
                {!ok && <path d={`M40 ${mid - 5} l10 10 m0 -10 l-10 10`} strokeWidth="2.5" />}
              </g>
            );
          })}
        </svg>
      </div>

      <ul className="mt-3 space-y-1 border-t border-border pt-4 font-mono text-[13px] sm:text-sm">
        {rules.map((rule) => {
          const ok = rule.ok(request);
          return (
            <li key={rule.idl} className={cn('flex items-center gap-2', ok ? 'text-ok' : 'text-bad')}>
              {ok ? <Check size={15} className="shrink-0" aria-hidden /> : <X size={15} className="shrink-0" aria-hidden />}
              <span className="sr-only">{ok ? t('Rule met:') : t('Rule broken:')}</span>
              {rule.idl}
            </li>
          );
        })}
      </ul>

      <div className="mt-4 rounded-md bg-surface-2 p-4">
        <p className="min-h-10 break-words font-mono text-[13px] leading-5 text-muted">GET /search{url && `?${url}`}</p>
        <p role="status" className={cn('mt-2 min-h-12 font-semibold leading-6', valid ? 'text-ok' : 'text-bad')}>
          {valid ? t('Valid. The API can answer this request.') : `${t('Invalid.')} ${broken.map((rule) => t(rule.message)).join(' ')}`}
        </p>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
        <button type="button" onClick={correct} disabled={valid} className="btn-primary disabled:cursor-default disabled:bg-surface-2 disabled:text-subtle">
          {t('Correct the request')}
        </button>
        <Link to="/projects/idl-tool-suite" className="text-link text-[15px]">{t('See the real tools')}</Link>
      </div>
    </section>
  );
}
