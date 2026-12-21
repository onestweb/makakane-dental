/* ==================================================================
   SAMPLES (reviews, team, before and after)
   ------------------------------------------------------------------
   Everything in this file is made up for the pitch, and the page marks
   each entry "Sample". Swap it for the practice's own before launch:
     - REVIEWS  real reviews, used with the patient's permission
     - TEAM     real names, roles and portraits (now Pexels stock photos)
     - CASES    real before-and-after photos, with written consent (now
                drawn illustrations in public/samples, 1280 x 688)
   ================================================================== */

import { SITE } from "@/components/ui/site";

export type Case = { id: "clean" | "white" | "chip" | "gap"; name: string; text: string; before: string; after: string };

export const CASES: Case[] = [
  { id: "clean", name: "Scale and polish", text: "Hardened tartar and surface stains are cleaned off the teeth and along the gums.", before: "Illustration of teeth with brown tartar along the gums", after: "Illustration of the same teeth, clean" },
  { id: "white", name: "Teeth whitening", text: "The shade of natural teeth is lightened. Results differ from person to person.", before: "Illustration of yellowed teeth", after: "Illustration of the same teeth in a lighter shade" },
  { id: "chip", name: "Chipped tooth", text: "Tooth-coloured filling material rebuilds the corner that broke off.", before: "Illustration of a front tooth with a broken corner", after: "Illustration of the same tooth rebuilt" },
  { id: "gap", name: "Missing tooth", text: "A bridge fills the gap, held by the teeth on either side of it.", before: "Illustration of a gap where a tooth is missing", after: "Illustration of the gap filled by a bridge" },
];

export type Review = { name: string; about: string; text: string };

export const REVIEWS: Review[] = [
  { name: "Palesa D.", about: "Nervous about dentists", text: "I said I was nervous when I sat down. Each step was explained first, and we stopped when I put my hand up." },
  { name: "Willem K.", about: "Root canal", text: "I had put it off for months. Knowing what would happen, and in what order, made it easier to say yes." },
  { name: "Keneilwe O.", about: "Child's check-up", text: "My daughter was allowed to hold the mirror first. She asked when we are going back." },
];

export type Person = { name: string; role: string; text: string; photo: string; pos: string };

export const TEAM: Person[] = [
  { name: SITE.dentist.name, role: "Dentist and owner", text: "Explains each step before it happens.", photo: "/samples/dentist.webp", pos: "50% 35%" },
  { name: "Karim A.", role: "Oral hygienist", text: "Cleaning and gum care, at your pace.", photo: "/samples/hygienist.webp", pos: "50% 40%" },
  { name: "Boitumelo S.", role: "Reception", text: "The first voice you hear when you phone.", photo: "/samples/reception.webp", pos: "50% 30%" },
];
