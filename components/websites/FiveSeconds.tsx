"use client";
import { useEffect, useRef, useState } from "react";
import BeforeAfter from "@/components/home/BeforeAfter";
import { SneakerAfter, SneakerBefore } from "@/components/home/SneakerSites";

/* A stopwatch runs for 5 seconds when the section comes into view. The three questions
   every visitor asks appear in that time, with how the old and new site answer them. */
const QUESTIONS = [
  { at: 1.0, q: "Is this place real, and open?", before: false, after: true },
  { at: 2.4, q: "Do they do what I need? What does it cost?", before: false, after: true },
  { at: 3.8, q: "How do I book or reach them, right now?", before: false, after: true },
];

function Mark({ ok, show }: { ok: boolean; show: boolean }) {
  return (
    <span
      className={`flex h-9 w-9 items-center justify-center rounded-full transition-[scale,opacity] duration-500 ease-[var(--ease-out-expo)] ${show ? "scale-100 opacity-100" : "scale-50 opacity-0"} ${ok ? "bg-gold text-ink" : "border-2 border-paper/30 text-paper/60"}`}
      aria-label={ok ? "Yes" : "No"}
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
        {ok ? <path d="m5 12.5 4.5 4.5L19 7.5" /> : <path d="M7 7l10 10M17 7 7 17" />}
      </svg>
    </span>
  );
}

export default function FiveSeconds() {
  const [t, setT] = useState(0);
  const [run, setRun] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setT(5);
      return;
    }
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !started.current) {
          started.current = true;
          setRun((r) => r + 1);
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!run) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const s = Math.min(5, (now - t0) / 1000);
      setT(s);
      if (s < 5) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run]);

  const done = t >= 5;

  return (
    <section className="on-ink section-pad bg-ink text-paper">
      <div ref={box} className="container-pdn">
        {/* the clock is the headline */}
        <div className="grid grid-cols-12 items-end gap-x-6 gap-y-6">
          <div className="col-span-12 lg:col-span-6">
            <p className="t-label flex items-center gap-2.5 text-grey-300">
              <span className="h-2 w-2 rounded-full bg-gold" aria-hidden />
              01 · The 5-second test
            </p>
            <h2 className="t-h1 balance mt-6">
              Customers decide in seconds. <span className="text-gold">Most websites lose them.</span>
            </h2>
            <p className="t-body-lg mt-6 max-w-[46ch] text-grey-300 pretty">
              Before anyone calls you, they check your website. If it&apos;s slow, old or confusing, a great business looks closed. They go to the next one.
            </p>
          </div>
          <div className="col-span-12 lg:col-span-6 lg:text-right" aria-hidden>
            <p className="font-[family-name:var(--font-display)] text-[clamp(7rem,4rem+14vw,17rem)] font-semibold leading-[0.78] tracking-[-0.07em] text-gold tabular-nums">
              {t.toFixed(1)}
              <span className="ml-3 align-top font-mono text-[14px] font-medium tracking-[0.06em] text-grey-300">SEC</span>
            </p>
          </div>
        </div>
        <div className="mt-8 h-[3px] w-full bg-paper/15" aria-hidden>
          <div className="h-full bg-gold" style={{ width: `${(t / 5) * 100}%` }} />
        </div>

        <div className="mt-14 grid grid-cols-12 gap-x-6 gap-y-12 lg:mt-20">
          <div className="col-span-12 lg:col-span-5">
            <div className="grid grid-cols-[1fr_3.5rem_3.5rem] items-center gap-x-2 border-b border-paper/20 pb-3">
              <span className="t-label text-grey-300">What they want to know</span>
              <span className="t-label text-center text-grey-300">Old</span>
              <span className="t-label text-center text-gold">New</span>
            </div>
            <ol>
              {QUESTIONS.map((x, i) => {
                const show = t >= x.at;
                return (
                  <li key={x.q} className="grid grid-cols-[1fr_3.5rem_3.5rem] items-center gap-x-2 border-b border-paper/20 py-5">
                    <span className={`flex gap-3 text-[19px] font-semibold leading-snug pretty transition-opacity duration-500 ${show ? "opacity-100" : "opacity-25"}`}>
                      <span className="pt-1 font-mono text-[12px] text-grey-300">{x.at.toFixed(1)}s</span>
                      {x.q}
                    </span>
                    <span className="flex justify-center"><Mark ok={x.before} show={show} /></span>
                    <span className="flex justify-center"><Mark ok={x.after} show={show} /></span>
                    <span className="sr-only">Question {i + 1}</span>
                  </li>
                );
              })}
            </ol>
            <div className={`mt-8 transition-opacity duration-500 ${done ? "opacity-100" : "opacity-0"}`}>
              <p className="t-h3">
                Old site: <span className="text-grey-300">0 of 3.</span> New site: <span className="text-gold">3 of 3</span>, in under five seconds.
              </p>
              <button type="button" onClick={() => setRun((r) => r + 1)} className="mt-6 rounded-full border-2 border-paper px-4 py-2 text-[14px] font-bold transition-colors hover:bg-paper hover:text-ink">
                ↻ Run it again
              </button>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-7">
            <BeforeAfter beforeNode={<SneakerBefore />} afterNode={<SneakerAfter />} start={96} sweepTo={6} className="mx-auto h-[min(76svh,620px)] max-w-[420px] sm:h-auto sm:max-w-none sm:aspect-[16/11]" />
            <p className="mt-4 text-sm text-grey-300">Drag the gold handle to compare, then try the new site. An example store (fictional), before and after a rebuild.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
