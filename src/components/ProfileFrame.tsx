import { useState } from 'react';
import { SITE } from '../data/portfolio';

interface ProfileFrameProps {
  className?: string;
}

/**
 * Displays /images/profile.jpg untouched (no filters or facial edits) whenever it exists.
 * Uses __HAS_PROFILE_IMAGE__ detected at build/dev time to avoid broken image icons
 * or 404 console errors when the photo has not yet been placed at public/images/profile.jpg.
 */
export function ProfileFrame({ className = '' }: ProfileFrameProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = __HAS_PROFILE_IMAGE__ && !imgFailed;

  return (
    <div className={`relative mx-auto w-full max-w-[360px] lg:max-w-[390px] ${className}`}>
      {/* Subtle geometric corner reticles */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-2.5 -left-2.5 h-5 w-5 border-t border-l border-sky-400/55"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-2.5 -right-2.5 h-5 w-5 border-t border-r border-sky-400/55"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-2.5 -left-2.5 h-5 w-5 border-b border-l border-sky-400/55"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-2.5 -right-2.5 h-5 w-5 border-b border-r border-sky-400/55"
      />

      {/* Coordinate top label */}
      <div className="mb-2.5 flex items-center justify-between font-mono text-[10px] tracking-[0.14em] uppercase text-slate-500">
        <span>fig.01 / portrait</span>
        <span>12.97° N · 77.59° E</span>
      </div>

      {/* Main 4:5 portrait frame */}
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg border border-slate-400/18 bg-[#0b1120]">
        {showImage ? (
          <img
            src={SITE.profileImagePath}
            alt="Portrait of Akshat Singh"
            width={780}
            height={975}
            loading="eager"
            decoding="async"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <div className="relative flex h-full w-full flex-col items-center justify-center p-8 math-grid-fine">
            {/* Subtle geometric vector diagram */}
            <svg
              aria-hidden="true"
              viewBox="0 0 280 350"
              className="absolute inset-0 h-full w-full opacity-40"
              fill="none"
            >
              <line x1="140" y1="24" x2="140" y2="326" stroke="#38bdf8" strokeOpacity="0.18" strokeDasharray="3 5" />
              <line x1="24" y1="175" x2="256" y2="175" stroke="#38bdf8" strokeOpacity="0.18" strokeDasharray="3 5" />
              <circle cx="140" cy="175" r="88" stroke="#3b82f6" strokeOpacity="0.32" strokeWidth="1" />
              <circle cx="140" cy="175" r="122" stroke="#94a3b8" strokeOpacity="0.14" strokeWidth="1" />
              <path
                d="M52 225 Q105 90 140 175 T228 125"
                stroke="#38bdf8"
                strokeOpacity="0.45"
                strokeWidth="1.25"
              />
              <circle cx="140" cy="175" r="3" fill="#38bdf8" />
              <circle cx="198" cy="112" r="2.5" fill="#3b82f6" />
              <circle cx="82" cy="238" r="2.5" fill="#3b82f6" />
            </svg>

            <div className="relative z-10 flex flex-col items-center text-center">
              <div className="mb-5 flex h-24 w-24 items-center justify-center rounded-full border border-sky-400/35 bg-[#0d1527]/90">
                <span className="font-display text-3xl font-semibold tracking-tight text-slate-100">
                  {SITE.initials}
                </span>
              </div>
              <p className="font-display text-lg font-medium text-slate-100">
                {SITE.name}
              </p>
              <p className="mt-1 font-mono text-[11px] text-sky-400/85">
                {SITE.codeforcesHandle}
              </p>
              <p className="mt-5 max-w-[210px] rounded border border-slate-400/15 bg-[#070b14]/80 px-3 py-1.5 font-mono text-[10px] leading-relaxed text-slate-400">
                Add photo at <span className="text-slate-200">public/images/profile.jpg</span>
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Bottom caption bar */}
      <div className="mt-2.5 flex items-center justify-between font-mono text-[10px] text-slate-500">
        <span>{SITE.institution}</span>
        <span className="text-sky-400/80">S-VYASA</span>
      </div>
    </div>
  );
}
