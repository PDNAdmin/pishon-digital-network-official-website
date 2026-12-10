"use client";
/**
 * Case-study motion, "walk the site". Renders nothing; it animates what the page marks up:
 *  [data-read]       the paragraph lights up word by word as you read down the page (scrubbed)
 *  [data-load]       a screenshot loads like a web page: a gold bar runs across, then the page paints top to bottom.
 *                    Children: [data-load-bar], [data-load-img]
 *  [data-deal]       its children are dealt out from a single pile, like colour cards on a table
 *  [data-drift="n"]  drifts n px against the scroll (the phone in front of the desktop)
 * Reduced motion: everything stays still and fully visible.
 */
import { useEffect } from "react";
import { gsap, registerGsap, SplitText, prefersReducedMotion } from "@/components/motion/gsap";

export default function CaseMotion() {
  useEffect(() => {
    registerGsap();
    if (prefersReducedMotion()) return;
    const main = document.querySelector("main");
    if (!main) return;
    const splits: SplitText[] = [];
    const ctx = gsap.context(() => {
      // read along
      main.querySelectorAll<HTMLElement>("[data-read]").forEach((el) => {
        const split = SplitText.create(el, { type: "words" });
        splits.push(split);
        gsap.fromTo(split.words, { opacity: 0.16 }, { opacity: 1, ease: "none", stagger: 0.1, scrollTrigger: { trigger: el, start: "top 82%", end: "bottom 50%", scrub: 0.4 } });
      });

      // screenshots load like a page
      main.querySelectorAll<HTMLElement>("[data-load]").forEach((el) => {
        const bar = el.querySelector<HTMLElement>("[data-load-bar]");
        const img = el.querySelector<HTMLElement>("[data-load-img]");
        if (!img) return;
        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 78%", once: true } });
        if (bar) tl.fromTo(bar, { scaleX: 0, opacity: 1 }, { scaleX: 1, opacity: 1, duration: 0.55, ease: "power2.in" });
        tl.fromTo(img, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1, ease: "power3.inOut" }, bar ? 0.4 : 0);
        tl.fromTo(img.firstElementChild, { scale: 1.06 }, { scale: 1, duration: 1.4, ease: "power3.out" }, bar ? 0.4 : 0);
        if (bar) tl.to(bar, { opacity: 0, duration: 0.3 }, ">-0.5");
      });

      // colour cards dealt from one pile
      main.querySelectorAll<HTMLElement>("[data-deal]").forEach((el) => {
        const cards = Array.from(el.children) as HTMLElement[];
        if (!cards.length) return;
        const first = cards[0];
        gsap.from(cards, {
          x: (_i: number, t: HTMLElement) => first.offsetLeft - t.offsetLeft,
          y: (_i: number, t: HTMLElement) => first.offsetTop - t.offsetTop,
          rotate: (i: number) => (i % 2 ? 1 : -1) * (6 + ((i * 7) % 9)),
          opacity: 0,
          duration: 0.9,
          stagger: 0.07,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 82%", once: true },
        });
      });

      // gentle drift against the scroll
      main.querySelectorAll<HTMLElement>("[data-drift]").forEach((el) => {
        const d = Number(el.dataset.drift) || 60;
        gsap.fromTo(el, { y: d }, { y: -d, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
      });
    }, main);
    return () => {
      splits.forEach((s) => s.revert());
      ctx.revert();
    };
  }, []);
  return null;
}
