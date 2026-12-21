"use client";

/* ==================================================================
   YOUR FIRST VISIT, SLOWLY (About Us page)
   ------------------------------------------------------------------
   <FirstHour />  id="first-hour"

   The first appointment in four moments, so nothing is a surprise. On
   desktop a large rose arc on the left fills as the visitor scrolls
   through the moments on the right, with the moment's name in the
   middle of the arc; on phones the name sits in a circle beside each
   one. Motion is slow on purpose.
   ================================================================== */

import { useRef } from "react";
import { gsap, useGsap } from "@/components/ui/motion/motion";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const MOMENTS = [
  { word: "Arrive", t: "You arrive", d: "Let reception know you are there. If you're nervous, tell them; it helps to say it early." },
  { word: "Talk", t: "You talk first", d: "What worries you, what happened last time, what you'd like to avoid. You can agree a stop signal." },
  { word: "Look", t: "The examination", d: "The dentist looks at your teeth and gums, and may suggest an X-ray. Ask what each step is for." },
  { word: "Decide", t: "Findings and options", d: "You hear what was found, what the options are and what they cost. You can go home and think about it." },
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
          onEnter: () => label && (label.textContent = MOMENTS[i].word),
          onEnterBack: () => label && (label.textContent = MOMENTS[i].word),
        },
      });
    });
  });

  return (
    <section ref={ref} id="first-hour" aria-labelledby="hour-h" className="bg-surface py-section">
      <div className="wrap">
        <h2 id="hour-h" className="max-w-2xl text-[clamp(2.3rem,4.6vw,4rem)] font-normal leading-[1.05]">
          Your first visit, moment by moment
        </h2>
        <div className="mt-14 grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="hidden lg:block">
            <div className="sticky top-36">
              <svg viewBox="0 0 200 110" className="w-full max-w-md" aria-hidden="true">
                <path d={`M10 100 A${R} ${R} 0 0 1 190 100`} fill="none" stroke="#ecd9d9" strokeWidth="14" strokeLinecap="round" />
                <path data-arc d={`M10 100 A${R} ${R} 0 0 1 190 100`} fill="none" stroke="var(--accent)" strokeWidth="14" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C} />
              </svg>
              <p data-min className="f-head -mt-20 text-center text-[clamp(2.4rem,4vw,3.6rem)] text-brand max-w-md">
                {MOMENTS[0].word}
              </p>
            </div>
          </div>
          <ol className="grid gap-[clamp(3rem,8vw,6rem)]">
            {MOMENTS.map((m) => (
              <li key={m.t} data-moment className="grid grid-cols-[4.5rem_1fr] gap-6 lg:grid-cols-1">
                <span className="f-head grid size-[4.5rem] place-items-center rounded-full bg-white text-[16px] text-brand lg:hidden">{m.word}</span>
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
