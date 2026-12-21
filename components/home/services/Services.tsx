"use client";

/* ==================================================================
   05 CARE AND SERVICES
   ------------------------------------------------------------------
   <Services />  id="services"

   An arc of arches. On every screen size the section pins and your scroll
   carries a row of arch-shaped photos sideways along a gentle curve:
   each one dips and leans as it travels, straightening as it passes
   the middle, like a slow wave. Each arch carries its treatment and
   links to it. Under reduced motion it is a row you swipe, arches
   upright.
   Client reference: kopp portfolio "Arc scroll" (cards follow a curved
   path, slightly rotating as you scroll horizontally).

   Hover grow (after Framer "Hover-Grow Carousel"): the card under the
   pointer (or, while scrolling, the one passing the middle, so phones
   get it too) grows a little taller than its neighbours, and the whole
   section behind takes on that photo's colours, softly blurred.

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { TREATMENTS } from "@/lib/content";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const TITLE = "Treatments, explained";
const TEXT = "Everyday dentistry, starting with a conversation and an examination.";
const ROW = [
  { id: "check-up", src: "/photos/mirror-check.jpg", pos: "60% 40%" },
  { id: "cleaning", src: "/photos/cleaning.jpg", pos: "40% 40%" },
  { id: "fillings", src: "/photos/curing.jpg", pos: "45% 40%" },
  { id: "root-canal", src: "/photos/two-dentists.jpg", pos: "50% 30%" },
  { id: "extractions", src: "/photos/open-wide.jpg", pos: "50% 50%" },
  { id: "dentures", src: "/photos/gentle-exam.jpg", pos: "50% 40%" },
  { id: "children", src: "/photos/waiting.jpg", pos: "50% 40%" },
];
// Every size (phones, tablets, desktops); reduced motion never reaches here (useGsap)
const ALL = "(min-width: 1px)";

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Services() {
  const ref = useRef<HTMLElement | null>(null);
  const [on, setOn] = useState(0);
  const items = ROW.map((r) => ({ ...r, t: TREATMENTS.find((t) => t.id === r.id)! })).filter((r) => r.t);

  useGsap(ref, (root) => {
    const mm = gsap.matchMedia();
    mm.add(ALL, () => {
      const track = root.querySelector<HTMLElement>("[data-track]")!;
      const cards = gsap.utils.toArray<HTMLElement>("[data-card]", root);
      const dist = () => track.scrollWidth - innerWidth;
      // bend every card onto the arc according to where it is on screen
      // the dip scales with the screen, so a phone's arc has the same shape as a desktop's
      let last = -1;
      const bend = () => {
        const mid = innerWidth / 2;
        const dip = Math.min(90, innerWidth * 0.07);
        let near = 0;
        let best = Infinity;
        cards.forEach((c, i) => {
          const r = c.getBoundingClientRect();
          const dx = (r.left + r.width / 2 - mid) / mid; // -1 .. 1
          gsap.set(c, { y: dx * dx * dip, rotate: dx * 9 });
          if (Math.abs(dx) < best) { best = Math.abs(dx); near = i; }
        });
        // the card passing the middle takes the room's colour
        if (near !== last) { last = near; setOn(near); }
      };
      gsap.to(track, { x: () => -dist(), ease: "none", onUpdate: bend, scrollTrigger: { trigger: root.querySelector("[data-stage]"), start: "top top", end: () => `+=${dist()}`, pin: true, scrub: 0.8, invalidateOnRefresh: true, onRefresh: bend } });
      bend();
    });
    return () => mm.revert();
  });

  return (
    <section ref={ref} id="services" aria-labelledby="services-h" className="relative overflow-hidden bg-surface">
      {/* The room takes on the colour of the card in hand */}
      <div aria-hidden className="absolute inset-0">
        {items.map(({ id, src }, i) => (
          <Image key={id} src={src} alt="" fill sizes="40vw" className={`scale-125 object-cover blur-3xl transition-opacity duration-1000 ease-site ${on === i ? "opacity-60" : "opacity-0"}`} />
        ))}
        <div className="absolute inset-0 bg-[rgba(248,236,236,.55)]" />
      </div>
      <div data-stage className="relative flex flex-col justify-center gap-8 py-section motion-safe:h-svh motion-safe:py-0 motion-safe:pt-16 sm:gap-12 lg:motion-safe:pt-0">
        <div className="wrap flex flex-wrap items-end justify-between gap-4">
          <h2 id="services-h" className="text-[clamp(2.6rem,6vw,5.4rem)] leading-[0.98] tracking-[-0.015em] text-brand">
            {TITLE}
          </h2>
          <p className="max-w-sm text-[18px] text-muted">{TEXT}</p>
        </div>
        <ul data-track className="flex snap-x snap-mandatory gap-6 overflow-x-auto px-[var(--gutter)] pb-24 motion-safe:w-max motion-safe:snap-none motion-safe:overflow-visible motion-safe:pb-16 lg:motion-safe:pb-28">
          {items.map(({ id, t, src, pos }) => (
            <li key={id} data-card className="w-[70vw] shrink-0 snap-center sm:w-[40vw] motion-safe:w-[min(58vw,32svh)] sm:motion-safe:w-[min(36vw,34svh)] lg:w-[min(22vw,20rem)] lg:motion-safe:w-[min(22vw,20rem,34svh)]">
              <Link href={`/treatments#${id}`} onMouseEnter={() => setOn(items.findIndex((x) => x.id === id))} onFocus={() => setOn(items.findIndex((x) => x.id === id))} className="group block text-center">
                <span className={`relative block aspect-[3/4] origin-bottom overflow-hidden rounded-[999px_999px_32px_32px] transition-transform duration-700 ease-site ${items[on]?.id === id ? "motion-safe:scale-[1.08] lg:motion-safe:scale-[1.12]" : "motion-safe:scale-95"}`}>
                  <Image src={src} alt="" fill sizes="(min-width:1024px) 22vw, 70vw" className="object-cover transition-transform duration-1000 ease-site group-hover:scale-105" style={{ objectPosition: pos }} />
                </span>
                <span className="mt-5 block text-[clamp(1.4rem,2vw,1.8rem)] leading-[1.05] text-brand [font-family:var(--font-heading-face)]">{t.name}</span>
                <span className="mx-auto mt-2 block max-w-[16rem] text-[16px] text-muted">{t.short}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
