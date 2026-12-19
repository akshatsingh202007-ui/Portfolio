import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { NAV_ITEMS, SITE } from '../data/portfolio';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-24 border-t border-slate-400/12 bg-[#060911]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-12 sm:py-14">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Identity */}
          <div className="md:col-span-5 space-y-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 text-slate-100 hover:text-white transition-colors"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded border border-sky-400/30 bg-[#0d1322] font-mono text-[11px] font-semibold">
                AS
              </span>
              <span className="font-display text-base font-semibold tracking-tight">
                {SITE.name}
              </span>
            </Link>
            <p className="font-mono text-xs text-sky-400/85">
              &ldquo;{SITE.tagline}&rdquo;
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-slate-400">
              {SITE.role} at {SITE.institution} ({SITE.affiliation}), {SITE.location}.
            </p>
          </div>

          {/* Pages */}
          <div className="md:col-span-3 space-y-3">
            <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-slate-500">
              Navigation
            </h2>
            <ul className="space-y-2 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="inline-flex items-center gap-2 text-slate-400 transition-colors hover:text-white"
                  >
                    <span className="font-mono text-[10px] text-slate-600">{item.index}</span>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Profiles */}
          <div className="md:col-span-4 space-y-3">
            <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-slate-500">
              Connect
            </h2>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="inline-flex items-center gap-1.5 text-slate-400 transition-colors hover:text-sky-400"
                >
                  {SITE.email}
                  <ArrowUpRight className="h-3.5 w-3.5 text-slate-600" />
                </a>
              </li>
              <li>
                <a
                  href={SITE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-slate-400 transition-colors hover:text-sky-400"
                >
                  GitHub / {SITE.githubHandle}
                  <ArrowUpRight className="h-3.5 w-3.5 text-slate-600" />
                </a>
              </li>
              <li>
                <a
                  href={SITE.codeforces}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-slate-400 transition-colors hover:text-sky-400"
                >
                  Codeforces / {SITE.codeforcesHandle}
                  <ArrowUpRight className="h-3.5 w-3.5 text-slate-600" />
                </a>
              </li>
              <li>
                <a
                  href={SITE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-slate-400 transition-colors hover:text-sky-400"
                >
                  LinkedIn / {SITE.linkedinHandle}
                  <ArrowUpRight className="h-3.5 w-3.5 text-slate-600" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-400/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 font-mono text-[11px] text-slate-500">
          <p>© {year} {SITE.name}. Built with precision.</p>
          <p className="text-slate-600">
            <span aria-hidden="true">∀x ∈ ℕ :</span> curiosity → clarity
          </p>
        </div>
      </div>
    </footer>
  );
}
