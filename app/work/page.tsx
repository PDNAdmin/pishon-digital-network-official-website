import type { Metadata } from "next";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import Dock from "@/components/layout/Dock";
import FinalCTA from "@/components/home/FinalCTA";
import PageHero from "@/components/v2/PageHero";
import SectionHeader from "@/components/ui/SectionHeader";
import { FadeUp } from "@/components/motion/Reveal";
import { CASES } from "@/lib/work";
import WorkIndex from "@/components/work/WorkIndex";
import Stories from "@/components/work/Stories";
import ExampleBuilds from "@/components/work/ExampleBuilds";
import ScrollStage from "@/components/motion/ScrollStage";

export const metadata: Metadata = {
  title: "Our work",
  alternates: { canonical: "/work" },
  description: "Websites and AI assistants we've built for businesses that serve customers, and what changed for them: more calls, more bookings, faster replies.",
};

const MEASURE = [
  { n: "01", tone: "bg-gold", t: "Calls and enquiries", b: "How many people contacted you from your website or messages, compared with before." },
  { n: "02", tone: "bg-peri", t: "Bookings made", b: "Appointments, viewings, reservations and orders that came through what we built." },
  { n: "03", tone: "bg-green", t: "Reply time", b: "How long customers wait for an answer. With an assistant, it should be seconds." },
];

export default function WorkPage() {
  return (
    <>
      <Nav scrollAway dark />
      <main>
        <PageHero
          id="work-title"
          label="Our work"
          dot="bg-gold"
          title={<>Judged by one thing: <em>did it bring in more customers?</em></>}
          sub="A good-looking website that nobody calls from is a failure. So we measure every project by what changed for the business: more calls, more bookings, faster replies."
          secondary={{ href: "#projects", label: `See all ${CASES.length} projects` }}
        />

        {/* 01 Client projects */}
        <section id="projects" className="scroll-mt-16 bg-paper py-20 lg:py-28">
          <div className="container-pdn">
            <p className="t-label mb-10 flex items-center gap-2.5 text-grey-500 lg:mb-12">
              <span className="h-2 w-2 rounded-full bg-ink" aria-hidden />
              01 · Client projects
            </p>
            <WorkIndex syncUrl />
          </div>
        </section>

        {/* 02 Client stories */}
        <ScrollStage className="on-ink section-pad bg-ink text-paper">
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
        </ScrollStage>

        {/* 03 Example builds */}
        <section className="section-pad bg-gold text-ink">
          <div className="container-pdn">
            <SectionHeader
              onColor
              index="03"
              label="Try before you talk to us"
              title={<>See exactly how we build. <span className="rounded-[14px] bg-ink px-3 text-gold [box-decoration-break:clone]">Live, right here.</span></>}
              aside="These are working examples we built to show what yours could do. Click into either one and use it like a customer would."
            />
            <div className="mt-14 lg:mt-20">
              <ExampleBuilds />
            </div>
          </div>
        </section>

        {/* 04 How we measure */}
        <section className="section-pad bg-paper">
          <div className="container-pdn">
            <SectionHeader
              index="04"
              label="How we measure"
              title={<>We agree what success looks like <em>before we start.</em></>}
              aside="Then we check it together. No vanity numbers, no jargon: just whether more customers are reaching you."
            />
            {/* TODO [CONFIRM WITH BOSS]: do we promise a monthly results report? */}
            <FadeUp as="ol" stagger={0.08} className="mt-14 grid gap-4 md:grid-cols-3 lg:mt-20 lg:gap-5">
              {MEASURE.map((m) => (
                <li
                  key={m.n}
                  className="flex flex-col rounded-[28px] border-2 border-ink bg-paper p-7 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[6px_6px_0_0_var(--color-ink)] lg:p-8"
                >
                  <span className={`flex h-14 w-14 items-center justify-center rounded-full border-2 border-ink font-[family-name:var(--font-display)] text-[20px] font-semibold ${m.tone}`}>{m.n}</span>
                  <p className="t-h2 mt-12 balance">{m.t}</p>
                  <p className="mt-4 text-grey-700 pretty">{m.b}</p>
                </li>
              ))}
            </FadeUp>
          </div>
        </section>

        <FinalCTA defaultPick={0} label="Your turn" />
      </main>
      <Footer showCta={false} />
      <Dock />
    </>
  );
}
