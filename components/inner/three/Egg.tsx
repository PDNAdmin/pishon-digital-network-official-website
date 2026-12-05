"use client";
import { useCallback, useEffect, useRef, useState } from "react";

/** A small speech-bubble toast for the 3D easter eggs. Announced politely to screen readers. */
export function useEgg(ms = 3400) {
  const [msg, setMsg] = useState<string | null>(null);
  const [n, setN] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const say = useCallback(
    (m: string) => {
      setMsg(m);
      setN((x) => x + 1);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setMsg(null), ms);
    },
    [ms],
  );
  useEffect(() => () => clearTimeout(timer.current), []);
  return { msg, n, say };
}

export function EggBubble({ msg, n, dark = false, className = "" }: { msg: string | null; n: number; dark?: boolean; className?: string }) {
  return (
    <div aria-live="polite" className={`pointer-events-none absolute z-20 ${className}`}>
      {msg && (
        <p
          key={n}
          className={`max-w-[26ch] animate-[bubble_.45s_var(--ease-out-expo)] rounded-[18px] rounded-bl-[4px] px-4 py-2.5 text-[14px] font-semibold leading-snug shadow-[0_12px_30px_rgba(15,15,16,0.25)] ${
            dark ? "bg-paper text-ink" : "bg-ink text-paper"
          }`}
        >
          {msg}
        </p>
      )}
    </div>
  );
}
