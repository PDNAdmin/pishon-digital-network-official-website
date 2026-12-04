"use client";
/**
 * v2 section 5 (design-plan-v2 §5): the two doors, Websites and AI assistants, on charcoal.
 * Two tilted cards (a gold one and a white one) that swing up into place as you scroll and
 * straighten when you hover. Each carries its big bold chip emblem, three quick facts in
 * accent-colour chips, and its photo.
 */
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, type ReactNode } from "react";
import { gsap, registerGsap, prefersReducedMotion } from "@/components/motion/gsap";
import { IconSite, IconAgent } from "@/components/home/ChipIcons";

type Door = {
  key: string;
  label: string;
  title: string;
  body: string;
  facts: { text: string; tone: string }[];
  cta: string;
  href: string;
  img: string;
  alt: string;
  emblem: ReactNode;
  emblemTile: string;
  card: string;
  tilt: number;
};

const doors: Door[] = [
  {
    key: "website",
    label: "Websites",
    title: "A website people trust, that actually brings in work.",
    body: "It makes people trust you before they've even spoken to you. It tells them what you do, what it costs and how to get started, works fast on every phone, and you can update it yourself.",
    facts: [
      { text: "Fast on every phone", tone: "bg-paper" },
      { text: "Clear prices and next step", tone: "bg-coral" },
      { text: "You can update it", tone: "bg-peri" },
    ],
    cta: "See websites",
    href: "/websites",
    img: "/images/photos/door-website.jpg",
    alt: "A man relaxing on his sofa at home, scrolling a business website on his phone",
    emblem: <IconSite />,
    emblemTile: "bg-paper",
    card: "bg-gold",
    tilt: -3,
  },
  {
    key: "assistant",
    label: "AI assistants",
    title: "Someone who answers your customers, day and night.",
    body: "It replies on your website, WhatsApp and Instagram within seconds. It answers questions, books appointments and viewings, follows up, and passes anything important to you or your team.",
    facts: [
      { text: "Replies in seconds", tone: "bg-green" },
      { text: "Books appointments", tone: "bg-gold" },
      { text: "Hands over to you", tone: "bg-peri" },
    ],
    cta: "See AI assistants",
    href: "/ai-assistants",
    img: "/images/photos/door-assistant.jpg",
    alt: "A business owner asleep on his sofa after work while his phone keeps answering messages",
    emblem: <IconAgent />,
    emblemTile: "bg-ink",
    card: "bg-paper",
    tilt: 2.5,
  },
];

function DoorCard({ d }: { d: Door }) {
  return (
    <div data-door className="will-change-transform" style={{ ["--tilt" as string]: `${d.tilt}deg` }}>
      <Link
        href={d.href}
        data-cursor="View"
        className={`group relative flex h-full flex-col rounded-[32px] border-[3px] border-ink p-3 text-ink shadow-[0_30px_60px_rgba(0,0,0,0.35)] outline-none transition-[rotate,translate] duration-500 ease-[var(--ease-out-expo)] [rotate:var(--tilt)] hover:-translate-y-2 hover:rotate-0 focus-visible:rotate-0 focus-visible:ring-4 focus-visible:ring-paper lg:rounded-[40px] ${d.card}`}
      >
        <div className="flex flex-1 flex-col p-5 lg:p-9">
          <div className="flex items-start justify-between gap-6">
            <p className="t-label rounded-full border-2 border-ink px-3 py-1.5">{d.label}</p>
            <span
              className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-[18px] border-[3px] border-ink transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-rotate-12 group-hover:scale-110 lg:h-20 lg:w-20 lg:rounded-[22px] ${d.emblemTile}`}
              style={{ rotate: `${-d.tilt * 2}deg` }}
              aria-hidden
            >
              {d.emblem}
            </span>
          </div>
          <h3 className="mt-8 max-w-[15ch] font-[family-name:var(--font-display)] text-[clamp(1.9rem,1.2rem+2.4vw,3.3rem)] font-semibold leading-[1.02] tracking-[-0.04em] balance">
            {d.title}
          </h3>
          <p className="mt-5 max-w-[46ch] text-grey-700 pretty">{d.body}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {d.facts.map((f) => (
              <li key={f.text} className={`rounded-full border-2 border-ink px-3 py-1.5 text-[14px] font-semibold ${f.tone}`}>
                {f.text}
              </li>
            ))}
          </ul>
          <span className="mt-8 inline-flex items-center gap-3 font-bold">
            {d.cta}
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-gold transition-transform duration-300 group-hover:translate-x-1" aria-hidden>
              →
            </span>
          </span>
        </div>
        <div data-door-media className="relative aspect-[16/10] overflow-hidden rounded-[22px] border-[3px] border-ink lg:rounded-[28px]">
          <Image src={d.img} alt={d.alt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.04]" />
        </div>
      </Link>
    </div>
  );
}

export default function Doors() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    registerGsap();
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from("[data-doors-head] > *", {
        y: 40, opacity: 0, duration: 0.9, stagger: 0.08, ease: "expo.out",
        scrollTrigger: { trigger: "[data-doors-head]", start: "top 80%" },
      });
      // cards swing up from below with extra tilt and settle as they reach the middle of the screen
      gsap.utils.toArray<HTMLElement>("[data-door]").forEach((el, i) => {
        gsap.fromTo(el, { yPercent: 22, rotation: i ? 9 : -9, opacity: 0.4 }, {
          yPercent: 0, rotation: 0, opacity: 1, ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top bottom", end: "top 40%", scrub: 0.8 },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} aria-labelledby="doors-title" className="on-ink overflow-x-clip bg-charcoal py-24 text-paper lg:py-36">
      <div className="container-pdn">
        <div data-doors-head className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="t-label text-grey-300">02 · What we do</p>
            <h2
              id="doors-title"
              className="mt-5 font-[family-name:var(--font-display)] text-[clamp(2.4rem,1.3rem+4.4vw,5.6rem)] font-semibold leading-[0.98] tracking-[-0.045em]"
            >
              Two things we do. Both bring you <span className="text-gold">more customers.</span>
            </h2>
          </div>
          <p className="t-body-lg max-w-[36ch] text-grey-300 pretty lg:col-span-4 lg:justify-self-end">
            Some businesses need a better website first. Some need help answering customers. Many need both. On a free call, we&apos;ll tell you honestly which will make the biggest difference for you.
          </p>
        </div>

        <div className="mt-16 grid gap-10 lg:mt-24 lg:grid-cols-2 lg:gap-8">
          {doors.map((d) => (
            <DoorCard key={d.key} d={d} />
          ))}
        </div>
      </div>
    </section>
  );
}
