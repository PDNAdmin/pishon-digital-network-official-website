import Link from "next/link";
import type { ReactNode } from "react";
import { RevealText } from "@/components/motion/Reveal";

type Tone = "ink" | "paper" | "gold";

/**
 * Inner-page sign-off: a big statement, then one full-width link bar that floods on hover
 * (gold on ink and paper, ink on gold). Typographic on purpose: no 3D, no picker.
 */
export default function ClosingCTA({
  label,
  title,
  href,
  cta,
  note,
  tone = "ink",
}: {
  label: string;
  title: ReactNode;
  href: string;
  cta: string;
  note?: string;
  tone?: Tone;
}) {
  const bg = tone === "ink" ? "on-ink bg-ink text-paper" : tone === "gold" ? "bg-gold text-ink" : "bg-paper text-ink";
  const muted = tone === "ink" ? "text-grey-300" : "text-ink/75";
  const rule = tone === "ink" ? "border-paper" : "border-ink";
  const flood = tone === "gold" ? "before:bg-ink group-hover:text-gold" : "before:bg-gold group-hover:text-ink";

  return (
    <section className={`${bg} pt-24 lg:pt-36`}>
      <div className="container-pdn">
        <p className={`t-label ${muted}`}>{label}</p>
        <RevealText as="h2" className={`t-display balance mt-8 max-w-[14ch] [&_em]:not-italic [&_em]:underline [&_em]:decoration-[0.08em] [&_em]:underline-offset-[0.12em] ${tone === "gold" ? "[&_em]:decoration-ink" : "[&_em]:decoration-gold"}`}>
          {title}
        </RevealText>
        {note && <p className={`t-body-lg mt-8 max-w-[44ch] pretty ${muted}`}>{note}</p>}
      </div>
      <Link
        href={href}
        className={`group relative isolate mt-16 block overflow-hidden border-y-[3px] ${rule} lg:mt-24 before:absolute before:inset-0 before:-z-10 before:origin-bottom before:scale-y-0 before:transition-transform before:duration-500 before:ease-[var(--ease-out-expo)] hover:before:scale-y-100 focus-visible:before:scale-y-100 ${flood}`}
      >
        <span className="container-pdn flex items-center justify-between gap-6 py-7 transition-colors duration-300 lg:py-10">
          <span className="font-[family-name:var(--font-display)] text-[clamp(1.75rem,5vw,4.5rem)] font-semibold leading-none tracking-[-0.04em]">{cta}</span>
          <span
            aria-hidden
            className="font-[family-name:var(--font-display)] text-[clamp(2rem,6vw,5rem)] font-semibold leading-none transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-3"
          >
            →
          </span>
        </span>
      </Link>
    </section>
  );
}
