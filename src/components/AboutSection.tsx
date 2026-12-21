import { ArrowUpRight, MapPin } from 'lucide-react';
import {
  COMPETENCY_GROUPS,
  CONTACT_INFO,
  CREDENTIALS,
  EXECUTIVE_METRICS,
} from '../data/content';

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-slate-200/80 py-20 md:py-24 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-[1120px] px-6 md:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.88fr_1.12fr] lg:items-start lg:gap-16">
          {/* Left Column: Executive Monogram & Operating Metrics Card */}
          <aside className="rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0f172a]">
            <div className="border-b border-slate-200 p-7 dark:border-slate-800">
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-lg border border-sky-600/25 bg-sky-50 font-display text-2xl font-extrabold tracking-tight text-sky-700 dark:border-sky-400/25 dark:bg-sky-500/10 dark:text-sky-300">
                  {CONTACT_INFO.initials}
                </div>
                <a
                  href={CONTACT_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] items-center gap-1 text-xs font-semibold text-slate-600 transition-colors hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 dark:text-slate-400 dark:hover:text-sky-300"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="mt-6">
                <h3 className="font-display text-xl font-bold tracking-tight text-slate-950 dark:text-slate-50">
                  {CONTACT_INFO.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-sky-700 dark:text-sky-400">
                  {CONTACT_INFO.currentRole}
                </p>
                <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">
                  {CONTACT_INFO.currentCompany}
                </p>
              </div>

              <div className="mt-4 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                <MapPin className="h-3.5 w-3.5 shrink-0" />
                <span>{CONTACT_INFO.location}</span>
              </div>
            </div>

            {/* 2x2 Tabular Operating Metrics */}
            <div className="grid grid-cols-2 divide-x divide-y divide-slate-200 dark:divide-slate-800">
              {EXECUTIVE_METRICS.map((metric, idx) => (
                <div
                  key={metric.label}
                  className={`p-5 ${idx < 2 ? 'border-t-0' : ''} ${idx % 2 === 0 ? 'border-l-0' : ''}`}
                >
                  <p className="font-mono text-2xl font-bold tracking-tight tabular-nums text-slate-950 dark:text-slate-50">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-xs leading-snug text-slate-600 dark:text-slate-400">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="border-t border-slate-200 bg-slate-50/70 px-7 py-4 dark:border-slate-800 dark:bg-[#131c2e]/70">
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                <span className="font-semibold text-slate-900 dark:text-slate-200">
                  Current mandate:
                </span>{' '}
                Zone Beverages coffee portfolio strategy, NPD/EPD launches, Alwar plant capacity
                optimisation, and leadership MIS.
              </p>
            </div>
          </aside>

          {/* Right Column: Narrative, Capabilities & Credentials */}
          <div>
            <p className="text-sm font-medium text-sky-700 dark:text-sky-400">A little about me</p>
            <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-slate-950 md:text-4xl dark:text-slate-50">
              I’ve learned that the real work begins after the strategy slide.
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              <p>
                My professional journey spans nearly a decade across FMCG, deep-tech material
                science, autonomous drones, robotics, consumer venture building, and B2B
                e-commerce. Along the way, I’ve worked hands-on across commercialisation, business
                planning, NPD/EPD, financial modelling, manufacturing capacity questions, and
                cross-functional execution.
              </p>
              <p>
                Today, I work as Senior Executive — Founder’s Office at{' '}
                <span className="font-medium text-slate-900 dark:text-slate-100">
                  Puran Chand Jain &amp; Sons Pvt. Ltd. (PCJ Group)
                </span>
                , partnering with leadership across Zone Beverages’ coffee and beverage portfolio,
                commercial costing, packaging and supplier decisions, Alwar facility utilisation,
                and management MIS.
              </p>
              <p>
                This platform is where I share what I’m learning—honestly, practically, and without
                pretending there is one formula for succeeding in the Founder’s Office.
              </p>
            </div>

            {/* Clean Unboxed Competencies & Toolkit (Zero-Pill Discipline) */}
            <div className="mt-10 space-y-5 border-t border-slate-200 pt-8 dark:border-slate-800">
              {COMPETENCY_GROUPS.map((group) => (
                <div
                  key={group.label}
                  className="grid grid-cols-1 gap-1.5 sm:grid-cols-[175px_1fr] sm:gap-6"
                >
                  <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                    {group.label}
                  </p>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {group.items.join(' · ')}
                  </p>
                </div>
              ))}
            </div>

            {/* Education & Certifications */}
            <div className="mt-8 space-y-4 border-t border-slate-200 pt-7 dark:border-slate-800">
              <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-[175px_1fr] sm:gap-6">
                <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">Education</p>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {CREDENTIALS.education}
                </p>
              </div>
              <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-[175px_1fr] sm:gap-6">
                <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                  Certifications
                </p>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {CREDENTIALS.certifications.join(' · ')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
