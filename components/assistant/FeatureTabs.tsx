"use client";
import { useCallback, useState } from "react";
import SectionHeader from "@/components/ui/SectionHeader";
import ScenePlayer from "./ScenePlayer";
import { PhoneScene, phoneSceneDuration } from "@/remotion/scenes/PhoneScene";
import { SummaryScene, SUMMARY_DURATION } from "@/remotion/scenes/SummaryScene";
import { ANSWERS, BOOKS, FOLLOWS, HANDOVER } from "@/remotion/scripts";

/* The Vizcom "toolkit" moment: pick what you want to see, watch it happen on a phone. */
const TABS = [
  {
    key: "answers",
    title: "Answers questions",
    body: "Prices, opening hours, “do you take HMO?” Your assistant answers in seconds, using only the information you've given it.",
    example: "A clinic, 11:41 PM",
    component: PhoneScene,
    props: { ...ANSWERS },
    duration: phoneSceneDuration(ANSWERS.steps),
  },
  {
    key: "books",
    title: "Books appointments",
    body: "It offers real times from your calendar, the customer taps one, and it's booked. No back and forth, no missed viewing.",
    example: "A real estate agency, 11:43 PM",
    component: PhoneScene,
    props: { ...BOOKS },
    duration: phoneSceneDuration(BOOKS.steps),
  },
  {
    key: "follows",
    title: "Follows up",
    body: "People get busy and forget. Your assistant checks back in the next morning, politely, so interested customers don't go cold.",
    example: "A hotel, the next morning",
    component: PhoneScene,
    props: { ...FOLLOWS },
    duration: phoneSceneDuration(FOLLOWS.steps),
  },
  {
    key: "handover",
    title: "Hands over to you",
    body: "Anything urgent, sensitive or outside its knowledge goes straight to you or your team, with the full conversation attached.",
    example: "A law firm, 11:52 PM",
    component: PhoneScene,
    props: { ...HANDOVER },
    duration: phoneSceneDuration(HANDOVER.steps),
  },
  {
    key: "summary",
    title: "Sends you a morning summary",
    body: "Every morning you see who messaged, what got booked and the few people who need you personally.",
    example: "Your phone, 7:00 AM",
    component: SummaryScene,
    props: { dark: true },
    duration: SUMMARY_DURATION,
  },
] as const;

/** "A clinic, 11:41 PM" -> ["A clinic", "11:41 PM"] */
const split = (ex: string) => {
  const k = ex.lastIndexOf(",");
  return k < 0 ? ["", ex] : [ex.slice(0, k), ex.slice(k + 1).trim()];
};

export default function FeatureTabs() {
  const [i, setI] = useState(0);
  const [progress, setProgress] = useState(0);
  const tab = TABS[i];

  const next = useCallback(() => {
    setProgress(0);
    setI((x) => (x + 1) % TABS.length);
  }, []);
  const onFrame = useCallback((f: number) => setProgress(f / tab.duration), [tab.duration]);

  return (
    <section id="how-it-works" className="section-pad scroll-mt-16 bg-paper text-ink">
      <div className="container-pdn">
        <SectionHeader
          index="01"
          label="Watch a night at work"
          title={<>Everything your best receptionist does. <em>At 2am too.</em></>}
          aside="Pick something your customers ask for and watch the assistant handle it. These are the real kinds of conversations it has every night."
        />

        <div className="mt-14 grid grid-cols-12 gap-x-6 gap-y-10 lg:mt-20">
          {/* the night log */}
          <div role="tablist" aria-label="What the assistant does" className="col-span-12 lg:col-span-6">
            <div className="grid grid-cols-[5.5rem_1fr] gap-4 border-b-2 border-ink px-4 pb-3 sm:grid-cols-[7rem_1fr]">
              <span className="t-label text-grey-500">Time</span>
              <span className="t-label text-grey-500">What it did</span>
            </div>
            {TABS.map((t, idx) => {
              const active = idx === i;
              const [who, when] = split(t.example);
              return (
                <button
                  key={t.key}
                  role="tab"
                  aria-selected={active}
                  aria-controls="assistant-demo"
                  onClick={() => {
                    setProgress(0);
                    setI(idx);
                  }}
                  className={`group relative mt-1 block w-full overflow-hidden rounded-[20px] px-4 py-5 text-left transition-colors duration-300 ${
                    active ? "on-ink bg-ink text-paper" : "text-ink hover:bg-ink/[0.04]"
                  }`}
                >
                  <div className="grid grid-cols-[5.5rem_1fr] items-baseline gap-4 sm:grid-cols-[7rem_1fr]">
                    <span className={`font-mono text-[14px] font-medium ${active ? "text-gold" : "text-grey-500"}`}>{when}</span>
                    <span className="t-h3">{t.title}</span>
                  </div>
                  <div className="grid transition-[grid-template-rows] duration-500 ease-[var(--ease-out-expo)]" style={{ gridTemplateRows: active ? "1fr" : "0fr" }}>
                    <div className="overflow-hidden">
                      <div className="grid grid-cols-[5.5rem_1fr] gap-4 pt-3 sm:grid-cols-[7rem_1fr]">
                        <span />
                        <div>
                          <p className="max-w-[46ch] text-paper/90 pretty">{t.body}</p>
                          {who && <p className="t-label mt-3 text-grey-300">{who}</p>}
                        </div>
                      </div>
                    </div>
                  </div>
                  {active && (
                    <span aria-hidden className="absolute inset-x-0 bottom-0 h-[4px] bg-paper/10">
                      <span className="block h-full bg-gold" style={{ width: `${Math.min(1, progress) * 100}%` }} />
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* the phone */}
          <div id="assistant-demo" role="tabpanel" className="col-span-12 lg:col-span-5 lg:col-start-8">
            <div className="lg:sticky lg:top-28">
              <div className="mx-auto max-w-[420px] overflow-hidden rounded-[32px] bg-ink lg:max-w-none">
                <ScenePlayer
                  key={tab.key}
                  component={tab.component}
                  inputProps={tab.props}
                  duration={tab.duration}
                  width={1080}
                  height={1080}
                  onEnded={next}
                  onFrame={onFrame}
                  className="hidden sm:block"
                  ariaLabel={`Example: ${tab.title.toLowerCase()}. ${tab.body}`}
                />
                <ScenePlayer
                  key={tab.key + "-m"}
                  component={tab.component}
                  inputProps={{ ...tab.props, phoneWidth: 960 }}
                  duration={tab.duration}
                  width={1040}
                  height={2040}
                  onEnded={next}
                  onFrame={onFrame}
                  className="sm:hidden"
                  ariaLabel={`Example: ${tab.title.toLowerCase()}. ${tab.body}`}
                />
              </div>
              <p className="mt-4 text-sm text-grey-500">Example conversations. Your assistant uses your real prices, times and rules.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
