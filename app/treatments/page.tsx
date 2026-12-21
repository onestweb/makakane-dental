/* Treatments: every treatment as a ladder from the smallest step to
   the largest, then the treatment questions. */

import type { Metadata } from "next";
import SoftAnswers from "@/components/calm/SoftAnswers";
import BookingBand from "@/components/home/booking/BookingBand";
import ArchHero from "@/components/inner/ArchHero";
import Ladder from "@/components/saving/Ladder";
import { TREATMENT_FAQ } from "@/lib/content";
import BeforeAfter from "@/components/samples/BeforeAfter";

export const metadata: Metadata = {
  title: "Treatments",
  description: "Dental treatments explained by Dr P Makakane's practice in Doorn, Welkom: what each one is, why it may be recommended and what to ask.",
};

export default function TreatmentsPage() {
  return (
    <>
      <ArchHero
        title="Treatments, one step at a time"
        text="What each treatment is, why it might be recommended, and what to ask. If reading about it makes you nervous, start with an assessment."
        photo={{ src: "/photos/mirror-check.jpg", alt: "A dentist checking a patient's teeth with a mirror", pos: "55% 40%" }}
      />
      <Ladder />
      <BeforeAfter start={2} />
      <SoftAnswers id="treatment-questions" title="Questions about treatment" items={TREATMENT_FAQ} />
      <BookingBand title="Start with a conversation." text="Ask for an assessment, and mention anything that worries you about the visit." />
    </>
  );
}
