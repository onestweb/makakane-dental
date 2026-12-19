"use client";

/* ==================================================================
   05 CARE AND SERVICES
   ------------------------------------------------------------------
   <Services />  id="services"

   An arc of arches. On wide screens the section pins and your scroll
   carries a row of arch-shaped photos sideways along a gentle curve:
   each one dips and leans as it travels, straightening as it passes
   the middle, like a slow wave. Each arch carries its treatment and
   links to it. On phones it is a row you swipe, arches upright.
   Client reference: kopp portfolio "Arc scroll" (cards follow a curved
   path, slightly rotating as you scroll horizontally).

   Hover grow (after Framer "Hover-Grow Carousel"): the card under the
   pointer grows a little taller than its neighbours, and the whole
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
const TITLE = "Care at your pace";
const TEXT = "Everyday dentistry for the whole family, always explained first.";
const ROW = [
  { id: "check-up", src: "/photos/mirror-check.jpg", pos: "60% 40%" },
  { id: "cleaning", src: "/photos/cleaning.jpg", pos: "40% 40%" },
  { id: "fillings", src: "/photos/curing.jpg", pos: "45% 40%" },
  { id: "root-canal", src: "/photos/two-dentists.jpg", pos: "50% 30%" },
  { id: "extractions", src: "/photos/open-wide.jpg", pos: "50% 50%" },
  { id: "dentures", src: "/photos/gentle-exam.jpg", pos: "50% 40%" },
  { id: "children", src: "/photos/waiting.jpg", pos: "50% 40%" },
];
const DESKTOP = "(min-width: 1024px) and (min-height: 680px)";

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Services() {
  const ref = useRef<HTMLElement | null>(null);
  const [on, setOn] = useState(0);
  const items = ROW.map((r) => ({ ...r, t: TREATMENTS.find((t) => t.id === r.id)! })).filter((r) => r.t);

  useGsap(ref, (root) => {
    const mm = gsap.matchMedia();
    mm.add(DESKTOP, () => {
      const track = root.querySelector<HTMLElement>("[data-track]")!;
      const cards = gsap.utils.toArray<HTMLElement>("[data-card]", root);
      const dist = () => track.scrollWidth - innerWidth;
      // bend every card onto the arc according to where it is on screen
      const bend = () => {
        const mid = innerWidth / 2;
        cards.forEach((c) => {
          const r = c.getBoundingClientRect();
          const dx = (r.left + r.width / 2 - mid) / mid; // -1 .. 1
          gsap.set(c, { y: dx * dx * 90, rotate: dx * 9 });
        });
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
      <div data-stage className="relative flex flex-col justify-center gap-12 py-section lg:h-svh lg:py-0">
        <div className="wrap flex flex-wrap items-end justify-between gap-4">
          <h2 id="services-h" className="text-[clamp(2.6rem,6vw,5.4rem)] leading-[0.98] tracking-[-0.015em] text-brand">
            {TITLE}
          </h2>
          <p className="max-w-sm text-[18px] text-muted">{TEXT}</p>
        </div>
        <ul data-track className="flex snap-x snap-mandatory gap-6 overflow-x-auto px-[var(--gutter)] pb-24 lg:w-max lg:snap-none lg:overflow-visible lg:pb-28">
          {items.map(({ id, t, src, pos }) => (
            <li key={id} data-card className="w-[70vw] shrink-0 snap-center sm:w-[40vw] lg:w-[min(22vw,20rem)]">
              <Link href={`/saving-teeth#${id}`} onMouseEnter={() => setOn(items.findIndex((x) => x.id === id))} onFocus={() => setOn(items.findIndex((x) => x.id === id))} className="group block text-center">
                <span className={`relative block aspect-[3/4] origin-bottom overflow-hidden rounded-[999px_999px_32px_32px] transition-transform duration-700 ease-site ${items[on]?.id === id ? "lg:scale-[1.12]" : "lg:scale-95"}`}>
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
