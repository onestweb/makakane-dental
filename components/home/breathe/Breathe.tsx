"use client";

/* ==================================================================
   03 BREATHE WITH US (the page's live part)
   ------------------------------------------------------------------
   <Breathe />  id="breathe"

   For anyone nervous before a visit: a soft rose circle in the middle
   of the pine section that slowly grows and shrinks, in for four
   seconds, hold for two, out for six, with the words changing inside
   it. Press Start and it runs; press Pause and it stops. It works on
   a phone, needs no sound, and under reduced motion it stays still
   with the instructions written out.
   Client reference: the brief's "one live thing", made from what
   patients say about this dentist (good with nervous patients).

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import { useState } from "react";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const TITLE = "Nervous? Breathe with us.";
const TEXT = "A minute of slow breathing helps before any appointment. Start the circle, breathe in as it grows, hold, and breathe out as it shrinks. Tell us you're nervous when you book, and we'll go gently.";

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Breathe() {
  const [on, setOn] = useState(false);
  const run = on ? "running" : "paused";

  return (
    <section id="breathe" aria-labelledby="breathe-h" className="bg-brand py-[clamp(5rem,11vw,9rem)] text-white">
      <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 id="breathe-h" className="text-[clamp(2.4rem,5vw,4.6rem)] leading-[1] tracking-[-0.015em]">
            {TITLE}
          </h2>
          <p className="mt-6 max-w-md text-[18px] leading-[1.7] text-white/85">{TEXT}</p>
          <button type="button" onClick={() => setOn(!on)} aria-pressed={on} className="mt-9 inline-flex min-h-12 items-center gap-3 rounded-full bg-white px-6 font-bold text-brand transition-colors hover:bg-[#f8ecec] motion-reduce:hidden">
            {on ? "Pause" : "Start breathing"}
          </button>
          <p className="mt-6 hidden text-[17px] text-white/85 motion-reduce:block">Breathe in for 4 seconds, hold for 2, and breathe out for 6. Repeat five times.</p>
        </div>

        <div className="relative mx-auto grid aspect-square w-[min(80vw,26rem)] place-items-center" aria-live="polite">
          <span aria-hidden="true" className="absolute inset-0 rounded-full bg-white/8" />
          <span aria-hidden="true" className="absolute inset-0 rounded-full bg-[#f2a7b5] motion-reduce:scale-75" style={{ animation: "breathe 12s cubic-bezier(.45,0,.55,1) infinite", animationPlayState: run, transform: "scale(0.55)" }} />
          <span className="relative grid max-w-[8.5rem] place-items-center text-center text-[clamp(1.2rem,2.2vw,1.6rem)] leading-tight text-brand [font-family:var(--font-heading-face)] sm:max-w-[10rem]">
            {!on && <span className="col-start-1 row-start-1">Ready when you are</span>}
            {on && (
              <>
                <span className="col-start-1 row-start-1" style={{ animation: "breathe-in 12s linear infinite" }}>
                  Breathe in
                </span>
                <span className="col-start-1 row-start-1 opacity-0" style={{ animation: "breathe-hold 12s linear infinite" }}>
                  Hold
                </span>
                <span className="col-start-1 row-start-1 opacity-0" style={{ animation: "breathe-out 12s linear infinite" }}>
                  Breathe out
                </span>
              </>
            )}
          </span>
        </div>
      </div>
    </section>
  );
}
