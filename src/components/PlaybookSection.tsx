import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { PLAYBOOK_PILLARS } from '../data/content';

export function PlaybookSection() {
  const [expandedIds, setExpandedIds] = useState<Set<string>>(() => new Set(['role-clarity']));

  const allExpanded = expandedIds.size === PLAYBOOK_PILLARS.length;

  const togglePillar = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const toggleAll = () => {
    if (allExpanded) {
      setExpandedIds(new Set());
    } else {
      setExpandedIds(new Set(PLAYBOOK_PILLARS.map((p) => p.id)));
    }
  };

  return (
    <section
      id="playbook"
      className="border-b border-slate-200/80 py-20 md:py-24 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-[1120px] px-6 md:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-sky-700 dark:text-sky-400">
              What I help you understand
            </p>
            <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-slate-950 md:text-4xl dark:text-slate-50">
              The Founder’s Office is not a job title. It’s a way of operating.
            </h2>
            <p className="mt-3.5 max-w-[60ch] text-base leading-relaxed text-slate-600 dark:text-slate-400">
              Learn how to connect leadership priorities with the work that moves a business
              forward—across functions, teams, and numbers. Select any pillar below to inspect the
              operating framework.
            </p>
          </div>

          <button
            type="button"
            onClick={toggleAll}
            className="inline-flex min-h-[40px] self-start items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 whitespace-nowrap shrink-0 transition-colors hover:border-sky-600 hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 md:self-end dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-sky-400 dark:hover:text-sky-300"
          >
            <span>{allExpanded ? 'Collapse all frameworks' : 'Expand all frameworks'}</span>
            {allExpanded ? (
              <ChevronUp className="h-3.5 w-3.5" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" />
            )}
          </button>
        </div>

        <div className="mt-12 grid grid-cols-1 items-start gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PLAYBOOK_PILLARS.map((pillar) => {
            const isOpen = expandedIds.has(pillar.id);
            return (
              <article
                key={pillar.id}
                className={`rounded-xl border bg-white transition-colors duration-200 dark:bg-[#0f172a] ${
                  isOpen
                    ? 'border-sky-600/50 dark:border-sky-400/50'
                    : 'border-slate-200 hover:border-slate-300 dark:border-slate-800 dark:hover:border-slate-700'
                }`}
              >
                <div className="p-6">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-mono text-xs font-medium tabular-nums text-sky-700 dark:text-sky-400">
                      {pillar.index}{' '}
                      <span aria-hidden="true" className="mx-1 text-slate-400">
                        ·
                      </span>{' '}
                      {pillar.category}
                    </p>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-slate-950 dark:text-slate-50">
                    {pillar.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {pillar.summary}
                  </p>

                  <button
                    type="button"
                    onClick={() => togglePillar(pillar.id)}
                    aria-expanded={isOpen}
                    aria-controls={`framework-${pillar.id}`}
                    className="mt-5 inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold text-sky-700 transition-colors hover:text-sky-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600 dark:text-sky-400 dark:hover:text-sky-300"
                  >
                    <span>{isOpen ? 'Hide framework' : 'Inspect framework'}</span>
                    {isOpen ? (
                      <ChevronUp className="h-4 w-4" />
                    ) : (
                      <ChevronDown className="h-4 w-4" />
                    )}
                  </button>
                </div>

                {isOpen && (
                  <div
                    id={`framework-${pillar.id}`}
                    className="border-t border-slate-200 bg-slate-50/75 px-6 py-5 dark:border-slate-800 dark:bg-[#131c2e]/70"
                  >
                    <p className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                      {pillar.frameworkTitle}
                    </p>

                    <div className="mt-4">
                      <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                        Questions to clarify first
                      </p>
                      <ul className="mt-2 space-y-2">
                        {pillar.keyQuestions.map((q) => (
                          <li
                            key={q}
                            className="flex items-start gap-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-sky-600 dark:bg-sky-400"
                            />
                            <span>{q}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-4 border-t border-slate-200/80 pt-4 dark:border-slate-800">
                      <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                        Core operating artifacts
                      </p>
                      <ul className="mt-2 space-y-1.5">
                        {pillar.operatingArtifacts.map((artifact) => (
                          <li
                            key={artifact}
                            className="text-xs leading-relaxed text-slate-700 dark:text-slate-300"
                          >
                            <span aria-hidden="true" className="mr-1.5 text-sky-600 dark:text-sky-400">
                              →
                            </span>
                            {artifact}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-4 border-t border-slate-200/80 pt-4 dark:border-slate-800">
                      <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                        Common pitfall
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {pillar.commonPitfall}
                      </p>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
