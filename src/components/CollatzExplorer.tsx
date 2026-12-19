import { useMemo, useState } from 'react';

const PRESETS = [27, 69, 253, 999, 9946];

function computeCollatz(seed: number): number[] {
  const seq = [seed];
  let n = seed;
  let guard = 0;
  while (n !== 1 && guard < 400) {
    n = n % 2 === 0 ? n / 2 : 3 * n + 1;
    seq.push(n);
    guard += 1;
  }
  return seq;
}

/**
 * Interactive Collatz (3n + 1) trajectory explorer —
 * a minimal computational signature echoing "Just a guy who plays with no's."
 */
export function CollatzExplorer() {
  const [inputValue, setInputValue] = useState('27');
  const [seed, setSeed] = useState(27);

  const sequence = useMemo(() => computeCollatz(seed), [seed]);
  const peak = useMemo(() => Math.max(...sequence), [sequence]);
  const steps = sequence.length - 1;

  const width = 560;
  const height = 136;
  const padX = 16;
  const padY = 16;

  const maxLog = Math.max(Math.log10(peak + 1), 1);
  const pathData = useMemo(() => {
    if (sequence.length <= 1) return '';
    return sequence
      .map((val, idx) => {
        const x = padX + (idx / (sequence.length - 1)) * (width - padX * 2);
        const y =
          height - padY - (Math.log10(val + 1) / maxLog) * (height - padY * 2);
        return `${idx === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
      })
      .join(' ');
  }, [sequence, maxLog]);

  const applyValue = (raw: string) => {
    setInputValue(raw);
    const parsed = Number.parseInt(raw, 10);
    if (!Number.isNaN(parsed) && parsed >= 1 && parsed <= 99999) {
      setSeed(parsed);
    }
  };

  return (
    <div className="surface-card rounded-xl p-5 sm:p-7">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-5">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-sky-400/85">
            Interactive Note · Collatz Conjecture
          </p>
          <h2 className="mt-1.5 font-display text-lg sm:text-xl font-semibold text-white">
            Play With a Number
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-slate-400">
            <span className="font-mono text-slate-300">n → n/2</span> (even) or{' '}
            <span className="font-mono text-slate-300">3n + 1</span> (odd), plotted on a log₁₀ scale until reaching 1.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <label htmlFor="collatz-input" className="sr-only">
            Enter a positive integer between 1 and 99999
          </label>
          <input
            id="collatz-input"
            type="number"
            min={1}
            max={99999}
            value={inputValue}
            onChange={(e) => applyValue(e.target.value)}
            className="w-24 rounded-md border border-slate-400/22 bg-[#070b14] px-3 py-1.5 font-mono text-xs text-white focus:border-sky-400 focus:outline-none tabular-nums"
          />
          {PRESETS.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => applyValue(String(preset))}
              className={`rounded-md border px-2.5 py-1.5 font-mono text-[11px] transition-colors tabular-nums ${
                seed === preset
                  ? 'border-sky-400/60 bg-blue-500/15 text-sky-300'
                  : 'border-slate-400/15 bg-[#070b14]/60 text-slate-400 hover:border-slate-400/35 hover:text-slate-100'
              }`}
            >
              {preset}
            </button>
          ))}
        </div>
      </div>

      {/* Trajectory SVG */}
      <div className="rounded-lg border border-slate-400/12 bg-[#070b14]/80 p-3">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label={`Collatz trajectory for ${seed} taking ${steps} steps with peak value ${peak}`}
          className="w-full h-auto"
        >
          <line
            x1={padX}
            y1={height - padY}
            x2={width - padX}
            y2={height - padY}
            stroke="rgba(148,163,184,0.12)"
          />
          <line
            x1={padX}
            y1={padY}
            x2={width - padX}
            y2={padY}
            stroke="rgba(148,163,184,0.08)"
            strokeDasharray="3 4"
          />
          {pathData && (
            <path
              d={pathData}
              fill="none"
              stroke="#3b82f6"
              strokeWidth="1.75"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          )}
          <circle cx={padX} cy={height - padY - (Math.log10(seed + 1) / maxLog) * (height - padY * 2)} r="3" fill="#38bdf8" />
          <circle cx={width - padX} cy={height - padY - (Math.log10(sequence[sequence.length - 1] + 1) / maxLog) * (height - padY * 2)} r="3" fill="#38bdf8" />
        </svg>

        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-400/10 pt-2.5 font-mono text-[11px] text-slate-400 tabular-nums">
          <span>
            Seed: <strong className="text-slate-100">{seed.toLocaleString()}</strong>
          </span>
          <span>
            Stopping time: <strong className="text-sky-400">{steps} steps</strong>
          </span>
          <span>
            Peak value: <strong className="text-slate-100">{peak.toLocaleString()}</strong>
          </span>
        </div>
      </div>
    </div>
  );
}
