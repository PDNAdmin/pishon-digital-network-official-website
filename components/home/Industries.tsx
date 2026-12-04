"use client";
/**
 * v2 section 3 (design-plan-v2 §5): who we work with.
 * Two tilted marquee bands cross on onyx, a gold one and a white one, running in opposite
 * directions (Crency's crossing bands). Scroll pushes them further apart and straightens the tilt.
 * Small accent tiles (coral / green / periwinkle) separate the names: the subtle colour notes.
 * It makes clear we serve any business that serves customers (B2C), not just salons.
 */
import { useEffect, useRef } from "react";
import { gsap, registerGsap, prefersReducedMotion } from "@/components/motion/gsap";
import IndustriesField from "@/components/home/IndustriesField";

const BAND_A = ["Real estate", "Clinics & healthcare", "Law firms", "Hotels & short-lets", "Schools & training"];
const BAND_B = ["Retail & e-commerce", "Finance & insurance", "Beauty & wellness", "Restaurants & events", "Car dealers & logistics"];
const ALL = [...BAND_A, ...BAND_B];

const SEP_ON_GOLD = ["bg-coral", "bg-peri", "bg-green"];
const SEP_ON_WHITE = ["bg-gold", "bg-green", "bg-coral"];

function Track({ items, seps }: { items: string[]; seps: string[] }) {
  return (
    <ul className="flex shrink-0 items-center">
      {items.map((t, i) => (
        <li key={t} className="flex items-center whitespace-nowrap">
          <span className="px-[0.45em]">{t}</span>
          <span
            className={`h-[0.42em] w-[0.42em] rounded-[0.1em] border-[3px] border-ink ${seps[i % seps.length]}`}
            style={{ rotate: `${i % 2 ? 12 : -8}deg` }}
          />
        </li>
      ))}
    </ul>
  );
}

function Band({ items, seps, tone, reverse, data }: { items: string[]; seps: string[]; tone: string; reverse?: boolean; data: string }) {
  return (
    <div data-band={data} className="absolute left-[-15%] top-1/2 w-[130%] will-change-transform">
      <div className={`group flex overflow-hidden border-y-[3px] border-ink py-[0.28em] font-[family-name:var(--font-display)] text-[clamp(1.7rem,1rem+3.6vw,4.4rem)] font-semibold uppercase leading-none tracking-[-0.035em] text-ink ${tone}`}>
        <div
          className="flex animate-[marquee_38s_linear_infinite] group-hover:[animation-play-state:paused] motion-reduce:animate-none"
          style={{ animationDirection: reverse ? "reverse" : "normal" }}
        >
          <Track items={items} seps={seps} />
          <Track items={items} seps={seps} />
        </div>
      </div>
    </div>
  );
}

export default function Industries({ className = "mt-20 lg:mt-28" }: { className?: string }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    registerGsap();
    const ctx = gsap.context(() => {
      const k = window.innerWidth < 640 ? 1.8 : 1; // phones: steeper tilt so the bands visibly cross
      gsap.set("[data-band='a']", { yPercent: -50, rotation: -6 * k });
      gsap.set("[data-band='b']", { yPercent: -50, rotation: 5 * k });
      if (prefersReducedMotion()) return;

      // scroll pushes the bands in opposite directions and eases the tilt
      const st = { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 0.8 };
      gsap.fromTo("[data-band='a']", { xPercent: 6, rotation: -8 * k }, { xPercent: -6, rotation: -4 * k, ease: "none", scrollTrigger: st });
      gsap.fromTo("[data-band='b']", { xPercent: -6, rotation: 7 * k }, { xPercent: 6, rotation: 3 * k, ease: "none", scrollTrigger: st });

      gsap.from("[data-ind-head] > *", {
        y: 40, opacity: 0, duration: 0.9, stagger: 0.08, ease: "expo.out",
        scrollTrigger: { trigger: "[data-ind-head]", start: "top 80%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} aria-labelledby="industries-title" className={`on-ink relative overflow-hidden bg-ink pb-10 pt-20 text-paper lg:py-28 ${className}`}>
      {/* living background: business tiles that light up as customers arrive */}
      <IndustriesField className="absolute inset-0" />

      <div data-ind-head className="container-pdn relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="t-label text-grey-300">Who we work with</p>
          <h2
            id="industries-title"
            className="mt-4 max-w-[14ch] font-[family-name:var(--font-display)] text-[clamp(2.3rem,1.4rem+3.6vw,4.6rem)] font-semibold leading-[0.98] tracking-[-0.045em]"
          >
            Any business that serves <span className="text-gold">customers.</span>
          </h2>
        </div>
        <p className="max-w-[36ch] text-[clamp(1rem,0.9rem+0.4vw,1.2rem)] leading-relaxed text-grey-300">
          If customers message you, call you or search for you, we can help you answer them faster.
        </p>
      </div>

      {/* readable list for screen readers; the bands are decoration */}
      <p className="sr-only">We work with: {ALL.join(", ")}.</p>

      <div aria-hidden className="relative z-10 mt-14 h-[clamp(190px,34vw,460px)] lg:mt-20">
        <Band data="a" items={BAND_A} seps={SEP_ON_GOLD} tone="bg-gold" />
        <Band data="b" items={BAND_B} seps={SEP_ON_WHITE} tone="bg-paper" reverse />
      </div>
    </section>
  );
}
