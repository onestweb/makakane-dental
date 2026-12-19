"use client";

/* ==================================================================
   SOFT ANSWERS (calm, saving-teeth and book pages)
   ------------------------------------------------------------------
   <SoftAnswers id="..." title="..." items={[{ q, a }]} />

   Questions as rose pills in a loose, wrapping cloud, sized to their
   words. Choosing one opens its answer below the cloud in a pine arch,
   fading in slowly; the chosen pill turns pine. Calm, readable, no
   accordion chevrons.
   ================================================================== */

import { useState } from "react";
import Reveal from "@/components/ui/reveal/Reveal";

type Props = { id: string; title: string; items: { q: string; a: string }[] };

export default function SoftAnswers({ id, title, items }: Props) {
  const [i, setI] = useState(0);
  return (
    <Reveal id={id} labelledBy={`${id}-h`} className="py-[clamp(5rem,11vw,9rem)]">
      <div className="wrap">
        <h2 id={`${id}-h`} className="max-w-2xl text-[clamp(2.3rem,4.6vw,4rem)] font-normal leading-[1.05]">
          {title}
        </h2>
        <ul data-up className="mt-10 flex flex-wrap gap-3" role="tablist" aria-label={title}>
          {items.map((x, n) => (
            <li key={x.q} role="presentation">
              <button type="button" role="tab" aria-selected={n === i} aria-controls={`${id}-a`} onClick={() => setI(n)} className={`min-h-12 rounded-control px-6 py-3 text-left text-[17px] transition-colors duration-700 ${n === i ? "bg-brand text-white" : "bg-surface hover:bg-surface-hover"}`}>
                {x.q}
              </button>
            </li>
          ))}
        </ul>
        <div id={`${id}-a`} role="tabpanel" aria-live="polite" className="mt-8 rounded-t-[200px] bg-header-background px-8 pb-12 pt-20 text-center text-white sm:px-16 sm:pt-24">
          <p key={i} className="f-head mx-auto max-w-2xl text-[clamp(1.5rem,2.6vw,2.2rem)] leading-[1.35] [animation:ask-in_1.2s_var(--motion-ease)]">
            {items[i].a}
          </p>
        </div>
      </div>
    </Reveal>
  );
}
