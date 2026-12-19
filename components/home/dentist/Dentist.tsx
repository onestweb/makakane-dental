"use client";

/* ==================================================================
   06 MEET THE DENTIST
   ------------------------------------------------------------------
   <Dentist />  id="dentist"

   A quiet portrait page, centred. The crown mark sits above the name,
   which is set very large in the soft serif; under it the biography
   is written as a short letter, and the treatment room sits in an
   arch beneath, opening upwards as you scroll. Nothing pushes for
   attention: this section is about trust.
   Client reference: Lazman Studio "Team" layouts; kopp "Media
   showcase" (give the media a real entrance).

   TO CONFIRM: Dr Makakane's full first name, qualifications, years in
   practice and a real portrait. The photo shows the room, not a
   person, so no stranger is ever presented as the dentist.

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import Image from "next/image";
import { useRef } from "react";
import { Mark } from "@/components/ui/brand/Logo";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { SITE } from "@/components/ui/site";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const BIO = "Dr Makakane looks after patients of every age at 4 Tana Street in Doorn. Patients who were once afraid of the dentist write that she is patient, polite and gentle, and that she works hard to save teeth. Tell her what worries you; she'll explain each step before she starts."; // CONFIRM
const FOCUS = "General dentistry, fillings and root canals, gentle extractions, and care for nervous patients."; // CONFIRM
const ROOM = { src: "/photos/waiting.jpg", alt: "A patient sitting calmly in the dental chair", pos: "50% 40%" };

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Dentist() {
  const ref = useRef<HTMLElement | null>(null);

  useGsap(ref, (root) => {
    gsap.from(root.querySelectorAll("[data-up]"), { autoAlpha: 0, y: 26, stagger: 0.14, duration: 1.4, ease: "power3.out", scrollTrigger: { trigger: root, start: "top 70%", once: true } });
    gsap.fromTo(root.querySelector("[data-pic]"), { clipPath: "inset(100% 0% 0% 0% round 999px 999px 40px 40px)" }, { clipPath: "inset(0% 0% 0% 0% round 999px 999px 40px 40px)", ease: "power2.out", scrollTrigger: { trigger: root.querySelector("[data-pic]"), start: "top 95%", end: "top 45%", scrub: 0.8 } });
  });

  return (
    <section ref={ref} id="dentist" aria-labelledby="dentist-h" className="py-[clamp(5rem,11vw,9rem)] text-center">
      <div className="wrap">
        <Mark className="mx-auto h-14 w-auto" />
        <h2 id="dentist-h" data-up className="mt-6 text-[clamp(3rem,9vw,8rem)] leading-[0.95] tracking-[-0.02em] text-brand">
          {SITE.dentist.name}
        </h2>
        <p data-up className="mt-4 text-[17px] font-bold">
          {SITE.dentist.title}
        </p>
        <p data-up className="mx-auto mt-8 max-w-2xl text-[clamp(1.15rem,1.6vw,1.35rem)] leading-[1.7]">
          {BIO}
        </p>
        <p data-up className="mx-auto mt-5 max-w-xl text-[17px] text-muted">
          <span className="font-bold text-foreground">Areas of practice: </span>
          {FOCUS}
        </p>
        <div data-pic className="relative mx-auto mt-14 aspect-[4/3] w-[min(100%,40rem)] overflow-hidden rounded-[999px_999px_40px_40px]">
          <Image src={ROOM.src} alt={ROOM.alt} fill sizes="40rem" className="object-cover" style={{ objectPosition: ROOM.pos }} />
        </div>
      </div>
    </section>
  );
}
