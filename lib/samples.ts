/* ==================================================================
   SAMPLES (reviews, team, before and after)
   ------------------------------------------------------------------
   Everything in this file is made up for the pitch, and the page marks
   each entry "Sample". Swap it for the practice's own before launch:
     - REVIEWS  real reviews, used with the patient's permission
     - TEAM     real names, roles and portraits (now Pexels stock photos)
     - CASES    real before-and-after photos, with written consent (now
                photos from published dental cases, CC BY 4.0, cropped
                to 1280 x 688)
   ================================================================== */

import { SITE } from "@/components/ui/site";

export type Case = { id: "clean" | "white" | "chip" | "gap"; name: string; text: string; before: string; after: string; credit: { by: string; href: string } };

export const CASES: Case[] = [
  { id: "white", name: "Teeth whitening", text: "The shade of natural teeth is lightened. Results differ from person to person.", before: "Upper front teeth with a yellow shade", after: "The same teeth in a lighter shade", credit: { by: "Mehra et al., Cureus", href: "https://doi.org/10.7759/cureus.119724" } },
  { id: "gap", name: "Missing teeth", text: "A bridge fills the gaps, held by the teeth on either side of them.", before: "Gaps on both sides of the two front teeth", after: "The same smile with the gaps filled by a bridge", credit: { by: "Rathod et al., Cureus", href: "https://doi.org/10.7759/cureus.114175" } },
  { id: "chip", name: "Chipped tooth", text: "Tooth-coloured filling material rebuilds the part that broke off.", before: "A front tooth with its lower edge broken off", after: "The same tooth rebuilt to match its neighbour", credit: { by: "Liu et al., Clinical Case Reports", href: "https://doi.org/10.1002/ccr3.73783" } },
  { id: "clean", name: "Tartar and gum care", text: "Hardened tartar is cleaned off and the swollen gums are treated.", before: "Teeth with brown tartar and swollen gums", after: "The same mouth, with clean teeth and healed gums", credit: { by: "Ghodpage et al., Cureus", href: "https://doi.org/10.7759/cureus.119182" } },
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
