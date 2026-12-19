/* Book a quiet time: a booking form that asks how you feel first,
   then Tana Street and the hours, then booking questions.
   Sections live in components/book/ and calm/. */

import type { Metadata } from "next";
import QuietBooking from "@/components/book/QuietBooking";
import TanaStreet from "@/components/book/TanaStreet";
import SoftAnswers from "@/components/calm/SoftAnswers";
import ArchHero from "@/components/inner/ArchHero";
import Button from "@/components/buttons/Button";
import { SITE } from "@/components/ui/site";
import { CONTACT_FAQ } from "@/lib/content";

export const metadata: Metadata = {
  title: "Book a quiet time",
  description: `Book with Dr P Makakane, ${SITE.addressLine}. Tell us how you feel about the dentist, and we'll plan around it. Call ${SITE.phone.display}.`,
};

export default function BookPage() {
  return (
    <>
      <ArchHero
        title="Book a time that feels right"
        text="Tell us how you feel and what would help. It goes to the dentist with your booking, before you arrive."
        photo={{ src: "/photos/two-dentists.jpg", alt: "Two members of the dental team gently treating a patient", pos: "50% 40%" }}
      >
        <div className="flex flex-wrap gap-3">
          <Button href="#book" variant="solid">Start</Button>
          <Button href={`tel:${SITE.phone.tel}`} variant="light" arrow={false}>Call {SITE.phone.display}</Button>
        </div>
      </ArchHero>
      <QuietBooking />
      <TanaStreet />
      <SoftAnswers id="booking-questions" title="About booking" items={CONTACT_FAQ} />
    </>
  );
}
