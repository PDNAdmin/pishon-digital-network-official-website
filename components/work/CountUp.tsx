"use client";
import { useEffect, useRef } from "react";
import { gsap, registerGsap, prefersReducedMotion } from "@/components/motion/gsap";

/** A two-digit number that rolls up from 00 when the page opens. */
export default function CountUp({ value, delay = 0.4 }: { value: number; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const final = String(value).padStart(2, "0");
  useEffect(() => {
    registerGsap();
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const o = { v: 0 };
    const tw = gsap.to(o, { v: value, duration: 1.4, delay, ease: "power3.out", onUpdate: () => (el.textContent = String(Math.round(o.v)).padStart(2, "0")) });
    return () => {
      tw.kill();
      el.textContent = final;
    };
  }, [value, delay, final]);
  return <span ref={ref}>{final}</span>;
}
