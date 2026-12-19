"use client";

/* ==================================================================
   04 WHY PATIENTS CHOOSE US
   ------------------------------------------------------------------
   <Why />  id="why"

   What patients say, in a word. The four things patients say about
   Dr Makakane in their Google reviews are set very large, one per
   line: each word swings in at a slight angle as it scrolls into view
   and settles straight, with a short line explaining what it means in
   the chair. These are summaries of what reviews say, not quotes.
   Client reference: kopp how-it-works "Tilted cards" (each step comes
   in at an angle and straightens up as it lands).

   TO CONFIRM: the review themes still stand, and add real quotes only
   with the reviewers' permission.

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import { useRef } from "react";
import { gsap, useGsap } from "@/components/ui/motion/motion";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const TITLE = "What patients say about her, in a word";
const WORDS = [
  { word: "Patient.", line: "Time to explain, time to listen, and never a rush." },
  { word: "Polite.", line: "Kind and respectful, from the first call to the last check." },
  { word: "Gentle with nerves.", line: "If the dentist makes you anxious, tell us. We'll go slowly." },
  { word: "Saves teeth.", line: "She works to keep your own teeth before anything is pulled." },
];

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Why() {
  const ref = useRef<HTMLElement | null>(null);

  useGsap(ref, (root) => {
    root.querySelectorAll("[data-word]").forEach((w, i) => {
      gsap.fromTo(w, { rotate: i % 2 ? 6 : -6, xPercent: i % 2 ? 12 : -12, autoAlpha: 0 }, { rotate: 0, xPercent: 0, autoAlpha: 1, ease: "power3.out", scrollTrigger: { trigger: w, start: "top 92%", end: "top 55%", scrub: 0.8 } });
    });
  });

  return (
    <section ref={ref} id="why" aria-labelledby="why-h" className="overflow-hidden py-[clamp(5rem,11vw,9rem)]">
      <div className="wrap">
        <h2 id="why-h" className="text-[18px] font-bold text-brand [font-family:var(--font-body-face)]">
          {TITLE}
        </h2>
        <ul className="mt-10 grid gap-[clamp(1.6rem,3.5vw,3rem)]">
          {WORDS.map((w, i) => (
            <li key={w.word} data-word className={`origin-center ${i % 2 ? "lg:text-right" : ""}`}>
              <p className={`text-[clamp(3rem,9vw,8.4rem)] leading-[0.95] tracking-[-0.02em] ${i % 2 ? "text-[#b25d67]" : "text-brand"}`} style={{ fontFamily: "var(--font-heading-face)" }}>
                {w.word}
              </p>
              <p className={`mt-3 max-w-md text-[18px] text-muted ${i % 2 ? "lg:ml-auto" : ""}`}>{w.line}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
