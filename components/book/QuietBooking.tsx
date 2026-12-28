"use client";

/* ==================================================================
   BOOK A QUIET TIME (book page)
   ------------------------------------------------------------------
   <QuietBooking />  id="contact" (the assistant steps aside over it),
   with an anchor at #book for every "Book" button on the site.

   A booking form that asks how you feel before it asks for your
   number. First a slider from "I'm fine" to "I haven't been in years",
   whose words and colour change as it moves (lilac to sky blue); then the
   things that would help (a talk-only first visit, the first slot of
   the day, a longer appointment). Then the usual details: name,
   number, preferred day, reply method and consent. Sending opens
   WhatsApp with all of it written out, so the dentist knows before
   you arrive. Nothing is stored or sent anywhere else.
   ================================================================== */

import { useEffect, useState, type FormEvent } from "react";
import Button from "@/components/buttons/Button";
import { SITE } from "@/components/ui/site";
import { nextOpenDays } from "@/lib/hours";
import { openWhatsApp } from "@/lib/wa";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const FEEL = ["I'm fine with the dentist", "A little uneasy", "Nervous", "Very nervous", "I haven't been in years because of it"];
const HELPS = ["A talk before the examination", "An early appointment", "Someone to sit with me", "Help with access or mobility"];
const REASONS = ["Check-up", "Not sure, assessment please", "Something hurts", "A broken or loose tooth", "Missing teeth", "I'd rather explain"];

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function QuietBooking() {
  const [feel, setFeel] = useState(1);
  const [helps, setHelps] = useState<string[]>([]);
  const [days, setDays] = useState<string[]>([]);
  const [err, setErr] = useState("");
  const [sent, setSent] = useState(false);
  useEffect(() => {
    const d = nextOpenDays(10).map((x) => x.label);
    const f = requestAnimationFrame(() => setDays(d));
    return () => cancelAnimationFrame(f);
  }, []);
  const toggle = (h: string) => setHelps((p) => (p.includes(h) ? p.filter((x) => x !== h) : [...p, h]));

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? "").trim();
    if (v("website")) return;
    if (v("name").length < 2) return setErr("Please add your name.");
    if (v("phone").replace(/\D/g, "").length < 9) return setErr("Please add a number we can reach you on.");
    if (!f.get("consent")) return setErr("Please tick the box so we may use your details to reply.");
    setErr("");
    openWhatsApp([
      `Hi Dr Makakane, I'd like to request an appointment.`,
      `Name: ${v("name")}`,
      `Number: ${v("phone")}`,
      `For: ${v("reason")}`,
      `How I feel about it: ${FEEL[feel]}`,
      helps.length > 0 && `I would like to ask for: ${helps.join(", ").toLowerCase()}`,
      `Preferred day: ${v("day") || "Any day"}`,
      `Reply by: ${v("method")}`,
      v("note") && `Note: ${v("note")}`,
    ]);
    setSent(true);
  };

  const mix = feel / (FEEL.length - 1);
  const field = "min-h-14 w-full rounded-control bg-white px-5 text-[16px] outline-none ring-2 ring-transparent focus:ring-brand";

  return (
    <section id="contact" aria-labelledby="quiet-h" className="py-section">
      <span id="book" className="block scroll-mt-28" />
      <div className="wrap">
        <h2 id="quiet-h" className="max-w-2xl text-[clamp(2.3rem,4.6vw,4rem)] font-normal leading-[1.05]">
          First, how do you feel about it?
        </h2>
        <p className="mt-5 max-w-lg text-[18px] leading-[1.7] text-muted">There&rsquo;s no wrong answer. It goes to the practice with your request, and your appointment is set once they confirm a time.</p>

        {sent ? (
          <div className="mt-12 rounded-[40px] bg-surface p-8 sm:p-14" role="status">
            <p className="f-head text-[clamp(1.8rem,3vw,2.6rem)]">WhatsApp is opening with your request.</p>
            <p className="mt-4 text-[18px] leading-[1.7]">Tap send whenever you&rsquo;re ready. If WhatsApp didn&rsquo;t open, call {SITE.phone.display}.</p>
            <button type="button" onClick={() => setSent(false)} className="mt-8 min-h-11 font-semibold text-brand underline underline-offset-4">
              Change something
            </button>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate className="mt-12 grid gap-6">
            <div className="rounded-[40px] p-8 transition-colors duration-1000 sm:p-12" style={{ background: `color-mix(in oklch, #a9d5f3 ${Math.round(mix * 70)}%, #e8e7f5)` }}>
              <label htmlFor="feel" className="f-head block text-[clamp(1.7rem,3.2vw,2.8rem)] leading-[1.15]" aria-live="polite">
                {FEEL[feel]}
              </label>
              <input id="feel" type="range" min={0} max={FEEL.length - 1} step={1} value={feel} onChange={(e) => setFeel(Number(e.target.value))} aria-valuetext={FEEL[feel]} className="mt-8 h-11 w-full cursor-pointer accent-[var(--brand)]" />
              <div className="mt-1 flex justify-between text-[15px] text-muted">
                <span>Fine</span>
                <span>Very</span>
              </div>
              <fieldset className="mt-10">
                <legend className="text-[17px] font-semibold">What would you like to ask for? Pick any.</legend>
                <div className="mt-4 flex flex-wrap gap-2">
                  {HELPS.map((h) => {
                    const on = helps.includes(h);
                    return (
                      <button key={h} type="button" aria-pressed={on} onClick={() => toggle(h)} className={`min-h-12 rounded-control px-5 text-[16px] transition-colors duration-500 ${on ? "bg-brand text-white" : "bg-white/80 hover:bg-white"}`}>
                        {h}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            </div>

            <div className="grid gap-5 rounded-[40px] bg-surface p-8 sm:grid-cols-2 sm:p-12">
              <label className="grid gap-2 text-[16px] font-semibold">
                Your name
                <input name="name" autoComplete="name" className={field} />
              </label>
              <label className="grid gap-2 text-[16px] font-semibold">
                Contact number
                <input name="phone" type="tel" inputMode="tel" autoComplete="tel" className={field} />
              </label>
              <label className="grid gap-2 text-[16px] font-semibold">
                What it&rsquo;s for
                <select name="reason" className={field} defaultValue="Check-up">
                  {REASONS.map((r) => (
                    <option key={r}>{r}</option>
                  ))}
                </select>
              </label>
              <label className="grid gap-2 text-[16px] font-semibold">
                Preferred day
                <select name="day" className={field} defaultValue="">
                  <option value="">Any day</option>
                  {days.map((d) => (
                    <option key={d}>{d}</option>
                  ))}
                </select>
              </label>
              <fieldset className="sm:col-span-2">
                <legend className="mb-3 text-[16px] font-semibold">Reply by</legend>
                <div className="flex flex-wrap gap-2">
                  {["WhatsApp", "Phone call"].map((m, i) => (
                    <label key={m} className="cursor-pointer">
                      <input type="radio" name="method" value={m} defaultChecked={i === 0} className="peer sr-only" />
                      <span className="flex min-h-12 items-center rounded-control bg-white px-5 text-[16px] peer-checked:bg-brand peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-brand">{m}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <label className="grid gap-2 text-[16px] font-semibold sm:col-span-2">
                <span>
                  Anything else? <span className="font-normal text-muted">Optional</span>
                </span>
                <textarea name="note" rows={3} className={`${field} rounded-[24px] py-4`} />
              </label>
              <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
              <label className="flex min-h-11 cursor-pointer items-start gap-3 text-[16px] sm:col-span-2">
                <input type="checkbox" name="consent" className="mt-0.5 size-6 shrink-0 accent-[var(--brand)]" />
                <span>
                  {SITE.name} may use these details to reply about my appointment, as the{" "}
                  <a href="/privacy" className="underline underline-offset-4">
                    privacy policy
                  </a>{" "}
                  describes.
                </span>
              </label>
              {err && (
                <p role="alert" className="font-semibold text-red-800 sm:col-span-2">
                  {err}
                </p>
              )}
              <div className="sm:col-span-2">
                <Button type="submit" size="lg">
                  Send on WhatsApp
                </Button>
              </div>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
