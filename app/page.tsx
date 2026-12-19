/* Home page: the sections in order (components/home/<name>/).
   Breathing comes straight after the hero: the practice's story is
   calm. The hours, map and questions live on /book and /calm.
   Navbar, footer, assistant and smooth scrolling come from app/layout.tsx. */

import Breathe from "@/components/home/breathe/Breathe";
import BookingBand from "@/components/home/booking/BookingBand";
import Dentist from "@/components/home/dentist/Dentist";
import FirstVisit from "@/components/home/firstvisit/FirstVisit";
import Hero from "@/components/home/hero/Hero";
import Practice from "@/components/home/practice/Practice";
import Services from "@/components/home/services/Services";
import Why from "@/components/home/why/Why";

export default function Home() {
  return (
    <>
      <Hero />
      <Breathe />
      <Why />
      <Practice />
      <Dentist />
      <Services />
      <FirstVisit />
      <BookingBand />
    </>
  );
}
