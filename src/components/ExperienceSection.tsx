import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { CORE_EXPERIENCE, EARLIER_EXPERIENCE, type ExperienceItem } from '../data/content';

function TimelineCardContent({ item }: { item: ExperienceItem }) {
  return (
    <>
      {/* Timeline Node */}
      <span
        aria-hidden="true"
        className={`absolute top-2 left-0 h-3 w-3 rounded-full border-2 border-[#f8fafc] dark:border-[#090d16] ${
          item.current
            ? 'bg-sky-600 ring-2 ring-sky-600/30 dark:bg-sky-400 dark:ring-sky-400/30'
            : 'bg-slate-400 dark:bg-slate-600'
        }`}
      />

      <article className="rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-slate-300 dark:border-slate-800 dark:bg-[#0f172a] dark:hover:border-slate-700">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
          <div>
            <h3 className="font-display text-lg font-bold tracking-tight text-slate-950 dark:text-slate-50">
              {item.role}
            </h3>
            <p className="mt-0.5 text-sm font-semibold text-sky-700 dark:text-sky-400">
              {item.company}
              {item.companyTag && (
                <span className="font-normal text-slate-500 dark:text-slate-400">
                  {' '}
                  · {item.companyTag}
                </span>
              )}
            </p>
          </div>

          <div className="flex flex-col sm:items-end">
            <span className="font-mono text-xs font-medium tabular-nums text-slate-700 dark:text-slate-300">
              {item.period}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400">{item.sector}</span>
          </div>
        </div>

        <p className="mt-3.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {item.summary}
        </p>

        {item.highlights.length > 0 && (
          <ul className="mt-4 space-y-2 border-t border-slate-200/80 pt-4 dark:border-slate-800/80">
            {item.highlights.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400"
              >
                <span
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 font-semibold text-sky-600 dark:text-sky-400"
                >
                  →
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        )}
      </article>
    </>
  );
}

export function ExperienceSection() {
  const [showEarlier, setShowEarlier] = useState(false);

  return (
    <section
      id="experience"
      className="border-b border-slate-200/80 py-20 md:py-24 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-[1120px] px-6 md:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <p className="text-sm font-medium text-sky-700 dark:text-sky-400">
              Experience in context
            </p>
            <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-slate-950 md:text-4xl dark:text-slate-50">
              Different industries. One consistent question.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400">
              How do you help a business move from an important idea to an outcome that shows up in
              its numbers and day-to-day operations?
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
              Across FMCG, deep-tech materials, autonomous drones, robotics, and venture building,
              each role has sharpened how I connect commercial analysis with ground-level execution.
            </p>
          </div>

          <div>
            <ol className="relative space-y-6 before:absolute before:top-3 before:bottom-3 before:left-[5px] before:w-px before:bg-slate-200 dark:before:bg-slate-800">
              {CORE_EXPERIENCE.map((item) => (
                <li key={item.id} className="relative pl-8 sm:pl-11">
                  <TimelineCardContent item={item} />
                </li>
              ))}

              {showEarlier &&
                EARLIER_EXPERIENCE.map((item) => (
                  <li key={item.id} className="relative pl-8 sm:pl-11">
                    <TimelineCardContent item={item} />
                  </li>
                ))}
            </ol>

            <div className="mt-8 pl-8 sm:pl-11">
              <button
                type="button"
                onClick={() => setShowEarlier((prev) => !prev)}
                aria-expanded={showEarlier}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:border-sky-600 hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-sky-400 dark:hover:text-sky-300"
              >
                <span>
                  {showEarlier
                    ? 'Hide earlier career foundation (2016–2022)'
                    : 'View earlier career foundation (2016–2022 · 3 roles)'}
                </span>
                {showEarlier ? (
                  <ChevronUp className="h-4 w-4" />
                ) : (
                  <ChevronDown className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
