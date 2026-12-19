"use client";

/* ==================================================================
   FINAL APPOINTMENT CTA (ends every page)
   ------------------------------------------------------------------
   <BookingBand />
   <BookingBand title="..." text="..." photo={...} />

   The pine close with a parallax under it. The invitation sits large
   and centred on the pine ground, with an arch-shaped photo rising
   slowly behind the words as you scroll, and the footer seems to come
   out from underneath in the same pine (parallax) instead of starting
   a new block.
   Client reference: kopp footers "Parallax footer" (the footer comes
   out from under, in the exact same colour).
   ================================================================== */

import Image from "next/image";
import { useRef } from "react";
import Button from "@/components/buttons/Button";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { SITE, whatsappHref } from "@/components/ui/site";

type Props = { title?: string; text?: string; photo?: { src: string; alt: string; pos?: string } };

export default function BookingBand({
  title = "Whenever you're ready.",
  text = "Call, WhatsApp or send a request. Tell us if you're nervous, and we'll make the first visit an easy one.",
  photo = { src: "/photos/clip-1.jpg", alt: "A calm patient with her dentist", pos: "50% 30%" },
}: Props) {
  const ref = useRef<HTMLElement | null>(null);

  useGsap(ref, (root) => {
    gsap.fromTo(root.querySelector("[data-pic]"), { yPercent: 30 }, { yPercent: -10, ease: "none", scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: true } });
    gsap.from(root.querySelectorAll("[data-up]"), { autoAlpha: 0, y: 26, stagger: 0.12, duration: 1.3, ease: "power3.out", scrollTrigger: { trigger: root, start: "top 60%", once: true } });
  });

  return (
    <section ref={ref} id="book-now" aria-labelledby="book-now-h" className="relative overflow-hidden bg-brand pb-[clamp(5rem,10vw,8rem)] pt-[clamp(6rem,12vw,10rem)] text-white">
      <div data-pic aria-hidden="true" className="absolute left-1/2 top-[12%] aspect-[3/4] w-[min(60vw,24rem)] -translate-x-1/2 overflow-hidden rounded-[999px_999px_40px_40px] opacity-30">
        <Image src={photo.src} alt="" fill sizes="24rem" className="object-cover" style={{ objectPosition: photo.pos }} />
      </div>
      <div className="wrap relative text-center">
        <h2 id="book-now-h" data-up className="mx-auto max-w-[14ch] text-[clamp(3rem,8vw,7.4rem)] leading-[0.98] tracking-[-0.015em]">
          {title}
        </h2>
        <p data-up className="mx-auto mt-6 max-w-md text-[18px] text-white/85">
          {text}
        </p>
        <div data-up className="mt-10 flex flex-wrap justify-center gap-x-2 gap-y-4">
          <Button href={`tel:${SITE.phone.tel}`} size="lg">
            Call {SITE.phone.display}
          </Button>
          <Button href={whatsappHref("Hi Dr Makakane, I'd like to book a visit.")} external variant="light" size="lg">
            WhatsApp us
          </Button>
        </div>
      </div>
    </section>
  );
}
