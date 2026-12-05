"use client";
/**
 * Hero background: the "night inbox" (gold typing bubble + drifting chat bubbles), as a
 * seamless 30 s video loop recorded from the three.js scene (components/home/hero-video/,
 * re-record with scripts/record-hero.js). Looks the same as rendering it live, costs far less:
 * no three.js and no per-frame GPU work on the homepage.
 *
 * - its first frame (a ~15 KB still) shows immediately, so the hero is never empty
 * - the video itself loads after the page has finished loading, and fades in once it plays
 *   (the first frame matches the still, so there's no jump)
 * - phones get a portrait cut; reduced motion and data-saver get the still only
 * - paused while off screen or the tab is hidden
 * - desktop: the whole layer drifts a little with the pointer, as the live camera did
 */
import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/components/motion/gsap";

export default function HeroVideo({ className = "" }: { className?: string }) {
  const layer = useRef<HTMLDivElement>(null);
  const still = useRef<HTMLImageElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = video.current!, img = still.current!, el = layer.current!;
    let disposed = false;
    const cleanups: (() => void)[] = [];

    // the homepage loader waits for this
    const ready = () => {
      if (disposed || window.__pdnHeroReady) return;
      window.__pdnHeroReady = true;
      window.dispatchEvent(new Event("pdn:hero-ready"));
    };
    (img.complete ? img.decode() : new Promise((r) => img.addEventListener("load", r, { once: true }))).then(ready, ready);

    const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    if (prefersReducedMotion() || conn?.saveData || /2g/.test(conn?.effectiveType ?? "")) return () => { disposed = true; };

    let onScreen = true, loaded = false;
    const sync = () => {
      if (!loaded) return;
      if (onScreen && !document.hidden) v.play().catch(() => {});
      else v.pause();
    };
    const load = () => {
      if (disposed) return;
      const cut = window.matchMedia("(max-width: 767px)").matches ? "mobile" : "desktop";
      const webm = v.canPlayType('video/webm; codecs="vp9"') !== "";
      v.src = `/hero/hero-${cut}.${webm ? "webm" : "mp4"}`;
      loaded = true;
      sync();
    };
    v.addEventListener("playing", () => { v.style.opacity = "1"; }, { once: true });
    if (document.readyState === "complete") load();
    else {
      window.addEventListener("load", load, { once: true });
      cleanups.push(() => window.removeEventListener("load", load));
    }

    const io = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; sync(); });
    io.observe(el);
    document.addEventListener("visibilitychange", sync);
    cleanups.push(() => { io.disconnect(); document.removeEventListener("visibilitychange", sync); });

    if (window.matchMedia("(pointer: fine)").matches) {
      const x = gsap.quickTo(el, "x", { duration: 1.2, ease: "power3.out" });
      const y = gsap.quickTo(el, "y", { duration: 1.2, ease: "power3.out" });
      const move = (e: PointerEvent) => {
        x((e.clientX / window.innerWidth - 0.5) * -22);
        y((e.clientY / window.innerHeight - 0.5) * -14);
      };
      window.addEventListener("pointermove", move, { passive: true });
      cleanups.push(() => window.removeEventListener("pointermove", move));
    }

    return () => {
      disposed = true;
      cleanups.forEach((f) => f());
      v.pause();
      v.removeAttribute("src");
      v.load();
    };
  }, []);

  const fit = "absolute inset-0 h-full w-full object-cover object-center md:object-right";
  return (
    <div className={`${className} overflow-hidden bg-ink`} aria-hidden>
      {/* overscan so the pointer drift never shows an edge */}
      <div ref={layer} className="absolute -inset-[16px] will-change-transform">
        <picture>
          <source media="(max-width: 767px)" srcSet="/hero/hero-mobile.webp" />
          <img ref={still} src="/hero/hero-desktop.webp" alt="" decoding="async" className={fit} />
        </picture>
        <video ref={video} muted loop playsInline preload="none" disablePictureInPicture className={`${fit} opacity-0 transition-opacity duration-500`} />
      </div>
    </div>
  );
}
