"use client";

/* ==================================================================
   PATIENT REVIEWS
   ------------------------------------------------------------------
   <Reviews />  id="reviews"

   One review at a time in the middle of a still page. The section
   holds while you scroll and each review breathes in as the last one
   fades. Entries are samples (lib/samples.ts).
   ================================================================== */

import { useRef } from "react";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { REVIEWS } from "@/lib/samples";

export default function Reviews() {
  const ref = useRef<HTMLElement | null>(null);

  useGsap(ref, (root) => {
    const items = gsap.utils.toArray<HTMLElement>("[data-quote]", root);
    const dots = gsap.utils.toArray<HTMLElement>("[data-dot]", root);
    const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: root, start: "top top", end: "bottom bottom", scrub: 0.5 } });
    items.forEach((el, i) => {
      if (i) tl.fromTo(el, { autoAlpha: 0, scale: 0.94, y: 40 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.5 }, i - 0.25).fromTo(dots[i], { scale: 0.35 }, { scale: 1, duration: 0.5 }, i - 0.25);
      if (i < items.length - 1) tl.to(el, { autoAlpha: 0, scale: 1.04, y: -40, duration: 0.4 }, i + 0.35).to(dots[i], { scale: 0.35, duration: 0.4 }, i + 0.35);
    });
    tl.to({}, { duration: 0.4 });
  });

  return (
    <section ref={ref} id="reviews" aria-labelledby="reviews-h" className="bg-surface text-center motion-safe:h-[300vh]">
      <div className="flex flex-col items-center py-section motion-safe:sticky motion-safe:top-0 motion-safe:h-svh motion-safe:justify-center motion-safe:py-20">
        <h2 id="reviews-h" className="text-[18px] font-bold text-brand">
          Kind words from the chair
        </h2>
        <ul className="wrap mt-10 grid w-full gap-16 motion-safe:gap-0">
          {REVIEWS.map((r) => (
            <li key={r.name} data-quote className="mx-auto max-w-4xl motion-safe:[grid-area:1/1] motion-safe:self-center">
              <blockquote className="text-balance f-head text-[clamp(1.7rem,4vw,3.4rem)] leading-[1.25] tracking-[-0.015em] text-brand">{r.text}</blockquote>
              <p className="mt-8 text-[17px] font-bold">{r.name}</p>
              <p className="text-[15px] text-muted">{r.about}. Sample review</p>
            </li>
          ))}
        </ul>
        <div aria-hidden="true" className="mt-12 flex gap-2 motion-reduce:hidden">
          {REVIEWS.map((r) => (
            <span key={r.name} data-dot className="size-4 rounded-full bg-accent" />
          ))}
        </div>
      </div>
    </section>
  );
}
