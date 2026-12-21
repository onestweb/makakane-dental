"use client";

/* ==================================================================
   01 HERO
   ------------------------------------------------------------------
   <Hero />  id="hero"

   The crown and the arch. On the deep pine ground the logo's crown
   draws itself slowly and settles over its rose root, then the
   crown's arch opens into a tall window of video: a calm patient,
   listening. The headline sits to the left in the soft serif and
   rises line by line; the pink pill invites a gentle first visit.
   Everything moves slowly and eases out, because the practice is
   known for patience. On scroll the arch rises a little more and the
   words drift up.
   Client references: kopp heroes "Orchid video in abstract shape" and
   "Telha Clarke logo reveal"; the v6 concept film for Makakane.

   Under reduced motion: the arch shows the poster, nothing moves.

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import { useRef } from "react";
import Button from "@/components/buttons/Button";
import { CROWN, CROWN_IN, ROOT } from "@/components/ui/brand/Logo";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { SITE } from "@/components/ui/site";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const LINES = ["Nervous?", "Take your time."];
const TEXT = "Dr P Makakane sees patients at 4 Tana Street in Doorn. Tell us what worries you, and start with a conversation.";
const VIDEO = { src: "/video/hero.mp4", poster: "/video/hero-poster.jpg", label: "A calm patient listening to a dentist" };

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Hero() {
  const ref = useRef<HTMLElement | null>(null);

  useGsap(ref, (root) => {
    const paths = gsap.utils.toArray<SVGPathElement>("[data-draw]", root);
    paths.forEach((p) => gsap.set(p, { strokeDasharray: p.getTotalLength(), strokeDashoffset: p.getTotalLength() }));
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.to(paths, { strokeDashoffset: 0, duration: 1.3, stagger: 0.25, ease: "power2.inOut" })
      .to(root.querySelector("[data-mark]"), { y: -30, autoAlpha: 0, duration: 0.8, ease: "power2.in" }, "+=0.2")
      .fromTo(root.querySelector("[data-arch]"), { clipPath: "inset(100% 0% 0% 0% round 999px 999px 40px 40px)" }, { clipPath: "inset(0% 0% 0% 0% round 999px 999px 40px 40px)", duration: 1.6, ease: "expo.inOut" }, "-=0.3")
      .fromTo(root.querySelector("[data-arch] video"), { scale: 1.3 }, { scale: 1, duration: 2.2 }, "<")
      .from(root.querySelectorAll("[data-line]"), { yPercent: 105, duration: 1.3, stagger: 0.14 }, "-=1.5")
      .from(root.querySelectorAll("[data-up]"), { autoAlpha: 0, y: 18, stagger: 0.1, duration: 1.1 }, "-=1");
    const st = { trigger: root, start: "top top", end: "bottom top", scrub: true };
    gsap.to(root.querySelector("[data-arch]"), { yPercent: -10, ease: "none", scrollTrigger: st });
    gsap.to(root.querySelector("[data-words]"), { yPercent: -18, ease: "none", scrollTrigger: st });
  });

  return (
    <section ref={ref} id="hero" aria-labelledby="hero-heading" className="relative min-h-svh overflow-hidden bg-brand text-white">
      <div className="wrap grid min-h-svh items-end gap-10 pb-10 pt-28 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:pb-0 lg:pt-0">
        <div data-words className="relative z-10 order-2 lg:order-1">
          <h1 id="hero-heading" className="font-normal text-[clamp(2.8rem,6.4vw,6.4rem)] leading-[0.98] tracking-[-0.02em]">
            {LINES.map((l, i) => (
              <span key={l} className="block overflow-hidden pb-[0.06em]">
                <span data-line className={`block lg:whitespace-nowrap ${i === LINES.length - 1 ? "text-[#f2a7b5]" : ""}`}>
                  {l}
                </span>
              </span>
            ))}
          </h1>
          <p data-up className="mt-6 max-w-md text-[18px] leading-[1.6] text-white/85">
            {TEXT}
          </p>
          <div data-up className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-4">
            <Button href="/#book" size="lg">
              Book an Appointment
            </Button>
            <a href={`tel:${SITE.phone.tel}`} className="py-2 text-[17px] font-semibold underline decoration-[#f2a7b5] decoration-2 underline-offset-[6px]">
              {SITE.phone.display}
            </a>
          </div>
        </div>

        <div className="relative order-1 mx-auto w-[min(78vw,28rem)] lg:order-2 lg:w-[min(36vw,30rem)]">
          <div data-arch className="relative aspect-[3/4] overflow-hidden rounded-[999px_999px_40px_40px]">
            <video className="absolute inset-0 size-full object-cover motion-reduce:hidden" src={VIDEO.src} poster={VIDEO.poster} muted loop playsInline autoPlay preload="metadata" aria-label={VIDEO.label} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={VIDEO.poster} alt={VIDEO.label} className="absolute inset-0 hidden size-full object-cover motion-reduce:block" />
          </div>
          {/* The crown drawing itself, before the arch opens */}
          <svg data-mark viewBox="16 20 88 90" className="absolute inset-x-[18%] top-[22%] motion-reduce:hidden" aria-hidden="true">
            <path data-draw d={ROOT} fill="none" stroke="#f2a7b5" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <path data-draw d={CROWN} fill="none" stroke="#ffffff" strokeWidth="4" strokeLinejoin="round" />
            <path data-draw d={CROWN_IN} fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </section>
  );
}
