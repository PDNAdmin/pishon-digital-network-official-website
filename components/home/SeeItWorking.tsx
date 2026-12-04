"use client";
/**
 * v2 homepage section "AI agents in action": two full screens on onyx.
 * 1. The live agent demo fills the viewport like an app: pick a business, tap a customer's
 *    question, watch the agent reply, book and hand over. CTA sits inside the demo.
 * 2. "Same business. Different first impression.": a before/after of two CODED websites for a
 *    fictional Lagos sneaker store (Stride Lagos). The "after" site is fully clickable.
 */
import { useEffect, useRef } from "react";
import AgentsLive from "./AgentsLive";
import BeforeAfter from "./BeforeAfter";
import { SneakerAfter, SneakerBefore } from "./SneakerSites";
import ScrollStage from "@/components/motion/ScrollStage";
import { gsap, registerGsap, prefersReducedMotion } from "@/components/motion/gsap";

export default function SeeItWorking() {
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    registerGsap();
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from("[data-siw-head] > *", {
        y: 40, opacity: 0, duration: 0.9, stagger: 0.08, ease: "expo.out",
        scrollTrigger: { trigger: "[data-siw-head]", start: "top 85%" },
      });
      gsap.from("[data-siw-app]", {
        y: 80, opacity: 0, scale: 0.97, duration: 1.1, ease: "expo.out",
        scrollTrigger: { trigger: "[data-siw-app]", start: "top 85%" },
      });
      gsap.from("[data-ba-head] > *", {
        y: 50, opacity: 0, duration: 0.9, stagger: 0.1, ease: "expo.out",
        scrollTrigger: { trigger: "[data-ba-head]", start: "top 85%" },
      });
      gsap.from("[data-ba-frame]", {
        y: 80, opacity: 0, rotation: -1.5, duration: 1.1, ease: "expo.out",
        scrollTrigger: { trigger: "[data-ba-frame]", start: "top 85%" },
      });
    }, wrap);
    return () => ctx.revert();
  }, []);

  return (
    <ScrollStage id="see-it-working" className="on-ink relative scroll-mt-0 overflow-hidden bg-ink text-paper">
      <div ref={wrap}>
        {/* ---- screen 1: the agent, full screen ---- */}
        <div className="container-pdn flex flex-col py-20 lg:h-[100svh] lg:min-h-[780px] lg:pb-[104px] lg:pt-8">
          <div data-siw-head className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
            <div>
              <p className="t-label flex items-center gap-2 text-grey-300">
                05 · AI agents in action
                <span className="ml-1 inline-flex items-center gap-1.5 rounded-full border border-paper/25 px-2.5 py-1 normal-case tracking-normal text-paper">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-peri" aria-hidden /> Live demo
                </span>
              </p>
              <h2
                id="siw-title"
                className="mt-3 max-w-[22ch] font-[family-name:var(--font-display)] text-[clamp(2rem,1.1rem+2.6vw,3.6rem)] font-semibold leading-[0.98] tracking-[-0.045em]"
              >
                It&apos;s 11:40pm. A customer messages your business. <span className="text-gold">Watch what happens.</span>
              </h2>
            </div>
            <p className="max-w-[40ch] text-[15px] text-grey-300 pretty lg:text-right">
              An example of an AI assistant we&apos;d set up for you. Pick a business, then tap a question as the customer.
            </p>
          </div>

          <div data-siw-app className="mt-8 min-h-0 flex-1 lg:mt-6">
            <AgentsLive />
          </div>
        </div>

        {/* ---- screen 2: the website, before / after ---- */}
        <div className="container-pdn py-20 lg:py-28">
          <div data-ba-head className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
            <div>
              <p className="t-label text-grey-300">And the website</p>
              <h3 className="mt-4 font-[family-name:var(--font-display)] text-[clamp(2rem,1.1rem+3vw,4.2rem)] font-semibold leading-[0.98] tracking-[-0.045em]">
                Same business. <span className="text-gold">Different first impression.</span>
              </h3>
            </div>
            <div className="flex flex-col gap-3 lg:items-end">
              <p className="max-w-[40ch] text-[15px] text-grey-300 pretty lg:text-right">
                Drag the gold handle to compare. Then try the new site: switch colours, pick a category, add to bag.
              </p>
              <p className="inline-flex w-fit rounded-full border border-paper/25 px-3 py-1.5 font-mono text-[12px] uppercase tracking-[0.06em] text-paper">
                {/* TODO [PROOF NEEDED]: swap for a real client before/after + result */}
                Example design · fictional store
              </p>
            </div>
          </div>

          <div data-ba-frame className="mt-10 lg:mt-14">
            <BeforeAfter
              beforeNode={<SneakerBefore />}
              afterNode={<SneakerAfter />}
              start={96}
              sweepTo={4}
              className="mx-auto h-[min(76svh,640px)] max-w-[420px] sm:h-auto sm:max-w-none sm:aspect-[16/10] lg:aspect-auto lg:h-[min(82vh,760px)]"
            />
          </div>
        </div>
      </div>
    </ScrollStage>
  );
}
