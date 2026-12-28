/* ==================================================================
   SITE (shared content for the whole site)
   ------------------------------------------------------------------
   The one place for the practice's name, contact details, hours and
   links. The navbar, footer, assistant, WhatsApp hand-off, contact
   page and metadata all read from here.

   TO CONFIRM before launch (search the code for CONFIRM):
     - WhatsApp number (onestweb's own number is used for the demo)
     - opening hours (typical practice hours are used for the demo)
     - dentist's full first name and HPCSA registration
     - which treatments the practice offers (lib/content.ts)

   Sections in this file:
     1. BUSINESS
     2. LINKS
   ================================================================== */

/* ==================================================================
   1. BUSINESS
   ================================================================== */

export const SITE = {
  name: "Dr P Makakane Dental",
  short: "Makakane",
  tagline: "Calm, respectful dental care in Doorn.",
  description: "Dr P Makakane, 4 Tana Street, Doorn, Welkom. A calm, respectful approach to dental care, with room to say what worries you before treatment. Call 081 273 9903.",
  url: "https://makakane.onestweb.co.za", // CONFIRM the final domain
  verified: false, // demo: keeps search engines out until the practice approves
  street: "4 Tana Street",
  streetLine2: "Doorn",
  town: "Welkom",
  province: "Free State",
  postal: "9469", // from the business card
  addressLine: "4 Tana Street, Doorn",
  maps: "https://www.google.com/maps/search/?api=1&query=4+Tana+Street,+Doorn,+Welkom",
  mapEmbed: "https://www.google.com/maps?q=4+Tana+Street,+Doorn,+Welkom&output=embed",
  landmark: "On Tana Street in Doorn", // CONFIRM
  phone: { display: "081 273 9903", tel: "+27812739903" }, // the main number: Google listing, and marked by pen on the business card
  phone2: { display: "082 488 5067", tel: "+27824885067" }, // second number on the business card
  email: "drmakakane@yahoo.com", // from the business card
  whatsapp: {
    number: "27672993797", // DEMO: onestweb's own number, so no message reaches the practice. CONFIRM the practice's before launch (was 27812739903)
    message: "Hi Dr P Makakane Dental, I have a question.",
  },
  /** Demo hours: typical practice hours until the practice confirms. CONFIRM */
  hours: [
    {days: "Mon-Fri", open: "08:00", close: "17:00"},
    {days: "Sat", open: "08:00", close: "12:00"},
    {days: "Sun", closed: true},
  ] as { days: string; open?: string; close?: string; closed?: boolean }[],
  holidays: "Please call to check public holiday hours.", // CONFIRM
  dentist: {
    name: "Dr P Makakane", // CONFIRM full name
    title: "Dental Surgeon", // this and the next two lines are from the business card
    qualification: "B.D.S. (Russia)",
    practiceNo: "5450659",
    // CONFIRM the HPCSA registration before adding it
  },
  credit: { label: "Website by onestweb", href: "https://onestweb.co.za" },
};

/* ==================================================================
   2. LINKS
   ================================================================== */

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Treatments", href: "/treatments" },
] as const;

/** The one main action, in the navbar, the phone menu and the pages. */
export const CTA = { label: "Book Appointment", href: "/#book" } as const;

export const FOOTER_LINKS: { label: string; href: string }[] = [
  ...NAV_LINKS,
  { label: "If you feel nervous", href: "/about#stop-signal" },
  { label: "Your first visit", href: "/about#first-hour" },
  { label: "Hours and map", href: "/#find-us" },
  CTA,
  { label: "Privacy", href: "/privacy" },
];

export const whatsappHref = (text: string = SITE.whatsapp.message) =>
  `https://wa.me/${SITE.whatsapp.number}?text=${encodeURIComponent(text)}`;
