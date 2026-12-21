"use client";

/* ==================================================================
   BEFORE AND AFTER
   ------------------------------------------------------------------
   <BeforeAfter />  id="before-after"

   An arch rises over the before picture and the after picture comes up
   inside it. Scroll or slide to open it. Drawn illustrations, not
   patients (lib/samples.ts).
   ================================================================== */

import { useState } from "react";
import Compare from "@/components/ui/compare/Compare";
import { CASES } from "@/lib/samples";

export default function BeforeAfter({ start = 0 }: { start?: number }) {
  const [on, setOn] = useState(start);

  return (
    <section id="before-after" aria-labelledby="ba-h" className="py-section text-center">
      <div className="wrap">
        <h2 id="ba-h" className="text-[clamp(2.6rem,6vw,5.4rem)] leading-[1] tracking-[-0.02em] text-brand">
          Before and after
        </h2>
        <ul className="mt-9 flex flex-wrap justify-center gap-2">
          {CASES.map((c, i) => (
            <li key={c.id}>
              <button type="button" aria-pressed={i === on} onClick={() => setOn(i)} className={`min-h-12 rounded-full px-6 text-[17px] font-bold transition-colors duration-300 ${i === on ? "bg-brand text-white" : "bg-surface text-brand hover:bg-surface-hover"}`}>
                {c.name}
              </button>
            </li>
          ))}
        </ul>
        <Compare key={CASES[on].id} item={CASES[on]} reveal="arch" rest={48} tag="!hidden" className="mx-auto mt-10 aspect-[4/3] max-w-5xl rounded-[999px_999px_40px_40px] sm:aspect-[13/7]" />
        <p className="mx-auto mt-8 max-w-xl text-[18px] leading-[1.6]">{CASES[on].text} Slide across the picture and the arch opens on the after.</p>
        <p className="mt-2 text-[14px] text-muted">Sample illustration, not a patient.</p>
      </div>
    </section>
  );
}
