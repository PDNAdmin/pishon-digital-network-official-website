"use client";
import SectionHeader from "@/components/ui/SectionHeader";
import { FadeUp } from "@/components/motion/Reveal";
import ScenePlayer from "./ScenePlayer";
import { InboxScene, INBOX_DURATION } from "@/remotion/scenes/InboxScene";

const CHANNELS = [
  { name: "WhatsApp", note: "Where most of your customers already are" },
  { name: "Your website", note: "A chat window on every page" },
  { name: "Instagram & Facebook", note: "DMs and comments answered" },
];

/** Many doors in, one inbox out: the channel names are the picture. */
export default function Channels() {
  return (
    <section className="on-ink section-pad bg-ink text-paper">
      <div className="container-pdn">
        <SectionHeader
          dark
          index="02"
          label="Works where your customers are"
          title={<>WhatsApp, Instagram, your website. <em>One assistant answers them all.</em></>}
          aside="Your customers don't have to download anything or learn anything new. They message you the way they already do, and every conversation lands in one place for you and your team."
        />

        <div className="mt-14 grid grid-cols-12 items-center gap-x-6 gap-y-12 lg:mt-20">
          {/* the doors */}
          <FadeUp as="ul" stagger={0.1} className="col-span-12 lg:col-span-5">
            {CHANNELS.map(({ name, note }, i) => (
              <li key={name} className="group grid grid-cols-[1fr_auto] items-end gap-4 border-t border-paper/20 py-6 last:border-b">
                <div>
                  <p className="font-[family-name:var(--font-display)] text-[clamp(2rem,1.4rem+2.4vw,3.6rem)] font-semibold leading-[0.95] tracking-[-0.045em] transition-colors duration-300 group-hover:text-gold">
                    {name}
                  </p>
                  <p className="mt-2 text-grey-300">{note}</p>
                </div>
                <span className="mb-1 font-mono text-[13px] text-gold" aria-hidden>
                  0{i + 1} →
                </span>
              </li>
            ))}
            <li className="pt-5 text-sm text-grey-300">Also email and SMS, if you need them.</li>
          </FadeUp>

          {/* the one inbox */}
          <FadeUp className="col-span-12 lg:col-span-7">
            <p className="t-label mb-4 flex items-center gap-2 text-grey-300">
              <span className="h-2 w-2 rounded-full bg-gold" aria-hidden />
              One inbox for you and your team
            </p>
            <div className="overflow-hidden rounded-[28px] bg-paper">
              <ScenePlayer
                component={InboxScene}
                duration={INBOX_DURATION}
                width={1600}
                height={1000}
                loop
                className="hidden sm:block"
                ariaLabel="Example inbox: messages arrive from WhatsApp, Instagram, the website, email and Facebook, and each one is answered within seconds."
              />
              <ScenePlayer
                component={InboxScene}
                inputProps={{ compact: true }}
                duration={INBOX_DURATION}
                width={760}
                height={1000}
                loop
                className="sm:hidden"
                ariaLabel="Example inbox: messages from every channel, each answered within seconds."
              />
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
