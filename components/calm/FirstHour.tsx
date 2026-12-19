"use client";

/* ==================================================================
   YOUR FIRST VISIT, SLOWLY (calm page)
   ------------------------------------------------------------------
   <FirstHour />  id="first-hour"

   The first appointment told as a clock, so nothing is a surprise. On
   desktop a large rose arc on the left fills as the visitor scrolls
   through four moments on the right, with the minute shown in the
   middle of the arc ("10 min"); on phones the arc sits small beside
   each moment. Motion is slow on purpose.

   TO CONFIRM: the timings are typical for a first consultation.
   ================================================================== */

import { useRef } from "react";
import { gsap, useGsap } from "@/components/ui/motion/motion";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const MOMENTS = [
  { min: 0, t: "You arrive", d: "Reception greets you, and there's no rush. Tell them if you're nervous; it helps." },
  { min: 10, t: "You talk, we listen", d: "What worries you, what happened last time, what you'd like to avoid. You agree a stop signal." },
  { min: 20, t: "A gentle look", d: "Only if you're ready. A mirror and a light, nothing sharp, with every step said first." },
  { min: 35, t: "A plan you understand", d: "What we found, your options and their costs. Nothing is done today unless you want it." },
];
const R = 90;
const C = Math.PI * R;

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function FirstHour() {
  const ref = useRef<HTMLElement | null>(null);
  useGsap(ref, (root) => {
    const arc = root.querySelector<SVGPathElement>("[data-arc]");
    const label = root.querySelector<HTMLElement>("[data-min]");
    root.querySelectorAll<HTMLElement>("[data-moment]").forEach((m, i) => {
      gsap.from(m, { autoAlpha: 0.15, duration: 1.4, ease: "power2.out", scrollTrigger: { trigger: m, start: "top 70%", end: "top 40%", scrub: 1.2 } });
      gsap.to(arc, {
        strokeDashoffset: C - (C * (i + 1)) / MOMENTS.length,
        ease: "none",
        scrollTrigger: {
          trigger: m,
          start: "top 60%",
          end: "top 30%",
          scrub: 1.5,
          onEnter: () => label && (label.textContent = `${MOMENTS[i].min} min`),
          onEnterBack: () => label && (label.textContent = `${MOMENTS[i].min} min`),
        },
      });
    });
  });

  return (
    <section ref={ref} id="first-hour" aria-labelledby="hour-h" className="bg-surface py-[clamp(5rem,11vw,9rem)]">
      <div className="wrap">
        <h2 id="hour-h" className="max-w-2xl text-[clamp(2.3rem,4.6vw,4rem)] font-normal leading-[1.05]">
          Your first visit, minute by minute
        </h2>
        <div className="mt-14 grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="hidden lg:block">
            <div className="sticky top-36">
              <svg viewBox="0 0 200 110" className="w-full max-w-md" aria-hidden="true">
                <path d={`M10 100 A${R} ${R} 0 0 1 190 100`} fill="none" stroke="#ecd9d9" strokeWidth="14" strokeLinecap="round" />
                <path data-arc d={`M10 100 A${R} ${R} 0 0 1 190 100`} fill="none" stroke="var(--accent)" strokeWidth="14" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C} />
              </svg>
              <p data-min className="f-head -mt-20 text-center text-[clamp(2.4rem,4vw,3.6rem)] text-brand max-w-md tnum">
                0 min
              </p>
            </div>
          </div>
          <ol className="grid gap-[clamp(3rem,8vw,6rem)]">
            {MOMENTS.map((m) => (
              <li key={m.t} data-moment className="grid grid-cols-[4.5rem_1fr] gap-6 lg:grid-cols-1">
                <span className="f-head grid size-[4.5rem] place-items-center rounded-full bg-white text-[18px] text-brand lg:hidden tnum">{m.min}&rsquo;</span>
                <div>
                  <h3 className="f-head text-[clamp(1.8rem,3vw,2.6rem)] font-normal leading-[1.1]">{m.t}</h3>
                  <p className="mt-3 max-w-lg text-[18px] leading-[1.7]">{m.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
