"use client";
import { useRef } from "react";
import Button from "@/components/ui/Button";
import CompassScene from "@/components/inner/three/CompassScene";

/** 404 body: the compass is as lost as the visitor, until you ask it the way home. */
export default function LostHero() {
  const home = useRef<HTMLSpanElement>(null);
  return (
    <main className="relative overflow-hidden bg-gold text-ink">
      <div className="container-pdn grid min-h-[100svh] grid-cols-12 items-center gap-x-6 gap-y-6 pb-20 pt-[120px]">
        <div className="col-span-12 lg:col-span-7">
          <p className="font-mono text-[13px] uppercase tracking-[0.08em]">Error 404 · Page not found</p>
          <h1 className="t-hero balance mt-6">This page took the day off.</h1>
          <p className="t-body-lg mt-6 max-w-[38ch] text-ink/85 pretty">
            Our assistants never do, though. Even our compass is a little lost. Ask it the way home.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <span ref={home} className="inline-flex">
              <Button href="/" variant="dark">Back to home</Button>
            </span>
            <Button href="/contact" variant="secondary">Book a free call</Button>
          </div>
        </div>
        {/* 3D: the compass (follows you; hover "Back to home" or click it) */}
        <CompassScene homeRef={home} className="col-span-12 row-start-1 h-[240px] sm:h-[300px] lg:col-span-5 lg:row-start-auto lg:h-[460px]" />
      </div>
    </main>
  );
}
