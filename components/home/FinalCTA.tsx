"use client";
/**
 * v2 homepage section: Final CTA (gold).
 * Giant "Book a free call." with three choice chips. The button's words and link follow the
 * chosen chip (fixes Crency's mismatch, where the button ignored the choice).
 * The letters rise in on scroll; the chips pop. Behind it, CtaScene: a ring of 3D chat bubbles
 * that assembles on scroll, dodges the pointer, and spins + recolours when the choice changes.
 */
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { gsap, registerGsap, prefersReducedMotion } from "@/components/motion/gsap";
import { IconSite, IconAgent, IconNight } from "@/components/home/ChipIcons";
import CtaScene from "./CtaScene";

const CHOICES = [
  { key: "website", label: "I want a website", button: "Book a call about a website", href: "/contact?for=website", tile: "bg-paper", icon: <IconSite /> },
  { key: "assistant", label: "I want an AI assistant", button: "Book a call about an assistant", href: "/contact?for=assistant", tile: "bg-ink", icon: <IconAgent /> },
  { key: "later", label: "Not yet, keep me posted", button: "Send me updates", href: "/contact?for=updates", tile: "bg-peri", icon: <IconNight /> },
];

/** Homepage and inner pages. `defaultPick`: 0 website, 1 assistant, 2 keep me posted. */
export default function FinalCTA({ defaultPick = 0, label = "Before you go" }: { defaultPick?: number; label?: string } = {}) {
  const root = useRef<HTMLElement>(null);
  const [pick, setPick] = useState(defaultPick);
  const c = CHOICES[pick];

  useEffect(() => {
    registerGsap();
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 65%" } });
      tl.from("[data-cta-line]", { yPercent: 110, duration: 1, stagger: 0.1, ease: "expo.out" })
        .from("[data-cta-sub]", { y: 20, opacity: 0, duration: 0.7, ease: "expo.out" }, "-=0.6")
        .fromTo("[data-choice]", { scale: 0.6, opacity: 0, rotation: (i: number) => (i % 2 ? 8 : -8) }, { scale: 1, opacity: 1, rotation: 0, duration: 0.6, stagger: 0.08, ease: "back.out(2.2)", clearProps: "transform" }, "-=0.4")
        .from("[data-cta-btn]", { y: 20, opacity: 0, duration: 0.6, ease: "expo.out" }, "-=0.3");
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} aria-labelledby="cta-title" className="relative overflow-hidden bg-gold pb-24 pt-[min(76vw,540px)] text-ink lg:py-36">
      <CtaScene tone={pick} className="pointer-events-none absolute inset-0" />
      <div className="container-pdn relative">
        <p className="t-label">{label}</p>
        <h2
          id="cta-title"
          className="mt-6 font-[family-name:var(--font-display)] text-[clamp(3.6rem,1rem+11vw,12rem)] font-semibold leading-[0.88] tracking-[-0.06em]"
        >
          <span className="block overflow-hidden pb-[0.06em]"><span data-cta-line className="block">Book a</span></span>
          <span className="block overflow-hidden pb-[0.06em]"><span data-cta-line className="block">free call.</span></span>
        </h2>

        <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:items-end">
          <p data-cta-sub className="t-body-lg max-w-[34ch] pretty lg:col-span-5">
            Your next customer is probably messaging someone right now. Let&apos;s make sure it&apos;s you who answers.
          </p>

          <div className="lg:col-span-7">
            <p className="t-label mb-4">What are you after?</p>
            <div role="radiogroup" aria-label="What are you after?" className="flex flex-wrap gap-3">
              {CHOICES.map((ch, i) => {
                const on = i === pick;
                return (
                  <button
                    key={ch.key}
                    type="button"
                    role="radio"
                    aria-checked={on}
                    data-choice
                    onClick={() => setPick(i)}
                    className={`flex items-center gap-3 rounded-full border-[3px] border-ink py-2 pl-2 pr-5 text-[15px] font-bold transition-[background-color,color,rotate,scale] duration-200 active:scale-95 ${
                      on ? "bg-ink text-paper" : "bg-gold text-ink hover:-rotate-2"
                    }`}
                  >
                    <span className={`flex h-9 w-9 items-center justify-center rounded-[11px] border-2 border-ink ${ch.tile}`}>{ch.icon}</span>
                    {ch.label}
                  </button>
                );
              })}
            </div>

            <div data-cta-btn className="mt-8">
              <Link
                href={c.href}
                data-magnetic
                className="group inline-flex h-[60px] items-center gap-4 rounded-full bg-ink pl-7 pr-[7px] text-[17px] font-bold text-paper transition-colors hover:bg-charcoal"
              >
                <span key={c.key} className="animate-[pop_.35s_var(--ease-out-expo)]">{c.button}</span>
                <span className="flex h-[46px] w-[46px] items-center justify-center rounded-full bg-gold text-ink transition-transform duration-300 group-hover:translate-x-1" aria-hidden>
                  →
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
