"use client";
/**
 * The work index: projects grouped by industry, built to stay readable at any size.
 * - Filters: industry tabs (with counts) + a service switch (websites / AI assistants).
 * - "All" shows every industry as a group: the industry name and project count on the left
 *   (sticky on desktop), one plain row per project on the right: photo, business, place,
 *   the outcome in one sentence, what we built, arrow.
 * - `limitPerGroup` (homepage) caps rows per industry and adds "See all N" → /work?industry=…
 * - `syncUrl` (/work page) reads and writes ?industry= and ?service= so filtered views can be shared.
 * Used on the homepage (Our work) and on /work. Data: lib/work.ts.
 */
import Link from "next/link";
import CoverArt from "@/components/work/CoverArt";
import { useEffect, useMemo, useRef, useState } from "react";
import { CASES, SERVICE_LABEL, groupByIndustry, type CaseStudy, type Service } from "@/lib/work";
import { ScrollTrigger } from "@/components/motion/gsap";

const SERVICE_TONE: Record<Service, string> = { website: "bg-peri", assistant: "bg-green" };
const SERVICES: { key: "all" | Service; label: string }[] = [
  { key: "all", label: "Everything" },
  { key: "website", label: "Websites" },
  { key: "assistant", label: "AI assistants" },
];

function Row({ c, i }: { c: CaseStudy; i: number }) {
  return (
    <li className="animate-[bubble_.55s_var(--ease-out-expo)_both]" style={{ animationDelay: `${i * 55}ms` }}>
      <Link
        href={`/work/${c.slug}`}
        data-cursor="View"
        className="group grid grid-cols-[96px_1fr] items-center gap-x-4 gap-y-3 rounded-[24px] border-2 border-ink bg-paper p-2.5 pr-4 text-ink transition-colors duration-300 hover:bg-ink hover:text-paper focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-gold sm:grid-cols-[150px_1fr_auto] sm:gap-x-6 sm:p-2.5 sm:pr-5 lg:grid-cols-[176px_1fr_auto]"
      >
        <span className="relative aspect-[16/10] overflow-hidden rounded-[16px] border-2 border-ink bg-grey-200">
          <CoverArt c={c} size="sm" sizes="(min-width:1024px) 176px, (min-width:640px) 150px, 96px" photoClassName="transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.06]" />
        </span>

        <span className="min-w-0">
          <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span className="font-[family-name:var(--font-display)] text-[clamp(1.15rem,1rem+0.6vw,1.6rem)] font-semibold leading-tight tracking-[-0.03em]">{c.client}</span>
            {c.placeholder && (
              <span className="t-label rounded-full border-2 border-ink bg-coral px-2 py-0.5 text-[10px] text-ink">Sample</span>
            )}
            {c.concept && <span className="t-label rounded-full border-2 border-ink px-2 py-0.5 text-[10px]">Concept</span>}
          </span>
          {c.place && <span className="mt-0.5 block text-[14px] text-grey-500 transition-colors group-hover:text-grey-300">{c.place}</span>}
          <span className="mt-1.5 hidden max-w-[58ch] text-[15px] leading-snug text-ink/80 transition-colors group-hover:text-paper/85 sm:block">{c.headline}</span>
        </span>

        <span className="col-span-2 flex items-center justify-between gap-3 sm:col-span-1 sm:justify-end">
          <span className="flex flex-wrap gap-1.5">
            {c.services.map((s) => (
              <span key={s} className={`rounded-full border-2 border-ink px-2.5 py-1 text-[12px] font-bold text-ink ${SERVICE_TONE[s]}`}>
                {SERVICE_LABEL[s]}
              </span>
            ))}
          </span>
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold text-ink transition-transform duration-300 group-hover:translate-x-1" aria-hidden>
            →
          </span>
        </span>
      </Link>
    </li>
  );
}


/** /work page row: a ledger line. Number, business, place, outcome, what we built; the photo slides in on hover. */
function LedgerRow({ c, n, i }: { c: CaseStudy; n: number; i: number }) {
  return (
    <li className="animate-[bubble_.55s_var(--ease-out-expo)_both] border-b border-ink/15" style={{ animationDelay: `${i * 45}ms` }}>
      <Link
        href={`/work/${c.slug}`}
        data-cursor="View"
        className="group relative grid grid-cols-[2.5rem_1fr_auto] items-center gap-x-4 gap-y-1 py-5 text-ink transition-colors duration-300 hover:bg-ink hover:text-paper focus-visible:bg-ink focus-visible:text-paper focus-visible:outline-none md:grid-cols-[3.5rem_minmax(0,1.1fr)_minmax(0,1.6fr)_10rem_3rem] md:px-3 lg:py-6"
      >
        <span className="self-start pt-1.5 font-mono text-[13px] text-grey-500 transition-colors group-hover:text-gold md:self-center md:pt-0">{String(n).padStart(2, "0")}</span>
        <span className="min-w-0">
          <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span className="font-[family-name:var(--font-display)] text-[clamp(1.35rem,1.1rem+1vw,2.1rem)] font-semibold leading-[1.05] tracking-[-0.035em]">{c.client}</span>
            {c.placeholder && <span className="rounded-full border border-current px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.06em] opacity-70">Sample</span>}
            {c.concept && <span className="rounded-full border border-current px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.06em] opacity-70">Concept</span>}
          </span>
          {c.place && <span className="mt-1 block text-[14px] text-grey-500 transition-colors group-hover:text-grey-300">{c.place}</span>}
        </span>
        <span className="col-span-3 col-start-2 row-start-2 text-[15px] leading-snug text-ink/80 transition-colors group-hover:text-paper/85 md:col-span-1 md:col-start-auto md:row-start-auto md:text-[16px]">
          {c.headline}
        </span>
        <span className="col-start-2 row-start-3 font-mono text-[12px] uppercase tracking-[0.06em] text-grey-500 transition-colors group-hover:text-gold md:col-start-auto md:row-start-auto">
          {c.services.map((s) => SERVICE_LABEL[s]).join(" + ")}
        </span>
        <span className="col-start-3 row-start-1 flex justify-end md:col-start-auto md:row-start-auto">
          <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-current text-[16px] transition-[transform,background-color,color,border-color] duration-300 group-hover:translate-x-1 group-hover:border-gold group-hover:bg-gold group-hover:text-ink" aria-hidden>
            →
          </span>
        </span>
        {/* photo preview (desktop): slides out from the arrow on hover */}
        <span
          aria-hidden
          className="pointer-events-none absolute right-20 top-1/2 z-10 hidden aspect-[4/3] w-[220px] -translate-y-1/2 scale-90 overflow-hidden rounded-[16px] opacity-0 shadow-[0_24px_60px_rgba(15,15,16,0.35)] transition-[opacity,transform] duration-500 ease-[var(--ease-out-expo)] group-hover:scale-100 group-hover:opacity-100 lg:block"
        >
          <CoverArt c={c} size="md" sizes="220px" />
        </span>
      </Link>
    </li>
  );
}

export default function WorkIndex({
  limitPerGroup,
  syncUrl = false,
  variant = "cards",
}: {
  limitPerGroup?: number;
  syncUrl?: boolean;
  /** cards: homepage rows. ledger: the /work archive (type-led, monochrome). */
  variant?: "cards" | "ledger";
}) {
  const ledger = variant === "ledger";
  const [ind, setInd] = useState("all");
  const [svc, setSvc] = useState<"all" | Service>("all");

  // /work?industry=…&service=…
  useEffect(() => {
    if (!syncUrl) return;
    const q = new URLSearchParams(window.location.search);
    const i = q.get("industry"), s = q.get("service");
    if (i) setInd(i);
    if (s === "website" || s === "assistant") setSvc(s);
  }, [syncUrl]);
  useEffect(() => {
    if (!syncUrl) return;
    const q = new URLSearchParams(window.location.search);
    if (ind === "all") q.delete("industry"); else q.set("industry", ind);
    if (svc === "all") q.delete("service"); else q.set("service", svc);
    const qs = q.toString();
    window.history.replaceState(window.history.state, "", `${window.location.pathname}${qs ? `?${qs}` : ""}`);
  }, [ind, svc, syncUrl]);

  // filtering changes the page height: re-measure every scroll animation below (pinned sections)
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [ind, svc]);

  const allGroups = useMemo(() => groupByIndustry(CASES), []);
  const byService = useMemo(() => (svc === "all" ? CASES : CASES.filter((c) => c.services.includes(svc))), [svc]);
  const groups = useMemo(() => groupByIndustry(byService), [byService]);
  const shown = ind === "all" ? groups : groups.filter((g) => g.key === ind);
  const countFor = (key: string) => groups.find((g) => g.key === key)?.items.length ?? 0;

  return (
    <div>
      {/* filters */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div role="tablist" aria-label="Filter by industry" className={`-mx-[var(--gutter)] flex overflow-x-auto ${ledger ? "gap-4" : "gap-2"} px-[var(--gutter)] pb-1 [scrollbar-width:none] lg:mx-0 lg:flex-wrap lg:px-0`}>
          {[{ key: "all", industry: "All industries" }, ...allGroups].map((g) => {
            const on = ind === g.key;
            const n = g.key === "all" ? byService.length : countFor(g.key);
            return (
              <button
                key={g.key}
                type="button"
                role="tab"
                aria-selected={on}
                disabled={n === 0}
                onClick={() => setInd(g.key)}
                className={
                  ledger
                    ? `relative flex h-11 shrink-0 items-start gap-1 px-1 text-[17px] font-semibold transition-colors disabled:opacity-35 ${on ? "text-ink" : "text-grey-500 hover:text-ink"}`
                    : `flex h-11 shrink-0 items-center gap-2 rounded-full border-2 border-ink pl-4 pr-2 text-[14px] font-bold transition-[background-color,color,scale] duration-200 active:scale-95 disabled:opacity-35 ${
                        on ? "bg-ink text-paper" : "bg-paper text-ink hover:bg-gold"
                      }`
                }
              >
                {g.industry}
                {ledger ? (
                  <>
                    <sup className="mt-1 font-mono text-[11px]">{n}</sup>
                    {on && <span aria-hidden className="absolute inset-x-1 bottom-1 h-[3px] bg-gold" />}
                  </>
                ) : (
                  <span className={`flex h-7 min-w-7 items-center justify-center rounded-full px-1.5 font-mono text-[12px] ${on ? "bg-gold text-ink" : "bg-ink/[0.07]"}`}>{n}</span>
                )}
              </button>
            );
          })}
        </div>

        <div role="radiogroup" aria-label="Filter by service" className="flex w-fit shrink-0 rounded-full border-2 border-ink p-1">
          {SERVICES.map((s) => {
            const on = svc === s.key;
            return (
              <button
                key={s.key}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => setSvc(s.key)}
                className={`h-9 rounded-full px-4 text-[13px] font-bold transition-colors ${on ? "bg-ink text-paper" : "text-ink hover:bg-ink/[0.07]"}`}
              >
                {s.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* groups */}
      <div key={`${ind}-${svc}`} className={`mt-10 flex flex-col lg:mt-12 ${ledger ? "gap-14 lg:gap-20" : "gap-10 lg:gap-12"}`}>
        {shown.length === 0 && (
          <p className="rounded-[24px] border-2 border-dashed border-ink/30 p-10 text-center text-grey-500">
            No projects in this view yet.{" "}
            <button type="button" className="font-bold text-ink underline underline-offset-4" onClick={() => { setInd("all"); setSvc("all"); }}>
              Show everything
            </button>
          </p>
        )}
        {ledger &&
          shown.map((g, gi) => (
            <section key={g.key} data-work-group aria-labelledby={`ind-${g.key}`}>
              <div className="flex items-end justify-between gap-4 border-b-[3px] border-ink pb-3">
                <h3 id={`ind-${g.key}`} className="font-[family-name:var(--font-display)] text-[clamp(2rem,1.4rem+2.4vw,3.75rem)] font-semibold leading-[0.95] tracking-[-0.05em]">
                  {g.industry}
                </h3>
                <p className="shrink-0 pb-1 font-mono text-[12px] uppercase tracking-[0.06em] text-grey-500">
                  {g.items.length} {g.items.length === 1 ? "project" : "projects"}
                </p>
              </div>
              <ul>
                {g.items.map((c, i) => (
                  <LedgerRow key={c.slug} c={c} n={CASES.indexOf(c) + 1} i={gi * 2 + i} />
                ))}
              </ul>
            </section>
          ))}
        {!ledger && shown.map((g, gi) => {
          const items = limitPerGroup ? g.items.slice(0, limitPerGroup) : g.items;
          const more = g.items.length - items.length;
          return (
            <section key={g.key} data-work-group aria-labelledby={`ind-${g.key}`} className="grid gap-5 border-t-2 border-ink pt-5 lg:grid-cols-12 lg:gap-8 lg:pt-7">
              <div className="lg:col-span-3">
                <div className="flex items-baseline justify-between gap-4 lg:sticky lg:top-28 lg:block">
                  <h3 id={`ind-${g.key}`} className="font-[family-name:var(--font-display)] text-[clamp(1.6rem,1.2rem+1.3vw,2.5rem)] font-semibold leading-[1] tracking-[-0.04em]">
                    {g.industry}
                  </h3>
                  <p className="shrink-0 font-mono text-[12px] uppercase tracking-[0.06em] text-grey-500 lg:mt-3">
                    {g.items.length} {g.items.length === 1 ? "project" : "projects"}
                  </p>
                </div>
              </div>
              <div className="lg:col-span-9">
                <ul className="flex flex-col gap-3">
                  {items.map((c, i) => (
                    <Row key={c.slug} c={c} i={gi * 2 + i} />
                  ))}
                </ul>
                {more > 0 && (
                  <Link href={`/work?industry=${g.key}`} className="group mt-3 inline-flex items-center gap-2 text-[15px] font-bold underline decoration-2 underline-offset-4">
                    See all {g.items.length} {g.industry.toLowerCase()} projects
                    <span className="transition-transform group-hover:translate-x-1" aria-hidden>→</span>
                  </Link>
                )}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
