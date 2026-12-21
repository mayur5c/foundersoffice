import { useState } from 'react';
import { OPERATING_STEPS } from '../data/content';

export function MethodSection() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const currentStep = OPERATING_STEPS[activeIndex];

  return (
    <section
      id="method"
      className="border-b border-slate-200/80 bg-slate-100/60 py-20 md:py-24 dark:border-slate-800/80 dark:bg-[#0d1424]/70"
    >
      <div className="mx-auto max-w-[1120px] px-6 md:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-sky-700 dark:text-sky-400">
              How I approach the work
            </p>
            <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-slate-950 md:text-4xl dark:text-slate-50">
              From a vague business problem to a clear next step.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600 md:text-base dark:text-slate-400">
            A simple four-step operating loop I use to structure cross-functional work. The industry
            changes; the discipline stays.
          </p>
        </div>

        {/* Interactive 4-step operating progression */}
        <div
          role="tablist"
          aria-label="Operating loop steps"
          className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {OPERATING_STEPS.map((step, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={step.index}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                className={`flex flex-col rounded-xl border p-6 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                  isActive
                    ? 'border-sky-600 bg-white dark:border-sky-400 dark:bg-[#0f172a]'
                    : 'border-slate-200 bg-white/70 hover:border-slate-300 hover:bg-white dark:border-slate-800 dark:bg-[#0f172a]/60 dark:hover:border-slate-700 dark:hover:bg-[#0f172a]'
                }`}
              >
                <span className="font-mono text-xs font-semibold tabular-nums text-sky-700 dark:text-sky-400">
                  {step.index} <span aria-hidden="true" className="mx-1 text-slate-400">—</span>{' '}
                  {step.phase}
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-slate-950 dark:text-slate-50">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {step.description}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Step Deliverable Spotlight */}
        <div
          role="tabpanel"
          className="mt-5 grid grid-cols-1 gap-6 rounded-xl border border-slate-200 bg-white p-6 md:grid-cols-2 md:gap-10 dark:border-slate-800 dark:bg-[#0f172a]"
        >
          <div>
            <p className="font-mono text-xs font-semibold text-sky-700 dark:text-sky-400">
              Step {currentStep.index} Deliverable · {currentStep.phase}
            </p>
            <p className="mt-2 font-display text-base font-bold text-slate-950 dark:text-slate-50">
              {currentStep.deliverable}
            </p>
          </div>
          <div className="border-t border-slate-200 pt-4 md:border-t-0 md:border-l md:pt-0 md:pl-8 dark:border-slate-800">
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              In practice
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {currentStep.example}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
