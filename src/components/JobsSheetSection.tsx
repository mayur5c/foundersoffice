import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Link2,
  Lock,
  Mail,
  Settings2,
  Table2,
  X,
} from 'lucide-react';
import {
  CONTACT_INFO,
  SAMPLE_ROLE_ROWS,
  SHEET_ACCESS_PASSES,
  SHEET_FAQS,
  type RoleTrack,
  type SheetAccessPass,
} from '../data/content';

interface JobsSheetSectionProps {
  onNotify: (message: string) => void;
}

type TrackFilter = 'all' | RoleTrack;

interface CheckoutConfig {
  monthlyUrl: string;
  quarterlyUrl: string;
}

const STORAGE_KEY = 'mc-jobs-sheet-checkout-v1';

const TRACK_FILTERS: { id: TrackFilter; label: string }[] = [
  { id: 'all', label: 'All Tracks' },
  { id: 'founders-office', label: 'Founder’s Office' },
  { id: 'chief-of-staff', label: 'Chief of Staff' },
  { id: 'executive-assistant', label: 'Executive Assistant' },
];

function isSafeHttpsUrl(value: string): boolean {
  if (!value.trim()) return true;
  try {
    const parsed = new URL(value.trim());
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function JobsSheetSection({ onNotify }: JobsSheetSectionProps) {
  const [activeTrack, setActiveTrack] = useState<TrackFilter>('all');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Configurable external checkout links (Topmate / Razorpay / Cosmofeed / Gumroad)
  const [checkoutConfig, setCheckoutConfig] = useState<CheckoutConfig>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<CheckoutConfig>;
        return {
          monthlyUrl: typeof parsed.monthlyUrl === 'string' ? parsed.monthlyUrl : '',
          quarterlyUrl: typeof parsed.quarterlyUrl === 'string' ? parsed.quarterlyUrl : '',
        };
      }
    } catch {
      // ignore storage errors
    }
    return { monthlyUrl: '', quarterlyUrl: '' };
  });

  const [showCheckoutConfig, setShowCheckoutConfig] = useState(false);
  const [draftMonthlyUrl, setDraftMonthlyUrl] = useState(checkoutConfig.monthlyUrl);
  const [draftQuarterlyUrl, setDraftQuarterlyUrl] = useState(checkoutConfig.quarterlyUrl);
  const [configError, setConfigError] = useState('');

  // Gmail access request modal state (used when external checkout link is not configured)
  const [selectedPass, setSelectedPass] = useState<SheetAccessPass | null>(null);
  const [buyerGmail, setBuyerGmail] = useState('');
  const [targetTrackNote, setTargetTrackNote] = useState('Founder’s Office / Chief of Staff');
  const [gmailError, setGmailError] = useState('');
  const [requestPrepared, setRequestPrepared] = useState(false);

  const filteredRows = useMemo(() => {
    if (activeTrack === 'all') return SAMPLE_ROLE_ROWS;
    return SAMPLE_ROLE_ROWS.filter((row) => row.track === activeTrack);
  }, [activeTrack]);

  useEffect(() => {
    if (!selectedPass) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedPass(null);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedPass]);

  const handleSaveCheckoutConfig = (e: FormEvent) => {
    e.preventDefault();
    setConfigError('');
    if (!isSafeHttpsUrl(draftMonthlyUrl) || !isSafeHttpsUrl(draftQuarterlyUrl)) {
      setConfigError('Please enter valid https:// payment URLs (Topmate, Razorpay, Cosmofeed, or Gumroad).');
      return;
    }

    const next: CheckoutConfig = {
      monthlyUrl: draftMonthlyUrl.trim(),
      quarterlyUrl: draftQuarterlyUrl.trim(),
    };
    setCheckoutConfig(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
    setShowCheckoutConfig(false);
    onNotify('Checkout links updated for the Curated Roles Sheet.');
  };

  const getCheckoutUrlForPass = (passId: SheetAccessPass['id']) => {
    return passId === '1-month' ? checkoutConfig.monthlyUrl : checkoutConfig.quarterlyUrl;
  };

  const openAccessModal = (pass: SheetAccessPass) => {
    setSelectedPass(pass);
    setGmailError('');
    setRequestPrepared(false);
  };

  const buildMailtoHref = () => {
    if (!selectedPass) return `mailto:${CONTACT_INFO.email}`;
    const subject = encodeURIComponent(
      `Curated Roles Google Sheet — ${selectedPass.name} (${selectedPass.priceInr})`
    );
    const body = encodeURIComponent(
      `Hi Mayur,\n\nI’d like to get access to the Curated Founder’s Office, EA & Chief of Staff Roles Google Sheet.\n\nSelected Pass: ${selectedPass.name} (${selectedPass.priceInr})\nGmail / Google Workspace for Sheet Access: ${buyerGmail.trim()}\nPrimary Target Track: ${targetTrackNote}\n\nPlease share the payment link (UPI/Card) so you can enable my view access.\n\nThanks!`
    );
    return `mailto:${CONTACT_INFO.email}?subject=${subject}&body=${body}`;
  };

  const validateGmail = () => {
    const cleaned = buyerGmail.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(cleaned)) {
      setGmailError('Enter the valid Gmail or Google Workspace address where Sheet access should be shared.');
      return false;
    }
    setGmailError('');
    return true;
  };

  const handlePrepareRequest = (e: FormEvent) => {
    e.preventDefault();
    if (!validateGmail()) return;
    setRequestPrepared(true);
    onNotify('Access request ready — open your mail app or copy details below.');
  };

  const handleCopyRequest = async () => {
    if (!selectedPass || !validateGmail()) return;
    const text = `To: ${CONTACT_INFO.email}\nSubject: Curated Roles Google Sheet — ${selectedPass.name} (${selectedPass.priceInr})\nGmail for Sheet Access: ${buyerGmail.trim()}\nTarget Track: ${targetTrackNote}`;
    try {
      await navigator.clipboard.writeText(text);
      onNotify('Access request details copied to clipboard.');
    } catch {
      onNotify(`Email ${CONTACT_INFO.email} with your Gmail address.`);
    }
  };

  return (
    <section
      id="jobs-sheet"
      className="border-b border-slate-200/80 bg-slate-100/60 py-20 md:py-24 dark:border-slate-800/80 dark:bg-[#0d1424]/70"
    >
      <div className="mx-auto max-w-[1120px] px-6 md:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-sky-700 dark:text-sky-400">
              Curated Live Google Sheet
            </p>
            <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-slate-950 md:text-4xl dark:text-slate-50">
              Hot Founder’s Office, Chief of Staff &amp; EA roles—before boards get crowded.
            </h2>
            <p className="mt-3.5 max-w-[62ch] text-base leading-relaxed text-slate-600 dark:text-slate-400">
              Most high-signal Founder’s Office and Chief of Staff openings are announced quietly in
              founder posts or VC networks. This live Google Sheet aggregates verified roles with
              direct application links, experience bands, and locations—delivered straight to your
              Gmail.
            </p>
          </div>

          <div className="flex flex-col items-start gap-1 text-left md:items-end md:text-right">
            <p className="font-mono text-xs font-semibold tabular-nums text-slate-900 dark:text-slate-100">
              Founder’s Office · Chief of Staff · EA
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Direct founder posts &amp; curated apply links · One-time pass
            </p>
          </div>
        </div>

        {/* Interactive Sample Google Sheet Preview */}
        <div className="mt-10 overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0f172a]">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-200 bg-slate-50/80 px-5 py-4 lg:flex-row lg:items-center dark:border-slate-800 dark:bg-[#131c2e]">
            <div className="flex items-center gap-2.5">
              <Table2 className="h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400" />
              <div>
                <p className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                  Live Tracker Preview
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Illustrative sample rows showing the exact columns tracked in the paid Google Sheet
                </p>
              </div>
            </div>

            {/* Functional Track Filter Segmented Control */}
            <div
              role="tablist"
              aria-label="Filter sample roles by track"
              className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-200/70 p-1 dark:bg-slate-900"
            >
              {TRACK_FILTERS.map((filter) => {
                const active = activeTrack === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTrack(filter.id)}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                      active
                        ? 'bg-white text-slate-950 shadow-xs dark:bg-slate-800 dark:text-sky-300'
                        : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-slate-100'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/40 text-xs font-semibold text-slate-500 dark:border-slate-800 dark:bg-slate-900/40 dark:text-slate-400">
                  <th className="px-5 py-3">Posted</th>
                  <th className="px-4 py-3">Role &amp; Track</th>
                  <th className="px-4 py-3">Company &amp; Stage</th>
                  <th className="px-4 py-3">Experience</th>
                  <th className="px-4 py-3">Location</th>
                  <th className="px-4 py-3">Comp Range</th>
                  <th className="px-5 py-3 text-right">Direct Link</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/80 text-sm dark:divide-slate-800/80">
                {filteredRows.map((row) => (
                  <tr
                    key={row.id}
                    className="transition-colors hover:bg-slate-50/90 dark:hover:bg-slate-800/40"
                  >
                    <td className="px-5 py-3.5 font-mono text-xs tabular-nums text-slate-500 whitespace-nowrap dark:text-slate-400">
                      {row.posted}
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="font-medium text-slate-900 dark:text-slate-100">{row.role}</p>
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                        {row.trackLabel} <span aria-hidden="true">·</span> {row.source}
                      </p>
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="text-sm text-slate-800 dark:text-slate-200">{row.company}</p>
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                        {row.stage}
                      </p>
                    </td>
                    <td className="px-4 py-3.5 font-mono text-xs tabular-nums text-slate-700 whitespace-nowrap dark:text-slate-300">
                      {row.experience}
                    </td>
                    <td className="px-4 py-3.5 text-xs text-slate-700 whitespace-nowrap dark:text-slate-300">
                      {row.location}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-xs tabular-nums text-slate-700 whitespace-nowrap dark:text-slate-300">
                      {row.compensation}
                    </td>
                    <td className="px-5 py-3.5 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => openAccessModal(SHEET_ACCESS_PASSES[1])}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 transition-colors hover:text-sky-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 dark:text-sky-400 dark:hover:text-sky-300"
                      >
                        <Lock className="h-3.5 w-3.5" />
                        <span>Unlock in sheet</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col justify-between gap-2 border-t border-slate-200 bg-slate-50/60 px-5 py-3 text-xs text-slate-500 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-[#131c2e]/70 dark:text-slate-400">
            <span>
              Showing {filteredRows.length} preview rows · Full Google Sheet includes active
              hyperlinks to founder posts &amp; application forms.
            </span>
            <span className="font-mono tabular-nums text-slate-700 dark:text-slate-300">
              Shared directly to Gmail / Google Workspace
            </span>
          </div>
        </div>

        {/* Pricing Passes Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {SHEET_ACCESS_PASSES.map((pass) => {
            const isRecommended = Boolean(pass.highlight);
            const liveUrl = getCheckoutUrlForPass(pass.id);
            return (
              <div
                key={pass.id}
                className={`flex flex-col justify-between rounded-xl border bg-white p-7 dark:bg-[#0f172a] ${
                  isRecommended
                    ? 'border-sky-600 dark:border-sky-400'
                    : 'border-slate-200 dark:border-slate-800'
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-xl font-bold text-slate-950 dark:text-slate-50">
                      {pass.name}
                    </h3>
                    {pass.highlight && (
                      <span className="font-mono text-xs font-semibold text-sky-700 dark:text-sky-400">
                        {pass.highlight}
                      </span>
                    )}
                  </div>

                  <div className="mt-4 flex items-baseline gap-3">
                    <span className="font-mono text-4xl font-bold tracking-tight tabular-nums text-slate-950 dark:text-slate-50">
                      {pass.priceInr}
                    </span>
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {pass.cadenceNote}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {pass.summary}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-slate-200 pt-5 dark:border-slate-800">
                    {pass.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7">
                  {liveUrl ? (
                    <a
                      href={liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                        isRecommended
                          ? 'bg-sky-600 text-white hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400'
                          : 'border border-slate-300 bg-white text-slate-900 hover:border-sky-600 hover:text-sky-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-sky-400 dark:hover:text-sky-300'
                      }`}
                    >
                      <span>Get {pass.name}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => openAccessModal(pass)}
                      className={`inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                        isRecommended
                          ? 'bg-sky-600 text-white hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400'
                          : 'border border-slate-300 bg-white text-slate-900 hover:border-sky-600 hover:text-sky-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-sky-400 dark:hover:text-sky-300'
                      }`}
                    >
                      <span>Get {pass.name}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Compact Owner Checkout Link Configuration + FAQ */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
          {/* 3-Item FAQ */}
          <div className="rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0f172a]">
            <div className="border-b border-slate-200 px-6 py-4 dark:border-slate-800">
              <h3 className="font-display text-base font-bold text-slate-950 dark:text-slate-50">
                How Google Sheet Access Works
              </h3>
            </div>
            <div className="divide-y divide-slate-200 dark:divide-slate-800">
              {SHEET_FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex min-h-[48px] w-full items-center justify-between gap-4 px-6 py-4 text-left text-sm font-semibold text-slate-900 transition-colors hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-sky-600 dark:text-slate-100 dark:hover:text-sky-300"
                    >
                      <span>{faq.question}</span>
                      {isOpen ? (
                        <ChevronUp className="h-4 w-4 shrink-0 text-slate-500" />
                      ) : (
                        <ChevronDown className="h-4 w-4 shrink-0 text-slate-500" />
                      )}
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Discreet Checkout Link Connector */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0f172a]">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-display text-sm font-bold text-slate-950 dark:text-slate-50">
                  Direct Payment Links
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {checkoutConfig.monthlyUrl || checkoutConfig.quarterlyUrl
                    ? 'External checkout links are active. Visitors route directly to your payment page.'
                    : 'Connect your Topmate, Razorpay, Cosmofeed, or Gumroad links to send buyers straight to instant checkout.'}
                </p>
              </div>
              <Settings2 className="h-4 w-4 shrink-0 text-slate-400" />
            </div>

            <button
              type="button"
              onClick={() => {
                setDraftMonthlyUrl(checkoutConfig.monthlyUrl);
                setDraftQuarterlyUrl(checkoutConfig.quarterlyUrl);
                setConfigError('');
                setShowCheckoutConfig((prev) => !prev);
              }}
              className="mt-4 inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold text-sky-700 hover:text-sky-800 dark:text-sky-400 dark:hover:text-sky-300"
            >
              <Link2 className="h-3.5 w-3.5" />
              <span>{showCheckoutConfig ? 'Close link settings' : 'Configure checkout URLs'}</span>
            </button>

            {showCheckoutConfig && (
              <form onSubmit={handleSaveCheckoutConfig} className="mt-4 space-y-3 border-t border-slate-200 pt-4 dark:border-slate-800">
                <div>
                  <label
                    htmlFor="monthly-checkout-url"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    1-Month Pass Checkout URL (₹499)
                  </label>
                  <input
                    id="monthly-checkout-url"
                    type="url"
                    placeholder="https://topmate.io/mayurchopra/..."
                    value={draftMonthlyUrl}
                    onChange={(e) => setDraftMonthlyUrl(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-sky-400"
                  />
                </div>

                <div>
                  <label
                    htmlFor="quarterly-checkout-url"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    3-Month Pass Checkout URL (₹999)
                  </label>
                  <input
                    id="quarterly-checkout-url"
                    type="url"
                    placeholder="https://rzp.io/l/..."
                    value={draftQuarterlyUrl}
                    onChange={(e) => setDraftQuarterlyUrl(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-sky-400"
                  />
                </div>

                {configError && (
                  <p className="text-xs font-medium text-red-600 dark:text-red-400" role="alert">
                    {configError}
                  </p>
                )}

                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="submit"
                    className="inline-flex min-h-[38px] items-center justify-center rounded-lg bg-sky-600 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
                  >
                    Save Links
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setDraftMonthlyUrl('');
                      setDraftQuarterlyUrl('');
                      setCheckoutConfig({ monthlyUrl: '', quarterlyUrl: '' });
                      try {
                        localStorage.removeItem(STORAGE_KEY);
                      } catch {
                        // ignore
                      }
                      setShowCheckoutConfig(false);
                      onNotify('Checkout links cleared — Gmail access modal active.');
                    }}
                    className="inline-flex min-h-[38px] items-center justify-center rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:border-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
                  >
                    Reset
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Gmail Access Request Modal (Fallback when external checkout link is not configured) */}
      {selectedPass && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="sheet-modal-title"
        >
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
            onClick={() => setSelectedPass(null)}
          />
          <div className="relative z-10 w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-[#0f172a]">
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
              <div>
                <p className="font-mono text-xs font-medium text-sky-700 dark:text-sky-400">
                  {selectedPass.name} · {selectedPass.priceInr}
                </p>
                <h3
                  id="sheet-modal-title"
                  className="mt-1 font-display text-lg font-bold text-slate-950 dark:text-slate-50"
                >
                  Request Google Sheet Access
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPass(null)}
                aria-label="Close modal"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:text-slate-950 dark:border-slate-800 dark:text-slate-400 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handlePrepareRequest} className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="buyer-gmail"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  Gmail or Google Workspace email (for Sheet view access)
                </label>
                <input
                  id="buyer-gmail"
                  type="email"
                  required
                  placeholder="you@gmail.com"
                  value={buyerGmail}
                  onChange={(e) => {
                    setBuyerGmail(e.target.value);
                    if (gmailError) setGmailError('');
                    if (requestPrepared) setRequestPrepared(false);
                  }}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-sky-400"
                />
                {gmailError && (
                  <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400" role="alert">
                    {gmailError}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="buyer-track"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  Target role focus
                </label>
                <select
                  id="buyer-track"
                  value={targetTrackNote}
                  onChange={(e) => setTargetTrackNote(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-sky-400"
                >
                  <option value="Founder’s Office / Chief of Staff">
                    Founder’s Office &amp; Chief of Staff
                  </option>
                  <option value="Founder’s Office">Founder’s Office</option>
                  <option value="Chief of Staff">Chief of Staff</option>
                  <option value="Executive Assistant (EA)">Executive Assistant (EA)</option>
                </select>
              </div>

              <div className="flex items-center justify-between border-t border-slate-200 pt-4 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-400">
                <span>One-time pass · UPI / Card</span>
                <span className="font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                  {selectedPass.priceInr}
                </span>
              </div>

              {!requestPrepared ? (
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
                >
                  <span>Continue to Request Access</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              ) : (
                <div className="space-y-2.5 rounded-lg border border-sky-600/30 bg-sky-50/70 p-4 dark:border-sky-400/30 dark:bg-sky-500/10">
                  <p className="text-xs font-medium text-slate-800 dark:text-slate-200">
                    Your access request for <strong>{buyerGmail.trim()}</strong> is ready. Send via
                    email to receive the UPI/Card payment link and instant Google Sheet access.
                  </p>
                  <div className="flex flex-col gap-2 sm:flex-row">
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-sky-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      <span>Open Email Request</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyRequest}
                      className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:border-sky-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Details</span>
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
