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
  if (!now) return <span className={className} aria-hidden />;
  const time = now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
  return (
    <span className={className}>
      <span className="tabular-nums">{time}</span>
    </span>
  );
}
