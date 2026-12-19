import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, GraduationCap } from 'lucide-react';
import { ProfileFrame } from '../components/ProfileFrame';
import { Reveal } from '../components/Reveal';
import { SITE, TIMELINE } from '../data/portfolio';

const PILLARS = [
  {
    index: '01',
    title: 'Mathematics',
    equation: '99.46%ile · JEE Main 2026',
    body: 'I scored 99.46 percentile in Mathematics in JEE Main 2026. More than any exam score, what keeps me hooked is sitting with a hard problem long enough for the underlying structure to click.',
  },
  {
    index: '02',
    title: 'Competitive Programming',
    equation: 'Rating 999 · 253 Solved',
    body: 'Since October 2026, I have been practicing consistently in Python on Codeforces (aaaakksshhaatttt) — 12 rated contests, 253 problems solved, and a 69-day longest streak across implementation, number theory, greedy, bit manipulation, strings, and math.',
  },
  {
    index: '03',
    title: 'Software Engineering',
    equation: 'First Principles',
    body: 'When building software, I care about understanding why something works instead of patching around it — whether that means writing a custom recursive-descent parser for a calculator instead of using eval(), or structuring clean SQL queries for a library backend.',
  },
  {
    index: '04',
    title: 'Persistence',
    equation: '69-Day Streak',
    body: 'I am still early in my engineering journey, and I treat that honestly. Progress comes from showing up consistently, debugging patiently, taking on harder problems than yesterday, and never mistaking a small setback for a ceiling.',
  },
];

export function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-12 pb-8 sm:pt-16">
      {/* Intro Split */}
      <section className="grid items-start gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-sky-400/85">
            04 / About
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white">
            Drawn to structure, numbers, and hard problems.
          </h1>
          <p className="font-mono text-sm text-sky-400">
            &ldquo;{SITE.tagline}&rdquo;
          </p>

          <div className="space-y-4 text-base leading-relaxed text-slate-300 max-w-2xl">
            <p>
              I am Akshat Singh, a first-year Computer Science &amp; Engineering (AI &amp; ML)
              student at <strong className="text-white font-medium">{SITE.institution}</strong>{' '}
              ({SITE.affiliation}) in Bengaluru.
            </p>
            <p>
              My approach to engineering starts from mathematics and algorithmic thinking.
              Whether I am working through a Codeforces problem, designing a parser for symbolic
              math, or exploring how tokens and transformers work inside modern AI systems, I
              like stripping a problem down until its rules are clear.
            </p>
          </div>

          {/* Education Block */}
          <div className="surface-card rounded-xl p-6 mt-6">
            <div className="flex items-start gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-sky-400/35 bg-blue-500/12 text-sky-300">
                <GraduationCap className="h-5 w-5" />
              </span>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-sky-400/85">
                  Education
                </p>
                <h2 className="mt-1 font-display text-xl font-semibold text-white">
                  {SITE.institution}
                </h2>
                <p className="mt-1 text-sm text-slate-300">
                  B.Tech in Computer Science &amp; Engineering (AI &amp; ML) · First Year
                </p>
                <p className="mt-1 font-mono text-xs text-slate-400">
                  In tie-up with S-VYASA University · Bengaluru, India
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <ProfileFrame />
        </div>
      </section>

      {/* Four Focus Pillars */}
      <section className="mt-16 sm:mt-20">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-sky-400/85">
            Core Disciplines
          </p>
          <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold text-white">
            How I Think &amp; Learn
          </h2>
        </Reveal>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {PILLARS.map((pillar, idx) => (
            <Reveal key={pillar.index} delay={idx * 0.05}>
              <div className="surface-card h-full rounded-xl p-6 sm:p-7">
                <div className="flex items-center justify-between gap-3 font-mono text-[11px]">
                  <span className="text-slate-500">{pillar.index}</span>
                  <span className="text-sky-400/85">{pillar.equation}</span>
                </div>
                <h3 className="mt-3 font-display text-xl font-semibold text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                  {pillar.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="mt-16 sm:mt-20">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-sky-400/85">
            Milestones
          </p>
          <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold text-white">
            Technical Timeline
          </h2>
        </Reveal>

        <div className="mt-8 border-l border-slate-400/18 pl-6 sm:pl-8 space-y-8">
          {TIMELINE.map((entry, idx) => (
            <Reveal key={entry.title} delay={idx * 0.04} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[29px] sm:-left-[37px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-[#070b14] bg-sky-400"
              />
              <p className="font-mono text-[11px] uppercase tracking-wider text-sky-400/85">
                {entry.period}
              </p>
              <h3 className="mt-1 font-display text-lg font-semibold text-white">
                {entry.title}
              </h3>
              <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-400">
                {entry.description}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Next Step */}
      <Reveal className="mt-16">
        <div className="surface-card rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-semibold text-white">
              Interested in collaborating or talking math &amp; algorithms?
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Explore my repositories or reach out directly via email or LinkedIn.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-500"
            >
              Contact Me
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={SITE.codeforces}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-400/22 bg-[#070b14] px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-sky-400/50 hover:text-white"
            >
              Codeforces
              <ArrowUpRight className="h-4 w-4 text-sky-400" />
            </a>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
