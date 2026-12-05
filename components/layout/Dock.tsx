"use client";
/**
 * v2 floating dock (design-plan-v2 §3). Always on screen, so the PDN mark never leaves view
 * (boss requirement). "Menu" opens the Nav overlay through a window event.
 */
import Link from "next/link";
import { useEffect, useState } from "react";
import { LogoMark } from "@/components/Logo";

export const MENU_TOGGLE = "pdn:menu-toggle";
export const MENU_STATE = "pdn:menu-state";

export default function Dock() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onState = (e: Event) => setOpen((e as CustomEvent<boolean>).detail);
    window.addEventListener(MENU_STATE, onState);
    return () => window.removeEventListener(MENU_STATE, onState);
  }, []);

  return (
    <nav
      aria-label="Quick actions"
      className="on-ink fixed inset-x-3 bottom-3 z-[60] mx-auto flex h-16 max-w-[560px] items-center gap-1 rounded-full border border-paper/20 bg-ink p-1.5 pb-[max(6px,env(safe-area-inset-bottom))] text-paper shadow-[0_18px_50px_rgba(0,0,0,0.35)] sm:bottom-5 sm:w-max sm:pb-1.5"
    >
      <Link href="/" aria-label="PDN home" className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full bg-paper text-ink">
        <LogoMark className="h-6 w-6" title="" />
      </Link>

      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => window.dispatchEvent(new Event(MENU_TOGGLE))}
        className="flex h-[52px] shrink-0 items-center gap-2 rounded-full px-3 text-[15px] font-medium transition-colors hover:bg-paper/10 sm:px-4"
      >
        <span className="h-2 w-2 rounded-full bg-gold" aria-hidden />
        <span className="text-grey-300 max-[380px]:hidden">Open:</span> {open ? "Close" : "Menu"}
      </button>

      <Link
        href="/contact"
        data-magnetic
        data-dock-cta
        className="flex h-[52px] min-w-0 flex-1 items-center justify-center whitespace-nowrap rounded-full bg-gold px-4 text-[15px] sm:px-5 font-bold text-ink transition-colors hover:bg-paper sm:flex-none"
      >
        Book a free call
      </Link>

      <Link
        href="/work"
        className="hidden h-[52px] items-center gap-2 rounded-full px-4 text-[15px] font-medium transition-colors hover:bg-paper/10 sm:flex"
      >
        <span className="h-2 w-2 rounded-full bg-gold" aria-hidden />
        <span className="text-grey-300">See:</span> Our work
      </Link>
    </nav>
  );
}
