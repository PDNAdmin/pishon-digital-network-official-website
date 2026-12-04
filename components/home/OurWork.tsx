"use client";
/**
 * v2 homepage section: Our work (white). Readable first.
 * Projects grouped by industry (WorkIndex): filter by industry or service, one clear row per
 * project, up to two per industry here with "See all N" into /work. Scales to any number of
 * projects and any number in the same industry. Placeholder cases carry a visible "Sample" tag.
 */
import Link from "next/link";
import { useEffect, useRef } from "react";
import WorkIndex from "@/components/work/WorkIndex";
import { CASES } from "@/lib/work";
import { gsap, registerGsap, prefersReducedMotion } from "@/components/motion/gsap";

export default function OurWork() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    registerGsap();
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from("[data-work-head] > *", {
        y: 40, opacity: 0, duration: 0.9, stagger: 0.08, ease: "expo.out",
        scrollTrigger: { trigger: "[data-work-head]", start: "top 82%" },
      });
      gsap.utils.toArray<HTMLElement>("[data-work-group]").forEach((g) => {
        gsap.from(g, {
          y: 50, opacity: 0, duration: 0.9, ease: "expo.out",
          scrollTrigger: { trigger: g, start: "top 88%" },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} aria-labelledby="work-title" className="relative bg-paper py-24 text-ink lg:py-32">
      <div className="container-pdn">
        <div data-work-head className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="t-label text-grey-500">03 · Our work</p>
            <h2
              id="work-title"
              className="mt-5 max-w-[16ch] font-[family-name:var(--font-display)] text-[clamp(2.4rem,1.3rem+3.6vw,5rem)] font-semibold leading-[0.96] tracking-[-0.045em]"
            >
              Built for businesses <span className="relative isolate inline-block">like yours.<span aria-hidden className="absolute inset-x-0 bottom-[0.04em] -z-10 h-[0.32em] bg-gold" /></span>
            </h2>
          </div>
          <div className="flex flex-col gap-5 lg:col-span-4 lg:items-end">
            <p className="max-w-[36ch] text-[16px] text-grey-700 pretty lg:text-right">
              Find your industry and see what we built: the website, the AI assistant, or both.
            </p>
            <Link
              href="/work"
              className="group inline-flex h-[52px] w-fit items-center gap-3 rounded-full bg-ink pl-6 pr-[6px] text-[15px] font-bold text-paper transition-colors hover:bg-charcoal"
            >
              See all {CASES.length} projects
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold text-ink transition-transform duration-300 group-hover:translate-x-1" aria-hidden>→</span>
            </Link>
          </div>
        </div>

        <div className="mt-12 lg:mt-16">
          <WorkIndex limitPerGroup={2} />
        </div>
      </div>
    </section>
  );
}
