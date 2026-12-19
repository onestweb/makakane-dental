/* ==================================================================
   LOGO (Dr P Makakane)
   ------------------------------------------------------------------
   <Mark className="size-10" />    a pine crown over a rose root
   <Logo tone="dark" />            the small crown above "Makakane"

   From the brand kit: a tooth's crown in pine, resting on a rose root,
   soft and rounded.
   ================================================================== */

export const CROWN = "M24 70 C22 38 40 22 60 30 C80 22 98 38 96 70 Z";
export const CROWN_IN = "M42 70 V58 C42 46 52 42 60 44 C68 42 78 46 78 58 V70";
export const ROOT = "M44 70 V94 Q60 110 76 94 V70";

export function Mark({ className = "", line = "var(--brand)", diag = "var(--accent)", heavy = false }: { className?: string; line?: string; diag?: string; heavy?: boolean }) {
  const w = heavy ? 8 : 6;
  return (
    <svg viewBox="16 20 88 90" className={className} aria-hidden="true">
      <path d={ROOT} fill="none" stroke={diag} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
      <path d={CROWN} fill="none" stroke={line} strokeWidth={w} strokeLinejoin="round" />
      <path d={CROWN_IN} fill="none" stroke={line} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Logo({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  const ink = tone === "dark" ? "var(--brand)" : "#ffffff";
  return (
    <span className={`f-head inline-flex flex-col items-center leading-[0.9] ${className}`} style={{ color: ink }}>
      <span className="sr-only">Dr P Makakane</span>
      <Mark className="h-[0.62em] w-auto" line={ink} diag={tone === "dark" ? "var(--accent)" : "#f2a7b5"} />
      <span aria-hidden="true">Makakane</span>
    </span>
  );
}
