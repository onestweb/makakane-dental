"use client";

/* ==================================================================
   ARCH HERO (the opening of every inner page)
   ------------------------------------------------------------------
   <ArchHero title="..." text="..." photo={...} />

   Makakane's shape is the arch (the crown in the mark, the photos on
   the home page), and its pace is slow. Every inner page opens on pine
   with the title in Gloock on the left and a tall arch window of
   photograph on the right. The arch rises out of the page on load and
   then the photograph inside it breathes, very slowly, four seconds in
   and four seconds out, the same rhythm as the breathing circle on
   the home page. Scrolling lets the arch sink back a little.
   id="hero" keeps the navbar see-through over it.
   ================================================================== */

import { useRef, type ReactNode } from "react";
import Photo from "@/components/ui/media/Photo";
import { gsap, revealWords, SplitWords, useGsap } from "@/components/ui/motion/motion";

type Props = { title: string; text: string; photo: { src: string; alt: string; pos?: string }; children?: ReactNode };

export default function ArchHero({ title, text, photo, children }: Props) {
  const ref = useRef<HTMLElement | null>(null);
  useGsap(ref, (root) => {
    revealWords(root.querySelectorAll("[data-word]"), 0.2);
    gsap.from(root.querySelectorAll("[data-up]"), { autoAlpha: 0, y: 16, duration: 1.6, delay: 0.6, ease: "power2.out" });
    gsap.from(root.querySelector("[data-arch]"), { yPercent: 30, clipPath: "inset(100% 0% 0% 0% round 999px 999px 0 0)", duration: 2, ease: "expo.out" });
    gsap.to(root.querySelector("[data-arch] img"), { scale: 1.06, duration: 4, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 1.5 });
    gsap.to(root.querySelector("[data-arch]"), { yPercent: 10, ease: "none", scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true } });
  });

  return (
    <section ref={ref} id="hero" aria-labelledby="page-h" className="overflow-hidden bg-header-background pt-32 text-white lg:pt-36">
      <div className="wrap grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-16">
        <div className="pb-4 lg:pb-[clamp(4rem,8vw,7rem)]">
          <h1 id="page-h" className="text-[clamp(2.7rem,6.2vw,5.8rem)] font-normal leading-[1] tracking-[-0.02em]">
            <SplitWords>{title}</SplitWords>
          </h1>
          <p data-up className="mt-7 max-w-md text-[19px] leading-[1.7] text-white/85">
            {text}
          </p>
          {children && (
            <div data-up className="mt-9">
              {children}
            </div>
          )}
        </div>
        <div data-arch className="mx-auto w-full max-w-[26rem] lg:max-w-none">
          <Photo src={photo.src} alt={photo.alt} position={photo.pos} priority reveal={false} rounded={false} className="aspect-[3/4] rounded-t-[999px]" sizes="(min-width:1024px) 34vw, 90vw" />
        </div>
      </div>
    </section>
  );
}
