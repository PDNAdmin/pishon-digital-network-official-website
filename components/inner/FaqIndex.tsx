"use client";
import { useId, useState, type ReactNode } from "react";

export type QA = { q: string; a: string };

type Tone = "ink" | "paper" | "gold";
const TONE: Record<Tone, { bg: string; text: string; muted: string; rule: string; active: string; num: string; hover: string }> = {
  ink: { bg: "on-ink bg-ink", text: "text-paper", muted: "text-grey-300", rule: "border-paper/20", active: "text-gold", num: "text-gold", hover: "hover:text-paper" },
  paper: { bg: "bg-paper", text: "text-ink", muted: "text-grey-500", rule: "border-ink/15", active: "text-ink", num: "text-ink", hover: "hover:text-ink" },
  gold: { bg: "bg-gold", text: "text-ink", muted: "text-ink/70", rule: "border-ink/20", active: "text-ink", num: "text-ink", hover: "hover:text-ink" },
};

/**
 * Inner-page FAQ, built like an index: questions as a numbered list on the left, the chosen
 * answer set large on the right (desktop). On phones it folds into an accordion.
 * Deliberately not the homepage's chat FAQ.
 */
export default function FaqIndex({
  items,
  label,
  title,
  tone = "ink",
}: {
  items: QA[];
  label: string;
  title: ReactNode;
  tone?: Tone;
}) {
  const [open, setOpen] = useState(0);
  const [mOpen, setMOpen] = useState<number | null>(0);
  const id = useId();
  const t = TONE[tone];
  const n = (i: number) => String(i + 1).padStart(2, "0");

  return (
    <section aria-labelledby={`${id}-title`} className={`${t.bg} ${t.text} py-24 lg:py-36`}>
      <div className="container-pdn">
        <p className={`t-label ${t.muted}`}>{label}</p>
        <h2 id={`${id}-title`} className="t-h1 balance mt-6 max-w-[18ch]">
          {title}
        </h2>

        {/* desktop: index + answer */}
        <div className="mt-16 hidden grid-cols-12 gap-x-6 lg:grid">
          <ol role="tablist" aria-orientation="vertical" aria-label="Questions" className={`col-span-6 border-t ${t.rule}`}>
            {items.map((it, i) => {
              const on = open === i;
              return (
                <li key={it.q} className={`border-b ${t.rule}`}>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={on}
                    aria-controls={`${id}-panel`}
                    onClick={() => setOpen(i)}
                    onMouseEnter={() => setOpen(i)}
                    className={`group grid w-full grid-cols-[3.5rem_1fr_auto] items-center gap-4 py-5 text-left transition-colors duration-200 ${on ? t.active : `${t.muted} ${t.hover}`}`}
                  >
                    <span className={`font-mono text-[13px] ${on ? t.num : ""}`}>{n(i)}</span>
                    <span className={`text-[20px] font-semibold leading-snug ${on ? "" : "opacity-80"}`}>{it.q}</span>
                    <span
                      aria-hidden
                      className={`text-[22px] transition-transform duration-300 ease-[var(--ease-out-expo)] ${on ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0"}`}
                    >
                      →
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
          <div id={`${id}-panel`} role="tabpanel" aria-live="polite" className="col-span-5 col-start-8">
            <div className="sticky top-32">
              <p className={`font-[family-name:var(--font-display)] text-[120px] font-semibold leading-[0.8] tracking-[-0.06em] ${t.num}`} aria-hidden>
                {n(open)}
              </p>
              <p key={open} className="t-h3 mt-8 balance animate-[bubble_.4s_var(--ease-out-expo)]">
                {items[open].q}
              </p>
              <p key={`a${open}`} className={`t-body-lg mt-5 pretty animate-[bubble_.5s_var(--ease-out-expo)] ${tone === "ink" ? "text-paper/90" : "text-ink/85"}`}>
                {items[open].a}
              </p>
            </div>
          </div>
        </div>

        {/* phones and tablets: accordion */}
        <ul className={`mt-12 border-t lg:hidden ${t.rule}`}>
          {items.map((it, i) => {
            const on = mOpen === i;
            return (
              <li key={it.q} className={`border-b ${t.rule}`}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={on}
                    aria-controls={`${id}-m${i}`}
                    onClick={() => setMOpen(on ? null : i)}
                    className="grid w-full grid-cols-[2.5rem_1fr_auto] items-start gap-3 py-5 text-left"
                  >
                    <span className={`pt-1 font-mono text-[13px] ${t.num}`}>{n(i)}</span>
                    <span className="text-[18px] font-semibold leading-snug">{it.q}</span>
                    <span aria-hidden className={`pt-0.5 text-[22px] leading-none transition-transform duration-300 ${on ? "rotate-45" : ""}`}>
                      +
                    </span>
                  </button>
                </h3>
                <div
                  id={`${id}-m${i}`}
                  role="region"
                  className="grid transition-[grid-template-rows] duration-500 ease-[var(--ease-out-expo)]"
                  style={{ gridTemplateRows: on ? "1fr" : "0fr" }}
                >
                  <div className="overflow-hidden">
                    <p className={`pb-6 pl-[3.25rem] pretty ${tone === "ink" ? "text-paper/90" : "text-ink/85"}`}>{it.a}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
