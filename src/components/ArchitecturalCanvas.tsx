import { useEffect, useRef } from 'react';
import type { ResolvedTheme } from '../types/portfolio';

interface ArchitecturalCanvasProps {
  caption: string;
  theme: ResolvedTheme;
}

/**
 * Interactive minimalist parametric architectural field.
 * Adapts palette seamlessly between Obsidian Dark and Swiss Gallery Light themes.
 */
export function ArchitecturalCanvas({ caption, theme }: ArchitecturalCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const themeRef = useRef<ResolvedTheme>(theme);
  themeRef.current = theme;

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = 0;

    const pointer = {
      x: 0.62,
      y: 0.45,
      targetX: 0.62,
      targetY: 0.45,
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.targetX = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      pointer.targetY = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    };

    const onPointerLeave = () => {
      pointer.targetX = 0.62;
      pointer.targetY = 0.45;
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);
    container.addEventListener('pointermove', onPointerMove, { passive: true });
    container.addEventListener('pointerleave', onPointerLeave);

    let time = 0;

    const draw = () => {
      if (!reducedMotion) {
        time += 0.0085;
      }

      const isLight = themeRef.current === 'light';
      pointer.x += (pointer.targetX - pointer.x) * 0.065;
      pointer.y += (pointer.targetY - pointer.y) * 0.065;

      const px = pointer.x * width;
      const py = pointer.y * height;

      ctx.clearRect(0, 0, width, height);

      // Subtle radial glow
      const bgGrad = ctx.createRadialGradient(px, py, 10, px, py, Math.max(width, height) * 0.72);
      if (isLight) {
        bgGrad.addColorStop(0, 'rgba(168, 97, 30, 0.14)');
        bgGrad.addColorStop(0.45, 'rgba(168, 97, 30, 0.04)');
        bgGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      } else {
        bgGrad.addColorStop(0, 'rgba(216, 155, 91, 0.13)');
        bgGrad.addColorStop(0.45, 'rgba(216, 155, 91, 0.03)');
        bgGrad.addColorStop(1, 'rgba(9, 9, 11, 0)');
      }
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Registration grid
      ctx.strokeStyle = isLight ? 'rgba(20, 19, 17, 0.06)' : 'rgba(244, 240, 232, 0.055)';
      ctx.lineWidth = 1;
      for (let i = 1; i < 6; i++) {
        const x = Math.round((width / 6) * i) + 0.5;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let j = 1; j < 5; j++) {
        const y = Math.round((height / 5) * j) + 0.5;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Parametric hairline elevation waves
      const lineCount = 15;
      const steps = 64;
      const padX = width * 0.06;
      const padY = height * 0.14;
      const spanX = width - padX * 2;
      const spanY = height - padY * 2;

      for (let l = 0; l < lineCount; l++) {
        const normL = l / (lineCount - 1);
        const baseY = padY + normL * spanY;
        const isAccent = l === 7 || l === 10;

        ctx.beginPath();
        for (let s = 0; s <= steps; s++) {
          const normS = s / steps;
          const x = padX + normS * spanX;
          const waveA = Math.sin(normS * 4.2 + time + normL * 2.6) * 12;
          const waveB = Math.cos(normS * 7.4 - time * 0.7 + normL * 1.4) * 5;

          const dx = x - px;
          const dy = baseY - py;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const influence = Math.exp(-(dist * dist) / (2 * 135 * 135));
          const warp = -influence * 34 * Math.sin(normS * Math.PI);

          const y = baseY + waveA + waveB + warp;
          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        if (isAccent) {
          ctx.strokeStyle = isLight
            ? l === 7
              ? 'rgba(168, 97, 30, 0.85)'
              : 'rgba(168, 97, 30, 0.36)'
            : l === 7
              ? 'rgba(216, 155, 91, 0.72)'
              : 'rgba(216, 155, 91, 0.32)';
          ctx.lineWidth = l === 7 ? 1.4 : 1;
        } else {
          const alpha = 0.1 + Math.sin(normL * Math.PI) * 0.16;
          ctx.strokeStyle = isLight
            ? `rgba(20, 19, 17, ${alpha.toFixed(3)})`
            : `rgba(244, 240, 232, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 0.9;
        }
        ctx.stroke();
      }

      // Concentric orbit rings
      [34, 68, 112].forEach((r, idx) => {
        ctx.beginPath();
        ctx.arc(px, py, r, 0, Math.PI * 2);
        ctx.strokeStyle = isLight
          ? idx === 0
            ? 'rgba(168, 97, 30, 0.5)'
            : idx === 1
              ? 'rgba(20, 19, 17, 0.16)'
              : 'rgba(20, 19, 17, 0.07)'
          : idx === 0
            ? 'rgba(216, 155, 91, 0.42)'
            : idx === 1
              ? 'rgba(244, 240, 232, 0.12)'
              : 'rgba(244, 240, 232, 0.05)';
        ctx.lineWidth = 1;
        ctx.setLineDash(idx === 1 ? [3, 5] : []);
        ctx.stroke();
      });
      ctx.setLineDash([]);

      // Focus reticle
      ctx.strokeStyle = isLight ? 'rgba(168, 97, 30, 0.45)' : 'rgba(216, 155, 91, 0.35)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(px - 14, py);
      ctx.lineTo(px + 14, py);
      ctx.moveTo(px, py - 14);
      ctx.lineTo(px, py + 14);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(px, py, 3.2, 0, Math.PI * 2);
      ctx.fillStyle = isLight ? '#A8611E' : '#D89B5B';
      ctx.fill();

      // Floating nodes
      const nodes = [
        { u: 0.22, v: 0.28, tag: 'SYS.01' },
        { u: 0.78, v: 0.24, tag: 'SEC.02' },
        { u: 0.34, v: 0.76, tag: 'GAME.03' },
      ];
      ctx.font = '10px "JetBrains Mono", monospace';
      nodes.forEach((n, idx) => {
        const nx = n.u * width + Math.sin(time * 0.9 + idx * 2.1) * 8;
        const ny = n.v * height + Math.cos(time * 0.8 + idx * 1.7) * 6;
        ctx.beginPath();
        ctx.arc(nx, ny, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = isLight ? 'rgba(20, 19, 17, 0.78)' : 'rgba(244, 240, 232, 0.75)';
        ctx.fill();
        ctx.fillStyle = isLight ? 'rgba(20, 19, 17, 0.5)' : 'rgba(244, 240, 232, 0.42)';
        ctx.fillText(n.tag, nx + 8, ny + 3);
      });

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      ro.disconnect();
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="group relative h-[250px] w-full touch-pan-y overflow-hidden rounded-2xl border border-[#f4f0e8]/10 bg-[#0d0d11] sm:h-[360px] lg:h-[440px]"
    >
      <canvas ref={canvasRef} className="block h-full w-full" aria-hidden="true" />

      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between border-b border-[#f4f0e8]/8 bg-[#09090b]/70 px-4 py-2.5 backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-[#d89b5b]" />
          <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#a19c93]">{caption}</span>
        </div>
        <span className="font-mono-tech text-[10px] tracking-[0.14em] text-[#65625b]">60 FPS · CANVAS</span>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-[#f4f0e8]/8 bg-[#09090b]/70 px-4 py-2.5 backdrop-blur-sm">
        <span className="font-mono-tech text-[10px] tracking-[0.14em] text-[#a19c93]">
          CERIICODE // ARCHITECTURE
        </span>
        <span className="font-mono-tech text-[10px] tracking-[0.14em] text-[#d89b5b]">
          MOVE POINTER ↗
        </span>
      </div>
    </div>
  );
}
