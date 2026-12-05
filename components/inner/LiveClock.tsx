"use client";
import { useEffect, useState } from "react";

/** The visitor's own time, ticking: "whatever time it is, it's answering". Renders nothing until mounted. */
export default function LiveClock({ className = "" }: { className?: string }) {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);
  // reserve the width before the time is known, so nothing shifts when it appears
  const time = now ? now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }) : "12:00 AM";
  return (
    <span className={`inline-block min-w-[8ch] ${className}`}>
      <span className={`tabular-nums transition-opacity duration-300 ${now ? "opacity-100" : "opacity-0"}`} aria-hidden={!now}>
        {time}
      </span>
    </span>
  );
}
