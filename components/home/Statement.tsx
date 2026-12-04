"use client";
/**
 * v2 section 2 (design-plan-v2 §5): the old hero body, now a statement on full gold.
 *
 * Scroll story (pinned, scrubbed):
 * 1. Four icon chips wait in a row just under the sentence (website, customer, AI agent, after hours).
 * 2. As you scroll, the sentence reveals word by word.
 * 3. When the text reaches a chip's place, that chip flies into the sentence, shrinks to fit,
 *    and gives a little shake. Then the words carry on.
 * Reduced motion: everything is simply shown, no pin.
 */
import { useEffect, useRef, type ReactNode } from "react";
import Button from "@/components/ui/Button";
import { gsap, registerGsap, prefersReducedMotion } from "@/components/motion/gsap";
import { IconSite, IconPerson, IconAgent, IconNight } from "@/components/home/ChipIcons";

const SENTENCE =
  "We design websites that bring in customers and build AI agents that handle customer conversations, even when you're busy.";

const CHIPS: { icon: ReactNode; tile: string; tilt: number }[] = [
  { icon: <IconSite />, tile: "bg-paper", tilt: -6 },
  { icon: <IconPerson />, tile: "bg-coral", tilt: 5 },
  { icon: <IconAgent />, tile: "bg-ink", tilt: -4 },
  { icon: <IconNight />, tile: "bg-peri", tilt: 7 },
];

// words, with a chip number after the word it belongs to
const TOKENS: (string | number)[] = [
  "We", "design", "websites", 0, "that", "bring", "in", "customers", 1, "and", "build", "AI", "agents", 2,
  "that", "handle", "customer", "conversations,", "even", "when", "you're", "busy", 3,
];

function Chip({ k }: { k: number }) {
  const c = CHIPS[k];
  return (
    <span data-slot={k} className="relative mx-[0.1em] inline-block h-[0.95em] w-[0.95em] translate-y-[0.12em] align-baseline">
      <span
        data-tile={k}
        className={`absolute inset-0 flex items-center justify-center rounded-[0.24em] border-[0.045em] border-ink will-change-transform ${c.tile}`}
        style={{ rotate: `${c.tilt}deg` }}
      >
        <span data-shake className="flex h-full w-full items-center justify-center">{c.icon}</span>
      </span>
    </span>
  );
}

export default function Statement() {
  const root = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);

  useEffect(() => {
    registerGsap();
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const words = gsap.utils.toArray<HTMLElement>("[data-w]");
      const tiles = gsap.utils.toArray<HTMLElement>("[data-tile]");
      const STEP = 0.5;

      // where each chip waits: a row just under the sentence, visible from the start but out of
      // the way. As the words reveal, each chip leaves the row and fits into its place.
      const low = (k: number) => {
        const slot = root.current!.querySelector<HTMLElement>(`[data-slot='${k}']`)!;
        const s = slot.getBoundingClientRect();
        const box = pin.current!.getBoundingClientRect();
        const title = pin.current!.querySelector("h2")!.getBoundingClientRect();
        const B = Math.min(window.innerWidth * 0.17, 190) * 0.55;
        const gap = B * 1.35;
        const cx = box.left + box.width / 2 + (k - 1.5) * gap;
        const cy = title.bottom + B * 0.75;
        return { x: cx - (s.left + s.width / 2), y: cy - (s.top + s.height / 2), scale: B / s.width };
      };

      gsap.set(words, { opacity: 0.07, yPercent: 28 });

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: pin.current,
          start: "top top",
          end: () => `+=${window.innerHeight * 1.8}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });

      // chips start in their row (recomputed on resize)
      tiles.forEach((tile, k) => {
        tl.fromTo(
          tile,
          { x: () => low(k).x, y: () => low(k).y, scale: () => low(k).scale, rotation: CHIPS[k].tilt * 2 },
          { x: () => low(k).x, y: () => low(k).y, scale: () => low(k).scale, rotation: CHIPS[k].tilt * 2, duration: 0.001 },
          0,
        );
      });
      const t0 = STEP * 0.6;

      let wi = 0;
      TOKENS.forEach((tok) => {
        if (typeof tok === "string") {
          tl.to(words[wi], { opacity: 1, yPercent: 0, duration: STEP * 1.6, ease: "power2.out" }, t0 + wi * STEP);
          wi++;
        } else {
          const k = tok, tile = tiles[k];
          const arrive = t0 + wi * STEP; // lands as the word before it finishes revealing
          tl.to(
            tile,
            { x: 0, y: 0, scale: 1, rotation: CHIPS[k].tilt, duration: STEP * 2.6, ease: "power2.inOut", immediateRender: false },
            Math.max(arrive - STEP * 2.6, t0),
          ).call(() => {
            const inner = tile.querySelector("[data-shake]")!;
            gsap.killTweensOf(inner, "y");
            gsap.to(inner, { y: 0, duration: 0.2 });
            gsap.fromTo(inner, { rotation: 0 }, {
              keyframes: { rotation: [0, -14, 11, -7, 4, 0] }, duration: 0.55, ease: "power1.inOut",
            });
          }, [], arrive);
        }
      });
      tl.to({}, { duration: STEP * 1.5 });

      // the row bobs gently while it waits, so it reads as "about to move"
      gsap.to("[data-shake]", { y: -6, duration: 1.4, ease: "sine.inOut", yoyo: true, repeat: -1, stagger: 0.2 });

      gsap.from("[data-statement-rest]", {
        y: 30, opacity: 0, duration: 0.9, ease: "expo.out",
        scrollTrigger: { trigger: "[data-statement-rest]", start: "top 85%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  let wordIndex = 0;
  return (
    <section ref={root} aria-labelledby="statement-title" className="relative bg-gold text-ink">
      {/* river-shaped edge rising over the onyx hero */}
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 top-0 h-[56px] w-full -translate-y-[calc(100%-1px)] text-gold lg:h-[110px]"
        aria-hidden
      >
        <path d="M0 120 L0 78 C260 4 560 10 820 64 C1050 112 1260 96 1440 30 L1440 120 Z" fill="currentColor" />
      </svg>

      <div ref={pin} className="container-pdn flex min-h-[100svh] items-center justify-center py-16">
        <h2 id="statement-title" className="mx-auto max-w-[17ch] text-center text-[clamp(2.1rem,1rem+4.6vw,5.4rem)] font-bold leading-[1.08] tracking-[-0.035em] sm:max-w-[19ch]">
          <span className="sr-only">{SENTENCE}</span>
          <span aria-hidden>
            {TOKENS.map((tok, i) =>
              typeof tok === "string" ? (
                <span key={i}>
                  <span data-w={wordIndex++} className="inline-block">{tok}</span>{" "}
                </span>
              ) : (
                <span key={i}>
                  <Chip k={tok} />{" "}
                </span>
              ),
            )}
          </span>
        </h2>
      </div>

      <div className="container-pdn pb-24 lg:pb-36">
        <div data-statement-rest className="mx-auto flex max-w-[40rem] flex-col items-center text-center">
          <p className="t-body-lg pretty">
            Reply to a new customer within <b className="font-bold">5 minutes</b> and you&apos;re{" "}
            <b className="font-bold">100 times more likely</b> to reach them than if you wait 30. You can&apos;t do that while
            you&apos;re with a client, or asleep. Your website and assistant can.
          </p>
          <p className="mt-3 text-xs">Source: Lead Response Management Study, MIT &amp; InsideSales.com (2007).</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
            <Button href="/contact" variant="dark">Book a free call</Button>
            <a href="#see-it-working" className="group inline-flex items-center gap-2 font-bold underline decoration-2 underline-offset-[6px] hover:decoration-transparent">
              See an example
              <span className="inline-block transition-transform duration-300 group-hover:translate-y-1" aria-hidden>↓</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
