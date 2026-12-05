"use client";
/**
 * Ends the homepage loader (see HomeLoader): waits until the page underneath is ready, then the
 * agents grab the bottom edge and pull the gold panel up and away. Does nothing unless the
 * inline boot script switched the loader on for this load.
 */
import { useEffect } from "react";
import { gsap, registerGsap } from "@/components/motion/gsap";
import { TRANSITION_END } from "@/components/motion/PageTransition";

declare global {
  interface Window { __pdnBootAt?: number; __pdnBoot?: boolean; __pdnBootJs?: boolean; __pdnHeroReady?: boolean }
}

// measured from the moment the loader first appeared
const MIN_MS = 1900; // the CSS build finishes
const MAX_MS = 3000; // never hold a visitor longer than this

const until = (ms: number) => new Promise<void>((r) => setTimeout(r, Math.max(0, ms - performance.now())));
const once = (target: EventTarget, type: string) => new Promise<void>((r) => target.addEventListener(type, () => r(), { once: true }));

export default function BootReveal() {
  useEffect(() => {
    const html = document.documentElement;
    const root = document.getElementById("pdn-boot");
    if (!root || !html.hasAttribute("data-boot") || !window.__pdnBoot) return;
    window.__pdnBootJs = true;
    registerGsap();
    let cancelled = false;

    // let the hero intro (and 3D) go
    const release = () => {
      if (!window.__pdnBoot) return;
      try { sessionStorage.setItem("pdn-boot", "1"); } catch {}
      window.__pdnBoot = false;
      window.__pdnTransition = false;
      window.dispatchEvent(new Event(TRANSITION_END));
    };
    // take the loader away (CSS hides it and unlocks scrolling once data-boot is gone)
    const finish = () => {
      release();
      html.removeAttribute("data-boot");
    };

    (async () => {
      const loaded = document.readyState === "complete" ? Promise.resolve() : once(window, "load");
      const hero = window.__pdnHeroReady ? Promise.resolve() : once(window, "pdn:hero-ready");
      const fonts = document.fonts?.ready.then(() => {}) ?? Promise.resolve();
      const at = window.__pdnBootAt ?? 0;
      await Promise.race([Promise.all([loaded, hero, fonts]), until(at + MAX_MS)]);
      await until(at + MIN_MS);
      if (cancelled) return;

      const W = window.innerWidth, H = root.clientHeight;
      const waveH = Math.round(H * 0.12);
      const panel = root.querySelector<HTMLElement>("[data-panel]")!;
      const wave = root.querySelector<SVGPathElement>("[data-wave-bottom] path")!;

      // hand the cursors from their CSS animation to GSAP, where they are now
      const agents = Array.from(root.querySelectorAll<HTMLElement>("[data-agent]"));
      agents.forEach((el) => {
        const r = el.getBoundingClientRect();
        el.style.animation = "none";
        el.querySelector<HTMLElement>("[data-press]")!.style.animation = "none";
        gsap.set(el, { x: r.left, y: r.top });
      });

      const out = gsap.timeline();
      agents.forEach((el, i) => {
        out.to(el, { x: W * (0.14 + i * 0.24), y: H - 6, duration: 0.34, ease: "power3.inOut" }, i * 0.04)
          .to(el.querySelector("[data-press]"), { scale: 0.8, duration: 0.08 }, ">");
      });
      out.addLabel("lift")
        .to(panel, { y: -(H + waveH), duration: 0.78, ease: "power3.inOut" }, "lift")
        .fromTo(wave, { attr: { d: "M0,0 Q50,0 100,0 Z" } }, { attr: { d: "M0,0 Q50,16 100,0 Z" }, duration: 0.35, ease: "power2.in" }, "lift")
        .to(wave, { attr: { d: "M0,0 Q50,0 100,0 Z" }, duration: 0.45, ease: "power2.out" }, "lift+=0.35")
        // the hero intro starts as the panel clears the top half
        .add(release, "lift+=0.45")
        .add(finish);
    })();

    return () => {
      cancelled = true;
      // a real unmount (not Strict Mode's rehearsal) mid-loader: don't leave the page locked
      setTimeout(() => { if (!document.getElementById("pdn-boot") && html.hasAttribute("data-boot")) finish(); }, 0);
    };
  }, []);

  return null;
}
