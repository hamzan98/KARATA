import { useEffect, useState } from 'react';
import {
  closeSettings,
  openSettings,
  updateSettings,
  useSettings,
  useSettingsOpen,
  type Language,
} from '../settings/settings';
import { TERMS, useT, type TKey } from '../settings/i18n';

/** Support messages are sent to this email address. Change it to yours. */
const SUPPORT_EMAIL = 'support@example.com';

type View = 'main' | 'terms' | 'support';

const TOPICS: { value: string; key: TKey }[] = [
  { value: 'bug', key: 'support.topicBug' },
  { value: 'idea', key: 'support.topicIdea' },
  { value: 'question', key: 'support.topicQuestion' },
  { value: 'other', key: 'support.topicOther' },
];

const LANGUAGES: { value: Language; label: string }[] = [
  { value: 'en', label: 'English' },
  { value: 'sw', label: 'Kiswahili' },
];

/** Small gear button. Put it anywhere; it opens the settings panel. */
export function SettingsButton({ className = '' }: { className?: string }) {
  const t = useT();
  return (
    <button
      type="button"
      onClick={openSettings}
      aria-label={t('settings.title')}
      title={t('settings.title')}
      className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/5 text-white/60 transition-colors hover:bg-white/10 hover:text-white ${className}`}
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    </button>
  );
}

function ToggleRow({
  label,
  description,
  checked,
  onChange,
}: {
  label: string;
  description: string;
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
      <div className="min-w-0">
        <p className="text-sm font-semibold text-white">{label}</p>
        <p className="text-xs text-white/50">{description}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${checked ? 'bg-emerald-500' : 'bg-white/15'}`}
      >
        <span
          className={`absolute top-0.5 h-6 w-6 rounded-full bg-white shadow transition-all ${checked ? 'left-[1.375rem]' : 'left-0.5'}`}
        />
      </button>
    </div>
  );
}

function MenuRow({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left text-sm font-semibold text-white transition hover:bg-white/10"
    >
      <span>{label}</span>
      <span className="text-white/40" aria-hidden="true">›</span>
    </button>
  );
}

function SupportForm({ language }: { language: Language }) {
  const t = useT();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(TOPICS[0].value);
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!message.trim()) return;
    const topicLabel = TOPICS.find((item) => item.value === topic)?.value ?? topic;
    const subject = `[Last Card] ${topicLabel}`;
    const body = `${message.trim()}\n\n---\nName: ${name.trim() || '-'}\nEmail: ${email.trim() || '-'}\nLanguage: ${language}`;
    window.location.href = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const fieldClass =
    'mt-1.5 w-full rounded-xl border border-white/15 bg-black/30 px-3 py-2.5 text-sm text-white outline-none placeholder:text-white/30 focus:border-emerald-400';
  const labelClass = 'text-xs font-bold uppercase tracking-wider text-white/55';

  return (
    <form onSubmit={submit} className="space-y-4">
      <p className="text-sm leading-6 text-white/60">{t('support.intro')}</p>
      <div>
        <label htmlFor="support-name" className={labelClass}>{t('support.name')}</label>
        <input id="support-name" value={name} onChange={(e) => setName(e.target.value)} className={fieldClass} autoComplete="name" />
      </div>
      <div>
        <label htmlFor="support-email" className={labelClass}>{t('support.email')}</label>
        <input id="support-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={fieldClass} autoComplete="email" />
      </div>
      <div>
        <label htmlFor="support-topic" className={labelClass}>{t('support.topic')}</label>
        <select id="support-topic" value={topic} onChange={(e) => setTopic(e.target.value)} className={fieldClass}>
          {TOPICS.map((item) => (
            <option key={item.value} value={item.value} className="bg-slate-900">
              {t(item.key)}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="support-message" className={labelClass}>{t('support.message')}</label>
        <textarea
          id="support-message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={t('support.messagePlaceholder')}
          className={`${fieldClass} h-32 resize-none`}
        />
      </div>
      <button
        type="submit"
        disabled={!message.trim()}
        className="w-full rounded-xl bg-emerald-500 px-4 py-3 text-sm font-bold text-slate-950 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-40"
      >
        {t('support.send')}
      </button>
      {sent && (
        <p className="rounded-xl border border-emerald-400/25 bg-emerald-500/10 px-3 py-2 text-center text-xs text-emerald-200">
          {t('support.sent')}
        </p>
      )}
    </form>
  );
}

/** The settings panel. Render this once, near the top of the app. */
export function SettingsModal() {
  const open = useSettingsOpen();
  const settings = useSettings();
  const t = useT();
  const [view, setView] = useState<View>('main');

  useEffect(() => {
    if (!open) setView('main');
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeSettings();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  if (!open) return null;

  const title =
    view === 'terms' ? t('settings.terms') : view === 'support' ? t('support.title') : t('settings.title');

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
      onClick={closeSettings}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(event) => event.stopPropagation()}
        className="flex max-h-[90vh] w-full max-w-md flex-col rounded-3xl border border-white/15 bg-slate-950/95 shadow-2xl"
      >
        <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
          <div className="flex min-w-0 items-center gap-2">
            {view !== 'main' && (
              <button
                type="button"
                onClick={() => setView('main')}
                aria-label={t('settings.back')}
                className="grid h-8 w-8 place-items-center rounded-lg border border-white/10 bg-white/5 text-white/70 hover:bg-white/10 hover:text-white"
              >
                <span aria-hidden="true">‹</span>
              </button>
            )}
            <h2 className="truncate text-lg font-bold text-white">{title}</h2>
          </div>
          <button
            type="button"
            onClick={closeSettings}
            aria-label={t('settings.close')}
            className="grid h-8 w-8 place-items-center rounded-lg border border-white/10 bg-white/5 text-white/70 hover:bg-white/10 hover:text-white"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="m6 6 12 12M18 6 6 18" />
            </svg>
          </button>
        </div>

        <div className="overflow-y-auto px-5 py-4">
          {view === 'main' && (
            <div className="space-y-3">
              <ToggleRow
                label={t('settings.sound')}
                description={t('settings.soundDesc')}
                checked={settings.sound}
                onChange={(value) => updateSettings({ sound: value })}
              />
              <ToggleRow
                label={t('settings.music')}
                description={t('settings.musicDesc')}
                checked={settings.music}
                onChange={(value) => updateSettings({ music: value })}
              />

              <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                <p className="text-sm font-semibold text-white">{t('settings.language')}</p>
                <p className="text-xs text-white/50">{t('settings.languageDesc')}</p>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {LANGUAGES.map((item) => (
                    <button
                      key={item.value}
                      type="button"
                      onClick={() => updateSettings({ language: item.value })}
                      aria-pressed={settings.language === item.value}
                      className={`rounded-xl border px-3 py-2 text-sm font-semibold transition ${
                        settings.language === item.value
                          ? 'border-emerald-400 bg-emerald-500/20 text-emerald-100'
                          : 'border-white/10 bg-black/20 text-white/70 hover:bg-white/10'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <MenuRow label={t('settings.terms')} onClick={() => setView('terms')} />
              <MenuRow label={t('settings.support')} onClick={() => setView('support')} />
            </div>
          )}

          {view === 'terms' && (
            <div className="space-y-4">
              {TERMS[settings.language].map((section) => (
                <div key={section.title}>
                  <h3 className="text-sm font-bold text-white">{section.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-white/60">{section.body}</p>
                </div>
              ))}
            </div>
          )}

          {view === 'support' && <SupportForm language={settings.language} />}
        </div>
      </div>
    </div>
  );
}
