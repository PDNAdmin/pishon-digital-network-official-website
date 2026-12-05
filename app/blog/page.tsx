import type { Metadata } from "next";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import Dock from "@/components/layout/Dock";
import { FadeUp, RevealText } from "@/components/motion/Reveal";
import ClosingCTA from "@/components/inner/ClosingCTA";
import PlaneScene from "@/components/inner/three/PlaneScene";

export const metadata: Metadata = {
  title: "Blog",
  alternates: { canonical: "/blog" },
  description: "Plain-English guides for business owners on websites, AI assistants and answering customers faster.",
};

// TODO [CONTENT]: replace with real articles as they're written. These are planned topics, not posts.
const PLANNED = [
  { title: "How fast should you reply to a new customer?", tag: "Answering customers", mins: 4 },
  { title: "What an AI assistant can and can't do for your business", tag: "AI assistants", mins: 6 },
  { title: "Five signs your website is losing you customers", tag: "Websites", mins: 5 },
  { title: "WhatsApp, Instagram or website chat: where do your customers message you?", tag: "Answering customers", mins: 4 },
];

export default function BlogPage() {
  return (
    <>
      <Nav scrollAway />
      <main>
        {/* hero: white, a paper plane in flight */}
        <section aria-labelledby="blog-title" className="relative overflow-hidden bg-paper pb-16 pt-[120px] text-ink lg:pb-24 lg:pt-[150px]">
          {/* 3D: the paper plane (it follows you; click for a loop) */}
          <PlaneScene className="absolute inset-0 z-0" />
          <div className="container-pdn pointer-events-none relative z-10">
            <p className="t-label flex items-center gap-2.5 text-grey-500">
              <span className="h-2 w-2 rounded-full bg-ink" aria-hidden />
              Blog
            </p>
            <RevealText as="h1" id="blog-title" immediate delay={0.1} className="t-hero balance mt-7 max-w-[13ch]">
              Plain-English guides for <span className="bg-gold px-2 [box-decoration-break:clone]">busy owners.</span>
            </RevealText>
            <FadeUp delay={0.35}>
              <p className="t-body-lg mt-8 max-w-[44ch] text-grey-700 pretty">
                Short, useful reads on websites, AI assistants and answering customers faster. The first articles are on their way.
              </p>
            </FadeUp>
          </div>
          <div className="container-pdn relative z-10 mt-16 lg:mt-24">
            <p className="flex items-center justify-between border-t-[3px] border-ink pt-4 font-mono text-[12px] uppercase tracking-[0.08em]">
              <span>Issue 00</span>
              <span className="text-grey-500">First articles coming soon</span>
            </p>
          </div>
        </section>

        {/* contents: like the front of a magazine */}
        <section aria-labelledby="contents-title" className="on-ink bg-ink py-20 text-paper lg:py-28">
          <div className="container-pdn">
            <h2 id="contents-title" className="t-label flex items-center gap-2.5 text-grey-300">
              <span className="h-2 w-2 rounded-full bg-gold" aria-hidden />
              In this issue · Coming soon
            </h2>
            <FadeUp as="ol" stagger={0.08} className="mt-10">
              {PLANNED.map((p, n) => (
                <li key={p.title} className="group grid grid-cols-[3rem_1fr] gap-x-4 gap-y-3 border-t border-paper/20 py-8 md:grid-cols-[5rem_1fr_auto] md:items-baseline md:gap-x-8">
                  <span className="font-[family-name:var(--font-display)] text-[clamp(1.8rem,1.2rem+2vw,3rem)] font-semibold leading-none tracking-[-0.04em] text-gold">{String(n + 1).padStart(2, "0")}</span>
                  <div>
                    <p className="t-label text-grey-300">{p.tag}</p>
                    <p className="mt-3 max-w-[30ch] font-[family-name:var(--font-display)] text-[clamp(1.5rem,1rem+1.8vw,2.6rem)] font-semibold leading-[1.06] tracking-[-0.03em] transition-colors duration-200 group-hover:text-gold">
                      {p.title}
                    </p>
                  </div>
                  <p className="col-start-2 font-mono text-[12px] uppercase tracking-[0.06em] text-grey-300 md:col-start-3">{p.mins} min read · Soon</p>
                </li>
              ))}
            </FadeUp>
          </div>
        </section>

        <ClosingCTA
          tone="gold"
          label="Suggest a topic"
          title={<>Got a question you&apos;d like us <em>to write about?</em></>}
          note="Ask us on a free call. If it helps you, it'll probably help someone else too."
          href="/contact"
          cta="Book a free call"
        />
      </main>
      <Footer showCta={false} />
      <Dock />
    </>
  );
}
