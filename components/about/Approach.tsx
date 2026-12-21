/* ==================================================================
   OUR APPROACH (About Us page)
   ------------------------------------------------------------------
   <Approach />  id="approach"

   Three arches standing side by side, like doorways, each holding one
   part of a visit. They rise in one after the other as the section
   scrolls in.
   ================================================================== */

import Reveal from "@/components/ui/reveal/Reveal";

const TITLE = "A conversation before anything else";
const TEXT = "Dr P Makakane runs a general dental practice at 4 Tana Street, Doorn. Many people feel uneasy about dental visits, so this is what you can ask for and expect.";
const ARCHES = [
  { title: "Say it early", text: "Tell reception or the dentist that you are nervous. It is easier to plan a visit around something we know.", tone: "bg-[#f2c4cb] text-foreground" },
  { title: "Ask about the steps", text: "Ask what will happen, what it may feel like and what the alternatives are, before you agree to anything.", tone: "bg-surface text-foreground" },
  { title: "Take your time", text: "You can go home, think about the options and costs, and come back with more questions.", tone: "bg-header-background text-white" },
];

export default function Approach() {
  return (
    <Reveal id="approach" labelledBy="approach-h" className="py-section">
      <div className="wrap">
        <h2 id="approach-h" data-up className="max-w-3xl text-[clamp(2.3rem,4.6vw,4rem)] font-normal leading-[1.05]">
          {TITLE}
        </h2>
        <p data-up className="mt-5 max-w-xl text-[18px] leading-[1.7] text-muted">{TEXT}</p>
        <ul className="mt-14 grid gap-5 md:grid-cols-3 md:items-end">
          {ARCHES.map((a) => (
            <li data-up key={a.title} className={`flex min-h-[24rem] flex-col justify-end rounded-t-[999px] rounded-b-[40px] px-8 pb-10 pt-32 text-center lg:min-h-[30rem] lg:px-10 ${a.tone}`}>
              <h3 className="f-head text-[clamp(1.7rem,2.6vw,2.3rem)] font-normal leading-[1.1]">{a.title}</h3>
              <p className="mt-4 text-[17px] leading-[1.65]">{a.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}
