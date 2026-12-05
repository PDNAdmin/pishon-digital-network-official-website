import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import Dock from "@/components/layout/Dock";
import FaqIndex, { type QA } from "@/components/inner/FaqIndex";
import ClosingCTA from "@/components/inner/ClosingCTA";
import CursorScene from "@/components/inner/three/CursorScene";
import SiteMock, { BrowserFrame, PhoneFrame } from "@/components/websites/SiteMock";
import FiveSeconds from "@/components/websites/FiveSeconds";
import DecideTabs from "@/components/websites/DecideTabs";
import EditDemo from "@/components/websites/EditDemo";
import SearchDemo from "@/components/websites/SearchDemo";
import SectionHeader from "@/components/ui/SectionHeader";
import Button from "@/components/ui/Button";
import { FadeUp, RevealText } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Websites",
  alternates: { canonical: "/websites" },
  description:
    "Websites that make people pick you: clear prices and services, one tap to book or call, fast on every phone, easy for you to update, and set up to be found on Google.",
};

const INCLUDED = [
  "A website designed around how your customers actually decide",
  "Fast and easy to use on phones, where most of your visitors are",
  "Clear prices, services and a book / call / WhatsApp button on every page",
  "Set up to show up on Google for your area and services",
  "Easy for you to update yourself: prices, photos, opening hours",
  "Hosting, security and updates taken care of",
];

const FAQS: QA[] = [
  {
    q: "I already have a website. Do I need a new one?",
    a: "Not always. On the free call we look at your current site honestly. Sometimes a few fixes are enough. If it's holding you back, we'll show you exactly why.",
  },
  {
    q: "Can I really update it myself?",
    a: "Yes. Prices, photos, opening hours and notices, from your phone or laptop. We show you how, and we're a message away if you get stuck.",
  },
  {
    // TODO [CONFIRM WITH BOSS]: booking + payment integrations offered
    q: "Can customers book or pay on the website?",
    a: "Yes. Bookings can go straight into your calendar, and we can add online payments. Tell us how you take bookings today and we'll fit around it.",
  },
  {
    // TODO [CONFIRM WITH BOSS]: ownership terms
    q: "Will I own my website?",
    a: "Yes. Your domain, your content and your website are yours.",
  },
  {
    q: "How long does it take?",
    a: "Usually 2–4 weeks. We give you the exact date before we start, and you see the site before it goes live.",
  },
  {
    // TODO [CONFIRM WITH BOSS]: pricing model
    q: "How much does it cost?",
    a: "It depends on how many pages and features you need. After a free call you get a fixed price, agreed before we start. No surprises.",
  },
  {
    q: "What about hosting and security?",
    a: "We take care of hosting, security updates and backups, so you never have to think about it.",
  },
];

const STEPS = [
  ["We learn your business", "A short call about what you sell, who buys it and what they ask before buying. Send us your logo, prices and photos, or we'll help you get them."],
  ["We design and build it", "You see the website before it goes live, and we keep adjusting it until you're happy with every page."],
  ["It goes live", "We set it up on Google, show you how to update it, and keep it fast and secure from then on."],
];

export default function WebsitesPage() {
  return (
    <>
      <Nav scrollAway />
      <main>
        {/* hero: white page, the website itself is the picture */}
        <section aria-labelledby="websites-title" className="relative overflow-hidden bg-paper pt-[120px] text-ink lg:pt-[150px]">
          <div className="container-pdn">
            <p className="t-label flex items-center gap-2.5 text-grey-500">
              <span className="h-2 w-2 rounded-full bg-ink" aria-hidden />
              Websites
            </p>
            <div className="mt-7 grid grid-cols-12 items-end gap-x-6 gap-y-8">
              <RevealText
                as="h1"
                id="websites-title"
                immediate
                delay={0.1}
                className="t-hero balance col-span-12 lg:col-span-8 [&_em]:not-italic [&_em]:underline [&_em]:decoration-gold [&_em]:decoration-[0.1em] [&_em]:underline-offset-[0.1em]"
              >
                A website that makes people <em>pick you,</em> not the place down the road.
              </RevealText>
              <FadeUp className="col-span-12 lg:col-span-4" delay={0.35}>
                <p className="t-body-lg max-w-[40ch] text-grey-700 pretty">
                  Your website is your first impression. We build ones that look as good as your business really is, work perfectly on phones, and turn visitors into calls and bookings.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                  <Button href="/contact?for=website" variant="dark">Get your website</Button>
                  <a href="#how-it-works" className="group -my-2 inline-flex items-center gap-2 py-2 font-semibold">
                    See what&apos;s inside
                    <span className="inline-block transition-transform duration-300 group-hover:translate-y-1" aria-hidden>↓</span>
                  </a>
                </div>
              </FadeUp>
            </div>

            {/* the site rises out of the bottom edge */}
            <FadeUp delay={0.45} className="relative mt-14 lg:mt-20">
              <div className="relative h-[440px] sm:h-[clamp(320px,52vw,700px)] overflow-hidden">
                <div className="hidden sm:block sm:w-[86%]">
                  <BrowserFrame>
                    <SiteMock device="desktop" autoTour />
                  </BrowserFrame>
                </div>
                <div className="absolute right-0 top-[12%] w-[58%] max-w-[300px] sm:w-[24%] sm:max-w-none max-sm:left-1/2 max-sm:top-0 max-sm:-translate-x-1/2">
                  <PhoneFrame>
                    <SiteMock device="phone" autoTour />
                  </PhoneFrame>
                </div>
              </div>
              {/* 3D: a cursor about to click the site (click it back) */}
              <CursorScene className="absolute left-[2%] top-[38%] z-10 h-[150px] w-[150px] sm:left-[44%] sm:top-[26%] sm:h-[230px] sm:w-[230px] lg:h-[280px] lg:w-[280px]" />
              <p className="absolute -top-8 right-0 hidden font-mono text-[12px] uppercase tracking-[0.06em] text-grey-500 sm:block">
                Example website · live on this page
              </p>
            </FadeUp>
          </div>
          <div className="h-[3px] bg-ink" aria-hidden />
        </section>

        <FiveSeconds />
        <DecideTabs />
        <EditDemo />
        <SearchDemo />

        {/* 05 the handover: one half brings them in, the other answers them */}
        <section aria-label="Add an AI assistant" className="bg-paper">
          <Link href="/ai-assistants" className="group grid min-h-[440px] md:grid-cols-2">
            <div className="flex flex-col justify-between gap-10 px-[var(--gutter)] py-16 md:py-24 md:pr-12 xl:pl-[max(var(--gutter),calc((100vw-1440px)/2+var(--gutter)))]">
              <p className="t-label flex items-center gap-2.5 text-grey-500">
                <span className="h-2 w-2 rounded-full bg-ink" aria-hidden />
                05 · Works even better with
              </p>
              <p className="t-display balance max-w-[10ch]">Your website brings them in.</p>
              <p className="t-body-lg max-w-[36ch] text-grey-700 pretty">
                Add an AI assistant to your website and WhatsApp, and every visitor gets an answer in seconds, even at 2am.
              </p>
            </div>
            <div className="on-ink relative flex flex-col justify-between gap-10 overflow-hidden bg-ink px-[var(--gutter)] py-16 text-paper md:py-24 md:pl-12">
              <span aria-hidden className="absolute -left-px top-1/2 hidden h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gold text-[26px] text-ink transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-0 md:flex">
                →
              </span>
              <p className="t-label text-grey-300">AI assistants</p>
              <p className="t-display balance max-w-[10ch] text-gold">An assistant answers them.</p>
              <span className="inline-flex items-center gap-3 text-[18px] font-bold">
                See AI assistants
                <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden>→</span>
              </span>
            </div>
          </Link>
        </section>

        {/* 06 getting started: three steps on a line, and the receipt */}
        <section className="section-pad bg-gold text-ink">
          <div className="container-pdn">
            <SectionHeader
              onColor
              index="06"
              label="Getting started"
              title={<>Live in 2–4 weeks. <span className="rounded-[14px] bg-ink px-3 text-gold [box-decoration-break:clone]">You&apos;ll know the date before we start.</span></>}
              aside="You don't need to know anything about websites. Tell us about your business and your customers; we handle the rest."
            />
            <div className="mt-16 grid grid-cols-12 gap-x-6 gap-y-14 lg:mt-24">
              <FadeUp as="ol" stagger={0.1} className="relative col-span-12 grid gap-10 lg:col-span-7 lg:gap-12">
                <span aria-hidden className="absolute bottom-6 left-[27px] top-6 w-[3px] bg-ink" />
                {STEPS.map(([title, body], n) => (
                  <li key={title} className="relative grid grid-cols-[56px_1fr] gap-6">
                    <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-ink font-[family-name:var(--font-display)] text-[22px] font-semibold text-gold">
                      {n + 1}
                    </span>
                    <div className="pt-2">
                      <p className="t-h2">{title}</p>
                      <p className="mt-3 max-w-[46ch] text-[17px] text-ink/85 pretty">{body}</p>
                    </div>
                  </li>
                ))}
              </FadeUp>

              {/* what's included, printed like a receipt */}
              <FadeUp className="col-span-12 lg:col-span-5">
                <div className="relative rotate-[1.5deg] bg-paper px-7 pb-12 pt-8 font-mono text-[14px] shadow-[0_24px_60px_rgba(15,15,16,0.25)] [clip-path:polygon(0_0,100%_0,100%_calc(100%-10px),95%_100%,90%_calc(100%-10px),85%_100%,80%_calc(100%-10px),75%_100%,70%_calc(100%-10px),65%_100%,60%_calc(100%-10px),55%_100%,50%_calc(100%-10px),45%_100%,40%_calc(100%-10px),35%_100%,30%_calc(100%-10px),25%_100%,20%_calc(100%-10px),15%_100%,10%_calc(100%-10px),5%_100%,0_calc(100%-10px))] sm:px-9">
                  <p className="text-center text-[13px] uppercase tracking-[0.12em]">PDN · Your website</p>
                  <p className="mt-1 text-center text-[12px] uppercase tracking-[0.12em] text-grey-500">What&apos;s included</p>
                  <div className="my-6 border-t-2 border-dashed border-ink/30" />
                  <ul className="space-y-4">
                    {INCLUDED.map((item) => (
                      <li key={item} className="grid grid-cols-[1.5rem_1fr] gap-2 leading-snug">
                        <span aria-hidden>✓</span>
                        <span className="pretty">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="my-6 border-t-2 border-dashed border-ink/30" />
                  <p className="font-[family-name:var(--font-display)] text-[20px] font-semibold tracking-[-0.02em]">Fixed price, agreed before we start.</p>
                  <div className="mt-7 font-sans">
                    <Button href="/contact?for=website" variant="dark">Get your free plan</Button>
                  </div>
                </div>
              </FadeUp>
            </div>
          </div>
        </section>

        <FaqIndex items={FAQS} label="07 · Fair questions" title={<>What people ask <span className="text-gold">before getting a website.</span></>} />
        <ClosingCTA
          tone="paper"
          label="Ready when you are"
          title={<>Let&apos;s make your website <em>bring in customers.</em></>}
          href="/contact?for=website"
          cta="Book a free call"
        />
      </main>
      <Footer showCta={false} />
      <Dock />
    </>
  );
}
