import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Code2, Cpu, Database, GitBranch, Sparkles } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { CURRENTLY_LEARNING, SKILLS } from '../data/portfolio';

const LEVEL_STYLE: Record<string, string> = {
  Intermediate: 'border-sky-400/45 bg-blue-500/15 text-sky-300',
  Basic: 'border-slate-400/30 bg-slate-500/12 text-slate-200',
  Learning: 'border-amber-400/30 bg-amber-500/10 text-amber-200',
  Workflow: 'border-blue-400/35 bg-blue-500/10 text-blue-200',
};

const LEVEL_SEGMENTS: Record<string, number> = {
  Intermediate: 3,
  Basic: 2,
  Learning: 1,
  Workflow: 3,
};

const SKILL_ICONS: Record<string, typeof Code2> = {
  python: Code2,
  mysql: Database,
  cpp: Cpu,
  git: GitBranch,
  'ai-dev': Sparkles,
};

export function SkillsPage() {
  const [selectedId, setSelectedId] = useState<string>(SKILLS[0].id);
  const selected = SKILLS.find((s) => s.id === selectedId) ?? SKILLS[0];

  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-12 pb-8 sm:pt-16">
      {/* Header */}
      <header className="max-w-3xl">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-sky-400/85">
          03 / Skills
        </p>
        <h1 className="mt-2 font-display text-4xl sm:text-5xl font-bold tracking-tight text-white">
          Honest Technical Profile
        </h1>
        <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-300">
          No inflated percentage bars. Just a clear snapshot of what I work with comfortably,
          what I know at a foundational level, and what I am actively learning right now.
        </p>
      </header>

      {/* Interactive Matrix Grid */}
      <section className="mt-12 grid gap-6 lg:grid-cols-12">
        {/* Left Skill Rows */}
        <div className="lg:col-span-7 space-y-3">
          {SKILLS.map((skill, idx) => {
            const Icon = SKILL_ICONS[skill.id] ?? Code2;
            const isSelected = skill.id === selected.id;
            const filled = LEVEL_SEGMENTS[skill.level] ?? 1;

            return (
              <Reveal key={skill.id} delay={idx * 0.04}>
                <button
                  type="button"
                  onClick={() => setSelectedId(skill.id)}
                  className={`w-full text-left rounded-xl border p-5 transition-all ${
                    isSelected
                      ? 'border-sky-400/55 bg-[#0f172a]/95'
                      : 'border-slate-400/12 bg-[#0d1322]/75 hover:border-slate-400/28'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-9 w-9 items-center justify-center rounded-lg border ${
                          isSelected
                            ? 'border-sky-400/45 bg-blue-500/15 text-sky-300'
                            : 'border-slate-400/15 bg-[#070b14] text-slate-400'
                        }`}
                      >
                        <Icon className="h-4.5 w-4.5" />
                      </span>
                      <div>
                        <h2 className="font-display text-lg font-semibold text-white">
                          {skill.name}
                        </h2>
                        <p className="font-mono text-[10px] tracking-wider text-slate-500">
                          {skill.levelCode}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      {/* Honest 4-step indicator */}
                      <div className="hidden sm:flex items-center gap-1" aria-hidden="true">
                        {[1, 2, 3, 4].map((seg) => (
                          <span
                            key={seg}
                            className={`h-1.5 w-5 rounded-full ${
                              seg <= filled ? 'bg-sky-400' : 'bg-slate-700/70'
                            }`}
                          />
                        ))}
                      </div>
                      <span
                        className={`rounded border px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                          LEVEL_STYLE[skill.level]
                        }`}
                      >
                        {skill.level}
                      </span>
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {skill.summary}
                  </p>
                </button>
              </Reveal>
            );
          })}
        </div>

        {/* Right Detail Panel */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-24 surface-card rounded-xl p-6 sm:p-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-sky-400/85">
              Inspector · {selected.levelCode}
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-white">
              {selected.name}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {selected.summary}
            </p>

            <div className="mt-6 pt-5 border-t border-slate-400/12">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-500 mb-3">
                Applied Experience
              </p>
              <ul className="space-y-2.5">
                {selected.details.map((line) => (
                  <li
                    key={line}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" aria-hidden="true" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            {selected.relatedProjects.length > 0 && (
              <div className="mt-6 pt-5 border-t border-slate-400/12">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-500 mb-3">
                  Used In Projects
                </p>
                <div className="flex flex-wrap gap-2">
                  {selected.relatedProjects.map((proj) => (
                    <Link
                      key={proj}
                      to="/projects"
                      className="inline-flex items-center gap-1 rounded border border-slate-400/20 bg-[#070b14] px-2.5 py-1 font-mono text-[11px] text-slate-300 transition-colors hover:border-sky-400/50 hover:text-sky-300"
                    >
                      {proj}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Currently Learning */}
      <section className="mt-16 sm:mt-20">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-sky-400/85">
            Active Focus
          </p>
          <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold text-white">
            Currently Exploring
          </h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {CURRENTLY_LEARNING.map((item) => (
              <div key={item.title} className="surface-card rounded-xl p-6">
                <span className="font-mono text-xs text-sky-400/85">{item.symbol}</span>
                <h3 className="mt-3 font-display text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Supporting Libraries Note */}
      <Reveal className="mt-10">
        <div className="surface-card rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-slate-400">
            Libraries &amp; modules used across coursework and repositories:{' '}
            <span className="font-mono text-slate-200">
              SymPy, Flask, NumPy, Matplotlib, PyPDF2, Tkinter, Selenium, mysql-connector, pytest
            </span>
            .
          </p>
          <Link
            to="/projects"
            className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs text-sky-400 hover:text-sky-300"
          >
            See in projects <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </Reveal>
    </div>
  );
}
