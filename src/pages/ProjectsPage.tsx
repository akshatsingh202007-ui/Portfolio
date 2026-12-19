import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, FolderGit2 } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { PROJECTS, SITE } from '../data/portfolio';

type Filter = 'All' | 'Web & Math' | 'Python & SQL' | 'Utilities';
const FILTERS: Filter[] = ['All', 'Web & Math', 'Python & SQL', 'Utilities'];

export function ProjectsPage() {
  const [filter, setFilter] = useState<Filter>('All');

  const filtered = useMemo(
    () => (filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter)),
    [filter]
  );

  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-12 pb-8 sm:pt-16">
      {/* Header */}
      <header className="max-w-3xl">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-sky-400/85">
          02 / Projects
        </p>
        <h1 className="mt-2 font-display text-4xl sm:text-5xl font-bold tracking-tight text-white">
          Selected Repositories
        </h1>
        <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-300">
          Four real projects built to solve practical problems and strengthen fundamentals in
          Python, parsing, relational databases, and automation. Every description below is
          grounded directly in the source repositories on GitHub.
        </p>
      </header>

      {/* Filter Bar */}
      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-y border-slate-400/12 py-4">
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap gap-2"
        >
          {FILTERS.map((item) => {
            const active = filter === item;
            return (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(item)}
                className={`relative rounded-md px-3.5 py-1.5 font-mono text-xs transition-colors ${
                  active
                    ? 'text-white'
                    : 'text-slate-400 hover:text-slate-200 border border-slate-400/15 bg-[#0d1322]/60'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="project-filter-bg"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-md border border-sky-400/50 bg-blue-500/18 -z-10"
                  />
                )}
                {item}
              </button>
            );
          })}
        </div>

        <span className="font-mono text-xs text-slate-500 tabular-nums">
          Showing {filtered.length} of {PROJECTS.length}
        </span>
      </div>

      {/* Project Cards */}
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {filtered.map((project, idx) => (
          <Reveal key={project.id} delay={idx * 0.05}>
            <article className="surface-card flex h-full flex-col justify-between rounded-xl p-6 sm:p-7">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-2.5 font-mono text-[11px] text-slate-400">
                    <span className="text-sky-400">{project.index}</span>
                    <span className="text-slate-600">/</span>
                    <span>{project.category}</span>
                    <span className="text-slate-600">/</span>
                    <span>{project.year}</span>
                  </div>
                  <span
                    aria-hidden="true"
                    className="rounded border border-sky-400/18 bg-[#070b14] px-2 py-0.5 font-mono text-[11px] text-sky-400/80"
                  >
                    {project.equationHint}
                  </span>
                </div>

                <h2 className="mt-4 font-display text-2xl font-semibold text-white">
                  {project.title}
                </h2>
                <p className="mt-1 font-mono text-xs text-slate-400">
                  {project.subtitle}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  {project.summary}
                </p>

                <div className="mt-5 pt-4 border-t border-slate-400/10">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-500 mb-3">
                    Verified Implementation Notes
                  </p>
                  <ul className="space-y-2.5">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs sm:text-[13px] leading-relaxed text-slate-400"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400/80" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-400/12 space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-slate-400/18 bg-[#070b14]/85 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {project.links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-sky-400/35 bg-blue-500/10 px-3.5 py-2 font-mono text-xs font-medium text-sky-300 transition-colors hover:border-sky-400/70 hover:bg-blue-500/20 hover:text-white"
                    >
                      <FolderGit2 className="h-3.5 w-3.5" />
                      {link.label}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      {/* GitHub archive callout */}
      <Reveal className="mt-12">
        <div className="surface-card rounded-xl p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-semibold text-white">
              Want to inspect the source code directly?
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              All public repositories and experiments are hosted on GitHub under{' '}
              <span className="font-mono text-slate-300">{SITE.githubHandle}</span>.
            </p>
          </div>
          <a
            href={SITE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-md border border-slate-400/25 bg-[#070b14] px-4 py-2.5 text-sm font-medium text-slate-100 transition-colors hover:border-sky-400/55 hover:text-white"
          >
            Open GitHub Profile
            <ArrowUpRight className="h-4 w-4 text-sky-400" />
          </a>
        </div>
      </Reveal>
    </div>
  );
}
