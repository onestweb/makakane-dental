"use client";

/* ==================================================================
   THE LEAST WE CAN DO, FIRST (saving-teeth page)
   ------------------------------------------------------------------
   <Ladder />  id="ladder"; each rung keeps its treatment's id so links
   like /treatments#fillings land on it.

   Patients say Dr Makakane works to save teeth, so the treatments are
   set out as a ladder: the smallest thing that can help at the top,
   pulling a tooth near the bottom, replacing it last. On desktop a
   drawn tooth stays on the left and changes as each rung reaches the
   middle of the screen: clean, filled, root-treated, crowned, lifted
   out, replaced. On phones each rung carries its own small drawing.
   Below the ladder, the everyday care that keeps you off it.

   TO CONFIRM: which treatments the practice offers (lib/content.ts).
   ================================================================== */

import { useRef, useState } from "react";
import Button from "@/components/buttons/Button";
import { gsap, ScrollTrigger, useGsap } from "@/components/ui/motion/motion";
import TreatmentFacts from "@/components/ui/treatment/TreatmentFacts";
import { EXAM_NOTE, TREATMENTS } from "@/lib/content";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const RUNGS = [
  { id: "gums", step: "Catch it early", why: "Bleeding or tender gums are worth having looked at early, even when nothing hurts." },
  { id: "fillings", step: "Fill the hole", why: "A cavity or a chip may be repaired with a filling." },
  { id: "root-canal", step: "Treat the inside", why: "When the inside of a tooth is affected, the dentist assesses whether the tooth can be restored." },
  { id: "crowns", step: "Cap and protect", why: "A cracked or heavily filled tooth may need a crown over it." },
  { id: "extractions", step: "When it can't be restored", why: "Not every tooth can be kept. The dentist explains why, and what the alternatives are." },
  { id: "dentures", step: "Fill the gap", why: "There is more than one way to replace missing teeth. Dentures are one of them." },
];
const BY_ID = Object.fromEntries(TREATMENTS.map((t) => [t.id, t]));
const EVERYDAY = ["check-up", "assessment", "cleaning", "children", "whitening"];
const TOOTH = "M30 20 C30 8 45 6 52 12 C58 6 64 6 70 12 C77 6 92 8 92 20 C94 38 88 52 84 60 L80 110 C79 118 70 118 69 110 L64 72 C62 66 58 66 56 72 L51 110 C50 118 41 118 40 110 L36 60 C32 52 28 38 30 20 Z";

/* ==================================================================
   2. THE DRAWING
   ================================================================== */
function Tooth({ state, className = "" }: { state: number; className?: string }) {
  const out = state >= 4;
  const t = "transition-[transform,opacity,stroke-dashoffset] duration-[1200ms] ease-[cubic-bezier(.33,1,.68,1)]";
  return (
    <svg viewBox="0 0 122 140" className={className} aria-hidden="true">
      <path d="M0 70 C20 62 40 74 61 66 C82 58 102 72 122 64 L122 140 L0 140 Z" fill="#f2c4c8" />
      <g className={t} style={{ transform: out ? "translateY(-34px)" : "none", opacity: state === 4 ? 0.18 : state === 5 ? 0 : 1 }}>
        <path d={TOOTH} fill="#fff" stroke="var(--brand)" strokeWidth="2.5" />
        <ellipse cx="38" cy="56" rx="7" ry="3.5" fill="#c69a6d" className={t} style={{ opacity: state === 0 ? 0.9 : 0 }} />
        <path d="M54 22 C58 16 68 17 70 24 C72 31 62 35 57 32 Z" fill="var(--accent)" className={t} style={{ opacity: state >= 1 && state < 3 ? 1 : 0 }} />
        <path d="M61 30 L47 108 M61 30 L74 108" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" className={t} style={{ strokeDasharray: 90, strokeDashoffset: state >= 2 ? 0 : 90 }} />
        <path d="M30 20 C30 8 45 6 52 12 C58 6 64 6 70 12 C77 6 92 8 92 20 C94 38 88 52 85 58 L33 58 C30 50 28 38 30 20 Z" fill="var(--brand)" className={t} style={{ opacity: state === 3 ? 0.92 : 0 }} />
      </g>
      <g className={t} style={{ opacity: state === 5 ? 1 : 0 }}>
        <rect x="22" y="58" width="78" height="22" rx="10" fill="var(--accent)" />
        <path d="M34 60 C34 30 44 16 61 16 C78 16 88 30 88 60 Z" fill="#fff" stroke="var(--brand)" strokeWidth="2.5" strokeDasharray="5 4" />
      </g>
    </svg>
  );
}

/* ==================================================================
   3. SECTION
   ================================================================== */
export default function Ladder() {
  const ref = useRef<HTMLElement | null>(null);
  const [state, setState] = useState(0);

  useGsap(ref, (root) => {
    root.querySelectorAll<HTMLElement>("[data-rung]").forEach((el, i) => {
      ScrollTrigger.create({ trigger: el, start: "top 55%", end: "bottom 55%", onToggle: (st) => st.isActive && setState(i) });
      gsap.from(el, { autoAlpha: 0.2, y: 30, duration: 1.6, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 85%", once: true } });
    });
  });

  return (
    <section ref={ref} id="ladder" aria-labelledby="ladder-h" className="py-section">
      <div className="wrap">
        <h2 id="ladder-h" className="max-w-3xl text-[clamp(2.3rem,4.6vw,4rem)] font-normal leading-[1.05]">
          From the smallest step to the largest
        </h2>
        <p className="mt-5 max-w-xl text-[18px] leading-[1.7] text-muted">The dentist assesses whether a tooth can be restored and explains the alternatives. {EXAM_NOTE}</p>

        <div className="mt-16 grid gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="hidden lg:block">
            <div className="sticky top-32 rounded-[200px_200px_40px_40px] bg-surface p-12">
              <Tooth state={state} className="mx-auto w-full max-w-xs" />
              <p className="f-head mt-6 text-center text-[26px] text-brand" aria-live="polite">
                {RUNGS[state].step}
              </p>
            </div>
          </div>
          <ol className="relative grid gap-6">
            <span aria-hidden="true" className="absolute bottom-10 left-[2.2rem] top-10 w-1 rounded-full bg-surface lg:left-[-2.6rem]" />
            {RUNGS.map((r, i) => {
              const t = BY_ID[r.id];
              if (!t) return null;
              return (
                <li key={r.id} id={r.id} data-rung className={`relative scroll-mt-32 rounded-[40px] p-7 transition-colors duration-700 sm:p-9 ${state === i ? "bg-surface" : ""}`}>
                  <span aria-hidden="true" className={`absolute left-[1.6rem] top-9 hidden size-5 rounded-full transition-colors duration-700 lg:left-[-3.05rem] lg:block ${state >= i ? "bg-accent" : "bg-surface"}`} />
                  <Tooth state={i} className="mb-5 w-24 lg:hidden" />
                  <p className="text-[16px] font-semibold text-accent-hover">{r.step}</p>
                  <h3 className="f-head mt-1 text-[clamp(1.8rem,3vw,2.5rem)] font-normal leading-[1.1]">{t.name}</h3>
                  <p className="mt-3 max-w-lg text-[18px] leading-[1.7]">{r.why}</p>
                  <p className="mt-3 max-w-lg text-[17px] leading-[1.7] text-muted">{t.long}</p>
                  <TreatmentFacts t={t} className="mt-6" />
                </li>
              );
            })}
          </ol>
        </div>

        <div className="mt-[clamp(5rem,10vw,8rem)] rounded-[40px] bg-header-background p-8 text-white sm:p-14">
          <h3 className="f-head text-[clamp(1.8rem,3vw,2.6rem)] font-normal">Everyday care</h3>
          <ul className="mt-8 grid gap-10 md:grid-cols-2">
            {EVERYDAY.map((id) => {
              const t = BY_ID[id];
              if (!t) return null;
              return (
                <li key={id} id={id} className="scroll-mt-32">
                  <p className="f-head text-[22px]">{t.name}</p>
                  <p className="mt-1.5 text-[17px] text-white/80">{t.long}</p>
                  <TreatmentFacts t={t} tone="dark" className="mt-5" />
                </li>
              );
            })}
          </ul>
          <div className="mt-10">
            <Button href="/#book" variant="solid">
              Request a check-up
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
