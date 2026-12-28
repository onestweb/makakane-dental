"use client";

/* ==================================================================
   01 HERO
   ------------------------------------------------------------------
   <Hero />  id="hero"

   A sky-blue poster. One enormous word, "Nervous?", stands behind a woman
   who steps out of the arch and looks up at it, smiling. As you scroll
   the word parts to both sides, a pale arch spreads from behind her
   until it fills the screen, and "Take your time." rises in its place.
   The pale colour is the ground of the next section, so the page simply
   carries on. The same on phone, tablet and desktop.

   Layers, back to front: sky ground, pale arch, blue arch, the words,
   the woman, the text.

   Sizes hang off two numbers on the stage: --f (the big word) and --w
   (the width of the arch). --t is where the top of the head sits.

   Under reduced motion: one still screen with both lines on it.

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import Image from "next/image";
import { useRef } from "react";
import Button from "@/components/buttons/Button";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { SITE } from "@/components/ui/site";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const ASK = ["Nerv", "ous?"]; // the word parts here
const ANSWER = ["Take your", "time."];
const TEXT = "Dr P Makakane sees patients at 4 Tana Street in Doorn. Tell us what worries you, and start with a conversation.";
const PHOTO = { src: "/photos/hero-portrait.webp", alt: "A smiling woman in a patterned dress, looking up", w: 960, h: 1431 };

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Hero() {
  const ref = useRef<HTMLElement | null>(null);

  useGsap(ref, (root) => {
    const $ = (s: string) => root.querySelector<HTMLElement>(s)!;
    const all = (s: string) => root.querySelectorAll(s);

    gsap
      .timeline({ defaults: { ease: "power3.out" } })
      .from($("[data-rose]"), { yPercent: 100, duration: 1.3, ease: "expo.out" })
      .from($("[data-pale]"), { yPercent: 100, duration: 1.5, ease: "expo.out" }, 0.12)
      .from(all("[data-letter]"), { yPercent: 110, duration: 1.1, stagger: 0.05 }, 0.25)
      .from($("[data-rise]"), { yPercent: 40, autoAlpha: 0, duration: 1.3 }, 0.4)
      .from(all("[data-up]"), { autoAlpha: 0, y: 18, stagger: 0.1, duration: 0.9 }, 0.9);

    const upright = () => window.innerHeight > window.innerWidth;
    // on upright screens the answer takes two lines, so she makes room for the second
    const down = () => (upright() ? window.innerWidth * 0.2 : 0);
    const cover = () => {
      const a = $("[data-pale]");
      return 2.4 * Math.max(root.clientWidth / a.offsetWidth, window.innerHeight / a.offsetHeight);
    };
    gsap
      .timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: root, start: "top top", end: "bottom bottom", scrub: 0.5, invalidateOnRefresh: true } })
      .to($("[data-half='0']"), { x: () => -window.innerWidth * 0.62, ease: "power1.in", duration: 0.5 }, 0.04)
      .to($("[data-half='1']"), { x: () => window.innerWidth * 0.62, ease: "power1.in", duration: 0.5 }, 0.04)
      .to($("[data-pale]"), { scale: cover, ease: "power2.in", duration: 0.7 }, 0.04)
      .to([$("[data-rose]"), $("[data-woman]")], { y: down, duration: 0.6 }, 0.1)
      .fromTo(all("[data-answer]"), { yPercent: 125, visibility: "visible" }, { yPercent: 0, ease: "power2.out", stagger: 0.08, duration: 0.34 }, 0.46)
      .to({}, { duration: 0.1 });
  });

  return (
    <section ref={ref} id="hero" aria-labelledby="hero-heading" className="relative h-[210svh] bg-surface text-brand motion-reduce:h-svh">
      <div className="sticky top-0 h-svh min-h-[34rem] overflow-hidden bg-[#a9d5f3] [--f:23.5vw] [--t:calc(5.2rem+var(--f)*0.72)] [--w:min(84vw,56svh)] side:min-h-0 side:[--f:min(23.5vw,40svh)] side:[--t:calc(4.6rem+var(--f)*0.67)] side:[--w:min(66svh,36vw)]">
        <div data-pale aria-hidden="true" className="absolute inset-x-0 -bottom-1 top-[calc(var(--t)+var(--w)*0.12)] mx-auto w-[calc(var(--w)*1.18)] origin-bottom rounded-t-full bg-surface" />
        <div data-rose aria-hidden="true" className="absolute inset-x-0 bottom-[-30vw] top-[calc(var(--t)+var(--w)*0.21)] mx-auto w-[var(--w)] rounded-t-full bg-accent" />

        <h1 id="hero-heading" className="font-normal">
          <span className="sr-only">Nervous? Take your time.</span>
          <span aria-hidden="true" className="absolute inset-x-0 top-[4.2rem] flex justify-center overflow-hidden whitespace-nowrap text-[length:var(--f)] leading-[1.12] tracking-[-0.03em] side:top-[3.4rem]">
            {ASK.map((half, i) => (
              <span key={half} data-half={i} className="flex">
                {Array.from(half).map((c, n) => (
                  <span key={n} data-letter className="block">
                    {c}
                  </span>
                ))}
              </span>
            ))}
          </span>
          <span aria-hidden="true" className="absolute inset-x-0 top-[4.6rem] flex flex-col items-center whitespace-nowrap text-[20vw] leading-[1.02] tracking-[-0.03em] motion-reduce:hidden side:top-[5.2rem] side:flex-row side:justify-center side:gap-[0.24em] side:text-[length:min(13.4vw,34svh)]">
            {ANSWER.map((l) => (
              <span key={l} className="block overflow-hidden pb-[0.16em] -mb-[0.16em] side:mb-0">
                <span data-answer className="invisible block">
                  {l}
                </span>
              </span>
            ))}
          </span>
        </h1>

        <div data-woman className="absolute inset-x-0 top-[var(--t)] mx-auto w-[var(--w)]">
          <Image data-rise src={PHOTO.src} alt={PHOTO.alt} width={PHOTO.w} height={PHOTO.h} priority unoptimized className="h-auto w-full" />
        </div>

        <div className="absolute inset-x-0 bottom-0 rounded-t-[2.25rem] bg-surface px-[var(--gutter)] pb-7 pt-7 text-foreground side:flex side:items-end side:justify-between side:rounded-none side:bg-transparent side:pb-[min(3.5rem,6svh)]">
          <div data-up className="max-w-xl side:w-[min(20rem,calc(50vw-var(--w)*0.59-var(--gutter)-0.75rem))]">
            <p className="f-head mb-2 hidden text-[2rem] leading-tight text-brand motion-reduce:block">Take your time.</p>
            <p className="text-[17px] leading-[1.55] side:text-[clamp(15px,1.25vw,18px)]">{TEXT}</p>
          </div>
          <div data-up className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 side:mt-0 side:w-[min(20rem,calc(50vw-var(--w)*0.59-var(--gutter)-0.75rem))] side:flex-col side:items-start">
            <Button href="/#book" variant="sage" className="whitespace-nowrap">
              Book an Appointment
            </Button>
            <a href={`tel:${SITE.phone.tel}`} className="py-2 text-[17px] font-semibold underline decoration-accent decoration-2 underline-offset-[6px]">
              {SITE.phone.display}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
