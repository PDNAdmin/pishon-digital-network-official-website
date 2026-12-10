/**
 * /work: every project as its own full-width band of solid colour (black, gold, white in turn),
 * a large cover on one side and the story's opening on the other. Data: lib/work.ts.
 */
import Link from "next/link";
import CoverArt from "@/components/work/CoverArt";
import { CASES, SERVICE_LABEL } from "@/lib/work";

const TONES = [
  { band: "on-ink bg-ink text-paper", meta: "text-grey-300", body: "text-paper/80", cta: "bg-gold text-ink" },
  { band: "bg-gold text-ink", meta: "text-ink/70", body: "text-ink/85", cta: "bg-ink text-gold" },
  { band: "bg-paper text-ink", meta: "text-grey-500", body: "text-ink/80", cta: "bg-ink text-gold" },
];

export default function WorkShowcase() {
  return (
    <ol>
      {CASES.map((c, n) => {
        const t = TONES[n % TONES.length];
        const flip = n % 2 === 1;
        return (
          <li key={c.slug} className={t.band}>
            <Link href={`/work/${c.slug}`} data-cursor="View" className="group block focus-visible:outline-none">
              <div className="container-pdn grid grid-cols-12 items-center gap-x-6 gap-y-8 py-14 lg:gap-x-12 lg:py-24">
                <div className={`relative col-span-12 aspect-[16/11] overflow-hidden rounded-[24px] lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
                  <CoverArt
                    c={c}
                    size="md"
                    sizes="(min-width:1024px) 56vw, 100vw"
                    photoClassName="transition-transform duration-[1100ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.05]"
                  />
                </div>
                <div className={`col-span-12 lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
                  <p className={`flex flex-wrap items-baseline gap-x-4 gap-y-1 font-mono text-[13px] uppercase tracking-[0.08em] ${t.meta}`}>
                    <span>{String(n + 1).padStart(2, "0")}</span>
                    <span>{[c.industry, c.place].filter(Boolean).join(" · ")}</span>
                  </p>
                  <h3 className="mt-5 font-[family-name:var(--font-display)] text-[clamp(2.4rem,1.6rem+3vw,4.75rem)] font-semibold leading-[0.95] tracking-[-0.05em] balance">
                    {c.client}
                  </h3>
                  <p className={`t-body-lg mt-6 max-w-[40ch] pretty ${t.body}`}>{c.headline}</p>
                  <div className="mt-8 flex items-center gap-4">
                    <span className={`inline-flex h-12 items-center gap-3 rounded-full px-6 text-[15px] font-bold ${t.cta}`}>
                      Read the case study
                      <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden>→</span>
                    </span>
                    <span className={`font-mono text-[12px] uppercase tracking-[0.06em] ${t.meta}`}>{c.services.map((s) => SERVICE_LABEL[s]).join(" + ")}</span>
                  </div>
                </div>
              </div>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
