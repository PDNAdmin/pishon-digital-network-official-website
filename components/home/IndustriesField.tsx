"use client";
/**
 * Background for "Any business that serves customers".
 * A tilted field of business tiles (one bold pictogram per industry), onyx on onyx, at the same
 * angle as the bands. Every so often one tile "gets a customer": its pictogram lights up in an
 * accent colour, a small message badge pops on its corner and a soft ring breathes out, then it
 * settles. Never lights behind text. Noticeable as a living texture, never loud.
 * Plays only while on screen; three tiles stay lit (still) for reduced motion.
 */
import { useEffect, useRef } from "react";
import { gsap, registerGsap, prefersReducedMotion } from "@/components/motion/gsap";

// bold filled pictograms, 24 grid
const ICONS: { id: string; d: string; stroke?: string }[] = [
  { id: "home", d: "M3 11.2 12 3.6l9 7.6V20a1.5 1.5 0 0 1-1.5 1.5H15v-6H9v6H4.5A1.5 1.5 0 0 1 3 20z" },
  { id: "clinic", d: "M9.2 3h5.6v6.2H21v5.6h-6.2V21H9.2v-6.2H3V9.2h6.2z" },
  { id: "law", d: "M12 2 2.5 7v2.2h19V7zM4.5 10.5h3v7.5h-3zM10.5 10.5h3v7.5h-3zM16.5 10.5h3v7.5h-3zM2.5 19.2h19V22h-19z" },
  { id: "hotel", d: "M2 5.5h2.8V13H22v7.5h-2.8V18H4.8v2.5H2zM6.3 8.3h4.4v3.4H6.3zM12.2 8h6.3A3.5 3.5 0 0 1 22 11.5v.2h-9.8z" },
  { id: "school", d: "M12 3 1 8.6l11 5.6 9-4.6V16h2V8.6zM5.2 12.6V16c0 2 3 3.8 6.8 3.8s6.8-1.8 6.8-3.8v-3.4L12 16.1z" },
  { id: "shop", d: "M4.6 8h14.8l-1.2 13.5H5.8z", stroke: "M8.8 10V6.4a3.2 3.2 0 0 1 6.4 0V10" },
  { id: "finance", d: "M12 2 4 5.2v6c0 5.2 3.4 9.4 8 10.8 4.6-1.4 8-5.6 8-10.8v-6z" },
  { id: "beauty", d: "M12 2.2a6.2 6.2 0 1 1 0 12.4 6.2 6.2 0 0 1 0-12.4zM10.7 14.2h2.6v7.8h-2.6z" },
  { id: "food", d: "M2.5 17.2h19v2.6h-19zM4 16a8 8 0 0 1 16 0zM10.6 5h2.8v2.6h-2.8z" },
  { id: "car", d: "M5.2 10.6 7.2 5.5h9.6l2 5.1h.9A1.8 1.8 0 0 1 21.5 12.4V17h-2v2.5h-3V17h-9v2.5h-3V17h-2v-4.6a1.8 1.8 0 0 1 1.8-1.8zM6.6 13.2a1.3 1.3 0 1 0 0 .01zM17.4 13.2a1.3 1.3 0 1 0 0 .01z" },
];
const ACCENTS = ["var(--color-coral)", "var(--color-green)", "var(--color-peri)", "var(--color-gold)"];
const COLS = 16, ROWS = 7;

export default function IndustriesField({ className = "" }: { className?: string }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    registerGsap();
    const el = root.current!;
    const tiles = Array.from(el.querySelectorAll<HTMLElement>("[data-tile]"));
    const section = el.closest("section")!;
    const avoid = () => Array.from(section.querySelectorAll<HTMLElement>("[data-ind-head] > *, [data-band]"));
    const overlaps = (a: DOMRect, b: DOMRect, pad = 24) =>
      a.left < b.right + pad && a.right > b.left - pad && a.top < b.bottom + pad && a.bottom > b.top - pad;
    // tiles that are visible (not faded out by the mask) and not behind any text
    const candidates = () => {
      const box = el.getBoundingClientRect();
      const blocks = avoid().map((n) => n.getBoundingClientRect());
      return tiles.filter((t) => {
        const r = t.getBoundingClientRect();
        const fx = (r.left + r.width / 2 - box.left) / box.width;
        const fy = (r.top + r.height / 2 - box.top) / box.height;
        if (fx < 0.42 || fx > 0.97 || fy < 0.08 || fy > 0.85) return false;
        return !blocks.some((b) => overlaps(r, b));
      });
    };

    const light = (t: HTMLElement, color: string) => {
      const tl = gsap.timeline();
      tl.to(t, { "--lit": 1, duration: 0.7, ease: "power2.out" })
        .set(t, { "--accent": color }, 0)
        .fromTo(t.querySelector("[data-badge]"), { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.45, ease: "back.out(2.4)" }, 0.15)
        .fromTo(t.querySelector("[data-ring]"), { scale: 0.85, opacity: 0.5 }, { scale: 1.6, opacity: 0, duration: 1.6, ease: "power2.out" }, 0.1)
        .to(t.querySelector("[data-badge]"), { scale: 0, opacity: 0, duration: 0.35, ease: "power2.in" }, 2.8)
        .to(t, { "--lit": 0, duration: 1.2, ease: "power2.inOut" }, 2.9);
      return tl;
    };

    if (prefersReducedMotion()) {
      candidates().slice(0, 3).forEach((t, i) => {
        gsap.set(t, { "--lit": 1, "--accent": ACCENTS[i] });
        gsap.set(t.querySelector("[data-badge]"), { scale: 1, opacity: 1 });
      });
      return;
    }

    let timer: ReturnType<typeof setTimeout> | undefined;
    let running = false, n = 0;
    const recent: HTMLElement[] = [];
    const tick = () => {
      if (!running) return;
      const pool = candidates().filter((t) => !recent.includes(t));
      if (pool.length) {
        const t = pool[Math.floor(Math.random() * pool.length)];
        light(t, ACCENTS[n++ % ACCENTS.length]);
        recent.push(t);
        if (recent.length > 6) recent.shift();
      }
      timer = setTimeout(tick, 1500 + Math.random() * 900);
    };
    const io = new IntersectionObserver(([e]) => {
      running = e.isIntersecting;
      clearTimeout(timer);
      if (running) timer = setTimeout(tick, 500);
    });
    io.observe(el);

    // slow drift with scroll, so the field feels like a surface, not a sticker
    const drift = gsap.fromTo("[data-field]", { yPercent: 4 }, {
      yPercent: -6, ease: "none",
      scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: 1 },
    });
    return () => {
      io.disconnect();
      clearTimeout(timer);
      drift.scrollTrigger?.kill();
      drift.kill();
    };
  }, []);

  return (
    <div
      ref={root}
      aria-hidden
      className={`pointer-events-none overflow-hidden [mask-image:radial-gradient(75%_95%_at_82%_35%,#000_25%,transparent_80%)] max-sm:[mask-image:radial-gradient(130%_70%_at_70%_30%,#000_20%,transparent_80%)] ${className}`}
    >
      <svg width="0" height="0" className="absolute">
        <defs>
          {ICONS.map((ic) => (
            <symbol key={ic.id} id={`ind-${ic.id}`} viewBox="0 0 24 24">
              <path d={ic.d} fill="currentColor" fillRule="evenodd" />
              {ic.stroke && <path d={ic.stroke} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />}
            </symbol>
          ))}
        </defs>
      </svg>
      <div
        data-field
        className="absolute left-[-12%] top-[-10%] grid w-[124%] -rotate-6 max-sm:left-[-60%] max-sm:w-[240%] gap-[clamp(8px,1vw,14px)]"
        style={{ gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))` }}
      >
        {Array.from({ length: COLS * ROWS }, (_, i) => {
          const ic = ICONS[(i * 7 + Math.floor(i / COLS) * 3) % ICONS.length];
          return (
            <div
              key={i}
              data-tile
              className="relative flex aspect-square items-center justify-center rounded-[22%] border border-paper/[0.05] bg-paper/[0.02]"
              style={{ ["--lit" as string]: 0, ["--accent" as string]: "var(--color-gold)" }}
            >
              {/* accent wash + border when lit */}
              <span
                className="absolute inset-0 rounded-[22%] border border-[color:var(--accent)]"
                style={{ opacity: "calc(var(--lit) * 0.55)", background: "color-mix(in srgb, var(--accent) 9%, transparent)" }}
              />
              <span data-ring className="absolute inset-0 rounded-[22%] border-2 border-[color:var(--accent)] opacity-0" />
              {/* dim pictogram, and the lit copy on top */}
              <svg className="h-[42%] w-[42%] text-paper/[0.085]"><use href={`#ind-${ic.id}`} /></svg>
              <svg className="absolute h-[42%] w-[42%] text-[color:var(--accent)]" style={{ opacity: "var(--lit)" }}>
                <use href={`#ind-${ic.id}`} />
              </svg>
              {/* new message badge */}
              <span
                data-badge
                className="absolute -right-[10%] -top-[10%] flex h-[34%] min-w-[34%] items-center justify-center rounded-full border-2 border-ink bg-[color:var(--accent)] px-[6%] text-[clamp(9px,0.8vw,12px)] font-bold leading-none text-ink opacity-0"
              >
                1
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
