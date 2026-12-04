"use client";
/**
 * v2 homepage section: FAQ as a chat (charcoal).
 * Each question is a customer's message bubble (white). Tap it and PDN "types" the answer back
 * in a gold bubble, so the section shows the product while it answers. One answer open at a time.
 * Accessible: each question is a button with aria-expanded; answers are real text in the DOM.
 */
import { useEffect, useRef, useState } from "react";
import { LogoMark } from "@/components/Logo";
import { gsap, registerGsap, prefersReducedMotion } from "@/components/motion/gsap";

export type QA = { q: string; a: string };

const HOME_ITEMS: QA[] = [
  {
    q: "Do you only work with small businesses?",
    a: "No. We work with solo professionals, growing brands and companies with several branches, from clinics and law firms to real estate agencies, hotels and stores. If your business serves customers, we can help.",
  },
  {
    q: "What exactly is an AI assistant?",
    a: "Think of it as a member of staff who lives in your WhatsApp, Instagram and website chat. It's trained on your business, so it can answer customers' questions, book appointments and take details any time of day. Anything it can't handle, it passes to you or your team.",
  },
  {
    q: "I'm not techy at all. Is that a problem?",
    a: "Not at all. Most of our clients aren't. You'll never have to touch code. We set everything up and show you the two or three things you'll actually use.",
  },
  {
    q: "Will the assistant sound like a robot?",
    a: "No. We write it to sound like your business: your prices, your rules, your way of talking. When a question is too tricky or personal, it hands over to you.",
  },
  {
    q: "I already have a website. Do I need a new one?",
    a: "Maybe not. Sometimes a few fixes make a big difference. We'll look at it on the call and tell you straight.",
  },
  {
    q: "How much does it cost?",
    a: "It depends on what you need, but we always give you a fixed price before we start. No surprise bills.",
  },
  {
    q: "How long does it take?",
    a: "Most websites take 2–4 weeks. Most assistants are answering customers within 1–2 weeks.",
  },
  {
    q: "What if I don't like it?",
    // TODO [CONFIRM WITH BOSS]: revisions policy / guarantee
    a: "You see it and give feedback before anything goes live. We keep going until you're happy with it.",
  },
  {
    q: "What happens after launch?",
    a: "We don't disappear. You can message us when something needs changing, and we check in to see how it's working.",
  },
];

function Answer({ text, open }: { text: string; open: boolean }) {
  const [typing, setTyping] = useState(open);
  const bubble = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    if (prefersReducedMotion()) {
      setTyping(false);
      return;
    }
    setTyping(true);
    const t = window.setTimeout(() => {
      setTyping(false);
      requestAnimationFrame(() => {
        if (bubble.current) gsap.from(bubble.current, { scale: 0.92, opacity: 0, y: 10, duration: 0.4, ease: "back.out(2)", transformOrigin: "100% 100%" });
      });
    }, 700);
    return () => window.clearTimeout(t);
  }, [open]);

  if (!open) return null;
  return (
    <div className="mt-3 flex items-end justify-end gap-2" aria-live="polite">
      {typing ? (
        <div className="flex gap-1 rounded-[22px] rounded-br-[6px] border-2 border-ink bg-gold px-4 py-3.5" aria-label="PDN is typing">
          {[0, 1, 2].map((d) => (
            <span key={d} className="typing-dot h-2 w-2 rounded-full bg-ink" style={{ animationDelay: `${d * 140}ms` }} />
          ))}
        </div>
      ) : (
        <div ref={bubble} className="max-w-[88%] rounded-[22px] rounded-br-[6px] border-2 border-ink bg-gold px-5 py-4 text-[16px] leading-relaxed text-ink sm:max-w-[78%]">
          {text}
        </div>
      )}
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-gold bg-ink" aria-hidden>
        <LogoMark className="h-4 w-4 text-paper" title="" />
      </span>
    </div>
  );
}

/** Used on the homepage and on inner pages (pass that page's questions, label and title). */
export default function Questions({
  items = HOME_ITEMS,
  label = "07 · Fair questions",
  title = <>The things people <span className="text-gold">usually ask us.</span></>,
  intro = "Tap a question. We answer the way your assistant would: straight away.",
}: {
  items?: QA[];
  label?: string;
  title?: React.ReactNode;
  intro?: string;
} = {}) {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<number | null>(0);
  const [seen, setSeen] = useState<number[]>([0]);

  useEffect(() => {
    registerGsap();
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from("[data-faq-head] > *", {
        y: 40, opacity: 0, duration: 0.9, stagger: 0.08, ease: "expo.out",
        scrollTrigger: { trigger: "[data-faq-head]", start: "top 80%" },
      });
      gsap.from("[data-q]", {
        x: -30, opacity: 0, duration: 0.6, stagger: 0.06, ease: "expo.out",
        scrollTrigger: { trigger: "[data-thread]", start: "top 80%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const toggle = (i: number) => {
    setOpen((o) => (o === i ? null : i));
    setSeen((s) => (s.includes(i) ? s : [...s, i]));
  };

  return (
    <section ref={root} aria-labelledby="faq-title" className="on-ink bg-charcoal py-24 text-paper lg:py-36">
      <div className="container-pdn grid gap-12 lg:grid-cols-12 lg:gap-6">
        <div data-faq-head className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
          <p className="t-label text-grey-300">{label}</p>
          <h2
            id="faq-title"
            className="mt-5 max-w-[12ch] font-[family-name:var(--font-display)] text-[clamp(2.4rem,1.3rem+3.6vw,4.6rem)] font-semibold leading-[0.98] tracking-[-0.045em]"
          >
            {title}
          </h2>
          <p className="t-body-lg mt-6 max-w-[30ch] text-grey-300 pretty">
            {intro}
          </p>
          <p className="mt-8 inline-flex items-center gap-2 rounded-full border border-paper/25 px-3 py-1.5 text-sm text-paper">
            <span className="h-2 w-2 rounded-full bg-green" aria-hidden />
            {seen.length} of {items.length} answered
          </p>
        </div>

        <div data-thread className="rounded-[32px] border-[3px] border-ink bg-ink p-4 sm:p-6 lg:col-span-7 lg:col-start-6 lg:p-8">
          <div className="mb-6 flex items-center gap-3 border-b border-paper/15 pb-5">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold">
              <LogoMark className="h-5 w-5 text-ink" title="" />
            </span>
            <div className="leading-tight">
              <p className="font-bold">PDN</p>
              <p className="flex items-center gap-1.5 text-[13px] text-grey-300">
                <span className="h-1.5 w-1.5 rounded-full bg-green" aria-hidden /> Online · replies straight away
              </p>
            </div>
          </div>
          <ul className="flex flex-col gap-4">
            {items.map((it, i) => {
              const isOpen = open === i;
              return (
                <li key={it.q} data-q>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggle(i)}
                    className={`group flex max-w-[92%] items-center gap-3 rounded-[22px] rounded-bl-[6px] border-2 px-5 py-3.5 text-left text-[16px] font-semibold transition-[background-color,border-color,transform] duration-200 active:scale-[0.98] sm:max-w-[80%] ${
                      isOpen ? "border-paper bg-paper text-ink" : "border-paper/25 bg-paper/[0.06] text-paper hover:border-paper"
                    }`}
                  >
                    <span>{it.q}</span>
                    <span
                      aria-hidden
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[12px] font-bold transition-transform duration-300 ${
                        isOpen ? "rotate-45 bg-ink text-gold" : seen.includes(i) ? "bg-green text-ink" : "bg-gold text-ink"
                      }`}
                    >
                      {isOpen ? "+" : seen.includes(i) ? "✓" : "+"}
                    </span>
                  </button>
                  <Answer text={it.a} open={isOpen} />
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
