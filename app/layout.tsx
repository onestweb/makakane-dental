import type { Metadata, Viewport } from "next";
import { Gloock, Mulish } from "next/font/google";
import { GooFilter } from "@/components/buttons/Button";
import Footer from "@/components/ui/footer/Footer";
import Assistant from "@/components/ui/assistant/Assistant";
import HashSettle from "@/components/ui/motion/HashSettle";
import { SmoothScroll } from "@/components/ui/motion/motion";
import Navbar from "@/components/ui/navbar/Navbar";
import { SITE } from "@/components/ui/site";
import "./globals.css";

// Gloock: a soft, high-contrast serif that feels calm and personal. Mulish: round and gentle for reading.
const headingFont = Gloock({ variable: "--font-heading-face", subsets: ["latin"], weight: "400", display: "swap" });
const bodyFont = Mulish({ variable: "--font-body-face", subsets: ["latin"], weight: ["400", "500", "600", "700"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} | Calm, respectful dental care in Doorn, Welkom`, template: `%s | ${SITE.name}` },
  description: SITE.description,
  robots: SITE.verified ? undefined : { index: false, follow: false },
  openGraph: { type: "website", locale: "en_ZA", siteName: SITE.name, title: `${SITE.name}: ${SITE.tagline}`, description: SITE.description, images: ["/photos/clip-1.jpg"] },
};

export const viewport: Viewport = { themeColor: "#1f4d45" };

/* Every page: smooth scroll, navbar, the page in <main>, footer and the
   "Ask us anything" assistant (which carries the WhatsApp hand-off). */
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-ZA" className={`${headingFont.variable} ${bodyFont.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-control focus:bg-brand focus:px-5 focus:py-3 focus:text-white">
          Skip to content
        </a>
        <GooFilter />
        <SmoothScroll />
        <HashSettle />
        <Navbar />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <Assistant />
      </body>
    </html>
  );
}
