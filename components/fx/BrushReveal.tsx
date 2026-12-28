"use client";

/* ==================================================================
   BRUSH REVEAL (after Framer "Hero Image Reveal", brush mode)
   ------------------------------------------------------------------
   <BrushReveal src alt pos className cover="#eaf2fa" />

   A photo hidden under a soft light blue film. Moving a mouse over it
   brushes the film away in round strokes, like brushing a tooth
   clean; once most of it is gone the rest melts away. On touch
   screens, or for anyone who would rather not, the "Brush it clean"
   button sweeps a brush across it on its own. The photo is in the
   page for screen readers from the start; with reduced motion the
   film is not drawn at all.
   ================================================================== */

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Props = { src: string; alt: string; pos?: string; className?: string; cover?: string; dots?: string };

export default function BrushReveal({ src, alt, pos = "50% 50%", className = "", cover = "#eaf2fa", dots = "#4aa3dd" }: Props) {
  const cv = useRef<HTMLCanvasElement | null>(null);
  const [done, setDone] = useState(false);
  const [film, setFilm] = useState(true);
  const api = useRef<{ auto: () => void } | null>(null);

  useEffect(() => {
    const c = cv.current;
    if (!c) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setFilm(false); setDone(true); return; }
    const ctx = c.getContext("2d")!;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0, h = 0, last: { x: number; y: number } | null = null, finished = false;
    const grid = new Set<number>();
    const G = 14;

    const paint = () => {
      const r = c.getBoundingClientRect();
      w = r.width; h = r.height; c.width = w * dpr; c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = cover; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = dots; ctx.globalAlpha = 0.35;
      for (let y = 8; y < h; y += 16) for (let x = (y / 16) % 2 ? 8 : 16; x < w; x += 16) { ctx.beginPath(); ctx.arc(x, y, 1.6, 0, 7); ctx.fill(); }
      ctx.globalAlpha = 1;
      grid.clear();
    };

    const scrub = (x: number, y: number) => {
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineCap = "round"; ctx.lineWidth = Math.max(46, w * 0.14);
      ctx.beginPath(); ctx.moveTo(last?.x ?? x, last?.y ?? y); ctx.lineTo(x, y); ctx.stroke();
      last = { x, y };
      const rad = ctx.lineWidth / 2;
      for (let gy = 0; gy < G; gy++) for (let gx = 0; gx < G; gx++) {
        const cx = (gx + 0.5) * (w / G), cy = (gy + 0.5) * (h / G);
        if (Math.hypot(cx - x, cy - y) < rad) grid.add(gy * G + gx);
      }
      if (!finished && grid.size > G * G * 0.55) { finished = true; setDone(true); }
    };

    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch" || finished) return;
      const r = c.getBoundingClientRect();
      scrub(e.clientX - r.left, e.clientY - r.top);
    };
    const out = () => (last = null);

    api.current = {
      auto: () => {
        last = null; let t = 0;
        const step = () => {
          if (finished) return;
          t += 0.022;
          const x = w * (0.1 + 0.8 * (0.5 + 0.5 * Math.sin(t * 9)));
          const y = h * Math.min(1, t * 1.1);
          scrub(x, y);
          if (t < 1) requestAnimationFrame(step); else { finished = true; setDone(true); }
        };
        requestAnimationFrame(step);
      },
    };

    paint();
    c.addEventListener("pointermove", move);
    c.addEventListener("pointerleave", out);
    window.addEventListener("resize", paint);
    return () => { c.removeEventListener("pointermove", move); c.removeEventListener("pointerleave", out); window.removeEventListener("resize", paint); };
  }, [cover, dots]);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image src={src} alt={alt} fill sizes="(min-width:1024px) 30vw, 90vw" className="object-cover" style={{ objectPosition: pos }} />
      {film && <canvas ref={cv} aria-hidden className={`absolute inset-0 size-full cursor-crosshair transition-opacity duration-1000 ${done ? "pointer-events-none opacity-0" : ""}`} />}
      {film && (
        <button type="button" onClick={() => api.current?.auto()} className={`absolute bottom-6 left-1/2 min-h-11 -translate-x-1/2 rounded-full bg-brand px-5 text-[15px] font-semibold text-white transition-opacity duration-500 ${done ? "pointer-events-none opacity-0" : ""}`}>
          Brush it clean
        </button>
      )}
    </div>
  );
}
