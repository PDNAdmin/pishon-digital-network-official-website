"use client";
/**
 * v2 hero (design/design-plan-v2.md §4). Onyx, with the rendered "night inbox" behind, as a
 * looping video (components/home/HeroVideo.tsx). Intro: a gold "PDN" cursor brings each line of the headline
 * in, design-tool style (grab → selection box → drag into place → release), then glides to the
 * dock's "Book a free call" and bows out.
 */
import { useEffect, useRef } from "react";
import { gsap, registerGsap, prefersReducedMotion } from "@/components/motion/gsap";
import HeroVideo from "@/components/home/HeroVideo";
import { TRANSITION_END } from "@/components/motion/PageTransition";

const SENTENCE = "You're busy with your clients. Who's answering the new ones?";

/** Where each line waits before the cursor drags it in (fractions of the hero's width/height). */
const OFFSETS = [
  { x: 0.42, y: -0.08, r: 3 },
  { x: -0.62, y: 0.1, r: -4 },
  { x: 0.55, y: 0.14, r: 3 },
];

/** Design-tool selection box with corner handles, shown while a line is being dragged. */
function Selection() {
  return (
    <span data-sel className="pointer-events-none absolute -inset-x-3 -inset-y-1 rounded-[2px] border-[1.5px] border-gold opacity-0 sm:-inset-x-4" aria-hidden>
      {["-left-[5px] -top-[5px]", "-right-[5px] -top-[5px]", "-bottom-[5px] -left-[5px]", "-bottom-[5px] -right-[5px]"].map((c) => (
        <span key={c} className={`absolute h-[9px] w-[9px] border-[1.5px] border-gold bg-ink ${c}`} />
      ))}
    </span>
  );
}

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const ghost = useRef<HTMLDivElement>(null);

  useEffect(() => {
    registerGsap();
    const reduce = prefersReducedMotion();
    let onMove: ((e: PointerEvent) => void) | null = null;
    let onArrive: (() => void) | null = null;
    const ctx = gsap.context(() => {
      const sec = root.current!;

      if (reduce) {
        gsap.set(ghost.current, { autoAlpha: 0 });
        sec.classList.remove("hero-pre");
        return;
      }

      // ---- intro: the PDN cursor brings the words in ----
      const S = sec.getBoundingClientRect();
      const items = gsap.utils.toArray<HTMLElement>("[data-drag]");
      const finals = items.map((el) => {
        const r = el.getBoundingClientRect();
        return { x: r.left - S.left, y: r.top - S.top, w: r.width, h: r.height };
      });
      const offs = OFFSETS.map((o) => ({ x: o.x * S.width, y: o.y * S.height, r: o.r }));
      items.forEach((el, i) => gsap.set(el, { x: offs[i].x, y: offs[i].y, rotation: offs[i].r }));
      gsap.set(ghost.current, { x: S.width + 60, y: S.height * 0.75, autoAlpha: 1 });
      gsap.set("[data-chip]", { scale: 0, opacity: 0 });
      sec.classList.remove("hero-pre");

      // arriving through a page transition: hold the intro until the panel lifts
      const held = !!window.__pdnTransition;
      const tl = gsap.timeline({ delay: held ? 0.15 : 0.35, paused: held });
      if (held) {
        onArrive = () => tl.play();
        window.addEventListener(TRANSITION_END, onArrive, { once: true });
      }
      items.forEach((el, i) => {
        const f = finals[i], o = offs[i];
        const grab = { x: f.x + Math.min(f.w * 0.18, 120) + o.x, y: f.y + f.h * 0.55 + o.y };
        const sel = el.querySelector("[data-sel]");
        tl.to(ghost.current, { x: grab.x, y: grab.y, duration: i === 0 ? 0.6 : 0.42, ease: "power3.inOut" })
          .to(sel, { opacity: 1, duration: 0.1 })
          .to("[data-ghost-inner]", { scale: 0.82, duration: 0.1, ease: "power2.out" }, "<")
          .addLabel(`drag${i}`)
          .to(el, { x: 0, y: 0, rotation: 0, duration: 0.6, ease: "power3.inOut" }, `drag${i}`)
          .to(ghost.current, { x: grab.x - o.x, y: grab.y - o.y, duration: 0.6, ease: "power3.inOut" }, `drag${i}`)
          .to("[data-ghost-inner]", { scale: 1, duration: 0.15, ease: "back.out(3)" })
          .to(sel, { opacity: 0, duration: 0.3 }, "<0.1");
      });
      // the message arrives, then it's booked; "Booked" keeps a gentle pulse
      tl.to("[data-chip='start']", { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(2.2)" }, "-=0.1")
        .to("[data-chip='end']", { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(2.2)" }, "+=0.45")
        .add(() => {
          gsap.to("[data-chip='end']", { scale: 1.12, duration: 0.18, yoyo: true, repeat: -1, repeatDelay: 2.6, ease: "power2.out" });
        });
      const cta = document.querySelector<HTMLElement>("[data-dock-cta]");
      if (cta) {
        const c = cta.getBoundingClientRect();
        tl.to(ghost.current, { x: c.left - S.left + c.width * 0.62, y: c.top - S.top + c.height * 0.6, duration: 0.8, ease: "power3.inOut" }, "+=0.15")
          .to("[data-ghost-inner]", { scale: 0.82, duration: 0.1, yoyo: true, repeat: 1 })
          .to(ghost.current, { autoAlpha: 0, duration: 0.4 }, "+=0.4");
      } else {
        tl.to(ghost.current, { autoAlpha: 0, duration: 0.4 });
      }

      // pointer parallax (desktop) on the words; the 3D scene has its own
      if (window.matchMedia("(pointer: fine)").matches) {
        const layers = gsap.utils.toArray<HTMLElement>("[data-depth]").map((el) => ({
          d: parseFloat(el.dataset.depth!),
          x: gsap.quickTo(el, "x", { duration: 0.9, ease: "power3.out" }),
          y: gsap.quickTo(el, "y", { duration: 0.9, ease: "power3.out" }),
        }));
        onMove = (e: PointerEvent) => {
          const nx = e.clientX / window.innerWidth - 0.5, ny = e.clientY / window.innerHeight - 0.5;
          layers.forEach((l) => { l.x(nx * l.d); l.y(ny * l.d * 0.6); });
        };
        window.addEventListener("pointermove", onMove);
      }

      // scroll out: lines slide apart
      const st = { trigger: sec, start: "top top", end: "bottom top", scrub: 0.6 };
      gsap.to("[data-line='1']", { xPercent: -6, ease: "none", scrollTrigger: st });
      gsap.to("[data-line='2']", { xPercent: 5, ease: "none", scrollTrigger: st });
    }, root);
    return () => {
      if (onMove) window.removeEventListener("pointermove", onMove);
      if (onArrive) window.removeEventListener(TRANSITION_END, onArrive);
      ctx.revert();
    };
  }, []);

  return (
    <section ref={root} className="hero-pre on-ink relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink text-paper">
      <noscript>
        <style>{`.hero-pre [data-drag], .hero-pre [data-chip] { visibility: visible !important; }`}</style>
      </noscript>

      {/* rendered background + a scrim that keeps the headline side calm and readable */}
      <HeroVideo className="absolute inset-0 -z-20" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(15,15,16,0.94)_0%,rgba(15,15,16,0.82)_45%,rgba(15,15,16,0)_76%)] max-sm:bg-[linear-gradient(180deg,rgba(15,15,16,0.2)_0%,rgba(15,15,16,0.85)_30%,rgba(15,15,16,0.85)_62%,rgba(15,15,16,0)_80%)]" aria-hidden />

      {/* where a message arrives and where it lands: small colour notes around the gold bubble */}
      <p
        data-chip="start"
        className="absolute left-[var(--gutter)] top-[13%] z-10 flex items-center gap-2 rounded-full bg-coral py-2 pl-2.5 pr-4 text-[14px] font-semibold text-ink sm:left-auto sm:right-[9%] sm:top-[19%]"
      >
        <span className="relative flex h-2.5 w-2.5" aria-hidden>
          <span className="absolute inset-0 animate-ping rounded-full bg-ink/60" />
          <span className="relative h-2.5 w-2.5 rounded-full bg-ink" />
        </span>
        New message
      </p>
      <p
        data-chip="end"
        className="absolute bottom-[104px] right-[var(--gutter)] z-10 flex items-center gap-2 rounded-full bg-green py-2 pl-2 pr-4 text-[14px] font-semibold text-ink sm:bottom-[17%] sm:right-[6%]"
      >
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-ink text-[11px] text-green" aria-hidden>✓</span>
        Booked
      </p>

      {/* the PDN cursor (intro only) */}
      <div ref={ghost} className="pointer-events-none invisible absolute left-0 top-0 z-30" aria-hidden>
        <div data-ghost-inner style={{ transformOrigin: "3px 3px" }}>
          <svg width="30" height="30" viewBox="0 0 22 22" className="-translate-x-[3px] -translate-y-[3px] drop-shadow-[0_4px_10px_rgba(0,0,0,0.5)]">
            <path d="M3 2.5 L19 10 L11.4 12 L8.6 19.5 Z" fill="var(--color-gold)" stroke="var(--color-ink)" strokeWidth="1.6" strokeLinejoin="round" />
          </svg>
          <span className="absolute left-[22px] top-[25px] rounded-full border-[1.5px] border-ink bg-gold px-3 py-[4px] text-[14px] font-bold leading-none text-ink">
            PDN
          </span>
        </div>
      </div>

      <div className="container-pdn relative flex flex-1 flex-col justify-center pb-40 pt-32 sm:pb-28 lg:pt-24">
        <h1 className="max-sm:-mt-24">
          <span className="sr-only">{SENTENCE}</span>
          <span aria-hidden className="block">
            <span className="block">
              <span data-depth="4" className="block">
                <span data-drag className="relative mb-5 inline-block text-[clamp(1.35rem,0.95rem+1.4vw,2.25rem)] font-medium tracking-[-0.02em] text-grey-300 lg:mb-7">
                  You&apos;re busy with your clients.
                  <Selection />
                </span>
              </span>
            </span>
            <span className="t-grotesk block">
              <span data-line="1" className="block">
                <span data-depth="10" className="block">
                  <span data-drag className="relative inline-block">
                    Who&apos;s <span className="text-gold">answering</span>
                    <Selection />
                  </span>
                </span>
              </span>
              <span data-line="2" className="block">
                <span data-depth="16" className="block">
                  <span data-drag className="relative inline-block">
                    the new ones?
                    <Selection />
                  </span>
                </span>
              </span>
            </span>
          </span>
        </h1>
      </div>
    </section>
  );
}
