"use client";

/* ==================================================================
   07 YOUR FIRST VISIT
   ------------------------------------------------------------------
   <FirstVisit />  id="first-visit"

   What to expect, for nervous patients. The four steps are written as
   reassurances and laid out as a gentle zigzag of soft text, each marked
   with a small rose dot, that floats in from slightly tilted and settle level as you reach them.
   Each step pairs the usual step with what we do to keep you calm.
   Client reference: kopp how-it-works "Tilted cards" (each step comes
   in at an angle and straightens up as it lands), softened.

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import { useRef } from "react";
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

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function FirstVisit() {
  const ref = useRef<HTMLElement | null>(null);

  useGsap(ref, (root) => {
    root.querySelectorAll("[data-step]").forEach((s, i) => {
      gsap.fromTo(s, { rotate: i % 2 ? 5 : -5, y: 60, autoAlpha: 0 }, { rotate: 0, y: 0, autoAlpha: 1, duration: 1.3, ease: "power3.out", scrollTrigger: { trigger: s, start: "top 88%", once: true } });
    });
  });

  return (
    <section ref={ref} id="first-visit" aria-labelledby="visit-h" className="py-[clamp(5rem,11vw,9rem)]">
      <div className="wrap">
        <h2 id="visit-h" className="text-center text-[clamp(2.6rem,6vw,5.4rem)] leading-[1] tracking-[-0.015em] text-brand">
          {TITLE}
        </h2>
        <ol className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-2 md:gap-x-10 md:gap-y-0">
          {VISIT_STEPS.map((s, i) => (
            <li key={s.title} data-step className={`relative pl-10 ${i % 2 ? "md:mt-24" : ""}`}>
              <span aria-hidden="true" className="absolute left-0 top-2 size-5 rounded-full bg-[#f2a7b5]" />
              <h3 className="text-[clamp(1.8rem,3vw,2.6rem)] leading-[1.05] text-brand">{s.title}</h3>
              <p className="mt-3 text-[17px] leading-[1.6]">{s.text}</p>
              <p className="mt-4 text-[16px] font-bold text-[#b25d67]">{CALM[i]}</p>
            </li>
          ))}
        </ol>
        <div className="mt-14 text-center">
          <Button href="/contact" size="lg">
            Book when you're ready
          </Button>
        </div>
      </div>
    </section>
  );
}
