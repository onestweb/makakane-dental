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

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { TREATMENTS } from "@/lib/content";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const TITLE = "Care at your pace";
const TEXT = "Everyday dentistry for the whole family, always explained first.";
const ROW = [
  { id: "check-up", src: "/photos/dentist-patient-light.jpg", pos: "60% 40%" },
  { id: "cleaning", src: "/photos/hygienist-explaining.jpg", pos: "40% 40%" },
  { id: "fillings", src: "/photos/dentist-loupes.jpg", pos: "45% 40%" },
  { id: "root-canal", src: "/photos/microscope-treatment.jpg", pos: "50% 30%" },
  { id: "extractions", src: "/photos/patient-chair-view.jpg", pos: "50% 50%" },
  { id: "dentures", src: "/photos/two-dentists-scan.jpg", pos: "50% 40%" },
  { id: "children", src: "/photos/smile-photo.jpg", pos: "50% 40%" },
];
const DESKTOP = "(min-width: 1024px) and (min-height: 680px)";

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Services() {
  const ref = useRef<HTMLElement | null>(null);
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
    <section ref={ref} id="services" aria-labelledby="services-h" className="overflow-hidden bg-surface">
      <div data-stage className="flex flex-col justify-center gap-12 py-[clamp(5rem,10vw,7rem)] lg:h-svh lg:py-0">
        <div className="wrap flex flex-wrap items-end justify-between gap-4">
          <h2 id="services-h" className="text-[clamp(2.6rem,6vw,5.4rem)] leading-[0.98] tracking-[-0.015em] text-brand">
            {TITLE}
          </h2>
          <p className="max-w-sm text-[18px] text-muted">{TEXT}</p>
        </div>
        <ul data-track className="flex snap-x snap-mandatory gap-6 overflow-x-auto px-[var(--gutter)] pb-24 lg:w-max lg:snap-none lg:overflow-visible lg:pb-28">
          {items.map(({ id, t, src, pos }) => (
            <li key={id} data-card className="w-[70vw] shrink-0 snap-center sm:w-[40vw] lg:w-[min(22vw,20rem)]">
              <Link href={`/treatments#${id}`} className="group block text-center">
                <span className="relative block aspect-[3/4] overflow-hidden rounded-[999px_999px_32px_32px]">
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
