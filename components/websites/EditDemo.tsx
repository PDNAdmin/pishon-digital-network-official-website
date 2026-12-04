"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import SectionHeader from "@/components/ui/SectionHeader";
import SiteMock, { DEFAULT_SITE, PhoneFrame, type SiteData, type SiteKey } from "./SiteMock";

/* "Update it yourself": change a price, the hours, a notice or the photo, and the live site updates. */
const HOURS = ["9am – 3pm", "10am – 2pm", "Closed"];
const PHOTOS = [
  { src: "/images/photos/hero-clinic.jpg", label: "Team photo" },
  { src: "/images/chat/clinic-room.jpg", label: "Treatment room" },
];
const NOTICE = "Closed Monday 1 October for the public holiday. Online booking stays open.";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="border-t-2 border-ink/10 py-6">
      <p className="mb-4 text-[15px] font-bold">{label}</p>
      {children}
    </div>
  );
}

export default function EditDemo() {
  const [d, setD] = useState<SiteData>(DEFAULT_SITE);
  const [focus, setFocus] = useState<SiteKey>("hero");
  const [hl, setHl] = useState<SiteKey | null>(null);
  const [saved, setSaved] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const change = (patch: Partial<SiteData>, f: SiteKey, h: SiteKey | null) => {
    setD((x) => ({ ...x, ...patch }));
    setFocus(f);
    setHl(h);
    setSaved((n) => n + 1);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setHl(null), 2600);
  };
  useEffect(() => () => clearTimeout(timer.current), []);

  const price = (delta: number) => change({ whitening: Math.max(50000, Math.min(250000, d.whitening + delta)) }, "whitening", "whitening");

  return (
    <section className="section-pad bg-gold text-ink">
      <div className="container-pdn">
        <SectionHeader
          index="03"
          label="Yours to update"
          onColor
          title={<>Change a price in ten seconds. <span className="rounded-[14px] bg-ink px-3 text-gold [box-decoration-break:clone]">No developer needed.</span></>}
          aside="New prices, holiday hours, a fresh photo: you do it yourself from your phone. Try it. Change something on the left and watch the site."
        />
        <div className="mt-14 grid grid-cols-12 items-start gap-x-6 gap-y-12 lg:mt-20">
          {/* the owner's dashboard */}
          <div className="col-span-12 rounded-[32px] border-[3px] border-ink bg-paper p-6 shadow-[10px_10px_0_var(--color-ink)] sm:p-8 lg:col-span-6 lg:col-start-1">
            <div className="flex items-center justify-between gap-4 pb-6">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-ink text-gold" aria-hidden>
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 20h4L19 9l-4-4L4 16v4Z" /><path d="m13.5 6.5 4 4" /></svg>
                </span>
                <div>
                  <p className="font-[family-name:var(--font-display)] text-[20px] font-semibold tracking-[-0.02em]">Your website</p>
                  <p className="text-sm text-grey-500">Bright Smile Dental · editing</p>
                </div>
              </div>
              <span key={saved} className={`flex items-center gap-2 rounded-full border-2 border-ink px-3 py-1.5 text-[13px] font-bold ${saved ? "animate-[pop_.5s_var(--ease-out-expo)] bg-ink text-gold" : "bg-paper text-grey-500"}`} aria-live="polite">
                <span className={`h-2 w-2 rounded-full ${saved ? "bg-gold" : "bg-grey-500"}`} />
                {saved ? "Published · just now" : "Up to date"}
              </span>
            </div>

            <Field label="Teeth whitening price">
              <div className="flex items-center gap-3">
                <button type="button" onClick={() => price(-5000)} aria-label="Lower the price by 5,000 naira" className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-ink text-xl font-bold transition-colors hover:bg-ink hover:text-paper active:scale-95">−</button>
                <span key={d.whitening} className="min-w-[8ch] animate-[pop_.3s_var(--ease-out-expo)] text-center font-[family-name:var(--font-display)] text-[clamp(1.8rem,1.4rem+1.2vw,2.4rem)] font-semibold tracking-[-0.04em] tabular-nums">₦{d.whitening.toLocaleString("en-NG")}</span>
                <button type="button" onClick={() => price(5000)} aria-label="Raise the price by 5,000 naira" className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-ink text-xl font-bold transition-colors hover:bg-ink hover:text-paper active:scale-95">+</button>
              </div>
            </Field>

            <Field label="Saturday opening hours">
              <div role="radiogroup" aria-label="Saturday opening hours" className="flex flex-wrap gap-2">
                {HOURS.map((h) => (
                  <button
                    key={h}
                    type="button"
                    role="radio"
                    aria-checked={d.satHours === h}
                    onClick={() => change({ satHours: h }, "hours", "hours")}
                    className={`h-11 rounded-full border-2 px-5 text-[15px] font-semibold transition-colors ${d.satHours === h ? "border-ink bg-ink text-paper" : "border-ink/15 hover:border-ink"}`}
                  >
                    {h}
                  </button>
                ))}
              </div>
            </Field>

            <Field label="Holiday notice">
              <button
                type="button"
                role="switch"
                aria-checked={!!d.notice}
                onClick={() => change({ notice: d.notice ? null : NOTICE }, d.notice ? "hero" : "notice", d.notice ? null : "notice")}
                className="flex w-full items-center justify-between gap-6 text-left"
              >
                <span className="pretty text-grey-700">“{NOTICE}”</span>
                <span className={`relative h-8 w-14 shrink-0 rounded-full border-2 border-ink transition-colors ${d.notice ? "bg-ink" : "bg-grey-200"}`}>
                  <span className={`absolute top-0.5 h-6 w-6 rounded-full border-2 border-ink bg-paper transition-all ${d.notice ? "left-6" : "left-0.5"}`} />
                </span>
              </button>
            </Field>

            <Field label="Main photo">
              <div className="flex gap-3">
                {PHOTOS.map((p) => (
                  <button
                    key={p.src}
                    type="button"
                    aria-pressed={d.photo === p.src}
                    onClick={() => change({ photo: p.src }, "hero", null)}
                    className={`group relative h-24 w-32 overflow-hidden rounded-[16px] border-[3px] transition-colors ${d.photo === p.src ? "border-ink" : "border-transparent opacity-70 hover:opacity-100"}`}
                  >
                    <Image src={p.src} alt={p.label} fill sizes="128px" className="object-cover" />
                    <span className="absolute inset-x-0 bottom-0 bg-ink/80 px-2 py-1 text-left text-xs font-semibold text-paper">{p.label}</span>
                  </button>
                ))}
              </div>
            </Field>
          </div>

          {/* the live site */}
          <div className="col-span-12 flex flex-col items-center lg:sticky lg:top-28 lg:col-span-5 lg:col-start-8">
            <div className="w-[72%] max-w-[320px] lg:w-[78%]">
              <PhoneFrame>
                <SiteMock device="phone" data={d} focus={focus} highlight={hl} />
              </PhoneFrame>
            </div>
            <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-3.5 py-2 text-[13px] font-bold text-paper">
              <span className="h-2 w-2 animate-pulse rounded-full bg-gold" aria-hidden /> Changes show up on your site straight away.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
