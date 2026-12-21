/* Home page: the sections in order (components/home/<name>/), then the
   booking form (#book), the address, hours and map (#find-us) and the
   common questions. Navbar, footer, assistant and smooth scrolling
   come from app/layout.tsx. */

import QuietBooking from "@/components/book/QuietBooking";
import TanaStreet from "@/components/book/TanaStreet";
import SoftAnswers from "@/components/calm/SoftAnswers";
import BookingBand from "@/components/home/booking/BookingBand";
import Breathe from "@/components/home/breathe/Breathe";
import FirstVisit from "@/components/home/firstvisit/FirstVisit";
import Hero from "@/components/home/hero/Hero";
import Practice from "@/components/home/practice/Practice";
import Services from "@/components/home/services/Services";
import Why from "@/components/home/why/Why";
import { HOME_FAQ } from "@/lib/content";
import BeforeAfter from "@/components/samples/BeforeAfter";
import Reviews from "@/components/samples/Reviews";

export default function Home() {
  return (
    <>
      <Hero />
      <Practice />
      <Why />
      <Services />
      <BeforeAfter />
      <FirstVisit />
      <Reviews />
      <Breathe />
      <QuietBooking />
      <TanaStreet />
      <SoftAnswers id="questions" title="Common questions" items={HOME_FAQ} />
      <BookingBand />
    </>
  );
}
