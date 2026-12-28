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

   The photo sits under a light blue film you brush away with the pointer
   (after Framer "Hero Image Reveal"), and the paragraph lights up
   word by word as it scrolls (after "Reveal Text On Scroll").

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import { useRef } from "react";
import Button from "@/components/buttons/Button";
import BrushReveal from "@/components/fx/BrushReveal";
import ScrollWords from "@/components/fx/ScrollWords";
import { gsap, useGsap } from "@/components/ui/motion/motion";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const LINES = ["First we talk.", "Then we look."];
const BODY = "Dr P Makakane runs a general dental practice at 4 Tana Street. A visit starts with a conversation about what brought you in and anything that makes you uneasy. After the examination, the dentist explains what was found and you decide on the next step together.";
const PHOTO = { src: "/photos/clip-1.jpg", alt: "A calm patient listening to a dentist", pos: "50% 30%" };

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Practice() {
  const ref = useRef<HTMLElement | null>(null);

  useGsap(ref, (root) => {
    gsap.fromTo(root.querySelectorAll("[data-line]"), { opacity: 0.12, y: 20 }, { opacity: 1, y: 0, stagger: 0.3, ease: "none", scrollTrigger: { trigger: root.querySelector("h2"), start: "top 80%", end: "bottom 50%", scrub: 0.8 } });
    gsap.from(root.querySelectorAll("[data-up]"), { autoAlpha: 0, y: 24, stagger: 0.12, duration: 1.4, ease: "power3.out", scrollTrigger: { trigger: root.querySelector("[data-body]"), start: "top 85%", once: true } });
  });

  return (
    <section ref={ref} id="practice" aria-labelledby="practice-h" className="bg-surface py-section">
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
            <ScrollWords text={BODY} className="text-[20px] leading-[1.7]" />
            <div data-up className="mt-9">
              <Button href="/treatments">See the treatments</Button>
            </div>
          </div>
        </div>
        <figure>
          <BrushReveal src={PHOTO.src} alt={PHOTO.alt} pos={PHOTO.pos} className="mx-auto aspect-[3/4] w-[min(100%,26rem)] rounded-[999px_999px_40px_40px]" cover="#c3e0f5" dots="#262262" />
          <figcaption className="mt-4 text-center text-[16px] text-muted">Move over the photo to brush it clean.</figcaption>
        </figure>
      </div>
    </section>
  );
}
