"use client";
import { useState } from "react";
import { VideoCard, VideoModal } from "@/components/home/Proof";
import { FadeUp } from "@/components/motion/Reveal";
import { videos, type VideoProof } from "@/lib/proof";

/** Client video stories (from lib/proof.ts). Placeholders show a visible tag until real videos arrive. */
export default function Stories() {
  const [open, setOpen] = useState<VideoProof | null>(null);
  return (
    <>
      {/* phones: a swipeable rail; tablet and up: a grid */}
      <FadeUp
        stagger={0.08}
        className="-mx-[var(--gutter)] flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-4 overflow-x-auto px-[var(--gutter)] pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4 lg:gap-5"
      >
        {videos.map((v) => (
          <div key={v.poster} className="w-[76%] shrink-0 snap-start sm:w-auto">
            <VideoCard v={v} tall onPlay={() => setOpen(v)} />
          </div>
        ))}
      </FadeUp>
      <p className="mt-4 text-sm text-grey-300 sm:hidden" aria-hidden>Swipe for more →</p>
      <VideoModal open={open} onClose={() => setOpen(null)} />
    </>
  );
}
