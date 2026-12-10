"use client";
/**
 * /work: every project as its own full-width band of solid colour (black, gold, white in turn).
 *
 * Signature motion, "the stack": like flipping through a pile of case files.
 * - Desktop: each band pins; the next one slides up over it while the one below sinks back and dims.
 * - The cover opens from a small card to its full frame as its band arrives, the photo settling inside.
 * - The client's name rises letter by letter.
 * Reduced motion: plain bands, no pinning. Data: lib/work.ts.
 */
import Link from "next/link";
import { useEffect, useRef } from "react";
import CoverArt from "@/components/work/CoverArt";
import { CASES, SERVICE_LABEL } from "@/lib/work";
import { gsap, registerGsap, SplitText, prefersReducedMotion } from "@/components/motion/gsap";

const TONES = [
  { band: "on-ink bg-ink text-paper", meta: "text-grey-300", body: "text-paper/80", cta: "bg-gold text-ink" },
  { band: "bg-gold text-ink", meta: "text-ink/70", body: "text-ink/85", cta: "bg-ink text-gold" },
  { band: "bg-paper text-ink", meta: "text-grey-500", body: "text-ink/80", cta: "bg-ink text-gold" },
];

export default function WorkShowcase() {
  const root = useRef<HTMLOListElement>(null);

  useEffect(() => {
    registerGsap();
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    const splits: SplitText[] = [];
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      const bands = gsap.utils.toArray<HTMLElement>("[data-band]", el);

      bands.forEach((band, n) => {
        const frame = band.querySelector<HTMLElement>("[data-frame]");
        const photo = band.querySelector<HTMLElement>("[data-frame-inner]");
        const name = band.querySelector<HTMLElement>("[data-name]");
        const rest = band.querySelectorAll<HTMLElement>("[data-rise]");

        // the cover opens from a small card to its full frame
        if (frame && photo) {
          gsap.timeline({ scrollTrigger: { trigger: band, start: "top 85%", end: "top 20%", scrub: 0.6 } })
            .fromTo(frame, { clipPath: "inset(16% 20% 16% 20% round 28px)" }, { clipPath: "inset(0% 0% 0% 0% round 24px)", ease: "none" }, 0)
            .fromTo(photo, { scale: 1.3 }, { scale: 1, ease: "none" }, 0);
        }

        // the name rises letter by letter, then the rest follows
        if (name) {
          const split = SplitText.create(name, { type: "words,chars", mask: "chars" });
          splits.push(split);
          gsap.from(split.chars, { yPercent: 110, duration: 0.8, stagger: 0.022, ease: "power4.out", scrollTrigger: { trigger: band, start: "top 60%", once: true } });
        }
        if (rest.length) gsap.from(rest, { y: 24, opacity: 0, duration: 0.8, stagger: 0.08, scrollTrigger: { trigger: band, start: "top 55%", once: true } });

        // the stack (desktop): the band below sinks back and dims as the next slides over it
        const next = bands[n + 1];
        const inner = band.querySelector<HTMLElement>("[data-band-inner]");
        const shade = band.querySelector<HTMLElement>("[data-shade]");
        if (next && inner && shade) {
          mm.add("(min-width: 1024px)", () => {
            gsap.timeline({ scrollTrigger: { trigger: next, start: "top bottom", end: "top top", scrub: true } })
              .to(inner, { scale: 0.9, yPercent: -4, ease: "none" }, 0)
              .to(shade, { opacity: 0.55, ease: "none" }, 0);
          });
        }
      });
    }, el);
    return () => {
      splits.forEach((s) => s.revert());
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <ol ref={root}>
      {CASES.map((c, n) => {
        const t = TONES[n % TONES.length];
        const flip = n % 2 === 1;
        return (
          <li key={c.slug} data-band className={`relative overflow-hidden lg:sticky lg:top-0 lg:flex lg:h-[100svh] lg:items-center ${t.band}`} style={{ zIndex: n + 1 }}>
            <div data-band-inner className="w-full origin-top will-change-transform">
              <Link href={`/work/${c.slug}`} data-cursor="View" className="group block focus-visible:outline-none">
                <div className="container-pdn grid grid-cols-12 items-center gap-x-6 gap-y-8 py-14 lg:gap-x-12 lg:py-0">
                  <div data-frame className={`relative col-span-12 aspect-[16/11] overflow-hidden rounded-[24px] lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
                    <div data-frame-inner className="absolute inset-0">
                      <CoverArt
                        c={c}
                        size="md"
                        sizes="(min-width:1024px) 56vw, 100vw"
                        photoClassName="transition-transform duration-[1100ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.05]"
                      />
                    </div>
                  </div>
                  <div className={`col-span-12 lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
                    <p data-rise className={`flex flex-wrap items-baseline gap-x-4 gap-y-1 font-mono text-[13px] uppercase tracking-[0.08em] ${t.meta}`}>
                      <span>
                        {String(n + 1).padStart(2, "0")} / {String(CASES.length).padStart(2, "0")}
                      </span>
                      <span>{[c.industry, c.place].filter(Boolean).join(" · ")}</span>
                    </p>
                    <h3 data-name className="mt-5 font-[family-name:var(--font-display)] text-[clamp(2.4rem,1.6rem+3vw,4.75rem)] font-semibold leading-[0.95] tracking-[-0.05em] balance">
                      {c.client}
                    </h3>
                    <p data-rise className={`t-body-lg mt-6 max-w-[40ch] pretty ${t.body}`}>{c.headline}</p>
                    <div data-rise className="mt-8 flex items-center gap-4">
                      <span className={`inline-flex h-12 items-center gap-3 rounded-full px-6 text-[15px] font-bold ${t.cta}`}>
                        Read the case study
                        <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden>→</span>
                      </span>
                      <span className={`font-mono text-[12px] uppercase tracking-[0.06em] ${t.meta}`}>{c.services.map((s) => SERVICE_LABEL[s]).join(" + ")}</span>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
            {/* darkens as the next band covers this one */}
            <span data-shade aria-hidden className="pointer-events-none absolute inset-0 bg-black opacity-0" />
          </li>
        );
      })}
    </ol>
  );
}
