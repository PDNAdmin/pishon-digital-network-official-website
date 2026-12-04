"use client";
/**
 * Full-screen "AI agents in action" demo (homepage). One screen, used like an app:
 * left, what a customer might ask (tap to send) + live results + the call to action;
 * right, a big chat window where the business's AI agent replies, books and hands over.
 * Same engine and scripts as ChatDemo (useChatDemo); this is only a different, full-screen layout.
 */
import Link from "next/link";
import { LogoMark } from "@/components/Logo";
import { IconCalendarCheck } from "@/components/icons";
import { BUSINESSES, fmt, useChatDemo } from "./ChatDemo";

export default function AgentsLive() {
  const { biz, msgs, typing, used, stats, minute, scroller, root, ask, switchBiz } = useChatDemo();

  return (
    <div ref={root} className="grid gap-6 lg:h-full lg:min-h-0 lg:grid-cols-12 lg:gap-8">
      {/* ---- left: the customer's side ---- */}
      <div className="flex min-h-0 flex-col lg:col-span-4">
        <p className="t-label text-grey-300">Pick a business</p>
        <div role="tablist" aria-label="Business type" className="mt-3 flex flex-wrap gap-2">
          {BUSINESSES.map((b) => {
            const on = b.key === biz.key;
            return (
              <button
                key={b.key}
                role="tab"
                aria-selected={on}
                onClick={() => switchBiz(b)}
                className={`h-10 rounded-full border-2 px-4 text-[14px] font-semibold transition-[background-color,color,border-color,scale] duration-200 active:scale-95 ${
                  on ? "border-gold bg-gold text-ink" : "border-paper/25 text-paper hover:border-paper"
                }`}
              >
                {b.label}
              </button>
            );
          })}
        </div>

        <p className="t-label mt-7 text-grey-300">You&apos;re the customer. Tap to send:</p>
        <ul className="mt-3 flex flex-col gap-2.5">
          {biz.scripts.map((s, i) => {
            const done = used.includes(i);
            return (
              <li key={s.q}>
                <button
                  onClick={() => ask(i)}
                  disabled={typing || done}
                  className="group flex w-full items-center justify-between gap-3 rounded-[20px] rounded-bl-[6px] border-2 border-paper/20 bg-paper/[0.05] px-4 py-3 text-left text-[15px] font-medium transition-[background-color,color,border-color,scale] duration-200 hover:border-paper hover:bg-paper hover:text-ink active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:border-paper/20 disabled:hover:bg-paper/[0.05] disabled:hover:text-paper"
                >
                  <span>“{s.q}”</span>
                  <span
                    aria-hidden
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[13px] font-bold transition-transform duration-300 group-hover:translate-x-1 ${done ? "bg-green text-ink" : "bg-gold text-ink"}`}
                  >
                    {done ? "✓" : "↑"}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <dl className="mt-6 grid grid-cols-3 gap-2.5 lg:mt-auto">
          {[
            { k: "Replied in", v: stats.replied, tone: "bg-green", live: true },
            { k: "Booked at", v: stats.booked, tone: "bg-gold", live: true },
            { k: "Owner", v: "Asleep", tone: "bg-peri", live: false },
          ].map((s) => (
            <div key={s.k} className={`rounded-[18px] border-2 border-ink p-3 text-ink ${s.tone}`}>
              <dt className="font-mono text-[10px] uppercase tracking-[0.06em]">{s.k}</dt>
              <dd className="mt-1.5 font-[family-name:var(--font-display)] text-[clamp(1.1rem,0.8rem+0.9vw,1.6rem)] font-semibold leading-none tracking-[-0.03em]" aria-live={s.live ? "polite" : undefined}>
                {s.v}
              </dd>
            </div>
          ))}
        </dl>

        <Link
          href="/contact?for=assistant"
          data-magnetic
          className="group mt-4 inline-flex h-[56px] items-center justify-between gap-4 rounded-full bg-gold pl-6 pr-[6px] text-[16px] font-bold text-ink transition-colors hover:bg-paper"
        >
          Get an assistant like this
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-gold transition-transform duration-300 group-hover:translate-x-1" aria-hidden>→</span>
        </Link>
      </div>

      {/* ---- right: the business's inbox, full size ---- */}
      <div className="relative flex min-h-[70vh] flex-col overflow-hidden rounded-[32px] border-[3px] border-ink bg-paper text-ink lg:col-span-8 lg:min-h-0">
        {/* header */}
        <div className="flex items-center gap-3 border-b-2 border-ink px-5 py-4 lg:px-7">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ink">
            <LogoMark className="h-6 w-6 text-paper" title="" />
          </span>
          <div className="flex-1 leading-tight">
            <p className="text-[16px] font-bold">{biz.name}</p>
            <p className="flex items-center gap-1.5 text-[13px] text-grey-500">
              <span className="h-2 w-2 rounded-full bg-green" aria-hidden /> AI agent · online
            </p>
          </div>
          <span className="hidden items-center gap-2 rounded-full border-2 border-ink bg-peri px-3 py-1 text-[13px] font-bold sm:inline-flex">
            Owner asleep
          </span>
          <span className="rounded-full border-2 border-ink px-3 py-1 font-mono text-[12px] font-medium">{fmt(minute.current)}</span>
        </div>

        {/* messages */}
        <div
          ref={scroller}
          data-lenis-prevent
          className="min-h-0 flex-1 space-y-3 overflow-y-auto px-4 py-6 [scrollbar-width:none] lg:px-8"
          role="log"
          aria-live="polite"
          aria-label={`Example conversation with ${biz.name}`}
        >
          {msgs.length === 0 && !typing && (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <p className="font-[family-name:var(--font-display)] text-[clamp(1.6rem,1rem+1.6vw,2.6rem)] font-semibold leading-[1.05] tracking-[-0.03em]">No one&apos;s at the office.</p>
              <p className="mt-2 text-grey-500">Send a message as the customer and watch the agent handle it.</p>
            </div>
          )}
          {msgs.map((m) => (
            <div key={m.id} className={`flex ${m.from === "us" ? "justify-end" : "justify-start"} animate-[bubble_.35s_var(--ease-out-expo)]`}>
              <div className="max-w-[78%] lg:max-w-[62%]">
                <div
                  className={`rounded-[22px] px-5 py-3.5 text-[16px] leading-snug lg:text-[17px] ${
                    m.from === "us" ? "rounded-br-[6px] bg-ink text-paper" : "rounded-bl-[6px] border-2 border-ink bg-paper text-ink"
                  }`}
                >
                  {m.text}
                </div>
                {m.card && (
                  <div className="mt-2.5 flex items-center gap-3 rounded-[20px] border-2 border-ink bg-gold px-4 py-3.5">
                    <IconCalendarCheck className="h-6 w-6 text-ink" />
                    <div className="flex-1 leading-tight">
                      <p className="text-[15px] font-bold">{m.card.title}</p>
                      <p className="text-[13px] text-ink/80">{m.card.detail}</p>
                    </div>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-ink bg-green text-[13px] font-bold" aria-label="confirmed">✓</span>
                  </div>
                )}
                {m.handover && (
                  <p className="mt-1.5 flex items-center justify-end gap-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-grey-500">
                    <span className="h-1.5 w-1.5 rounded-full bg-peri" aria-hidden /> Passed to the owner for the morning
                  </p>
                )}
                <p className={`mt-1 font-mono text-[11px] text-grey-500 ${m.from === "us" ? "text-right" : ""}`}>{m.time}</p>
              </div>
            </div>
          ))}
          {typing && (
            <div className="flex justify-end" aria-label="Agent is typing">
              <div className="flex gap-1.5 rounded-[22px] rounded-br-[6px] bg-ink px-5 py-4">
                {[0, 1, 2].map((d) => (
                  <span key={d} className="typing-dot h-2 w-2 rounded-full bg-gold" style={{ animationDelay: `${d * 140}ms` }} />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* composer */}
        <div className="flex items-center gap-3 border-t-2 border-ink px-4 py-3 lg:px-6" aria-hidden>
          <div className="h-11 flex-1 rounded-full bg-grey-200/70 px-5 py-2.5 text-[14px] text-grey-500">Message {biz.name}</div>
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold text-ink">↑</span>
        </div>
      </div>
    </div>
  );
}
