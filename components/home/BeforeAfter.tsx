"use client";
import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { gsap, prefersReducedMotion } from "@/components/motion/gsap";

/**
 * Before/after comparison (design-plan §8). Keyboard: ←/→ on the handle.
 * Two modes:
 *  - images (before/after src): drag anywhere in the frame.
 *  - live content (beforeNode/afterNode): drag the handle only, so the "after" site stays clickable.
 */
export default function BeforeAfter({
  before = "/images/ui/before.jpg",
  after = "/images/ui/after.jpg",
  alt = "a restaurant website",
  beforeNode,
  afterNode,
  start = 50,
  sweepTo,
  onLight = false,
  className = "aspect-[780/598]",
}: {
  before?: string;
  after?: string;
  alt?: string;
  beforeNode?: ReactNode;
  afterNode?: ReactNode;
  start?: number;
  /** when set, the handle sweeps from `start` to this value the first time the frame scrolls into view */
  sweepTo?: number;
  /** on a light section: ink frame instead of white */
  onLight?: boolean;
  className?: string;
}) {
  const [pos, setPos] = useState(start);
  const box = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const live = !!(beforeNode && afterNode);
  const touched = useRef(false);

  useEffect(() => {
    if (sweepTo === undefined || !box.current) return;
    if (prefersReducedMotion()) { setPos(sweepTo); return; }
    const st = { p: start };
    let tw: gsap.core.Tween | undefined;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      tw = gsap.to(st, {
        p: sweepTo, duration: 1.8, delay: 0.35, ease: "power3.inOut",
        onUpdate: () => { if (!touched.current) setPos(st.p); },
      });
    }, { threshold: 0.55 });
    io.observe(box.current);
    return () => { io.disconnect(); tw?.kill(); };
  }, [sweepTo, start]);

  const setFromX = (clientX: number) => {
    const r = box.current!.getBoundingClientRect();
    setPos(Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100)));
  };
  const drag = {
    onPointerDown: (e: React.PointerEvent) => {
      dragging.current = true;
      touched.current = true;
      (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
      setFromX(e.clientX);
    },
    onPointerMove: (e: React.PointerEvent) => dragging.current && setFromX(e.clientX),
    onPointerUp: () => (dragging.current = false),
    onPointerCancel: () => (dragging.current = false),
  };

  return (
    <div
      ref={box}
      data-cursor={live ? undefined : "Drag"}
      className={`relative w-full select-none overflow-hidden rounded-[32px] border-[3px] ${onLight ? "border-ink" : "border-paper"} bg-grey-900 ${live ? "" : "touch-pan-y"} ${className}`}
      {...(live ? {} : drag)}
    >
      {live ? (
        <>
          <div className="absolute inset-0">{afterNode}</div>
          <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }} aria-hidden={pos < 2}>
            {beforeNode}
          </div>
        </>
      ) : (
        <>
          <Image src={after} alt={`After: the rebuilt version of ${alt}`} fill sizes="(min-width:1024px) 70vw, 100vw" className="object-cover" />
          <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
            <Image src={before} alt={`Before: the old version of ${alt}`} fill sizes="(min-width:1024px) 70vw, 100vw" className="object-cover" />
          </div>
        </>
      )}

      {/* live sites: on phones the labels move up so they don't cover the shop's product row */}
      <span className={`t-label pointer-events-none absolute bottom-4 left-4 z-10 rounded-full border-2 border-ink bg-coral px-3 py-1.5 text-ink ${live ? "max-sm:bottom-auto max-sm:top-[42%]" : ""}`}>Before</span>
      <span className={`t-label pointer-events-none absolute bottom-4 right-4 z-10 rounded-full border-2 border-ink bg-green px-3 py-1.5 text-ink ${live ? "max-sm:bottom-auto max-sm:top-[42%]" : ""}`}>After</span>

      <div className="absolute inset-y-0 z-20" style={{ left: `${pos}%` }}>
        <div className="pointer-events-none absolute inset-y-0 -translate-x-1/2 border-l-[3px] border-gold" />
        <button
          type="button"
          role="slider"
          aria-label="Compare before and after"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pos)}
          data-cursor="Drag"
          onKeyDown={(e) => {
            touched.current = true;
            if (e.key === "ArrowLeft") setPos((p) => Math.max(0, p - 5));
            if (e.key === "ArrowRight") setPos((p) => Math.min(100, p + 5));
          }}
          {...(live ? drag : {})}
          className="absolute top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 touch-none cursor-ew-resize items-center justify-center rounded-full border-[3px] border-ink bg-gold text-ink shadow-[0_10px_30px_rgba(0,0,0,0.35)]"
        >
          <span aria-hidden className="text-lg">⟷</span>
        </button>
      </div>
    </div>
  );
}
