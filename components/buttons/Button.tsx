/* ==================================================================
   BUTTON (the one button for the whole site)
   ------------------------------------------------------------------
   <Button href="/contact">Book gently</Button>
   <Button variant="light" href={whatsappHref()} external>WhatsApp us</Button>
   <Button type="submit" variant="sage">Send</Button>

   Props: href (makes it a link), external (new tab), variant
   ("solid" | "sage" | "light" | "ghost"), size ("md" | "lg"),
   onClick, type, className, arrow, children.

   Liquid arrow (from kopp's "11 buttons", details.so Vault): a soft
   pill with a round arrow at its end. On hover the round arrow pulls
   away from the pill like a drop of liquid, stretching a bridge of
   colour before it lets go (an SVG goo filter), and turns from
   slanted to pointing forward. Unhurried, like the practice.
   ================================================================== */

import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  href?: string;
  external?: boolean;
  variant?: "solid" | "sage" | "light" | "ghost";
  size?: "md" | "lg";
  type?: "button" | "submit";
  onClick?: () => void;
  className?: string;
  arrow?: boolean;
};

const V = {
  solid: { fill: "#f2a7b5", ink: "text-brand" },
  sage: { fill: "#1f4d45", ink: "text-white" },
  light: { fill: "#ffffff", ink: "text-brand" },
  ghost: { fill: "#f8ecec", ink: "text-brand" },
};

export function buttonClasses(variant: Props["variant"] = "solid", size: Props["size"] = "md") {
  return `group relative isolate inline-flex items-center font-bold ${size === "lg" ? "min-h-14 pl-7 pr-[4.25rem] mr-14 text-[17px]" : "min-h-12 pl-6 pr-[3.75rem] mr-12 text-[15px]"} ${V[variant].ink}`;
}

/** The goo filter, rendered once per page by the layout */
export function GooFilter() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      <filter id="goo" x="-20%" y="-60%" width="140%" height="220%">
        <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="b" />
        <feColorMatrix in="b" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9" />
      </filter>
    </svg>
  );
}

export default function Button({ children, href, external, variant = "solid", size = "md", type = "button", onClick, className = "", arrow = true }: Props) {
  const d = size === "lg" ? "size-11" : "size-10";
  const shift = size === "lg" ? "group-hover:translate-x-[3.6rem]" : "group-hover:translate-x-[3.2rem]";
  const fill = V[variant].fill;
  const inner = (
    <>
      <span aria-hidden="true" className="absolute -inset-y-4 -left-4 -right-24 -z-10" style={{ filter: "url(#goo)" }}>
        <span className="absolute inset-y-4 left-4 right-24 rounded-full" style={{ background: fill }} />
        {arrow && <span className={`absolute right-[6.4rem] top-1/2 -translate-y-1/2 rounded-full transition-transform duration-[800ms] ease-[cubic-bezier(.45,1.55,.4,1)] ${d} ${shift}`} style={{ background: fill }} />}
      </span>
      <span className="py-2">{children}</span>
      {arrow && (
        <span aria-hidden="true" className={`absolute right-2 top-1/2 grid -translate-y-1/2 place-items-center transition-transform duration-[800ms] ease-[cubic-bezier(.45,1.55,.4,1)] ${d} ${shift}`}>
          <svg viewBox="0 0 24 24" className="size-4 -rotate-45 transition-transform delay-150 duration-500 ease-site group-hover:rotate-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </span>
      )}
    </>
  );
  const cls = `${buttonClasses(variant, size)} ${arrow ? "" : "!mr-0 !pr-7"} ${className}`;
  if (href) {
    return external ? (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {inner}
      </a>
    ) : (
      <Link href={href} className={cls}>
        {inner}
      </Link>
    );
  }
  return (
    <button type={type} onClick={onClick} className={cls}>
      {inner}
    </button>
  );
}
