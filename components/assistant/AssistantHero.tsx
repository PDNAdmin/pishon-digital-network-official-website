"use client";
import { useCallback, useRef, useState } from "react";
import type { PlayerRef } from "@remotion/player";
import ScenePlayer from "./ScenePlayer";
import { Showreel, SHOWREEL_DURATION } from "@/remotion/scenes/Showreel";

/**
 * The AI assistants hero visual (sits inside <PageHero>): the Remotion showreel playing live
 * on a green stage, with sticker tags and a small play/pause bar.
 */
export default function AssistantHero() {
  const player = useRef<PlayerRef>(null);
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const onFrame = useCallback((f: number) => setProgress(f / SHOWREEL_DURATION), []);

  const toggle = () => {
    const p = player.current;
    if (!p) return;
    if (p.isPlaying()) {
      p.pause();
      setPlaying(false);
    } else {
      p.play();
      setPlaying(true);
    }
  };

  return (
    <>
      <div className="relative overflow-hidden rounded-[28px] border border-paper/20 bg-grey-900">
        <ScenePlayer
          playerRef={player}
          component={Showreel}
          inputProps={{ vertical: false }}
          duration={SHOWREEL_DURATION}
          width={1920}
          height={1080}
          loop
          onFrame={onFrame}
          stillFrame={690}
          ariaLabel="Showreel: a customer messages a real estate agency at night and the AI assistant answers and books a viewing; the next morning it follows up with customers who went quiet once the owner approves; an urgent message to a law firm is handed to the lawyer on call."
          className="hidden sm:block"
        />
        {/* phones get the vertical cut */}
        <ScenePlayer
          component={Showreel}
          inputProps={{ vertical: true }}
          duration={SHOWREEL_DURATION}
          width={1080}
          height={1920}
          loop
          stillFrame={690}
          ariaLabel="Showreel of the AI assistant answering and booking customers at night."
          className="sm:hidden"
        />
      </div>
      {/* controls sit under the film, like a player bar */}
      <div className="mt-4 hidden items-center gap-4 sm:flex">
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "Pause showreel" : "Play showreel"}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold text-ink transition-transform hover:scale-105"
        >
          {playing ? (
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden><path d="M7 5h3v14H7zM14 5h3v14h-3z" /></svg>
          ) : (
            <svg viewBox="0 0 24 24" className="ml-0.5 h-4 w-4" fill="currentColor" aria-hidden><path d="M7 4.5v15l13-7.5z" /></svg>
          )}
        </button>
        <div className="h-[3px] flex-1 overflow-hidden rounded-full bg-paper/15" aria-hidden>
          <div className="h-full bg-gold" style={{ width: `${progress * 100}%` }} />
        </div>
        <span className="t-label text-grey-300">Showreel · 1:18</span>
      </div>
      <p className="mt-4 text-sm text-grey-300 sm:mt-3">Example conversations. Your assistant uses your real prices, times and rules.</p>
    </>
  );
}
