import { useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Calendar,
  Check,
  Copy,
  ExternalLink,
  Link2,
  Mail,
  RotateCcw,
} from 'lucide-react';
import { CONSULTATION_TOPICS, CONTACT_INFO } from '../data/content';

interface ConsultSectionProps {
  onNotify: (message: string) => void;
}

type BookingProvider = 'calendly' | 'topmate';
type BookingTab = 'schedule' | 'email';

interface BookingConfig {
  provider: BookingProvider;
  url: string;
}

const BOOKING_STORAGE_KEY = 'mc-booking-embed-v1';

function validateSchedulingUrl(rawUrl: string): {
  valid: boolean;
  provider?: BookingProvider;
  normalized?: string;
  error?: string;
} {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return { valid: false, error: 'Paste your Calendly or Topmate scheduling link.' };
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:') {
      return { valid: false, error: 'Scheduling links must start with https://' };
    }
    const host = parsed.hostname.toLowerCase();
    if (host === 'calendly.com' || host.endsWith('.calendly.com')) {
      return { valid: true, provider: 'calendly', normalized: parsed.toString() };
    }
    if (host === 'topmate.io' || host.endsWith('.topmate.io')) {
      return { valid: true, provider: 'topmate', normalized: parsed.toString() };
    }
    return {
      valid: false,
      error: 'Please enter a valid calendly.com or topmate.io scheduling URL.',
    };
  } catch {
    return {
      valid: false,
      error: 'That does not look like a valid URL. Example: https://topmate.io/mayurchopra',
    };
  }
}

export function ConsultSection({ onNotify }: ConsultSectionProps) {
  const [bookingConfig, setBookingConfig] = useState<BookingConfig>(() => {
    try {
      const saved = localStorage.getItem(BOOKING_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<BookingConfig>;
        if (
          (parsed.provider === 'calendly' || parsed.provider === 'topmate') &&
          typeof parsed.url === 'string' &&
          parsed.url.trim()
        ) {
          return { provider: parsed.provider, url: parsed.url };
        }
      }
    } catch {
      // ignore storage errors
    }
    return { provider: 'topmate', url: '' };
  });

  const [activeTab, setActiveTab] = useState<BookingTab>(() =>
    bookingConfig.url ? 'schedule' : 'email'
  );
  const [editingLink, setEditingLink] = useState<boolean>(() => !bookingConfig.url);
  const [draftProvider, setDraftProvider] = useState<BookingProvider>(bookingConfig.provider);
  const [draftUrl, setDraftUrl] = useState<string>(bookingConfig.url);
  const [urlError, setUrlError] = useState<string>('');

  // Structured email consultation fallback state
  const [selectedTopicId, setSelectedTopicId] = useState<string>(CONSULTATION_TOPICS[0].id);
  const [roleContext, setRoleContext] = useState<string>('');
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);

  const selectedTopic =
    CONSULTATION_TOPICS.find((t) => t.id === selectedTopicId) ?? CONSULTATION_TOPICS[0];

  const handleSaveBookingLink = (e: FormEvent) => {
    e.preventDefault();
    const result = validateSchedulingUrl(draftUrl);
    if (!result.valid || !result.normalized || !result.provider) {
      setUrlError(result.error ?? 'Invalid scheduling link.');
      return;
    }

    const next: BookingConfig = {
      provider: result.provider,
      url: result.normalized,
    };
    setBookingConfig(next);
    setDraftProvider(result.provider);
    setUrlError('');
    setEditingLink(false);
    setActiveTab('schedule');
    try {
      localStorage.setItem(BOOKING_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
    onNotify(
      `${result.provider === 'calendly' ? 'Calendly' : 'Topmate'} booking embed activated.`
    );
  };

  const handleResetBookingLink = () => {
    setBookingConfig({ provider: 'topmate', url: '' });
    setDraftUrl('');
    setUrlError('');
    setEditingLink(true);
    try {
      localStorage.removeItem(BOOKING_STORAGE_KEY);
    } catch {
      // ignore
    }
    onNotify('Scheduling link cleared.');
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopiedEmail(true);
      onNotify('Email copied: mayur5chopra@gmail.com');
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      onNotify(`Email: ${CONTACT_INFO.email}`);
    }
  };

  const emailSubject = encodeURIComponent(
    `1:1 Founder’s Office Consultation — ${selectedTopic.label}`
  );
  const emailBody = encodeURIComponent(
    `Hi Mayur,\n\nI’d like to schedule a focused 1:1 consultation.\n\nTopic: ${selectedTopic.label}\nMy current role & background:\n${
      roleContext.trim() || '[Share your current role, years of experience, and specific question]'
    }\n\nLooking forward to connecting!`
  );
  const mailtoUrl = `mailto:${CONTACT_INFO.email}?subject=${emailSubject}&body=${emailBody}`;

  const embedIframeSrc = (() => {
    if (!bookingConfig.url) return '';
    if (bookingConfig.provider === 'calendly') {
      const separator = bookingConfig.url.includes('?') ? '&' : '?';
      return `${bookingConfig.url}${separator}hide_gdpr_banner=1`;
    }
    return bookingConfig.url;
  })();

  return (
    <section
      id="consult"
      className="bg-slate-100/60 py-20 md:py-24 dark:bg-[#0d1424]/70"
    >
      <div className="mx-auto max-w-[1120px] px-6 md:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-16">
          {/* Left Column: Consultation Positioning & Direct Channels */}
          <div>
            <p className="text-sm font-medium text-sky-700 dark:text-sky-400">
              Let’s make your next move deliberate
            </p>
            <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-slate-950 md:text-4xl dark:text-slate-50">
              Have a Founder’s Office question? Let’s work through it.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Book a focused 1:1 conversation if you’re exploring the role, preparing to transition,
              or trying to make sense of what the Founder’s Office demands in practice.
            </p>

            <div className="mt-6 border-t border-slate-200 pt-5 dark:border-slate-800">
              <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                Good fit for
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Early-career professionals exploring the track · Functional operators moving into
                strategy or general management · Candidates preparing for Founder’s Office or Chief
                of Staff interviews.
              </p>
            </div>

            {/* Direct Contact Channels */}
            <div className="mt-8 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-5 py-4 dark:border-slate-800 dark:bg-[#0f172a]">
                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Direct Email
                  </p>
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="mt-0.5 block truncate text-sm font-semibold text-slate-900 hover:text-sky-700 dark:text-slate-100 dark:hover:text-sky-300"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 whitespace-nowrap transition-colors hover:border-sky-600 hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-sky-400 dark:hover:text-sky-300"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={CONTACT_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-5 py-4 transition-colors hover:border-sky-600/60 dark:border-slate-800 dark:bg-[#0f172a] dark:hover:border-sky-400/60"
              >
                <div>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">LinkedIn</p>
                  <p className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-slate-100">
                    linkedin.com/in/mayurchopra
                  </p>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400" />
              </a>
            </div>
          </div>

          {/* Right Column: Calendly / Topmate Booking Embed + Structured Email Hub */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-7 dark:border-slate-800 dark:bg-[#0f172a]">
            <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-center dark:border-slate-800">
              <div>
                <h3 className="font-display text-lg font-bold text-slate-950 dark:text-slate-50">
                  Book a 1:1 Consultation
                </h3>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  Schedule directly via Calendly / Topmate or send a structured email request.
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Consultation booking method"
                className="inline-flex self-start rounded-lg bg-slate-100 p-1 sm:self-auto dark:bg-slate-900"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'schedule'}
                  onClick={() => setActiveTab('schedule')}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                    activeTab === 'schedule'
                      ? 'bg-white text-slate-950 shadow-xs dark:bg-slate-800 dark:text-sky-300'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  <Calendar className="h-3.5 w-3.5" />
                  <span>Calendly / Topmate</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'email'}
                  onClick={() => setActiveTab('email')}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                    activeTab === 'email'
                      ? 'bg-white text-slate-950 shadow-xs dark:bg-slate-800 dark:text-sky-300'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>Email Request</span>
                </button>
              </div>
            </div>

            {activeTab === 'schedule' ? (
              <div className="mt-6">
                {bookingConfig.url && !editingLink ? (
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
                      <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                        Live {bookingConfig.provider === 'calendly' ? 'Calendly' : 'Topmate'}{' '}
                        Scheduler
                      </p>
                      <div className="flex items-center gap-3">
                        <a
                          href={bookingConfig.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-sky-700 hover:text-sky-800 dark:text-sky-400 dark:hover:text-sky-300"
                        >
                          <span>Open directly</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                        <button
                          type="button"
                          onClick={() => {
                            setDraftUrl(bookingConfig.url);
                            setDraftProvider(bookingConfig.provider);
                            setEditingLink(true);
                          }}
                          className="text-xs font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200"
                        >
                          Change link
                        </button>
                      </div>
                    </div>

                    <div className="overflow-hidden rounded-lg border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
                      <iframe
                        src={embedIframeSrc}
                        title={`${bookingConfig.provider === 'calendly' ? 'Calendly' : 'Topmate'} 1:1 Consultation Scheduler`}
                        className="h-[460px] w-full border-0"
                        loading="lazy"
                      />
                    </div>

                    <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                      If your browser blocks embedded calendars, use{' '}
                      <a
                        href={bookingConfig.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-sky-700 underline underline-offset-2 dark:text-sky-400"
                      >
                        the direct booking link
                      </a>{' '}
                      above.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSaveBookingLink} className="space-y-4">
                    <div>
                      <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                        Connect your Calendly or Topmate booking link
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        Paste your scheduling page URL below to activate the live embedded calendar
                        right inside this card. Visitors can also switch to Email Request anytime.
                      </p>
                    </div>

                    <div className="flex gap-2">
                      {(['topmate', 'calendly'] as BookingProvider[]).map((provider) => {
                        const active = draftProvider === provider;
                        return (
                          <button
                            key={provider}
                            type="button"
                            onClick={() => setDraftProvider(provider)}
                            className={`flex-1 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                              active
                                ? 'border-sky-600 bg-sky-50 text-sky-800 dark:border-sky-400 dark:bg-sky-500/10 dark:text-sky-300'
                                : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400'
                            }`}
                          >
                            {provider === 'topmate' ? 'Topmate' : 'Calendly'}
                          </button>
                        );
                      })}
                    </div>

                    <div>
                      <label
                        htmlFor="scheduling-url-input"
                        className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                      >
                        {draftProvider === 'topmate' ? 'Topmate' : 'Calendly'} URL
                      </label>
                      <div className="relative mt-1.5">
                        <Link2 className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <input
                          id="scheduling-url-input"
                          type="url"
                          value={draftUrl}
                          onChange={(e) => {
                            setDraftUrl(e.target.value);
                            if (urlError) setUrlError('');
                          }}
                          placeholder={
                            draftProvider === 'topmate'
                              ? 'https://topmate.io/mayurchopra'
                              : 'https://calendly.com/mayurchopra/30min'
                          }
                          className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pr-3.5 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-sky-400"
                        />
                      </div>
                      {urlError && (
                        <p
                          className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                          role="alert"
                        >
                          {urlError}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 pt-1">
                      <button
                        type="submit"
                        className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
                      >
                        <span>Activate Live Embed</span>
                      </button>

                      {bookingConfig.url && (
                        <button
                          type="button"
                          onClick={handleResetBookingLink}
                          className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:border-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
                        >
                          <RotateCcw className="h-3.5 w-3.5" />
                          <span>Clear</span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => setActiveTab('email')}
                        className="ml-auto text-xs font-semibold text-sky-700 hover:text-sky-800 dark:text-sky-400 dark:hover:text-sky-300"
                      >
                        Book by email instead →
                      </button>
                    </div>
                  </form>
                )}
              </div>
            ) : (
              <div className="mt-6 space-y-5">
                <div>
                  <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    1. Select what you want to work through
                  </p>
                  <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {CONSULTATION_TOPICS.map((topic) => {
                      const active = topic.id === selectedTopicId;
                      return (
                        <button
                          key={topic.id}
                          type="button"
                          onClick={() => setSelectedTopicId(topic.id)}
                          className={`rounded-lg border px-3.5 py-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                            active
                              ? 'border-sky-600 bg-sky-50/80 text-slate-950 dark:border-sky-400 dark:bg-sky-500/10 dark:text-slate-50'
                              : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300 dark:hover:border-slate-700'
                          }`}
                        >
                          <span className="block text-xs font-bold">{topic.label}</span>
                        </button>
                      );
                    })}
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {selectedTopic.prompt}
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="consult-context"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    2. Brief background &amp; question (optional — pre-fills your email)
                  </label>
                  <textarea
                    id="consult-context"
                    rows={3}
                    value={roleContext}
                    onChange={(e) => setRoleContext(e.target.value)}
                    placeholder="Current role, years of experience, and what you’d like clarity on..."
                    className="mt-1.5 w-full resize-none rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-sky-400"
                  />
                </div>

                <div className="space-y-3 pt-1">
                  <a
                    href={mailtoUrl}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
                  >
                    <span>Request a Consultation by Email</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Opens a pre-filled draft to {CONTACT_INFO.email}. Include your current role,
                    experience, and what you’d like help with.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
