import { useLanguage } from '../i18n/LanguageProvider';
import { useState, type FormEvent } from 'react';
import { Check, Copy, Download, Loader2, Mail, MapPin, Send } from 'lucide-react';
import { profile, socialLinks } from '../data/profile';
import { useSeo } from '../hooks/useSeo';
import { SocialIcon } from '../components/BrandIcons';
import { PageHeader, Reveal } from '../components/ui';

type Status = 'idle' | 'sending' | 'sent' | 'error';

export default function Contact() {
  const { t } = useLanguage();
  useSeo({ title: 'Contact', path: '/contact', description: 'Get in touch with Saman Barakat for research collaborations, AI engineering work or speaking.' });
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState<Status>('idle');
  const [copied, setCopied] = useState(false);
  const endpoint = profile.contactFormEndpoint;

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!endpoint) {
      // No form service configured: open the visitor's email app with the message filled in.
      const subject = form.subject || `${t("Message from")} ${form.name}`;
      const body = `${form.message}\n\n— ${form.name}${form.email ? ` (${form.email})` : ''}`;
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      return;
    }
    setStatus('sending');
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus('sent');
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable */
    }
  };

  const set = (k: keyof typeof form) => (e: { target: { value: string } }) => setForm((f) => ({ ...f, [k]: e.target.value }));

  return (
    <>
      <PageHeader
        eyebrow={t("Contact")}
        title={t("Let's talk")}
        description={t("Research collaborations, AI engineering projects, speaking or just a question about my work — I'm happy to hear from you.")}
      />
      <section className="container-page grid gap-8 py-14 lg:grid-cols-[1fr_1.2fr]">
        <div className="space-y-5">
          <Reveal>
            <div className="card p-6">
              <p className="eyebrow mb-4">{t("Email")}</p>
              <div className="flex flex-wrap items-center gap-3">
                <a href={`mailto:${profile.email}`} className="break-all font-display text-lg font-semibold hover:text-accent sm:text-xl">
                  {profile.email}
                </a>
                <button type="button" onClick={copyEmail} className="btn-ghost btn-sm" aria-live="polite">
                  {copied ? <Check size={14} className="text-emerald-500" aria-hidden /> : <Copy size={14} aria-hidden />}
                  {copied ? t("Copied") : t("Copy")}
                </button>
              </div>
              <p className="mt-4 flex items-center gap-2 text-sm text-muted">
                <MapPin size={15} aria-hidden /> {t(profile.location)}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="card p-6">
              <p className="eyebrow mb-4">{t("Profiles")}</p>
              <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {socialLinks.map((s) => (
                  <li key={s.platform}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="group flex min-h-14 items-center gap-3 rounded-xl border border-border bg-bg px-3.5 py-2.5 transition hover:border-accent/50">
                      <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-surface-2 text-muted transition-colors group-hover:text-accent">
                        <SocialIcon platform={s.platform} size={17} />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-semibold">{s.label}</span>
                        {s.handle && <span className="block truncate text-xs text-subtle">{s.handle}</span>}
                      </span>
                    </a>
                  </li>
                ))}
                <li>
                  <a href={profile.siteUrl} className="group flex min-h-14 items-center gap-3 rounded-xl border border-border bg-bg px-3.5 py-2.5 transition hover:border-accent/50">
                    <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-surface-2 text-muted group-hover:text-accent">
                      <SocialIcon platform="website" size={17} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold">{t("Website")}</span>
                      <span className="block truncate text-xs text-subtle">{profile.siteUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}</span>
                    </span>
                  </a>
                </li>
              </ul>
              <a href={profile.cvUrl} download className="btn-primary mt-5 w-full">
                <Download size={16} aria-hidden /> {t("Download CV")}
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.08}>
          <form onSubmit={onSubmit} className="card p-6 sm:p-8" aria-describedby="form-note">
            <h2 className="text-2xl font-semibold">{t("Send a message")}</h2>
            <p id="form-note" className="mt-2 text-sm text-muted">
              {endpoint
                ? t("Your message is delivered straight to my inbox.")
                : t("This opens your email app with the message ready to send.")}
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <label className="grid gap-1.5 text-sm font-medium">
                {t("Name")}
                <input required name="name" autoComplete="name" value={form.name} onChange={set('name')} className="field" placeholder={t("Your name")} />
              </label>
              <label className="grid gap-1.5 text-sm font-medium">
                {t("Email")}
                <input required={!!endpoint} type="email" name="email" autoComplete="email" value={form.email} onChange={set('email')} className="field" placeholder="you@example.com" />
              </label>
              <label className="grid gap-1.5 text-sm font-medium sm:col-span-2">
                {t("Subject")}
                <input name="subject" value={form.subject} onChange={set('subject')} className="field" placeholder={t("Collaboration, project, question…")} />
              </label>
              <label className="grid gap-1.5 text-sm font-medium sm:col-span-2">
                {t("Message")}
                <textarea required name="message" rows={6} value={form.message} onChange={set('message')} className="field resize-y" placeholder={t("How can I help?")} />
              </label>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button type="submit" className="btn-accent" disabled={status === 'sending'}>
                {status === 'sending' ? <Loader2 size={16} className="animate-spin" aria-hidden /> : endpoint ? <Send size={16} aria-hidden /> : <Mail size={16} aria-hidden />}
                {endpoint ? t("Send message") : t("Compose email")}
              </button>
              <p role="status" className="text-sm">
                {status === 'sent' && <span className="text-emerald-600 dark:text-emerald-400">{t("Thanks — your message has been sent.")}</span>}
                {status === 'error' && (
                  <span className="text-red-600 dark:text-red-400">
                    {t("Something went wrong. Please email me directly at")} {profile.email}.
                  </span>
                )}
              </p>
            </div>
          </form>
        </Reveal>
      </section>
    </>
  );
}
