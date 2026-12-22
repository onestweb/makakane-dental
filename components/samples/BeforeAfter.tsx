"use client";

/* ==================================================================
   BEFORE AND AFTER
   ------------------------------------------------------------------
   <BeforeAfter />  id="before-after"

   One wide arch in the middle of the page. Drag the divider to compare. Real cases from
   published dental articles, not patients of this practice
   (lib/samples.ts).
   ================================================================== */

import { useState } from "react";
import Compare from "@/components/ui/compare/Compare";
import Credit from "@/components/ui/compare/Credit";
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
        <Compare key={CASES[on].id} item={CASES[on]} tag="bottom-4 sm:bottom-6" className="mx-auto mt-10 aspect-[4/3] max-w-5xl rounded-[50%_50%_40px_40px/38%_38%_40px_40px] sm:aspect-[13/7]" />
        <p className="mx-auto mt-8 max-w-xl text-[18px] leading-[1.6]">{CASES[on].text}</p>
        <Credit item={CASES[on]} className="mt-2 text-muted" />
      </div>
    </section>
  );
}
