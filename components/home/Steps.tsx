"use client";
/**
 * v2 homepage section: How it works (gold). The Orionix dial.
 * Desktop: the section pins with the heading at the top. Below it, a big arc comes in from the
 * left edge and the numbers 01 / 02 / 03 sit ON the arc line, sliding along it as you scroll
 * (the active one at the arc's outer point, full ink; the others fade along the curve).
 * The step text blurs between steps and the illustration card flips. Everything stays inside
 * one screen. Phones and reduced motion: the three steps simply stack.
 */
import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap, registerGsap, prefersReducedMotion } from "@/components/motion/gsap";

const steps = [
  {
    n: "01",
    title: "We talk",
    meta: "20 minutes · free",
    body: "You tell us about your business and where customers are slipping through. We tell you honestly what would help, and what it costs.",
    img: "/images/illustrations/step-1-talk.png",
    alt: "Line drawing: two people talking over coffee",
    tone: "bg-coral",
  },
  {
    n: "02",
    title: "We build it",
    meta: "Usually 2–4 weeks",
    body: "We do the work. You check it and tell us what to change. We'll ask you for a few photos and answers. That's about it.",
    img: "/images/illustrations/step-2-build.png",
    alt: "Line drawing: hands placing the last piece into a website",
    tone: "bg-peri",
  },
  {
    n: "03",
    title: "You get more customers",
    meta: "And we stay around",
    body: "We launch it, show you how it works in plain English, and stay around afterwards. If something needs changing, you message us. We reply.",
    img: "/images/illustrations/step-3-customers.png",
    alt: "Line drawing: customers walking in through an open shop door",
    tone: "bg-green",
  },
];

// arc geometry, in fractions of the viewport height (matches the CSS below)
const R = 0.46; // radius
const CX = -0.24; // centre, left of the screen edge
const STEP_DEG = 34; // spacing of the numbers along the arc

export default function Steps() {
  const root = useRef<HTMLElement>(null);
  const area = useRef<HTMLDivElement>(null);

  useEffect(() => {
    registerGsap();
    if (prefersReducedMotion()) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const texts = gsap.utils.toArray<HTMLElement>("[data-step-text]");
      const cards = gsap.utils.toArray<HTMLElement>("[data-step-card]");
      const nums = gsap.utils.toArray<HTMLElement>("[data-step-num]");

      // numbers ride the arc: position = point on the circle at an angle set by progress
      const dial = { p: 0 };
      const placeNums = () => {
        const H = window.innerHeight;
        const cy = area.current!.clientHeight / 2;
        nums.forEach((n, i) => {
          const d = i - dial.p;
          const a = (d * STEP_DEG * Math.PI) / 180;
          gsap.set(n, {
            x: CX * H + R * H * Math.cos(a),
            y: cy + R * H * Math.sin(a),
            xPercent: -50,
            yPercent: -50,
            opacity: Math.max(0, 1 - Math.abs(d) * 0.72),
            scale: 1 - Math.min(1, Math.abs(d)) * 0.3,
          });
        });
      };
      placeNums();
      window.addEventListener("resize", placeNums);

      gsap.set(texts.slice(1), { autoAlpha: 0, filter: "blur(14px)", y: 40 });
      gsap.set(cards.slice(1), { autoAlpha: 0, rotation: 8, yPercent: 12, scale: 0.92 });

      const tl = gsap.timeline({
        defaults: { ease: "power2.inOut" },
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: () => `+=${window.innerHeight * 2.2}`,
          pin: true,
          scrub: 0.7,
        },
      });
      tl.to({}, { duration: 0.4 });
      for (let i = 1; i < steps.length; i++) {
        const at = `s${i}`;
        tl.addLabel(at)
          .to(dial, { p: i, duration: 1, onUpdate: placeNums }, at)
          .to(texts[i - 1], { autoAlpha: 0, filter: "blur(14px)", y: -40, duration: 0.5 }, at)
          .to(texts[i], { autoAlpha: 1, filter: "blur(0px)", y: 0, duration: 0.5 }, `${at}+=0.5`)
          .to(cards[i - 1], { autoAlpha: 0, rotation: -8, yPercent: -10, scale: 0.92, duration: 0.6 }, at)
          .to(cards[i], { autoAlpha: 1, rotation: i % 2 ? 3 : -3, yPercent: 0, scale: 1, duration: 0.6 }, `${at}+=0.4`)
          .to("[data-rail]", { scaleY: (i + 1) / steps.length, duration: 1 }, at)
          .to({}, { duration: 0.5 });
      }
      return () => window.removeEventListener("resize", placeNums);
    });
    mm.add("(max-width: 1023px)", () => {
      gsap.utils.toArray<HTMLElement>("[data-step]").forEach((el) => {
        gsap.from(el, { y: 50, opacity: 0, duration: 0.9, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 85%" } });
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} aria-labelledby="steps-title" className="relative overflow-hidden bg-gold py-24 text-ink lg:flex lg:h-[100vh] lg:flex-col lg:py-0">
      {/* heading, pinned at the top */}
      <div className="container-pdn relative z-10 lg:flex lg:items-end lg:justify-between lg:gap-10 lg:pt-[9vh]">
        <div>
          <p className="t-label">04 · How it works</p>
          <h2
            id="steps-title"
            className="mt-4 max-w-[20ch] font-[family-name:var(--font-display)] text-[clamp(2.2rem,1.2rem+3.4vw,4rem)] font-semibold leading-[0.98] tracking-[-0.045em] lg:max-w-[26ch] lg:text-[clamp(2rem,1rem+2.4vw,3.6rem)]"
          >
            You don&apos;t need to understand the tech. That&apos;s our job.
          </h2>
        </div>
        <p className="hidden shrink-0 rounded-full border-2 border-ink px-4 py-2 text-[15px] font-bold lg:block">3 simple steps</p>
      </div>

      {/* the dial area: everything below the heading, inside the same screen */}
      <div ref={area} className="relative lg:mt-[3vh] lg:flex-1">
        {/* the arc (desktop) */}
        <div
          aria-hidden
          className="pointer-events-none absolute hidden rounded-full border-[3px] border-ink/15 lg:block"
          style={{ width: "92vh", height: "92vh", left: "-70vh", top: "calc(50% - 46vh)" }}
        />
        {/* numbers on the arc (desktop) */}
        <div aria-hidden className="pointer-events-none absolute inset-0 hidden lg:block">
          {steps.map((s) => (
            <span
              key={s.n}
              data-step-num
              className="absolute left-0 top-0 bg-gold px-[0.08em] font-[family-name:var(--font-display)] text-[16vh] font-semibold leading-none tracking-[-0.06em]"
            >
              {s.n}
            </span>
          ))}
        </div>

        <div className="container-pdn relative mt-14 lg:mt-0 lg:h-full">
          <ol className="flex flex-col gap-16 lg:relative lg:block lg:h-full">
            {steps.map((s) => (
              <li key={s.n} data-step className="grid gap-8 lg:absolute lg:inset-0 lg:grid-cols-12 lg:items-center lg:gap-6 lg:pb-[6vh]">
                <div data-step-text className="lg:col-span-4 lg:col-start-4">
                  <span className="block font-[family-name:var(--font-display)] text-[5rem] font-semibold leading-none tracking-[-0.06em] lg:hidden">{s.n}</span>
                  <p className={`t-label inline-flex rounded-full border-2 border-ink px-3 py-1.5 max-lg:mt-4 ${s.tone}`}>{s.meta}</p>
                  <h3 className="mt-5 font-[family-name:var(--font-display)] text-[clamp(2rem,1.3rem+2.2vw,3.4rem)] font-semibold leading-[1] tracking-[-0.04em]">
                    {s.title}
                  </h3>
                  <p className="t-body-lg mt-5 max-w-[34ch] pretty">{s.body}</p>
                </div>
                <div data-step-card className="lg:col-span-4 lg:col-start-9">
                  <div className="relative mx-auto aspect-[4/3] w-full overflow-hidden rounded-[28px] border-[3px] border-ink bg-paper lg:aspect-auto lg:h-[min(52vh,420px)] lg:max-w-[400px]">
                    <Image src={s.img} alt={s.alt} fill sizes="(min-width:1024px) 28vw, 90vw" className="object-contain p-6" />
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* progress rail (desktop) */}
      <div aria-hidden className="absolute right-[calc(var(--gutter)/2)] top-[60%] hidden h-40 w-[4px] -translate-y-1/2 rounded-full bg-ink/15 lg:block">
        <span data-rail className="block h-full w-full origin-top scale-y-[0.3333] rounded-full bg-ink" />
      </div>
    </section>
  );
}
