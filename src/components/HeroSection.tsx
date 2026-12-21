import { ArrowDown, ArrowUpRight, Table2 } from 'lucide-react';
import { CONTACT_INFO, HERO_PROOF_ITEMS } from '../data/content';

export function HeroSection() {
  return (
    <section
      id="top"
      className="border-b border-slate-200/80 pt-16 pb-16 md:pt-24 md:pb-20 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-[1120px] px-6 md:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-medium tracking-wide text-sky-700 dark:text-sky-400">
            Founder’s Office <span aria-hidden="true" className="mx-1.5 text-slate-400">·</span> Business Operations{' '}
            <span aria-hidden="true" className="mx-1.5 text-slate-400">·</span> Strategy &amp; Analytics
          </p>

          <h1 className="mt-5 font-display text-[clamp(2.4rem,5.2vw,4rem)] font-extrabold leading-[1.07] tracking-[-0.03em] text-slate-950 dark:text-slate-50">
            Make the move into the{' '}
            <span className="text-sky-600 dark:text-sky-400">Founder’s Office</span> with clarity.
          </h1>

          <p className="mt-6 max-w-[65ch] text-base leading-relaxed text-slate-600 md:text-lg dark:text-slate-300">
            I’m {CONTACT_INFO.name}, currently working as {CONTACT_INFO.currentRole} at{' '}
            <span className="font-medium text-slate-900 dark:text-slate-100">
              {CONTACT_INFO.currentCompany}
            </span>
            . I operate at the intersection of business planning, strategy, finance, NPD/EPD, and
            cross-functional execution—and share practical frameworks, curated roles, and honest
            guidance for building a career in the Founder’s Office.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <a
              href="#consult"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-all duration-150 hover:-translate-y-0.5 hover:bg-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
            >
              <span>Book a 1:1 Consultation</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <a
              href="#jobs-sheet"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 whitespace-nowrap shrink-0 transition-all duration-150 hover:-translate-y-0.5 hover:border-sky-600 hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-sky-400 dark:hover:text-sky-300"
            >
              <Table2 className="h-4 w-4 text-sky-600 dark:text-sky-400" />
              <span>Explore Curated Roles Sheet</span>
            </a>

            <a
              href="#playbook"
              className="inline-flex min-h-[44px] items-center gap-1.5 px-2 py-2.5 text-sm font-semibold text-slate-600 whitespace-nowrap shrink-0 transition-colors hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 dark:text-slate-400 dark:hover:text-sky-300"
            >
              <span>Read the Playbook</span>
              <ArrowDown className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Full-width 3-column proof bar */}
        <div className="mt-14 border-t border-slate-200 pt-8 dark:border-slate-800">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-8">
            {HERO_PROOF_ITEMS.map((item) => (
              <div key={item.label} className="flex flex-col gap-1">
                <p className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                  {item.label}
                </p>
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
