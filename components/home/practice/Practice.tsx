"use client";

/* ==================================================================
   02 THE PRACTICE
   ------------------------------------------------------------------
   <Practice />  id="practice"

   Slow words. A few calm sentences set large in the soft serif fade
   up one line at a time as you scroll, never faster than you read;
   beside them a photo in the practice's arch shape rises gently with
   a slow parallax. Rose-mist ground, lots of room.
   Client references: kopp "Scroll animations"; Lazman Studio
   editorial layouts.

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import Image from "next/image";
import { useRef } from "react";
import Button from "@/components/buttons/Button";
import { gsap, useGsap } from "@/components/ui/motion/motion";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const LINES = ["A small practice in Doorn", "where nobody is hurried,", "and every tooth is worth saving."];
const BODY = "Dr P Makakane runs a general dental practice at 4 Tana Street. Patients describe her as patient and polite, good with people who are nervous, and careful to save teeth rather than pull them. Every visit starts with a conversation, and nothing happens until you're ready.";
const PHOTO = { src: "/photos/clip-1.jpg", alt: "A calm patient listening to her dentist", pos: "50% 30%" };

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Practice() {
  const ref = useRef<HTMLElement | null>(null);

  useGsap(ref, (root) => {
    gsap.fromTo(root.querySelectorAll("[data-line]"), { opacity: 0.12, y: 20 }, { opacity: 1, y: 0, stagger: 0.3, ease: "none", scrollTrigger: { trigger: root.querySelector("h2"), start: "top 80%", end: "bottom 50%", scrub: 0.8 } });
    gsap.fromTo(root.querySelector("[data-pic] img"), { yPercent: -10 }, { yPercent: 10, ease: "none", scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: true } });
    gsap.from(root.querySelectorAll("[data-up]"), { autoAlpha: 0, y: 24, stagger: 0.12, duration: 1.4, ease: "power3.out", scrollTrigger: { trigger: root.querySelector("[data-body]"), start: "top 85%", once: true } });
  });

  return (
    <section ref={ref} id="practice" aria-labelledby="practice-h" className="bg-surface py-[clamp(6rem,13vw,11rem)]">
      <div className="wrap grid items-center gap-14 lg:grid-cols-[1.3fr_0.7fr] lg:gap-20">
        <div>
          <h2 id="practice-h" className="text-[clamp(2.2rem,4.6vw,4.4rem)] leading-[1.08] tracking-[-0.015em] text-brand">
            {LINES.map((l) => (
              <span key={l} data-line className="block">
                {l}
              </span>
            ))}
          </h2>
          <div data-body className="mt-12 max-w-xl">
            <p data-up className="text-[18px] leading-[1.7]">
              {BODY}
            </p>
            <div data-up className="mt-9">
              <Button href="/saving-teeth">See the treatments</Button>
            </div>
          </div>
        </div>
        <div data-pic className="relative mx-auto aspect-[3/4] w-[min(100%,26rem)] overflow-hidden rounded-[999px_999px_40px_40px]">
          <Image src={PHOTO.src} alt={PHOTO.alt} fill sizes="26rem" className="scale-[1.2] object-cover" style={{ objectPosition: PHOTO.pos }} />
        </div>
      </div>
    </section>
  );
}
