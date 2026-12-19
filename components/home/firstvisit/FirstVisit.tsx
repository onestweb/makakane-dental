"use client";

/* ==================================================================
   06 YOUR FIRST VISIT, GENTLY
   ------------------------------------------------------------------
   <FirstVisit />  id="first-visit"

   The timeline (after Framer "Modern Timeline"). The four steps of a
   first visit stand side by side as tall arched slats of photo; the
   open one widens to show its step, what happens and the promise that
   goes with it, while the others stay narrow with their titles turned
   on the side. A rail of four stops runs underneath; its pink bead
   slides to the open step. Tap a slat or a stop, or use the arrow
   keys. It turns to the next step on its own every seven seconds
   until someone chooses. On phones the slats become a column.

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Button from "@/components/buttons/Button";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { VISIT_STEPS } from "@/lib/content";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const TITLE = "Your first visit, gently";
const CALM = [
  "Say you're nervous when you book. We'll give you a longer appointment.",
  "Nothing starts until you've said what worries you.",
  "We show you, and tell you before anything is touched.",
  "Raise your hand any time and we stop. You're in charge.",
];
const PICS = [
  { src: "/photos/waiting.jpg", alt: "A patient waiting calmly in the chair", pos: "50% 40%" },
  { src: "/photos/gentle-exam.jpg", alt: "The dentist talking with a patient before starting", pos: "50% 40%" },
  { src: "/photos/mirror-check.jpg", alt: "A patient looking at her teeth in a hand mirror", pos: "60% 40%" },
  { src: "/photos/two-dentists.jpg", alt: "Two dentists working gently together", pos: "50% 30%" },
];

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function FirstVisit() {
  const ref = useRef<HTMLElement | null>(null);
  const [on, setOn] = useState(0);
  const [auto, setAuto] = useState(true);
  const n = VISIT_STEPS.length;

  useGsap(ref, (root) => {
    gsap.from(root.querySelectorAll("[data-slat]"), { yPercent: 25, autoAlpha: 0, duration: 1.3, stagger: 0.1, ease: "expo.out", scrollTrigger: { trigger: root, start: "top 70%", once: true } });
  });

  useEffect(() => {
    if (!auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setOn((v) => (v + 1) % n), 7000);
    return () => clearInterval(t);
  }, [auto, n]);

  const pick = (i: number) => { setAuto(false); setOn((i + n) % n); };

  return (
    <section ref={ref} id="first-visit" aria-labelledby="visit-h" className="py-section">
      <div className="wrap">
        <h2 id="visit-h" className="text-center text-[clamp(2.6rem,6vw,5.4rem)] leading-[1] tracking-[-0.015em] text-brand">{TITLE}</h2>

        <ol className="mt-14 flex flex-col gap-3 md:h-[34rem] md:flex-row" onKeyDown={(e) => { if (e.key === "ArrowRight") pick(on + 1); if (e.key === "ArrowLeft") pick(on - 1); }}>
          {VISIT_STEPS.map((s, i) => {
            const open = on === i;
            return (
              <li key={s.title} data-slat className={`relative overflow-hidden rounded-[999px_999px_40px_40px] transition-[flex-grow] duration-[900ms] ease-site max-md:rounded-[40px] ${open ? "md:flex-[4]" : "md:flex-1"}`}>
                <button type="button" onClick={() => pick(i)} aria-expanded={open} className="relative block size-full min-h-24 text-left text-white max-md:min-h-0">
                  <Image src={PICS[i].src} alt={PICS[i].alt} fill sizes="(min-width:768px) 50vw, 100vw" className={`object-cover transition-transform duration-[1200ms] ease-site ${open ? "scale-100" : "scale-125"}`} style={{ objectPosition: PICS[i].pos }} />
                  <span className={`absolute inset-0 transition-colors duration-700 ${open ? "bg-[rgba(31,77,69,.45)]" : "bg-[rgba(31,77,69,.7)]"}`} />
                  <span className={`absolute bottom-6 left-1/2 hidden -translate-x-1/2 whitespace-nowrap text-[20px] [writing-mode:vertical-rl] rotate-180 transition-opacity duration-500 md:block ${open ? "opacity-0" : "opacity-100"}`} style={{ fontFamily: "var(--font-heading-face)" }}>
                    {s.title}
                  </span>
                  <span className={`relative flex size-full flex-col justify-end p-7 transition-opacity duration-700 sm:p-10 ${open ? "opacity-100 delay-300" : "max-md:opacity-100 md:opacity-0"}`}>
                    <span className="block text-[clamp(1.8rem,3vw,2.8rem)] leading-[1.05]" style={{ fontFamily: "var(--font-heading-face)" }}>{s.title}</span>
                    <span className={`mt-3 max-w-md text-[17px] leading-[1.6] text-white/90 ${open ? "" : "max-md:hidden"}`}>{s.text}</span>
                    <span className={`mt-4 max-w-md text-[16px] font-bold text-[#f2a7b5] ${open ? "" : "max-md:hidden"}`}>{CALM[i]}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        {/* the rail */}
        <div className="relative mx-auto mt-8 hidden max-w-3xl md:block" aria-hidden>
          <div className="h-1 rounded-full bg-surface" />
          <span className="absolute top-1/2 size-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent transition-[left] duration-[900ms] ease-site" style={{ left: `${(on / (n - 1)) * 100}%` }} />
          <div className="absolute inset-0 flex justify-between">
            {VISIT_STEPS.map((s, i) => (
              <button key={s.title} type="button" tabIndex={-1} onClick={() => pick(i)} className="-mt-4 size-9 rounded-full" />
            ))}
          </div>
        </div>

        <div className="mt-14 text-center">
          <Button href="/book" size="lg">Book when you're ready</Button>
        </div>
      </div>
    </section>
  );
}
