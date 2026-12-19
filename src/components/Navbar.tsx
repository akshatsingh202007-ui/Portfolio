import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_ITEMS, SITE } from '../data/portfolio';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#070b14]/88 backdrop-blur-md border-b border-slate-400/12'
            : 'bg-[#070b14]/55 backdrop-blur-sm border-b border-transparent'
        }`}
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8 h-16 flex items-center justify-between">
          {/* Brand */}
          <Link
            to="/"
            className="group flex items-center gap-3 text-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-md"
            aria-label="Akshat Singh — Home"
          >
            <span className="relative flex h-8 w-8 items-center justify-center rounded-md border border-sky-400/35 bg-[#0d1322] font-mono text-xs font-semibold tracking-tight text-slate-100 transition-colors group-hover:border-sky-400/70">
              AS
              <span
                aria-hidden="true"
                className="absolute -top-0.5 -right-0.5 h-1.5 w-1.5 rounded-full bg-blue-500"
              />
            </span>
            <span className="hidden sm:flex flex-col leading-none">
              <span className="font-display text-sm font-semibold tracking-tight text-slate-100">
                {SITE.name}
              </span>
              <span className="font-mono text-[10px] text-slate-400 mt-0.5 tracking-wide">
                CSE · AI &amp; ML
              </span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `relative px-3.5 py-2 text-sm font-medium transition-colors rounded-md ${
                    isActive
                      ? 'text-white'
                      : 'text-slate-400 hover:text-slate-100'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span className="font-mono text-[10px] text-sky-400/70 mr-1.5">
                      {item.index}
                    </span>
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute inset-x-3.5 -bottom-[1px] h-[2px] rounded-full bg-gradient-to-r from-blue-500 to-sky-400"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right action / Mobile toggle */}
          <div className="flex items-center gap-3">
            <a
              href={SITE.codeforces}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:inline-flex items-center gap-1.5 rounded-md border border-slate-400/18 bg-[#0d1322]/90 px-3 py-1.5 font-mono text-xs text-slate-300 transition-colors hover:border-sky-400/45 hover:text-white"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-sky-400" aria-hidden="true" />
              CF 999
              <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-400/20 bg-[#0d1322] text-slate-200 transition-colors hover:border-sky-400/45 hover:text-white"
            >
              {mobileOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 md:hidden bg-[#070b14]/96 backdrop-blur-xl pt-20 px-6 pb-8 flex flex-col justify-between"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-slate-400/12 border-y border-slate-400/12">
              {NAV_ITEMS.map((item, idx) => (
                <motion.div
                  key={item.path}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * idx, duration: 0.24 }}
                >
                  <NavLink
                    to={item.path}
                    end={item.path === '/'}
                    className={({ isActive }) =>
                      `flex items-baseline justify-between py-4 transition-colors ${
                        isActive ? 'text-sky-400' : 'text-slate-200 hover:text-white'
                      }`
                    }
                  >
                    <span className="font-display text-2xl font-medium tracking-tight">
                      {item.label}
                    </span>
                    <span className="font-mono text-xs text-slate-500">
                      {item.index}
                    </span>
                  </NavLink>
                </motion.div>
              ))}
            </nav>

            <div className="space-y-4">
              <p className="font-mono text-xs text-slate-500">
                &ldquo;{SITE.tagline}&rdquo;
              </p>
              <div className="flex flex-wrap gap-3 text-sm">
                <a
                  href={SITE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-slate-300 hover:text-sky-400"
                >
                  GitHub <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={SITE.codeforces}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-slate-300 hover:text-sky-400"
                >
                  Codeforces <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={SITE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-slate-300 hover:text-sky-400"
                >
                  LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={`mailto:${SITE.email}`}
                  className="inline-flex items-center gap-1 text-slate-300 hover:text-sky-400"
                >
                  Email <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
