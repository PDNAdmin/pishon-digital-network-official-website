import type { Metadata } from "next";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import Dock from "@/components/layout/Dock";
import SectionHeader from "@/components/ui/SectionHeader";
import { FadeUp, RevealText } from "@/components/motion/Reveal";
import ClosingCTA from "@/components/inner/ClosingCTA";
import DeckScene from "@/components/inner/three/DeckScene";
import { CASES } from "@/lib/work";
import WorkIndex from "@/components/work/WorkIndex";
import Stories from "@/components/work/Stories";
import ExampleBuilds from "@/components/work/ExampleBuilds";

export const metadata: Metadata = {
  title: "Our work",
  alternates: { canonical: "/work" },
  description: "Websites and AI assistants we've built for businesses that serve customers, and what changed for them: more calls, more bookings, faster replies.",
};

const MEASURE = [
  { t: "Calls and enquiries", b: "How many people contacted you from your website or messages, compared with before.", unit: "more" },
  { t: "Bookings made", b: "Appointments, viewings, reservations and orders that came through what we built.", unit: "booked" },
  { t: "Reply time", b: "How long customers wait for an answer. With an assistant, it should be seconds.", unit: "seconds" },
];

export default function WorkPage() {
  const industries = new Set(CASES.map((c) => c.industry)).size;
  return (
    <>
      <Nav scrollAway />
      <main>
        {/* hero: gold, a scoreboard, and the deck of projects */}
        <section aria-labelledby="work-title" className="relative overflow-hidden bg-gold pb-16 pt-[120px] text-ink lg:pb-20 lg:pt-[150px]">
          <div className="container-pdn">
            <p className="t-label flex items-center gap-2.5 text-ink">
              <span className="h-2 w-2 rounded-full bg-ink" aria-hidden />
              Our work
            </p>
            <div className="mt-7 grid grid-cols-12 items-center gap-x-6 gap-y-6">
              <div className="col-span-12 lg:col-span-7">
                <RevealText as="h1" id="work-title" immediate delay={0.1} className="t-hero balance">
                  Judged by one thing: <span className="rounded-[18px] bg-ink px-3 text-gold [box-decoration-break:clone]">did it bring in more customers?</span>
                </RevealText>
                <FadeUp delay={0.35}>
                  <p className="t-body-lg mt-8 max-w-[46ch] text-ink/85 pretty">
                    A good-looking website that nobody calls from is a failure. So we measure every project by what changed for the business: more calls, more bookings, faster replies.
                  </p>
                  <a href="#projects" className="group mt-6 inline-flex items-center gap-2 py-2 font-semibold">
                    See all {CASES.length} projects
                    <span className="inline-block transition-transform duration-300 group-hover:translate-y-1" aria-hidden>↓</span>
                  </a>
                </FadeUp>
              </div>
              {/* 3D: the deck (hover lifts a card, click shuffles) */}
              <DeckScene count={CASES.length} onGold className="col-span-12 h-[300px] sm:h-[380px] lg:col-span-5 lg:h-[480px]" />
            </div>

            {/* scoreboard */}
            <dl className="mt-10 grid grid-cols-3 border-y-[3px] border-ink lg:mt-12">
              {[
                [String(CASES.length).padStart(2, "0"), "Projects"],
                [String(industries).padStart(2, "0"), "Industries"],
                [String(new Set(CASES.flatMap((c) => c.services)).size).padStart(2, "0"), "Services"],
              ].map(([v, k], n) => (
                <div key={k} className={`py-5 lg:py-7 ${n ? "border-l-[3px] border-ink pl-4 lg:pl-8" : ""}`}>
                  <dd className="font-[family-name:var(--font-display)] text-[clamp(2.4rem,1.6rem+3vw,5rem)] font-semibold leading-[0.85] tracking-[-0.05em] tabular-nums">{v}</dd>
                  <dt className="t-label mt-2">{k}</dt>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* 01 the ledger */}
        <section id="projects" className="scroll-mt-16 bg-paper py-20 lg:py-28">
          <div className="container-pdn">
            <p className="t-label mb-10 flex items-center gap-2.5 text-grey-500 lg:mb-12">
              <span className="h-2 w-2 rounded-full bg-ink" aria-hidden />
              01 · Every project, by industry
            </p>
            <WorkIndex syncUrl variant="ledger" />
          </div>
        </section>

        {/* 02 Client stories */}
        <section className="on-ink section-pad bg-ink text-paper">
          <div className="container-pdn">
            <SectionHeader
              dark
              index="02"
              label="In their words"
              title={<>Hear it <em>from the owners.</em></>}
              aside="Short videos from the people we've built for: what was going wrong, and what changed."
            />
            <div className="mt-14 lg:mt-20">
              <Stories />
            </div>
          </div>
        </section>

        {/* 03 Example builds */}
        <section className="section-pad bg-paper text-ink">
          <div className="container-pdn">
            <SectionHeader
              index="03"
              label="Try before you talk to us"
              title={<>See exactly how we build. <em>Live, right here.</em></>}
              aside="These are working examples we built to show what yours could do. Click into either one and use it like a customer would."
            />
            <div className="mt-14 lg:mt-20">
              <ExampleBuilds />
            </div>
          </div>
        </section>

        {/* 04 How we measure: three gauges */}
        <section className="on-ink section-pad bg-ink text-paper">
          <div className="container-pdn">
            <SectionHeader
              dark
              index="04"
              label="How we measure"
              title={<>We agree what success looks like <em>before we start.</em></>}
              aside="Then we check it together. No vanity numbers, no jargon: just whether more customers are reaching you."
            />
            {/* TODO [CONFIRM WITH BOSS]: do we promise a monthly results report? */}
            <FadeUp as="ol" stagger={0.1} className="mt-14 grid border-t border-paper/20 md:grid-cols-3 lg:mt-20">
              {MEASURE.map((m, n) => (
                <li key={m.t} className={`group py-10 md:px-8 md:first:pl-0 ${n ? "border-t border-paper/20 md:border-l md:border-t-0" : ""}`}>
                  <div className="flex items-baseline justify-between">
                    <span className="font-mono text-[13px] text-gold">0{n + 1}</span>
                    <span className="t-label text-grey-300">Before → after</span>
                  </div>
                  {/* the gauge: a bar that fills on hover */}
                  <div className="mt-8 h-[6px] w-full overflow-hidden rounded-full bg-paper/15" aria-hidden>
                    <div className="h-full w-[30%] rounded-full bg-gold transition-[width] duration-700 ease-[var(--ease-out-expo)] group-hover:w-[85%]" />
                  </div>
                  <p className="t-h2 mt-8 balance">{m.t}</p>
                  <p className="mt-4 max-w-[36ch] text-grey-300 pretty">{m.b}</p>
                </li>
              ))}
            </FadeUp>
          </div>
        </section>

        <ClosingCTA tone="gold" label="Your turn" title={<>Want to be <em>the next one</em> on this list?</>} href="/contact" cta="Book a free call" />
      </main>
      <Footer showCta={false} />
      <Dock />
    </>
  );
}
