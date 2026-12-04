"use client";
/**
 * v2 homepage section: Testimonials (white).
 * Bento of client video stories, a result tile (gold) and a quote tile (onyx), tilted slightly
 * and settling as they scroll in. Everything comes from lib/proof.ts: real material only, and
 * anything still marked placeholder shows a visible tag so it can't ship by accident.
 */
import { useEffect, useRef, useState } from "react";
import Button from "@/components/ui/Button";
import { VideoCard, VideoModal, PlaceholderTag } from "@/components/home/Proof";
import { videos, results, quotes, type VideoProof } from "@/lib/proof";
import { gsap, registerGsap, prefersReducedMotion } from "@/components/motion/gsap";

export default function Testimonials() {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<VideoProof | null>(null);

  useEffect(() => {
    registerGsap();
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from("[data-t-head] > *", {
        y: 40, opacity: 0, duration: 0.9, stagger: 0.08, ease: "expo.out",
        scrollTrigger: { trigger: "[data-t-head]", start: "top 80%" },
      });
      gsap.utils.toArray<HTMLElement>("[data-t-tile]").forEach((el, i) => {
        gsap.fromTo(el, { y: 80, rotation: i % 2 ? 3 : -3, opacity: 0 }, {
          y: 0, rotation: 0, opacity: 1, ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top bottom", end: "top 60%", scrub: 0.7 },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const r = results[0];
  const q = quotes[0];

  return (
    <section ref={root} aria-labelledby="t-title" className="bg-paper py-24 text-ink lg:py-36">
      <div className="container-pdn">
        <div data-t-head className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="t-label text-grey-500">06 · Testimonials</p>
            <h2
              id="t-title"
              className="mt-5 max-w-[14ch] font-[family-name:var(--font-display)] text-[clamp(2.4rem,1.3rem+4.4vw,5.6rem)] font-semibold leading-[0.98] tracking-[-0.045em]"
            >
              Don&apos;t take our{" "}
              <span className="relative inline-block whitespace-nowrap">
                <span className="absolute -inset-x-[0.06em] bottom-[0.04em] h-[0.22em] -rotate-1 rounded-full bg-gold" aria-hidden />
                <span className="relative">word for it.</span>
              </span>
            </h2>
          </div>
          <p className="t-body-lg max-w-[30ch] text-grey-500 pretty lg:col-span-4 lg:justify-self-end">
            Hear it from the people we&apos;ve built for, in their own words.
          </p>
        </div>

        <div className="mt-16 grid gap-5 lg:mt-20 lg:grid-cols-12 lg:grid-rows-[auto_auto]">
          <div data-t-tile className="overflow-hidden rounded-[28px] border-[3px] border-ink lg:col-span-5 lg:row-span-2">
            <VideoCard v={videos[0]} big onPlay={() => setOpen(videos[0])} />
          </div>

          <div data-t-tile className="flex flex-col justify-between rounded-[28px] border-[3px] border-ink bg-gold p-7 lg:col-span-3">
            <div className="flex items-start justify-between gap-3">
              <p className="t-label">Result</p>
              {r.placeholder && <PlaceholderTag />}
            </div>
            <p className="mt-8 font-[family-name:var(--font-display)] text-[clamp(3.5rem,2rem+5vw,6rem)] font-semibold leading-none tracking-[-0.05em]">{r.figure}</p>
            <div className="mt-6">
              <p className="font-bold">{r.context}</p>
              <p className="mt-1 text-sm">{r.business}</p>
            </div>
          </div>

          <figure data-t-tile className="on-ink flex flex-col justify-between rounded-[28px] border-[3px] border-ink bg-ink p-7 text-paper lg:col-span-4">
            <div className="flex items-start justify-between gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-[14px] border-2 border-ink bg-coral font-[family-name:var(--font-display)] text-3xl font-bold leading-none text-ink" aria-hidden>
                “
              </span>
              {q.placeholder && <PlaceholderTag />}
            </div>
            <blockquote className="mt-8 font-[family-name:var(--font-display)] text-[clamp(1.4rem,1rem+1.2vw,2rem)] font-semibold leading-[1.12] tracking-[-0.03em] balance">
              “{q.quote}”
            </blockquote>
            <figcaption className="mt-8 flex items-center gap-3 text-sm text-grey-300">
              <span className="h-2 w-2 rounded-full bg-green" aria-hidden />
              <span>
                <span className="block font-bold text-paper">{q.name}</span>
                {q.business}
              </span>
            </figcaption>
          </figure>

          <div data-t-tile className="overflow-hidden rounded-[28px] border-[3px] border-ink lg:col-span-7">
            <VideoCard v={videos[1]} onPlay={() => setOpen(videos[1])} />
          </div>
        </div>

        <div className="mt-12">
          <Button href="/work" variant="secondary">See all our work</Button>
        </div>
      </div>

      <VideoModal open={open} onClose={() => setOpen(null)} />
    </section>
  );
}
