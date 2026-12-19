/* Nervous? Start here: the stop signal, the first visit minute by
   minute, and gentle answers. Sections live in components/calm/. */

import type { Metadata } from "next";
import FirstHour from "@/components/calm/FirstHour";
import SoftAnswers from "@/components/calm/SoftAnswers";
import StopSignal from "@/components/calm/StopSignal";
import BookingBand from "@/components/home/booking/BookingBand";
import ArchHero from "@/components/inner/ArchHero";
import Button from "@/components/buttons/Button";
import { NERVOUS_FAQ } from "@/lib/content";

export const metadata: Metadata = {
  title: "Nervous about the dentist?",
  description: "Dr P Makakane in Doorn is known for being patient and good with nervous patients. Your stop signal, what the first visit is like, and gentle answers.",
};

export default function CalmPage() {
  return (
    <>
      <ArchHero
        title="Nervous? You're in the right place"
        text="Patients describe Dr Makakane as patient, polite and good with nerves. Here is everything that happens, so nothing is a surprise."
        photo={{ src: "/photos/waiting.jpg", alt: "A patient sitting calmly in the dental chair", pos: "50% 35%" }}
      >
        <Button href="#stop-signal" variant="solid">See how it works</Button>
      </ArchHero>
      <StopSignal />
      <FirstHour />
      <SoftAnswers id="nervous-questions" title="Things people are afraid to ask" items={NERVOUS_FAQ} />
      <BookingBand />
    </>
  );
}
