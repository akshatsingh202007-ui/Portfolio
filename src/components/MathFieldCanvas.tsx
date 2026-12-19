import { useEffect, useRef } from 'react';

interface MathFieldCanvasProps {
  className?: string;
}

/**
 * Lightweight, restrained computational background visualization:
 * a low-contrast node lattice with subtle phase-shifted harmonic curves
 * that drifts gently and reacts minimally to pointer movement.
 */
export function MathFieldCanvas({ className = '' }: MathFieldCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    const pointer = { x: 0.5, y: 0.35, targetX: 0.5, targetY: 0.35 };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      pointer.targetX = (e.clientX - rect.left) / rect.width;
      pointer.targetY = (e.clientY - rect.top) / rect.height;
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      pointer.x += (pointer.targetX - pointer.x) * 0.035;
      pointer.y += (pointer.targetY - pointer.y) * 0.035;

      const t = time * 0.00028;

      // Subtle harmonic contour curves (like eigenfunction / phase waves)
      const curves = 5;
      for (let c = 0; c < curves; c++) {
        const baseY = height * (0.28 + c * 0.12);
        const amp = 18 + c * 7;
        const freq = 0.0032 + c * 0.0006;
        const phase = t * (0.7 + c * 0.18) + c * 1.15 + (pointer.x - 0.5) * 0.6;
        const alpha = 0.038 + (c === 2 ? 0.025 : 0);

        ctx.beginPath();
        const step = 12;
        for (let x = 0; x <= width + step; x += step) {
          const envelope = Math.sin((x / Math.max(width, 1)) * Math.PI);
          const y =
            baseY +
            (Math.sin(x * freq + phase) * amp +
              Math.cos(x * freq * 0.5 - phase * 0.7) * (amp * 0.45)) *
              (0.45 + 0.55 * envelope) +
            (pointer.y - 0.5) * (c - 2) * 8;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle =
          c === 2
            ? `rgba(56, 189, 248, ${alpha * 1.35})`
            : `rgba(59, 130, 246, ${alpha})`;
        ctx.lineWidth = c === 2 ? 1.2 : 0.9;
        ctx.stroke();
      }

      // Sparse precision points along a geometric lattice near the upper right
      const cols = Math.max(6, Math.floor(width / 120));
      const rows = Math.max(4, Math.floor(height / 110));
      for (let i = 0; i <= cols; i++) {
        for (let j = 0; j <= rows; j++) {
          const gx = (i / cols) * width;
          const gy = (j / rows) * height;
          const distToPointer = Math.hypot(
            gx / Math.max(width, 1) - pointer.x,
            gy / Math.max(height, 1) - pointer.y
          );
          const focus = Math.max(0, 1 - distToPointer * 2.6);
          const pulse = 0.5 + 0.5 * Math.sin(t * 2.4 + i * 0.9 + j * 1.2);
          const r = 1 + focus * 1.15;
          const a = 0.06 + pulse * 0.05 + focus * 0.22;

          ctx.fillStyle = `rgba(56, 189, 248, ${a.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(gx, gy, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    resize();
    draw(0);

    window.addEventListener('resize', resize, { passive: true });
    if (!prefersReduced) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    />
  );
}
