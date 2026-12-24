import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Terminal } from 'lucide-react';
import { CollatzExplorer } from '../components/CollatzExplorer';
import { MathFieldCanvas } from '../components/MathFieldCanvas';
import { ProfileFrame } from '../components/ProfileFrame';
import { RatingChart } from '../components/RatingChart';
import { Reveal } from '../components/Reveal';
import { HERO_STATS, PROJECTS, SITE } from '../data/portfolio';

const SECTION_LINKS = [
  {
    index: '02',
    title: 'Projects',
    description: 'Four verified repositories built with Python, Flask, SymPy, MySQL, PyPDF2, and Selenium.',
    path: '/projects',
    meta: '4 Case Studies',
  },
  {
    index: '03',
    title: 'Skills',
    description: 'Honest technical profile across Python, MySQL, C++, Git/GitHub, and AI-assisted development.',
    path: '/skills',
    meta: 'Stack & Growth',
  },
  {
    index: '04',
    title: 'About',
    description: 'Education at Newton School of Technology (S-VYASA), mathematics, and competitive programming.',
    path: '/about',
    meta: 'Background',
  },
  {
    index: '05',
    title: 'Contact',
    description: 'Direct channels via email, GitHub, Codeforces, and LinkedIn.',
    path: '/contact',
    meta: 'Get in Touch',
  },
];

export function HomePage() {
  return (
    <div className="relative">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-slate-400/12">
        <MathFieldCanvas className="absolute inset-0 h-full w-full opacity-90" />

        {/* Ultra-subtle marginal mathematical annotations */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden xl:flex flex-col gap-6 absolute right-8 top-14 font-mono text-[11px] text-sky-400/18 select-none text-right"
        >
          <span>ζ(s) = ∑ n⁻ˢ</span>
          <span>O(n log n)</span>
          <span>∇f(x) = 0</span>
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8 pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-24">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                className="inline-flex items-center gap-2.5 rounded-full border border-sky-400/25 bg-[#0d1322]/85 px-3.5 py-1.5 font-mono text-[11px] text-slate-300"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-sky-400" aria-hidden="true" />
                <span>01 / {SITE.location}</span>
                <span className="text-slate-600">·</span>
                <span className="text-sky-400">CSE (AI &amp; ML)</span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.48, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-3"
              >
                <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold tracking-[-0.04em] leading-[0.98] text-white">
                  Akshat
                  <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-sky-300">
                    Singh
                  </span>
                </h1>

                <p className="font-mono text-sm sm:text-base text-sky-400 tracking-tight pt-1">
                  &ldquo;{SITE.tagline}&rdquo;
                </p>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-xl text-base sm:text-lg leading-relaxed text-slate-300"
              >
                First-year CSE (AI &amp; ML) student at{' '}
                <span className="text-white font-medium">{SITE.institution}</span>{' '}
                <span className="text-slate-400">({SITE.affiliation})</span>. I enjoy
                mathematics, competitive programming, and building clean software around
                problems worth solving.
              </motion.p>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-wrap items-center gap-3 pt-2"
              >
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition-all hover:bg-blue-500 active:scale-[0.99]"
                >
                  Explore Projects
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-md border border-slate-400/24 bg-[#0d1322]/85 px-5 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-sky-400/50 hover:text-white"
                >
                  About Me
                </Link>

                <a
                  href={SITE.resumePath}
                  download={SITE.resumeFilename}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Download Akshat Singh's resume (PDF)"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-sky-400/35 bg-sky-500/10 px-4 py-2.5 text-sm font-medium text-sky-300 transition-colors duration-[180ms] hover:border-sky-400/65 hover:bg-sky-500/18 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4 shrink-0"
                  >
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <path d="m7 10 5 5 5-5" />
                    <path d="M12 15V3" />
                  </svg>
                  Download Resume
                </a>
              </motion.div>

              {/* Compact profile strip */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.28 }}
                className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-3 font-mono text-xs text-slate-400"
              >
                <a
                  href={SITE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-sky-400 transition-colors"
                >
                  GitHub <ArrowUpRight className="h-3 w-3" />
                </a>
                <a
                  href={SITE.codeforces}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-sky-400 transition-colors"
                >
                  Codeforces <ArrowUpRight className="h-3 w-3" />
                </a>
                <a
                  href={SITE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-sky-400 transition-colors"
                >
                  LinkedIn <ArrowUpRight className="h-3 w-3" />
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1 hover:text-sky-400 transition-colors"
                >
                  Contact <ArrowRight className="h-3 w-3" />
                </Link>
              </motion.div>
            </div>

            {/* Right Portrait */}
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5"
            >
              <ProfileFrame />
            </motion.div>
          </div>
        </div>
      </section>

      {/* VERIFIED STATISTICS BAND */}
      <section aria-label="Key statistics" className="border-b border-slate-400/12 bg-[#090e1a]/75">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-9 sm:py-11">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {HERO_STATS.map((stat, idx) => {
              const content = (
                <div className="group flex flex-col">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-500">
                    0{idx + 1} / {stat.label}
                  </span>
                  <span
                    className={`mt-2 font-display font-semibold tracking-tight text-white tabular-nums transition-colors ${
                      stat.isHandle
                        ? 'text-lg sm:text-xl break-all font-mono text-sky-300 group-hover:text-sky-200'
                        : 'text-3xl sm:text-4xl group-hover:text-sky-300'
                    }`}
                  >
                    {stat.value}
                    {stat.suffix && (
                      <span className="ml-1 font-mono text-sm font-medium text-sky-400">
                        {stat.suffix}
                      </span>
                    )}
                  </span>
                  <span className="mt-1.5 font-mono text-[11px] text-slate-400">
                    {stat.detail}
                  </span>
                </div>
              );

              return stat.href ? (
                <a
                  key={stat.label}
                  href={stat.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-lg border border-transparent p-2 -m-2 transition-colors hover:border-slate-400/15 focus-visible:border-sky-400/50"
                >
                  {content}
                </a>
              ) : (
                <div key={stat.label} className="p-2 -m-2">
                  {content}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CODEFORCES TRAJECTORY */}
      <section className="mx-auto max-w-6xl px-5 sm:px-8 pt-16 sm:pt-20">
        <Reveal>
          <RatingChart />
        </Reveal>
      </section>

      {/* FEATURED WORK PREVIEW */}
      <section className="mx-auto max-w-6xl px-5 sm:px-8 pt-16 sm:pt-20">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-sky-400/85">
                Selected Work
              </p>
              <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold text-white">
                Built &amp; Published on GitHub
              </h2>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-300 transition-colors hover:text-sky-400"
            >
              View all 4 projects <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </Reveal>

        <div className="grid gap-4 md:grid-cols-2">
          {PROJECTS.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 0.05}>
              <article className="surface-card group flex h-full flex-col justify-between rounded-xl p-6">
                <div>
                  <div className="flex items-center justify-between font-mono text-[11px] text-slate-500">
                    <span>
                      {project.index} / {project.category}
                    </span>
                    <span className="text-sky-400/70">{project.equationHint}</span>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-semibold text-white transition-colors group-hover:text-sky-300">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-400/10">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-slate-400/15 bg-[#070b14]/70 px-2 py-0.5 font-mono text-[10px] text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <a
                    href={project.links[0].url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-slate-300 transition-colors hover:text-sky-400"
                  >
                    Code <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* INTERACTIVE MATH NOTE */}
      <section className="mx-auto max-w-6xl px-5 sm:px-8 pt-16 sm:pt-20">
        <Reveal>
          <CollatzExplorer />
        </Reveal>
      </section>

      {/* ROUTE PATHWAY INDEX */}
      <section className="mx-auto max-w-6xl px-5 sm:px-8 pt-16 sm:pt-20">
        <Reveal>
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-slate-500 mb-6">
            <Terminal className="h-3.5 w-3.5 text-sky-400/80" />
            <span>Continue Exploring</span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {SECTION_LINKS.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="surface-card group flex flex-col justify-between rounded-xl p-5 hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[10px] text-slate-500">
                    <span>{item.index}</span>
                    <ArrowRight className="h-3.5 w-3.5 text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:text-sky-400" />
                  </div>
                  <h3 className="mt-3 font-display text-lg font-semibold text-white group-hover:text-sky-300 transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                </div>
                <span className="mt-4 font-mono text-[10px] uppercase tracking-wider text-sky-400/80">
                  {item.meta}
                </span>
              </Link>
            ))}
          </div>
        </Reveal>
      </section>
    </div>
  );
}
