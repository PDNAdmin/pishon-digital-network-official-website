"use client";
/**
 * The page map that rides along the journey: one chip per page of the client's site.
 * It sticks while you walk through the journey and lights up the page you're on, like
 * browser tabs. Tap a chip to jump to that page.
 */
import { useEffect, useRef, useState } from "react";
import { registerGsap, ScrollTrigger } from "@/components/motion/gsap";

type Lenis = { scrollTo: (target: Element | number, opts?: { offset?: number }) => void };

export default function JourneyMap({ stops }: { stops: { id: string; where: string }[] }) {
  const [active, setActive] = useState(0);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    registerGsap();
    const triggers = stops.map((s, n) => {
      const el = document.getElementById(s.id);
      if (!el) return null;
      return ScrollTrigger.create({ trigger: el, start: "top 55%", end: "bottom 55%", onToggle: (self) => self.isActive && setActive(n) });
    });
    return () => triggers.forEach((t) => t?.kill());
  }, [stops]);

  // keep the active chip in view on small screens
  useEffect(() => {
    const box = bar.current;
    const chip = box?.children[active] as HTMLElement | undefined;
    if (!box || !chip) return;
    box.scrollTo({ left: chip.offsetLeft - box.clientWidth / 2 + chip.clientWidth / 2, behavior: "smooth" });
  }, [active]);

  const go = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
    if (lenis) lenis.scrollTo(el, { offset: -140 });
    else el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <nav aria-label="Pages of the site" className="sticky top-3 z-20 mt-12 flex justify-center lg:mt-16">
      <div ref={bar} className="flex max-w-full gap-1 overflow-x-auto rounded-full bg-ink p-1.5 text-paper shadow-[0_20px_50px_-20px_rgba(15,15,16,0.6)] [scrollbar-width:none]">
        {stops.map((s, n) => {
          const on = n === active;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => go(s.id)}
              aria-current={on ? "step" : undefined}
              className={`flex h-10 shrink-0 items-center gap-2 rounded-full px-4 text-[14px] font-semibold transition-colors duration-300 ${on ? "bg-gold text-ink" : "text-paper/70 hover:text-paper"}`}
            >
              <span className={`font-mono text-[11px] ${on ? "text-ink/70" : "text-paper/40"}`}>{String(n + 1).padStart(2, "0")}</span>
              {s.where}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
