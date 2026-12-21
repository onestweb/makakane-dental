"use client";

/* ==================================================================
   THE TEAM (About Us)
   ------------------------------------------------------------------
   <Team />  id="team"

   Three arches of different heights, like doorways. Each one rises as
   it arrives and its portrait drifts slowly inside. Stand-in photos
   and names (lib/samples.ts).
   ================================================================== */

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { TEAM } from "@/lib/samples";

const SIZE = ["md:h-[38rem]", "md:h-[30rem]", "md:h-[34rem]"];

export default function Team() {
  const ref = useRef<HTMLElement | null>(null);

  useGsap(ref, (root) => {
    root.querySelectorAll<HTMLElement>("[data-person]").forEach((p) => {
      gsap.fromTo(p.querySelector("[data-arch]"), { clipPath: "inset(70% 0% 0% 0% round 999px 999px 32px 32px)" }, { clipPath: "inset(0% 0% 0% 0% round 999px 999px 32px 32px)", ease: "power1.out", scrollTrigger: { trigger: p, start: "top 95%", end: "top 35%", scrub: 0.6 } });
      gsap.fromTo(p.querySelector("img"), { yPercent: -6, scale: 1.14 }, { yPercent: 6, scale: 1.14, ease: "none", scrollTrigger: { trigger: p, start: "top bottom", end: "bottom top", scrub: true } });
    });
  });

  return (
    <section ref={ref} id="team" aria-labelledby="team-h" className="bg-surface py-section text-center">
      <div className="wrap">
        <h2 id="team-h" className="text-[clamp(2.6rem,6vw,5.4rem)] leading-[1] tracking-[-0.02em] text-brand">
          Who you&rsquo;ll meet
        </h2>
        <ul className="mt-14 grid gap-14 md:grid-cols-3 md:items-end md:gap-7">
          {TEAM.map((p, i) => (
            <li key={p.name} data-person>
              <div data-arch className={`relative mx-auto h-[26rem] w-[min(100%,20rem)] overflow-hidden rounded-[999px_999px_32px_32px] bg-brand-light md:w-full ${SIZE[i]}`}>
                <Image src={p.photo} alt={`Stand-in portrait: ${p.role.toLowerCase()}`} fill sizes="(min-width:768px) 32vw, 20rem" className="object-cover" style={{ objectPosition: p.pos }} />
              </div>
              <h3 className="mt-6 text-[clamp(1.7rem,2.4vw,2.2rem)] text-brand">{p.name}</h3>
              <p className="mt-1 text-[16px] font-bold">{p.role}</p>
              <p className="mt-2 text-[17px]">{p.text}</p>
              <p className="mt-2 text-[14px] text-muted">{p.photo.includes("/dentist") ? "Sample photo" : "Sample profile"}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
