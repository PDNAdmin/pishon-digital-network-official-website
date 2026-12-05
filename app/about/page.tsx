import type { Metadata } from "next";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import Dock from "@/components/layout/Dock";
import SectionHeader from "@/components/ui/SectionHeader";
import { FadeUp, RevealText } from "@/components/motion/Reveal";
import { LogoMark } from "@/components/Logo";
import PlainToggle from "@/components/about/PlainToggle";
import ClosingCTA from "@/components/inner/ClosingCTA";
import MarkScene from "@/components/inner/three/MarkScene";

export const metadata: Metadata = {
  title: "About",
  alternates: { canonical: "/about" },
  description:
    "Pishon Digital Network is a small team that builds websites and AI assistants for businesses that serve customers. You talk directly to the people doing the work.",
};

// TODO [CONFIRM WITH BOSS]: these promises (and any guarantee wording)
const PROMISES = [
  { t: "A fixed price, agreed before we start.", b: "No surprise invoices. If something changes, we talk about it first." },
  { t: "You see everything before it goes live.", b: "Every page, every answer your assistant gives. Nothing launches until you're happy." },
  { t: "We give you a date, and we keep it.", b: "You'll know when it's going live before we start." },
  { t: "If we don't know, we say so.", b: "We'd rather tell you something won't work than sell it to you." },
  { t: "We don't disappear after launch.", b: "We keep your website fast and secure, and keep improving your assistant as we learn how your customers talk." },
];

// TODO [REAL PHOTOS + NAMES]: replace with the real team. Never use generated "team" photos.
const TEAM = [
  { name: "Team member name", role: "Founder · Role" },
  { name: "Team member name", role: "Co-founder · Role" },
];

const GAPS = [
  ["The message answered three hours late.", "They'd already booked someone else."],
  ["The website that makes a great business look closed.", "They never called to find out."],
  ["The call nobody picked up at 9pm.", "They didn't leave a voicemail."],
];

const INDUSTRIES = ["Real estate", "Clinics & healthcare", "Law firms", "Schools & training", "Finance & insurance", "Beauty & wellness", "Restaurants & events", "Car dealers & logistics"];

export default function AboutPage() {
  return (
    <>
      <Nav scrollAway dark />
      <main>
        {/* hero: ink, the mark in gold */}
        <section aria-labelledby="about-title" className="on-ink relative overflow-hidden bg-ink pb-16 pt-[120px] text-paper lg:pb-24 lg:pt-[150px]">
          <div className="container-pdn grid grid-cols-12 items-center gap-x-6 gap-y-4">
            <div className="col-span-12 lg:col-span-8">
              <p className="t-label flex items-center gap-2.5 text-grey-300">
                <span className="h-2 w-2 rounded-full bg-gold" aria-hidden />
                About
              </p>
              <RevealText as="h1" id="about-title" immediate delay={0.1} className="t-hero balance mt-7">
                We help good businesses stop losing customers <span className="text-gold">in the gaps.</span>
              </RevealText>
              <FadeUp delay={0.35}>
                <p className="t-body-lg mt-8 max-w-[46ch] text-grey-300 pretty">
                  Pishon Digital Network is a small team that builds websites and AI assistants for businesses that serve customers. You talk directly to the people doing the work.
                </p>
              </FadeUp>
            </div>
            {/* 3D: the mark (click to spin it) */}
            <MarkScene className="col-span-12 h-[260px] sm:h-[320px] lg:col-span-4 lg:h-[420px]" />
          </div>
        </section>

        {/* 01 the gaps: each one closes as you read it */}
        <section className="section-pad bg-paper">
          <div className="container-pdn">
            <SectionHeader index="01" label="Why we exist" title={<>Most businesses don&apos;t have a marketing problem. <em>They have a gap problem.</em></>} />
            <FadeUp as="ol" stagger={0.12} className="mt-14 lg:mt-20">
              {GAPS.map(([gap, cost], n) => (
                <li key={gap} className="group grid gap-4 border-t-[3px] border-ink py-8 md:grid-cols-[1fr_9rem_1fr] md:items-center md:gap-8">
                  <p className="t-h3 balance">{gap}</p>
                  {/* the gap: a broken line that closes on hover */}
                  <span aria-hidden className="relative hidden h-[6px] md:block">
                    <span className="absolute inset-y-0 left-0 w-[38%] rounded-full bg-ink transition-[width] duration-500 ease-[var(--ease-out-expo)] group-hover:w-1/2" />
                    <span className="absolute inset-y-0 right-0 w-[38%] rounded-full bg-ink transition-[width] duration-500 ease-[var(--ease-out-expo)] group-hover:w-1/2" />
                    <span className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full bg-gold transition-transform duration-500 group-hover:scale-100" />
                  </span>
                  <p className="t-body-lg text-grey-500 pretty md:text-right">
                    <span className="font-mono text-[12px] uppercase tracking-[0.06em] text-ink">Gap 0{n + 1} · </span>
                    {cost}
                  </p>
                </li>
              ))}
            </FadeUp>
            <p className="t-h2 mt-14 max-w-[30ch] balance lg:mt-20">
              We started PDN to close them: a website that earns trust in seconds, and an assistant that answers, books and follows up while you get on with the actual work.
            </p>
          </div>
        </section>

        {/* 02 the name: gold, the river */}
        {/* TODO [CONFIRM WITH BOSS]: is this what the name means to the founders? */}
        <section className="relative overflow-hidden bg-gold text-ink">
          <div className="container-pdn section-pad">
            <p className="t-label flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-ink" aria-hidden />
              02 · The name
            </p>
            <p aria-hidden className="mt-8 select-none font-[family-name:var(--font-display)] text-[clamp(5rem,2rem+15vw,17rem)] font-semibold leading-[0.8] tracking-[-0.06em] text-transparent [-webkit-text-stroke:2px_var(--color-ink)]">
              Pishon
            </p>
            <div className="mt-12 grid grid-cols-12 gap-x-6 gap-y-8 lg:mt-16">
              <div className="col-span-12 flex items-center gap-4 lg:col-span-4">
                <LogoMark className="h-12 w-12 text-ink" />
                <span className="t-label">Genesis 2:11–12</span>
              </div>
              <div className="col-span-12 lg:col-span-8">
                <RevealText as="h2" className="t-h1 balance">
                  Pishon is the river in Genesis that winds around a land of gold.
                </RevealText>
                <p className="t-body-lg mt-8 max-w-[46ch] text-ink/85 pretty">
                  That&apos;s the job we want to do for your business: keep customers flowing to you, steadily, without you having to chase every one. It&apos;s why a single gold line runs through this website.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 03 How we talk */}
        <section className="section-pad bg-paper">
          <div className="container-pdn">
            <SectionHeader
              index="03"
              label="How we talk"
              title={<>No jargon. <em>If you can&apos;t understand us, that&apos;s our fault.</em></>}
              aside="You shouldn't need a dictionary to buy a website. Flip the switch and see the difference."
            />
            <div className="mt-16 lg:mt-20">
              <PlainToggle />
            </div>
          </div>
        </section>

        {/* 04 promises, written like an agreement */}
        <section className="on-ink section-pad bg-ink text-paper">
          <div className="container-pdn">
            <SectionHeader dark index="04" label="What we promise" title={<>Five things <em>you can hold us to.</em></>} />
            <div className="mt-14 rounded-[28px] border border-paper/20 p-6 sm:p-10 lg:mt-20 lg:p-14">
              <p className="font-mono text-[13px] uppercase tracking-[0.08em] text-grey-300">Our agreement with you</p>
              <FadeUp as="ol" stagger={0.08} className="mt-8">
                {PROMISES.map((p, i) => (
                  <li key={p.t} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-paper/15 py-7 lg:grid-cols-[5rem_1fr_1fr] lg:gap-8">
                    <span className="font-[family-name:var(--font-display)] text-[34px] font-semibold leading-none text-gold">{i + 1}.</span>
                    <p className="t-h3 balance">{p.t}</p>
                    <p className="col-start-2 text-grey-300 pretty lg:col-start-3">{p.b}</p>
                  </li>
                ))}
              </FadeUp>
              <div className="mt-6 flex flex-wrap items-end justify-between gap-6 border-t border-paper/15 pt-8">
                <div>
                  <p className="font-[family-name:var(--font-display)] text-[32px] italic leading-none text-gold">PDN</p>
                  <p className="mt-2 w-56 border-t border-paper/40 pt-2 font-mono text-[11px] uppercase tracking-[0.08em] text-grey-300">Signed, the team</p>
                </div>
                <p className="max-w-[30ch] text-sm text-grey-300">If we ever break one of these, tell us. We&apos;ll put it right.</p>
              </div>
            </div>
          </div>
        </section>

        {/* 05 The team */}
        <section className="section-pad bg-paper">
          <div className="container-pdn">
            <SectionHeader
              index="05"
              label="Who you'll talk to"
              title={<>The people on the call <em>are the people building it.</em></>}
              aside="No account managers passing messages along. When you have a question, you ask the person who can answer it."
            />
            <FadeUp stagger={0.1} className="mt-16 grid gap-5 sm:grid-cols-2 lg:mt-20 lg:w-2/3">
              {TEAM.map((m, i) => (
                <figure key={i}>
                  <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden rounded-[24px] border-2 border-dashed border-ink/25 bg-grey-200/40">
                    <LogoMark className="h-16 w-16 text-grey-500" />
                    <span className="t-label absolute right-4 top-4 rounded-full border border-grey-500 px-2 py-1 text-[10px] text-grey-500">Placeholder</span>
                    <span className="absolute bottom-4 left-4 text-sm text-grey-500">Real photo goes here</span>
                  </div>
                  <figcaption className="mt-5">
                    <p className="t-h3">{m.name}</p>
                    <p className="t-label mt-2 text-grey-500">{m.role}</p>
                  </figcaption>
                </figure>
              ))}
            </FadeUp>

            {/* 06 who we work with: the words are the list */}
            <div className="mt-28 border-t-[3px] border-ink pt-10 lg:mt-36">
              <p className="t-label flex items-center gap-2.5 text-grey-500">
                <span className="h-2 w-2 rounded-full bg-ink" aria-hidden />
                06 · Who we work with
              </p>
              <p className="t-h2 mt-6 max-w-[26ch] balance">Any business that serves customers, from the corner salon to the law firm.</p>
              <ul className="mt-10 flex flex-wrap gap-x-3 gap-y-3">
                {INDUSTRIES.map((x) => (
                  <li
                    key={x}
                    className="rounded-full border-2 border-ink px-5 py-2.5 font-[family-name:var(--font-display)] text-[clamp(1.1rem,0.9rem+0.8vw,1.6rem)] font-semibold tracking-[-0.02em] transition-colors duration-200 hover:bg-ink hover:text-gold"
                  >
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <ClosingCTA tone="gold" label="Say hello" title={<>Let&apos;s talk about <em>your business.</em></>} note="Free, 20 minutes, with the people who'd build it." href="/contact" cta="Book a free call" />
      </main>
      <Footer showCta={false} />
      <Dock />
    </>
  );
}
