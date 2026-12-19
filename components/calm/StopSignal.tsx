"use client";

/* ==================================================================
   YOUR STOP SIGNAL (calm page)
   ------------------------------------------------------------------
   <StopSignal />  id="stop-signal"

   The one thing nervous patients most want to know: you can stop it.
   A large rose button invites the visitor to try their stop signal;
   pressing it (or pressing and holding on a phone) makes the room go
   quiet on screen: the photograph dims, the instruments "stop", and
   the line "Everything stops. Take your time." fades in. Pressing
   again carries on. Beside it, the other things you can ask for,
   revealed slowly one by one.

   TO CONFIRM: each of these is typical of a dentist known for nervous
   patients (from the practice's reviews); confirm with Dr Makakane.
   ================================================================== */

import { useRef, useState } from "react";
import Photo from "@/components/ui/media/Photo";
import { gsap, useGsap } from "@/components/ui/motion/motion";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const ASK = [
  { t: "A first visit that's only a talk", d: "No instruments, no treatment. Just a chat about what worries you." }, // CONFIRM
  { t: "Every step said out loud", d: "What's next and what it will feel like, before it happens." }, // CONFIRM
  { t: "Numbing checked before starting", d: "Nothing begins until you say the area feels numb." }, // CONFIRM
  { t: "Breaks whenever you need them", d: "Close your mouth, sit up, breathe. Then carry on." }, // CONFIRM
  { t: "Your own music", d: "Bring headphones if sound bothers you." }, // CONFIRM
];

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function StopSignal() {
  const ref = useRef<HTMLElement | null>(null);
  const [stopped, setStopped] = useState(false);

  useGsap(ref, (root) => {
    gsap.from(root.querySelectorAll("[data-ask]"), { autoAlpha: 0, y: 24, duration: 1.6, ease: "power2.out", stagger: 0.35, scrollTrigger: { trigger: root.querySelector("[data-asks]"), start: "top 75%", once: true } });
  });

  return (
    <section ref={ref} id="stop-signal" aria-labelledby="stop-h" className="py-[clamp(5rem,11vw,9rem)]">
      <div className="wrap grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <div>
          <h2 id="stop-h" className="text-[clamp(2.3rem,4.6vw,4rem)] font-normal leading-[1.05]">
            Raise your hand, and everything stops
          </h2>
          <p className="mt-5 max-w-md text-[18px] leading-[1.7] text-muted">Agree a stop signal before anything starts. Try it here.</p>
          <div className="relative mt-10 overflow-hidden rounded-[40px]">
            <Photo src="/photos/gentle-exam.jpg" alt="A dentist gently examining a patient in the chair" position="50% 35%" reveal={false} rounded={false} className={`aspect-[4/3] transition-[filter] duration-[1600ms] ${stopped ? "brightness-[0.35] saturate-50" : ""}`} sizes="(min-width:1024px) 40vw, 100vw" />
            <p aria-live="polite" className={`absolute inset-x-0 bottom-0 p-8 text-white transition-opacity duration-[1400ms] ${stopped ? "opacity-100" : "opacity-0"}`}>
              <span className="f-head block text-[clamp(1.8rem,3vw,2.6rem)] leading-[1.1]">Everything stops.</span>
              <span className="mt-2 block text-[17px]">Take your time. We carry on when you&rsquo;re ready.</span>
            </p>
          </div>
          <button type="button" aria-pressed={stopped} onClick={() => setStopped((s) => !s)} className={`mt-6 flex min-h-16 items-center gap-4 rounded-control px-7 text-[18px] font-semibold transition-colors duration-700 ${stopped ? "bg-brand text-white" : "bg-accent text-foreground hover:bg-accent-hover"}`}>
            <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V12M11 11.5v-8a1.5 1.5 0 0 1 3 0v8M14 11.5V5a1.5 1.5 0 0 1 3 0v7.5M17 9.5a1.5 1.5 0 0 1 3 0V15a7 7 0 0 1-7 7h-1.2a6 6 0 0 1-4.7-2.3L4 16a1.6 1.6 0 0 1 2.4-2l1.6 1.5" />
            </svg>
            {stopped ? "I'm ready, carry on" : "Try your stop signal"}
          </button>
        </div>
        <div>
          <h3 className="f-head text-[clamp(1.6rem,2.6vw,2.2rem)] font-normal">You can also ask for</h3>
          <ul data-asks className="mt-8 grid gap-4">
            {ASK.map((a) => (
              <li key={a.t} data-ask className="rounded-[32px] bg-surface px-7 py-6">
                <p className="f-head text-[22px] leading-snug">{a.t}</p>
                <p className="mt-1.5 text-[17px] text-muted">{a.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
