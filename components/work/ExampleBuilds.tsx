"use client";
import Link from "next/link";
import { FadeUp } from "@/components/motion/Reveal";
import SiteMock, { BrowserFrame } from "@/components/websites/SiteMock";
import ScenePlayer from "@/components/assistant/ScenePlayer";
import { PhoneScene, phoneSceneDuration } from "@/remotion/scenes/PhoneScene";
import { BOOKS } from "@/remotion/scripts";

/* Live example builds: honestly labelled as examples, not client work. */
export default function ExampleBuilds() {
  return (
    <FadeUp stagger={0.1} className="grid gap-5 lg:grid-cols-2">
      <Link href="/websites#how-it-works" data-cursor="Try it" data-tilt className="group flex flex-col overflow-hidden rounded-[32px] border-[3px] border-ink bg-paper transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[8px_8px_0_0_var(--color-ink)]">
        <div className="relative bg-peri p-5 pt-14 sm:p-8 sm:pt-16">
          <span className="t-label absolute left-5 top-4 z-10 rotate-[-3deg] rounded-full border-2 border-ink bg-coral px-3 py-1.5 text-ink sm:left-8">Live example</span>
          <BrowserFrame>
            <SiteMock device="desktop" autoTour />
          </BrowserFrame>
        </div>
        <div className="mt-auto flex items-end justify-between gap-6 border-t-[3px] border-ink p-6 sm:p-8">
          <div>
            <p className="t-label inline-flex items-center gap-2 text-grey-500"><span className="h-2 w-2 rounded-full bg-peri" aria-hidden />Example website · not a client</p>
            <p className="t-h3 mt-3">A dental clinic in Lekki</p>
            <p className="mt-2 max-w-[42ch] text-grey-700 pretty">Prices up front, one tap to book, and an owner who can change it all from their phone.</p>
          </div>
          <Arrow />
        </div>
      </Link>

      <Link href="/ai-assistants#how-it-works" data-cursor="Watch" data-tilt className="on-ink group flex flex-col overflow-hidden rounded-[32px] border-[3px] border-ink bg-ink text-paper transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[8px_8px_0_0_var(--color-paper)]">
        <div className="w-full bg-green p-5 sm:p-8">
          <div className="mx-auto max-w-[460px] overflow-hidden rounded-[24px] border-[3px] border-ink">
          <ScenePlayer component={PhoneScene} inputProps={{ ...BOOKS }} duration={phoneSceneDuration(BOOKS.steps)} width={1080} height={1080} loop ariaLabel="Example AI assistant: a customer asks about a 3-bedroom in Lekki at night and books a viewing." />
          </div>
        </div>
        <div className="mt-auto flex items-end justify-between gap-6 border-t-[3px] border-ink p-6 sm:p-8">
          <div>
            <p className="t-label inline-flex items-center gap-2 text-grey-300"><span className="h-2 w-2 rounded-full bg-green" aria-hidden />Example AI assistant · not a client</p>
            <p className="t-h3 mt-3">A real estate agency at 11:43 PM</p>
            <p className="mt-2 max-w-[42ch] text-paper/90 pretty">Answers the question, sends a photo, and books the viewing while the office is closed.</p>
          </div>
          <Arrow dark />
        </div>
      </Link>
    </FadeUp>
  );
}

function Arrow({ dark = false }: { dark?: boolean }) {
  return (
    <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full transition-transform duration-300 group-hover:translate-x-1 ${dark ? "bg-gold text-ink" : "bg-ink text-gold"}`} aria-hidden>
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M4 12h16m-6-6 6 6-6 6" /></svg>
    </span>
  );
}
