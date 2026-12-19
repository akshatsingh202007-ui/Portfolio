import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { CODEFORCES_CONTESTS, SITE } from '../data/portfolio';

export function RatingChart() {
  const [activeIndex, setActiveIndex] = useState<number>(CODEFORCES_CONTESTS.length - 1);

  const width = 680;
  const height = 220;
  const padLeft = 46;
  const padRight = 22;
  const padTop = 22;
  const padBottom = 34;

  const minRating = 300;
  const maxRating = 1100;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const toX = (idx: number) =>
    padLeft + (idx / (CODEFORCES_CONTESTS.length - 1)) * plotW;
  const toY = (rating: number) =>
    padTop + plotH - ((rating - minRating) / (maxRating - minRating)) * plotH;

  const points = CODEFORCES_CONTESTS.map((c, idx) => ({
    ...c,
    x: toX(idx),
    y: toY(c.newRating),
  }));

  const linePath = points
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');
  const areaPath = [
    `M ${points[0].x.toFixed(1)} ${(padTop + plotH).toFixed(1)}`,
    ...points.map((p) => `L ${p.x.toFixed(1)} ${p.y.toFixed(1)}`),
    `L ${points[points.length - 1].x.toFixed(1)} ${(padTop + plotH).toFixed(1)}`,
    'Z',
  ].join(' ');

  const yTicks = [400, 600, 800, 1000];
  const active = points[activeIndex] ?? points[points.length - 1];

  return (
    <div className="surface-card rounded-xl p-5 sm:p-7">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-sky-400/85">
            Competitive Programming Telemetry
          </p>
          <h2 className="mt-1.5 font-display text-xl sm:text-2xl font-semibold text-white">
            Codeforces Rating Trajectory
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            12 rated contests from Oct 2026 to Dec 2026 — hover or tap a node to inspect each round.
          </p>
        </div>

        <a
          href={SITE.codeforces}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-slate-400/20 bg-[#070b14]/70 px-3 py-1.5 font-mono text-xs text-slate-300 transition-colors hover:border-sky-400/50 hover:text-white"
        >
          @{SITE.codeforcesHandle}
          <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
        </a>
      </div>

      {/* Selected contest readout bar */}
      <div className="mb-4 grid grid-cols-2 sm:grid-cols-4 gap-3 rounded-lg border border-slate-400/12 bg-[#070b14]/70 p-3.5 font-mono text-xs">
        <div className="col-span-2 sm:col-span-1">
          <span className="block text-[10px] uppercase tracking-wider text-slate-500">
            Contest
          </span>
          <span className="mt-0.5 block text-slate-100 truncate" title={active.contestName}>
            {active.shortName} · {active.date}
          </span>
        </div>
        <div>
          <span className="block text-[10px] uppercase tracking-wider text-slate-500">
            New Rating
          </span>
          <span className="mt-0.5 block text-white font-semibold tabular-nums">
            {active.newRating}
            <span
              className={`ml-1.5 text-[11px] font-medium ${
                active.delta >= 0 ? 'text-sky-400' : 'text-slate-400'
              }`}
            >
              ({active.delta >= 0 ? '+' : ''}{active.delta})
            </span>
          </span>
        </div>
        <div>
          <span className="block text-[10px] uppercase tracking-wider text-slate-500">
            Rank
          </span>
          <span className="mt-0.5 block text-slate-200 tabular-nums">
            #{active.rank.toLocaleString()}
          </span>
        </div>
        <div className="hidden sm:block">
          <span className="block text-[10px] uppercase tracking-wider text-slate-500">
            Round Title
          </span>
          <span className="mt-0.5 block text-slate-400 truncate" title={active.contestName}>
            {active.contestName.replace('Codeforces ', '')}
          </span>
        </div>
      </div>

      {/* Precision SVG Plot */}
      <div className="w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label="Codeforces rating graph across 12 contests rising from 378 to 999"
          className="w-full min-w-[420px] h-auto select-none"
        >
          <defs>
            <linearGradient id="cf-area-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.26" />
              <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Horizontal grid lines */}
          {yTicks.map((tick) => {
            const y = toY(tick);
            return (
              <g key={tick}>
                <line
                  x1={padLeft}
                  y1={y}
                  x2={width - padRight}
                  y2={y}
                  stroke="rgba(148,163,184,0.11)"
                  strokeDasharray={tick === 1000 ? '4 4' : undefined}
                />
                <text
                  x={padLeft - 10}
                  y={y + 4}
                  textAnchor="end"
                  fill="#64748b"
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {tick}
                </text>
              </g>
            );
          })}

          {/* Area under curve */}
          <path d={areaPath} fill="url(#cf-area-grad)" />

          {/* Active vertical crosshair */}
          <line
            x1={active.x}
            y1={padTop}
            x2={active.x}
            y2={padTop + plotH}
            stroke="rgba(56,189,248,0.28)"
            strokeDasharray="3 3"
          />

          {/* Main rating curve */}
          <motion.path
            d={linePath}
            fill="none"
            stroke="#38bdf8"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={100}
            strokeDasharray="100"
            initial={{ strokeDashoffset: 100, opacity: 0.45 }}
            whileInView={{ strokeDashoffset: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* Contest nodes + hit targets */}
          {points.map((p, idx) => {
            const isSelected = idx === activeIndex;
            const showLabel = idx === 0 || idx === 4 || idx === 8 || idx === points.length - 1;
            return (
              <g
                key={p.contestId}
                className="cursor-pointer outline-none"
                tabIndex={0}
                role="button"
                aria-label={`${p.contestName}: rating ${p.newRating}, rank ${p.rank}`}
                onMouseEnter={() => setActiveIndex(idx)}
                onFocus={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
              >
                <rect
                  x={p.x - 18}
                  y={padTop}
                  width={36}
                  height={plotH + 14}
                  fill="transparent"
                />
                {isSelected && (
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r={9}
                    fill="rgba(56,189,248,0.16)"
                    stroke="rgba(56,189,248,0.45)"
                    strokeWidth="1"
                  />
                )}
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={isSelected ? 4 : 3}
                  fill={isSelected ? '#38bdf8' : '#0d1322'}
                  stroke="#38bdf8"
                  strokeWidth="1.8"
                />
                {showLabel && (
                  <text
                    x={p.x}
                    y={height - 10}
                    textAnchor="middle"
                    fill={isSelected ? '#e2e8f0' : '#64748b'}
                    fontSize="10"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {p.shortName}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
