/* ==================================================================
   LOGO (Dr P Makakane)
   ------------------------------------------------------------------
   <Mark className="size-10" />    the practice's tooth, in its own colours
   <Mark line="#fff" diag="..." /> the same tooth in two flat colours
   <Logo tone="dark" />            the tooth beside "Makakane"

   Redrawn by hand from a photo of the practice's business card: an
   indigo crown with a swoosh over blue roots, and three small stars.
   Swap in the original artwork if the practice can send the file.
   ================================================================== */

import { useId } from "react";

export const CROWN =
  "M190 435C150 505 160 640 243 688C240 560 245 480 270 430C300 365 360 335 420 340C500 345 570 410 650 440C740 470 820 455 900 415C980 375 1060 355 1110 370C1170 385 1195 440 1200 510C1260 470 1310 430 1352 392C1310 460 1250 510 1190 555C1080 640 900 720 760 775C620 825 470 835 350 812C220 780 130 700 122 610C118 540 145 480 190 435ZM345 742C335 650 335 560 350 500C365 450 410 420 470 425C540 430 590 475 660 505C740 530 830 515 900 480C960 450 1030 435 1065 465C1100 500 1112 540 1113 575C980 650 850 695 740 725C600 760 460 770 345 742Z";
export const ROOTS =
  "M133 768C180 830 240 885 330 897C480 910 640 880 775 826C940 755 1115 660 1262 535C1245 575 1228 592 1210 605C1205 760 1180 880 1120 1000C1085 1080 1050 1160 1015 1215C975 1275 925 1292 880 1278C820 1250 790 1150 765 1060C745 985 715 935 650 950C685 912 735 905 770 955C815 1020 825 1100 865 1165C895 1205 935 1210 965 1175C1030 1080 1085 880 1112 690C930 818 740 940 412 945C425 1000 455 1090 490 1155C510 1170 540 1165 555 1135C595 1070 615 985 680 960C710 965 722 985 727 1012C690 1000 665 1020 645 1065C610 1150 580 1265 510 1272C430 1260 360 1080 315 930C240 915 165 870 133 768Z";

/** A four-pointed star with a small second cross, as on the card. */
const star = (x: number, y: number, r: number) => {
  const pts = Array.from({ length: 16 }, (_, i) => {
    const d = i % 2 ? r * 0.16 : i % 4 ? r * 0.42 : r;
    const a = (i * Math.PI) / 8;
    return `${(x + d * Math.sin(a)).toFixed(1)} ${(y - d * Math.cos(a)).toFixed(1)}`;
  });
  return `M${pts.join("L")}Z`;
};
const STARS_TOP = star(1252, 366, 76) + star(1405, 322, 80);
const STAR_LOW = star(1320, 570, 76);

export function Mark({ className = "", line, diag }: { className?: string; line?: string; diag?: string }) {
  const id = useId();
  const top = line ?? `url(#${id}a)`;
  const low = diag ?? `url(#${id}b)`;
  return (
    <svg viewBox="110 236 1385 1056" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}a`} gradientUnits="userSpaceOnUse" x1="120" y1="700" x2="1350" y2="400">
          <stop stopColor="#1c164d" />
          <stop offset="1" stopColor="#34508f" />
        </linearGradient>
        <linearGradient id={`${id}b`} gradientUnits="userSpaceOnUse" x1="130" y1="800" x2="1250" y2="1000">
          <stop stopColor="#1f4f99" />
          <stop offset="1" stopColor="#2f8ed0" />
        </linearGradient>
      </defs>
      <path d={CROWN} fill={top} fillRule="evenodd" />
      <path d={STARS_TOP} fill={top} />
      <path d={ROOTS} fill={low} />
      <path d={STAR_LOW} fill={low} />
    </svg>
  );
}

export function Logo({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  const dark = tone === "dark";
  return (
    <span className={`f-head inline-flex items-center gap-[0.22em] leading-[0.9] ${className}`} style={{ color: dark ? "var(--brand)" : "#ffffff" }}>
      <span className="sr-only">Dr P Makakane</span>
      <Mark className="h-[1.2em] w-auto shrink-0" line={dark ? undefined : "#ffffff"} diag={dark ? undefined : "var(--on-dark)"} />
      <span aria-hidden="true">Makakane</span>
    </span>
  );
}
