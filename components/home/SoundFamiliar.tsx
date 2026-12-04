"use client";
/**
 * v2 homepage section: "Sound familiar?" as A DAY OF MISSED CUSTOMERS (white).
 * Desktop: the section pins. As you scroll, the day moves on (10:15am → 11:40pm). At each stop,
 * you're busy with something ("With a client", "On a viewing"...) and a new customer's message
 * drops onto a big lock screen as an unanswered notification. The missed count climbs to 4.
 * The four notifications are the four pains, in the owner's own words.
 * Phones and reduced motion: the same story, stacked (no pin).
 */
import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap, registerGsap, prefersReducedMotion } from "@/components/motion/gsap";

type Moment = { time: string; doing: string; quote: string; body: string; tone: string; channel: string };

const day: Moment[] = [
  {
    time: "10:15",
    doing: "With a client",
    quote: "We miss new clients while we're busy serving paying ones.",
    body: "You're in a meeting, on a viewing or with a customer. By the time you reply, they've gone with someone else.",
    tone: "bg-coral",
    channel: "WhatsApp message",
  },
  {
    time: "13:40",
    doing: "On a viewing",
    quote: "People find our business online, then leave without contacting us.",
    body: "Your website is their first impression of you. If it looks dated or doesn't work on their phone, they assume your service is the same.",
    tone: "bg-peri",
    channel: "Website visitor",
  },
  {
    time: "16:05",
    doing: "Serving a customer",
    quote: "My team answers the same questions all day.",
    body: "Prices, availability, “how do I book?” Hours of your team's time, every single week.",
    tone: "bg-green",
    channel: "Instagram DM",
  },
  {
    time: "23:40",
    doing: "Asleep",
    quote: "Nobody replies to our customers after closing hours.",
    body: "Evenings and weekends are when most people finally get round to contacting you. That's exactly when nobody's there.",
    tone: "bg-gold",
    channel: "WhatsApp message",
  },
];

const ampm = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")}`;
};

function ChatGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="h-[60%] w-[60%]" aria-hidden>
      <path d="M4.2 4.2h15.6a2.4 2.4 0 0 1 2.4 2.4v9a2.4 2.4 0 0 1-2.4 2.4H11.4L6.2 21.6V18H4.2a2.4 2.4 0 0 1-2.4-2.4v-9a2.4 2.4 0 0 1 2.4-2.4z" fill="var(--color-ink)" />
    </svg>
  );
}

export default function SoundFamiliar() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    registerGsap();
    if (prefersReducedMotion()) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-note]");
      const gap = 12;
      // stacked offset of card k when `s` cards have arrived (newest on top)
      const offset = (k: number, s: number) => {
        let y = 0;
        for (let j = k + 1; j <= s; j++) y += cards[j].offsetHeight + gap;
        return y;
      };

      gsap.set(cards, { y: -40, opacity: 0, scale: 0.9 });
      gsap.set("[data-swap]", { autoAlpha: 0, y: 16 });
      gsap.set("[data-swap='0']", { autoAlpha: 1, y: 0 });
      gsap.set("[data-end]", { autoAlpha: 0, y: 30 });

      const tl = gsap.timeline({
        defaults: { ease: "power2.inOut" },
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: () => `+=${window.innerHeight * 2.6}`,
          pin: true,
          scrub: 0.7,
          invalidateOnRefresh: true,
        },
      });
      tl.fromTo("[data-marker]", { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: "none" }, 0);

      day.forEach((_, s) => {
        const at = 0.5 + s * 1.2;
        // the newest notification drops in; older ones slide down and dim a touch
        tl.to(cards[s], { y: 0, opacity: 1, scale: 1, duration: 0.5, ease: "back.out(1.6)" }, at);
        for (let k = 0; k < s; k++) {
          tl.to(cards[k], { y: () => offset(k, s), opacity: k < s - 2 ? 0.45 : 0.8, scale: 1 - (s - k) * 0.03, duration: 0.5 }, at);
        }
        if (s > 0) {
          // swap the time, "you were", the count and the explanation
          tl.to(`[data-swap='${s - 1}']`, { autoAlpha: 0, y: -16, duration: 0.3 }, at - 0.1)
            .to(`[data-swap='${s}']`, { autoAlpha: 1, y: 0, duration: 0.3 }, at + 0.15);
        }
        tl.to("[data-dot]", { left: `${(s / (day.length - 1)) * 100}%`, duration: 0.5 }, at - 0.1)
          .to("[data-fill]", { scaleX: s / (day.length - 1), duration: 0.5 }, at - 0.1)
          .fromTo("[data-count-badge]", { scale: 1.35 }, { scale: 1, duration: 0.35, ease: "back.out(3)" }, at + 0.15);
      });
      tl.to("[data-end]", { autoAlpha: 1, y: 0, duration: 0.5 }, "+=0.2").to({}, { duration: 0.6 });
    });
    mm.add("(max-width: 1023px)", () => {
      gsap.fromTo("[data-marker]", { scaleX: 0 }, {
        scaleX: 1, ease: "none",
        scrollTrigger: { trigger: "[data-sf-title]", start: "top 75%", end: "top 35%", scrub: 0.6 },
      });
      gsap.utils.toArray<HTMLElement>("[data-m-note]").forEach((el) => {
        gsap.from(el, { y: 40, opacity: 0, scale: 0.94, duration: 0.7, ease: "back.out(1.6)", scrollTrigger: { trigger: el, start: "top 88%" } });
      });
    });
    return () => mm.revert();
  }, []);

  const Note = ({ m, i }: { m: Moment; i: number }) => (
    <div className="rounded-[22px] border-[3px] border-ink bg-paper p-4 text-ink shadow-[0_14px_30px_rgba(0,0,0,0.25)]">
      <div className="flex items-center gap-3">
        <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border-2 border-ink ${m.tone}`}>
          <ChatGlyph />
        </span>
        <p className="flex-1 text-[13px] font-bold">
          New customer <span className="font-medium text-grey-500">· {m.channel}</span>
        </p>
        <span className="font-mono text-[11px] text-grey-500">{ampm(m.time)} {+m.time.split(":")[0] < 12 ? "AM" : "PM"}</span>
      </div>
      <p className="mt-3 font-[family-name:var(--font-display)] text-[clamp(1.05rem,0.8rem+0.6vw,1.35rem)] font-semibold leading-[1.15] tracking-[-0.02em]">
        “{m.quote}”
      </p>
      <div className="mt-3 flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-coral px-2.5 py-0.5 text-[11px] font-bold">
          <span className="h-1.5 w-1.5 rounded-full bg-ink" aria-hidden /> No reply
        </span>
        <span className="text-[12px] font-semibold text-grey-500">You were: {m.doing.toLowerCase()}</span>
      </div>
      <span className="sr-only">Pain {i + 1}: {m.body}</span>
    </div>
  );

  return (
    <section ref={root} aria-labelledby="sf-title" className="relative overflow-hidden bg-paper py-24 text-ink lg:flex lg:h-[100vh] lg:items-center lg:py-0">
      <div className="container-pdn grid w-full gap-12 lg:grid-cols-12 lg:items-center lg:gap-8">
        {/* the story */}
        <div className="lg:col-span-6">
          <p className="t-label text-grey-500">01 · Sound familiar?</p>
          <h2
            id="sf-title"
            data-sf-title
            className="mt-5 font-[family-name:var(--font-display)] text-[clamp(2.4rem,1.2rem+3.8vw,4.8rem)] font-semibold leading-[0.98] tracking-[-0.045em]"
          >
            Good businesses lose customers{" "}
            <span className="relative inline-block whitespace-nowrap">
              <span data-marker className="absolute -inset-x-[0.08em] bottom-[0.06em] top-[0.18em] origin-left -rotate-1 rounded-[0.08em] bg-gold" aria-hidden />
              <span className="relative">in the gaps.</span>
            </span>
          </h2>
          <p className="t-body-lg mt-6 max-w-[40ch] text-grey-500 pretty">
            It&apos;s not that you&apos;re bad at what you do. You and your team just can&apos;t be everywhere at once. Here&apos;s a normal day:
          </p>

          {/* the day: timeline + what happened (desktop) */}
          <div className="mt-10 hidden lg:block">
            <div className="relative h-[3px] rounded-full bg-ink/15">
              <span data-fill className="absolute inset-y-0 left-0 w-full origin-left scale-x-0 rounded-full bg-ink" />
              {day.map((m, i) => (
                <span key={m.time} className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-ink bg-paper" style={{ left: `${(i / (day.length - 1)) * 100}%` }} />
              ))}
              <span data-dot className="absolute left-0 top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-ink bg-gold" />
            </div>
            <div className="mt-3 flex justify-between font-mono text-[11px] uppercase tracking-[0.06em] text-grey-500">
              {day.map((m) => (
                <span key={m.time}>{ampm(m.time)}{+m.time.split(":")[0] < 12 ? "am" : "pm"}</span>
              ))}
            </div>
            <div className="relative mt-8 h-[7.5rem]">
              {day.map((m, i) => (
                <div key={m.time} data-swap={i} className="absolute inset-0">
                  <p className="flex items-center gap-2 text-[15px] font-bold">
                    <span className={`h-2.5 w-2.5 rounded-full border-2 border-ink ${m.tone}`} aria-hidden />
                    You were: {m.doing.toLowerCase()}
                  </p>
                  <p className="mt-2 max-w-[44ch] text-grey-500 pretty">{m.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* the lock screen (desktop) */}
        <div className="relative hidden lg:col-span-5 lg:col-start-8 lg:block">
          <div className="on-ink relative mx-auto h-[min(76vh,700px)] w-full max-w-[430px] rotate-[2deg] overflow-hidden rounded-[44px] border-[3px] border-ink bg-ink p-5 text-paper shadow-[0_40px_80px_rgba(0,0,0,0.3)]">
            {/* clock */}
            <div className="relative h-[7.5rem] text-center">
              {day.map((m, i) => (
                <div key={m.time} data-swap={i} className="absolute inset-0">
                  <p className="text-[13px] font-medium text-grey-300">Today · {m.doing}</p>
                  <p className="mt-1 font-[family-name:var(--font-display)] text-[5.2rem] font-semibold leading-none tracking-[-0.05em]">{ampm(m.time)}</p>
                </div>
              ))}
            </div>
            {/* missed counter */}
            <div className="absolute right-5 top-5 flex items-center gap-2">
              <span data-count-badge className="relative flex h-9 min-w-9 items-center justify-center rounded-full border-2 border-paper bg-coral px-2 text-[15px] font-bold text-ink">
                {day.map((_, i) => (
                  <span key={i} data-swap={i} className="absolute inset-0 flex items-center justify-center">{i + 1}</span>
                ))}
                <span className="invisible">4</span>
              </span>
            </div>
            {/* notifications */}
            <div className="relative mt-6">
              {day.map((m, i) => (
                <div key={m.time} data-note className="absolute inset-x-0 top-0" style={{ zIndex: 10 + i }}>
                  <Note m={m} i={i} />
                </div>
              ))}
            </div>
            {/* end card */}
            <div data-end className="absolute inset-x-5 bottom-5 rounded-[24px] border-[3px] border-ink bg-gold p-5 text-ink">
              <p className="font-[family-name:var(--font-display)] text-[1.9rem] font-semibold leading-none tracking-[-0.04em]">4 customers. 0 replies.</p>
              <Link href="/contact" className="mt-4 inline-flex items-center gap-2 font-bold underline decoration-2 underline-offset-[5px] hover:decoration-transparent">
                Let&apos;s close the gaps <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
        </div>

        {/* phones: the same day, stacked */}
        <ol className="flex flex-col gap-4 lg:hidden">
          {day.map((m, i) => (
            <li key={m.time} data-m-note>
              <Note m={m} i={i} />
            </li>
          ))}
          <li data-m-note className="rounded-[22px] border-[3px] border-ink bg-gold p-5">
            <p className="font-[family-name:var(--font-display)] text-[1.7rem] font-semibold leading-none tracking-[-0.04em]">4 customers. 0 replies.</p>
            <Link href="/contact" className="mt-3 inline-flex items-center gap-2 font-bold underline decoration-2 underline-offset-[5px]">
              Let&apos;s close the gaps <span aria-hidden>→</span>
            </Link>
          </li>
        </ol>
      </div>
    </section>
  );
}
