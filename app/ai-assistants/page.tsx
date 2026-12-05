import type { Metadata } from "next";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import Dock from "@/components/layout/Dock";
import ChatDemo from "@/components/home/ChatDemo";
import FaqIndex, { type QA } from "@/components/inner/FaqIndex";
import ClosingCTA from "@/components/inner/ClosingCTA";
import LiveClock from "@/components/inner/LiveClock";
import MoonScene from "@/components/inner/three/MoonScene";
import AssistantHero from "@/components/assistant/AssistantHero";
import FeatureTabs from "@/components/assistant/FeatureTabs";
import Channels from "@/components/assistant/Channels";
import TrainedDemo from "@/components/assistant/TrainedDemo";
import SectionHeader from "@/components/ui/SectionHeader";
import Button from "@/components/ui/Button";
import { FadeUp, RevealText } from "@/components/motion/Reveal";
import { IconHandover, IconEdit, IconChartUp, IconShield } from "@/components/icons";

export const metadata: Metadata = {
  title: "AI Assistants",
  alternates: { canonical: "/ai-assistants" },
  description:
    "An AI assistant that answers your customers on WhatsApp, Instagram and your website in seconds, books appointments, follows up and hands over to you when it matters. Day and night.",
};

const CONTROL = [
  { Icon: IconEdit, t: "You approve what it knows", b: "It answers from your prices, hours, services and rules. Nothing goes live until you've checked it." },
  { Icon: IconHandover, t: "You decide when it hands over", b: "Urgent, sensitive or high-value conversations come straight to you or the right person on your team." },
  { Icon: IconChartUp, t: "You see every conversation", b: "Read any chat, any time. Your morning summary shows what happened and who needs you." },
  { Icon: IconShield, t: "Your customers' details stay private", b: "Conversations are only used to run your assistant. You can switch it off or change it whenever you like." },
];

const TUESDAY = [
  {
    time: "8:15 AM",
    without: "You open WhatsApp to 23 unread messages. Three people have already booked with someone else.",
    with: "You open your summary: 9 enquiries answered, 3 viewings booked, 1 person to call back.",
  },
  {
    time: "1:30 PM",
    without: "You're in a meeting. Two new enquiries wait two hours for a reply.",
    with: "Both get answers in seconds, and one books a consultation for Thursday.",
  },
  {
    time: "6:45 PM",
    without: "Your front desk goes home. Messages keep coming in, unanswered.",
    with: "Messages keep getting answered, politely and in your tone.",
  },
  {
    time: "11:40 PM",
    without: "A customer asks about prices. By the time you reply tomorrow, a competitor already has.",
    with: "They get the price, a photo and a viewing booked for Saturday.",
  },
];

const INCLUDED = [
  "An assistant trained on your prices, services, opening hours and rules",
  "Replies on WhatsApp, Instagram, Facebook and your website",
  "Bookings straight into your calendar",
  "Handover to you or your team when a person is needed",
  "A morning summary of every conversation",
  "Ongoing improvements as we see how your customers talk",
];

const FAQS: QA[] = [
  {
    q: "Will my customers know they're talking to an AI?",
    a: "Yes. It introduces itself as your business's assistant, and anyone can ask for a person at any time. Customers mostly care that they get a fast, correct answer.",
  },
  {
    q: "What if it gets something wrong?",
    a: "It only answers from information you've approved. If it isn't sure, it says so and passes the conversation to you instead of guessing. In the first weeks, we review conversations with you and fine-tune it.",
  },
  {
    q: "Can it use my existing WhatsApp number?",
    a: "In most cases, yes. We connect it through WhatsApp's official business tools, and we'll walk you through any changes on the call.",
  },
  {
    // TODO [CONFIRM WITH BOSS]: languages offered
    q: "What languages can it reply in?",
    a: "English and Nigerian Pidgin out of the box. Ask us about other languages your customers use.",
  },
  {
    // TODO [CONFIRM WITH BOSS]: pricing model (setup + monthly?)
    q: "How much does it cost?",
    a: "It depends on how many channels and conversations you have. After a free call, we give you a fixed price. No surprises.",
  },
  {
    q: "How long does it take to set up?",
    a: "Most assistants are answering customers within 1–2 weeks. You'll spend about an hour with us; we do the rest.",
  },
];

const STEPS = [
  ["We learn your business", "A short call, plus your price list, common questions and calendar. That's your hour."],
  ["We build and test it", "We train it on your information and test it with real questions. You check the answers before anything goes live."],
  ["It goes live", "On WhatsApp, your website and social pages. We watch the first weeks closely and fine-tune it with you."],
];

export default function AIAssistantsPage() {
  return (
    <>
      <Nav scrollAway dark />
      <main>
        {/* hero: night. A clock that is always "now", and the showreel */}
        <section aria-labelledby="assistants-title" className="on-ink relative overflow-hidden bg-ink pb-20 pt-[120px] text-paper lg:pb-28 lg:pt-[150px]">
          <div className="container-pdn">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="t-label flex items-center gap-2.5 text-grey-300">
                <span className="h-2 w-2 rounded-full bg-gold" aria-hidden />
                AI assistants
              </p>
              <p className="flex items-center gap-3 font-mono text-[13px] uppercase tracking-[0.06em] text-grey-300">
                <span className="relative flex h-2.5 w-2.5" aria-hidden>
                  <span className="absolute inset-0 animate-ping rounded-full bg-gold/60" />
                  <span className="relative h-2.5 w-2.5 rounded-full bg-gold" />
                </span>
                Your time <LiveClock className="text-paper" /> · Answering
              </p>
            </div>
            {/* 3D: the moon (click: day and night) */}
            <MoonScene className="absolute right-0 top-[318px] z-10 h-[110px] w-[110px] sm:right-[2%] sm:top-[96px] sm:h-[220px] sm:w-[220px] lg:right-[4%] lg:top-[150px] lg:h-[340px] lg:w-[340px]" />
            <RevealText as="h1" id="assistants-title" immediate delay={0.1} className="t-hero balance mt-8 max-w-[15ch] lg:mt-10">
              Your business, answering customers in seconds. <span className="text-gold">Day and night.</span>
            </RevealText>
            <FadeUp delay={0.35} className="mt-10 grid grid-cols-12 items-end gap-x-6 gap-y-8">
              <p className="t-body-lg col-span-12 max-w-[48ch] text-grey-300 pretty md:col-span-7">
                An AI assistant that replies to your customers on WhatsApp, Instagram and your website, books appointments and follows up, and tells you when something needs you.
              </p>
              <div className="col-span-12 flex flex-wrap items-center gap-x-6 gap-y-4 md:col-span-5 md:justify-end">
                <Button href="/contact?for=assistant">Get your assistant</Button>
                <a href="#how-it-works" className="group -my-2 inline-flex items-center gap-2 py-2 font-semibold">
                  See how it works
                  <span className="inline-block transition-transform duration-300 group-hover:translate-y-1" aria-hidden>↓</span>
                </a>
              </div>
            </FadeUp>
            <FadeUp delay={0.45} className="mt-14 lg:mt-20">
              <AssistantHero />
            </FadeUp>
          </div>
        </section>

        <FeatureTabs />
        <Channels />
        <TrainedDemo />

        {/* 04 You stay in control: written like house rules */}
        <section className="section-pad bg-paper">
          <div className="container-pdn">
            <SectionHeader
              index="04"
              label="You stay in control"
              title={<>It works for you. <em>Not the other way round.</em></>}
              aside="An assistant should take work off your plate, not add worry. You set the rules, and you can see everything it does."
            />
            <FadeUp className="mt-14 lg:mt-20">
              <div className="rounded-[32px] border-[3px] border-ink">
                <div className="flex items-center justify-between gap-4 border-b-[3px] border-ink px-6 py-4 sm:px-8">
                  <p className="t-label">Your rules</p>
                  <p className="t-label hidden text-grey-500 sm:block">Set by you · change them any time</p>
                </div>
                <ol className="grid md:grid-cols-2">
                  {CONTROL.map(({ Icon, t, b }, i) => (
                    <li
                      key={t}
                      className={`grid grid-cols-[auto_1fr] gap-5 p-6 sm:p-8 lg:p-10 ${i % 2 === 0 ? "md:border-r-[3px] md:border-ink" : ""} ${i < 2 ? "border-b-[3px] border-ink" : i === 2 ? "border-b-[3px] border-ink md:border-b-0" : ""}`}
                    >
                      <span className="font-[family-name:var(--font-display)] text-[clamp(3rem,2rem+3vw,5rem)] font-semibold leading-[0.8] tracking-[-0.06em]">{i + 1}</span>
                      <div>
                        <div className="flex items-center gap-3">
                          <Icon className="h-6 w-6" />
                          <span className="rounded-full bg-ink px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-gold">On</span>
                        </div>
                        <p className="t-h3 mt-4 balance">{t}</p>
                        <p className="mt-3 max-w-[44ch] text-grey-700 pretty">{b}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </FadeUp>
          </div>
        </section>

        {/* 05 Try it yourself */}
        <section className="on-ink section-pad bg-ink text-paper">
          <div className="container-pdn">
            <SectionHeader
              dark
              index="05"
              label="Try it yourself"
              title={<>Be the customer. <em>Ask it something.</em></>}
              aside="Pick a type of business and tap a question. This is the kind of reply your customers would get, any time of day."
            />
            <div className="mt-14 lg:mt-20">
              <ChatDemo />
            </div>
          </div>
        </section>

        {/* 06 A Tuesday, two ways: one spine of time, two sides */}
        <section className="section-pad bg-paper">
          <div className="container-pdn">
            <SectionHeader index="06" label="Same day, two ways" title={<>A normal Tuesday, <em>with and without an assistant.</em></>} />
            <div className="mt-14 lg:mt-20">
              <div className="hidden grid-cols-[1fr_9rem_1fr] gap-8 pb-6 md:grid">
                <p className="t-label text-right text-grey-500">Without an assistant</p>
                <span />
                <p className="t-label">With your PDN assistant</p>
              </div>
              <FadeUp as="ol" stagger={0.1} className="relative">
                <span aria-hidden className="absolute bottom-0 left-[11px] top-0 w-[3px] bg-ink md:left-1/2 md:-translate-x-1/2" />
                {TUESDAY.map((r) => (
                  <li key={r.time} className="relative grid gap-3 pb-12 pl-10 last:pb-0 md:grid-cols-[1fr_9rem_1fr] md:items-start md:gap-8 md:pl-0">
                    <div className="md:order-1 md:text-right">
                      <p className="t-label mb-1.5 text-grey-500 md:hidden">Without</p>
                      <p className="t-body-lg text-grey-500 pretty">{r.without}</p>
                    </div>
                    <p className="absolute left-0 top-0 md:static md:order-2 md:flex md:justify-center">
                      <span className="block h-[25px] w-[25px] rounded-full border-[3px] border-ink bg-gold md:hidden" aria-hidden />
                      <span className="hidden rounded-full bg-ink px-4 py-2 font-[family-name:var(--font-display)] text-[20px] font-semibold text-gold md:inline-block">{r.time}</span>
                    </p>
                    <p className="order-first font-[family-name:var(--font-display)] text-[22px] font-semibold md:hidden">{r.time}</p>
                    <div className="md:order-3">
                      <p className="t-label mb-1.5 md:hidden">With your assistant</p>
                      <p className="t-h3 font-semibold pretty">{r.with}</p>
                    </div>
                  </li>
                ))}
              </FadeUp>
            </div>
          </div>
        </section>

        {/* 07 Getting started: three moves, left to right */}
        <section className="section-pad bg-gold text-ink">
          <div className="container-pdn">
            <SectionHeader
              onColor
              index="07"
              label="Getting started"
              title={<>Live in 1–2 weeks. <span className="rounded-[14px] bg-ink px-3 text-gold [box-decoration-break:clone]">About an hour of your time.</span></>}
              aside="You don't need to understand any of the technology. We set it up, test it with you, and keep improving it."
            />
            <FadeUp as="ol" stagger={0.1} className="mt-16 grid gap-10 md:grid-cols-3 md:gap-6 lg:mt-24">
              {STEPS.map(([title, body], n) => (
                <li key={title} className="relative border-t-[3px] border-ink pt-6">
                  <div className="flex items-center justify-between">
                    <span className="font-[family-name:var(--font-display)] text-[clamp(4rem,3rem+3vw,6.5rem)] font-semibold leading-[0.8] tracking-[-0.06em]">0{n + 1}</span>
                    {n < 2 && <span className="hidden font-[family-name:var(--font-display)] text-[44px] leading-none md:block" aria-hidden>→</span>}
                  </div>
                  <p className="t-h2 mt-8">{title}</p>
                  <p className="mt-3 max-w-[38ch] text-[17px] text-ink/85 pretty">{body}</p>
                </li>
              ))}
            </FadeUp>

            <FadeUp className="mt-16 lg:mt-24">
              <div className="on-ink grid gap-10 rounded-[32px] bg-ink p-8 text-paper sm:p-10 lg:grid-cols-[1fr_2fr] lg:p-14">
                <div className="flex flex-col justify-between gap-8">
                  <p className="t-h2">What&apos;s included</p>
                  <div>
                    <Button href="/contact?for=assistant">Get your free plan</Button>
                  </div>
                </div>
                <ul className="grid gap-x-10 gap-y-5 sm:grid-cols-2">
                  {INCLUDED.map((item) => (
                    <li key={item} className="flex gap-4 border-t border-paper/20 pt-5">
                      <span className="mt-0.5 font-bold text-gold" aria-hidden>✓</span>
                      <span className="pretty">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeUp>
          </div>
        </section>

        <FaqIndex tone="paper" items={FAQS} label="08 · Fair questions" title={<>What people ask <span className="bg-gold px-2 [box-decoration-break:clone]">about AI assistants.</span></>} />
        <ClosingCTA
          tone="ink"
          label="Ready when you are"
          title={<>Want an assistant like this <em>for your business?</em></>}
          href="/contact?for=assistant"
          cta="Book a free call"
        />
      </main>
      <Footer showCta={false} />
      <Dock />
    </>
  );
}
