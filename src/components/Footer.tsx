import { ArrowUp } from 'lucide-react';
import { CONTACT_INFO } from '../data/content';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-200 bg-white py-10 dark:border-slate-800 dark:bg-[#090d16]">
      <div className="mx-auto flex max-w-[1120px] flex-col items-start justify-between gap-4 px-6 text-xs text-slate-600 sm:flex-row sm:items-center md:px-8 dark:text-slate-400">
        <div>
          <p className="font-medium text-slate-900 dark:text-slate-200">
            © 2026 {CONTACT_INFO.name}. Built around practical learning and execution.
          </p>
          <p className="mt-1 text-slate-500 dark:text-slate-400">
            {CONTACT_INFO.currentRole} · {CONTACT_INFO.currentCompany}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <a
            href={`mailto:${CONTACT_INFO.email}`}
            className="font-medium text-slate-700 transition-colors hover:text-sky-700 dark:text-slate-300 dark:hover:text-sky-400"
          >
            Email
          </a>
          <a
            href={CONTACT_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-slate-700 transition-colors hover:text-sky-700 dark:text-slate-300 dark:hover:text-sky-400"
          >
            LinkedIn ↗
          </a>
          <a
            href="#jobs-sheet"
            className="font-medium text-slate-700 transition-colors hover:text-sky-700 dark:text-slate-300 dark:hover:text-sky-400"
          >
            Jobs Sheet
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-sky-600 hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 dark:border-slate-800 dark:text-slate-400 dark:hover:border-sky-400 dark:hover:text-sky-300"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
