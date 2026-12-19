/* Saving teeth: every treatment as a ladder from the least we can do
   to replacing a tooth, then treatment questions. Sections live in
   components/saving/ and calm/. */

import type { Metadata } from "next";
import SoftAnswers from "@/components/calm/SoftAnswers";
import BookingBand from "@/components/home/booking/BookingBand";
import ArchHero from "@/components/inner/ArchHero";
import Ladder from "@/components/saving/Ladder";
import { TREATMENT_FAQ } from "@/lib/content";

export const metadata: Metadata = {
  title: "Saving teeth",
  description: "Gum care, fillings, root canals, crowns, extractions and dentures at Dr P Makakane, Doorn: the least we can do comes first.",
};

export default function SavingTeethPage() {
  return (
    <>
      <ArchHero
        title="We'd rather save it than pull it"
        text="Patients say Dr Makakane works to keep their teeth. Every treatment, from the smallest to the last resort, and why each one comes when it does."
        photo={{ src: "/photos/mirror-check.jpg", alt: "A dentist checking a patient's teeth with a mirror", pos: "55% 40%" }}
      />
      <Ladder />
      <SoftAnswers id="treatment-questions" title="Questions about treatment" items={TREATMENT_FAQ} />
      <BookingBand />
    </>
  );
}
