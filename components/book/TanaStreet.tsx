"use client";

/* ==================================================================
   ON TANA STREET (book page)
   ------------------------------------------------------------------
   <TanaStreet />  id="find-us"

   Where and when, calmly. The map sits in an arch on pine, and its
   arch slowly widens as it scrolls in. Beside it, the address in
   Gloock, today's open line, the number, and the week as soft rows
   with today's row in rose.

   TO CONFIRM: hours (demo values in SITE.hours).
   ================================================================== */

import { useRef } from "react";
import Button from "@/components/buttons/Button";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { useOpenState } from "@/components/ui/openstatus/useOpenState";
import { SITE } from "@/components/ui/site";
import { WEEK } from "@/lib/hours";

export default function TanaStreet() {
  const ref = useRef<HTMLElement | null>(null);
  const open = useOpenState();
  useGsap(ref, (root) => {
    gsap.fromTo(root.querySelector("[data-arch]"), { clipPath: "inset(10% 18% 0% 18% round 999px 999px 0 0)" }, { clipPath: "inset(0% 0% 0% 0% round 999px 999px 0 0)", ease: "none", scrollTrigger: { trigger: root, start: "top 80%", end: "top 20%", scrub: 1.5 } });
  });

  return (
    <section ref={ref} id="find-us" aria-labelledby="tana-h" className="bg-header-background py-[clamp(5rem,11vw,9rem)] text-white">
      <div className="wrap grid gap-14 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-20">
        <div data-arch className="aspect-[4/5] overflow-hidden rounded-t-[999px] bg-white/10 lg:aspect-[5/6]">
          <iframe title={`Map showing ${SITE.name}`} src={SITE.mapEmbed} loading="lazy" className="size-full border-0" referrerPolicy="no-referrer-when-downgrade" />
        </div>
        <div>
          <h2 id="tana-h" className="text-[clamp(2.3rem,4.6vw,4rem)] font-normal leading-[1.05]">
            On Tana Street
          </h2>
          <address className="f-head mt-6 text-[clamp(1.5rem,2.4vw,2rem)] not-italic leading-[1.3] text-[var(--on-dark)]">
            {SITE.street}, {SITE.streetLine2}
            <br />
            {SITE.town}
          </address>
          {open && <p className="mt-6 text-[17px]">{open.line}.</p>}
          <a href={`tel:${SITE.phone.tel}`} className="f-head mt-1 block py-1 text-[clamp(2rem,3.4vw,2.8rem)]">
            {SITE.phone.display}
          </a>
          <dl className="mt-8 grid gap-1.5">
            {WEEK.map((d, i) => (
              <div key={d.day} className={`grid grid-cols-[1fr_auto] gap-4 rounded-control px-5 py-2.5 transition-colors ${open?.today === i ? "bg-accent text-foreground" : "bg-white/6"}`}>
                <dt className="text-[17px]">{d.day}</dt>
                <dd className="tnum text-[17px]">{d.closed ? "Closed" : `${d.open} to ${d.close}`}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={SITE.maps} external variant="solid">
              Directions
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
