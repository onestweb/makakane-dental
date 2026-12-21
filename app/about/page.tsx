/* About Us: how a visit goes, the dentist, the stop signal and the
   first visit moment by moment. */

import type { Metadata } from "next";
import Approach from "@/components/about/Approach";
import FirstHour from "@/components/calm/FirstHour";
import StopSignal from "@/components/calm/StopSignal";
import BookingBand from "@/components/home/booking/BookingBand";
import Dentist from "@/components/home/dentist/Dentist";
import ArchHero from "@/components/inner/ArchHero";
import Team from "@/components/samples/Team";

export const metadata: Metadata = {
  title: "About Us",
  description: "Dr P Makakane, a dental practice at 4 Tana Street, Doorn, Welkom. What a visit is like, and what you can ask for if the dentist makes you nervous.",
};

export default function AboutPage() {
  return (
    <>
      <ArchHero
        title="About the practice"
        text="What a visit is like, moment by moment, and what you can ask for if the dentist makes you nervous."
        photo={{ src: "/photos/waiting.jpg", alt: "A patient sitting calmly in the dental chair", pos: "50% 35%" }}
      />
      <Approach />
      <Dentist />
      <Team />
      <StopSignal />
      <FirstHour />
      <BookingBand />
    </>
  );
}
