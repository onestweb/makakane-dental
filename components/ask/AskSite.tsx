"use client";

/* ==================================================================
   ASK + WHATSAPP (Dr P Makakane)
   ------------------------------------------------------------------
   The button is the site's tall arched window. Two soft rings breathe
   slowly behind it, and the view inside fades from the crown and rose
   root to WhatsApp. Nothing jumps, because calm is this practice's idea.

   The logic is in AskWidget.tsx, the answers in answers.ts and the
   look in ask.css (THEME). Only the words and the button live here.
   ================================================================== */

import { Mark } from "@/components/ui/brand/Logo";
import AskWidget, { WaGlyph, type AskConfig, type AskLang } from "./AskWidget";
import "./ask.css";

function Launcher({ lang }: { lang: AskLang }) {
  return (
    <span className="mk-wrap">
      <span className="mk-ring" />
      <span className="mk-ring two" />
      <span className="mk-arch">
        <span className="mk-view">
          <Mark heavy line="#ffffff" diag="#f2a7b5" />
          <b>{lang === "af" ? "Vra ons" : "Ask us"}</b>
        </span>
        <span className="mk-view wa">
          <WaGlyph />
          <b>WhatsApp</b>
        </span>
      </span>
    </span>
  );
}

const CONFIG: AskConfig = {
  id: "mk",
  mark: <Mark />,
  en: {
    assistant: "Ask Makakane",
    greet: "Hello, and take your time. You can ask about a first visit, feeling nervous, our hours or where we are.",
    quick: ["I feel nervous about the dentist", "What happens at a first visit?"],
  },
  af: {
    assistant: "Vra Makakane",
    greet: "Hallo, en vat jou tyd. Jy kan vra oor 'n eerste besoek, senuwees, ons ure of waar ons is.",
    quick: ["Ek is bang vir die tandarts", "Wat gebeur by die eerste besoek?"],
  },
  launcher: ({ lang }) => <Launcher lang={lang} />,
};

export default function AskSite() {
  return <AskWidget config={CONFIG} />;
}
