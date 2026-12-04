"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import { registerGsap, ScrollTrigger, gsap, prefersReducedMotion } from "./gsap";
import { MENU_STATE } from "@/components/layout/Dock";

declare global {
  interface Window { __lenis?: Lenis }
}

/**
 * Lenis smooth scrolling on every page (mounted once in app/layout.tsx), wired into GSAP's
 * ticker so ScrollTrigger scenes stay in step. Off for reduced motion.
 * - wheel/trackpad glide (lerp); touch keeps the phone's native scrolling (feels right on phones)
 * - inner scroll areas opt out with data-lenis-prevent (chat windows, textareas, sideways rows)
 * - paused while the full-screen menu is open
 */
export default function SmoothScroll() {
  useEffect(() => {
    registerGsap();
    if (prefersReducedMotion()) return;

    const lenis = new Lenis({
      lerp: 0.085, // glide: lower = smoother/longer
      smoothWheel: true,
      wheelMultiplier: 1,
      syncTouch: false,
      // let any element marked data-lenis-prevent (or a focused textarea) scroll on its own
      prevent: (node: HTMLElement) => !!node.closest?.("[data-lenis-prevent], textarea"),
    });
    window.__lenis = lenis; // PageTransition jumps to the top while the screen is covered
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // In-page anchors (e.g. "See it working ↓")
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const el = document.querySelector(a.getAttribute("href")!);
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(el as HTMLElement, { offset: -24 });
    };
    document.addEventListener("click", onClick);

    // the menu overlay locks the page
    const onMenu = (e: Event) => ((e as CustomEvent<boolean>).detail ? lenis.stop() : lenis.start());
    window.addEventListener(MENU_STATE, onMenu);

    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener(MENU_STATE, onMenu);
      gsap.ticker.remove(tick);
      lenis.destroy();
      if (window.__lenis === lenis) window.__lenis = undefined;
    };
  }, []);
  return null;
}
