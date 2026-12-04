import type { Metadata } from "next";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import Dock from "@/components/layout/Dock";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Blog",
  alternates: { canonical: "/blog" },
  description: "Plain-English guides for business owners on websites, AI assistants and answering customers faster.",
};

// TODO [CONTENT]: replace with real articles as they're written. These are planned topics, not posts.
const PLANNED = [
  { title: "How fast should you reply to a new customer?", tag: "Answering customers", tone: "bg-coral" },
  { title: "What an AI assistant can and can't do for your business", tag: "AI assistants", tone: "bg-green" },
  { title: "Five signs your website is losing you customers", tag: "Websites", tone: "bg-peri" },
  { title: "WhatsApp, Instagram or website chat: where do your customers message you?", tag: "Answering customers", tone: "bg-gold" },
];

export default function BlogPage() {
  return (
    <>
      <Nav dark />
      <main>
        <section className="on-ink bg-ink pb-20 pt-[128px] text-paper lg:pb-28 lg:pt-[168px]">
          <div className="container-pdn">
            <p className="t-label text-grey-300">Blog</p>
            <h1 className="mt-5 max-w-[14ch] font-[family-name:var(--font-display)] text-[clamp(2.8rem,1.4rem+5.4vw,6.4rem)] font-semibold leading-[0.95] tracking-[-0.05em]">
              Plain-English guides for <span className="text-gold">busy owners.</span>
            </h1>
            <p className="t-body-lg mt-8 max-w-[44ch] text-grey-300 pretty">
              Short, useful reads on websites, AI assistants and answering customers faster. The first articles are on their way.
            </p>
          </div>
        </section>

        <section className="bg-paper py-20 text-ink lg:py-28">
          <div className="container-pdn">
            <p className="t-label text-grey-500">Coming soon</p>
            <ul className="mt-6 border-b-2 border-ink">
              {PLANNED.map((p) => (
                <li key={p.title} className="flex flex-col gap-4 border-t-2 border-ink py-8 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <span className={`t-label inline-flex rounded-full border-2 border-ink px-3 py-1.5 ${p.tone}`}>{p.tag}</span>
                    <p className="mt-4 max-w-[30ch] font-[family-name:var(--font-display)] text-[clamp(1.4rem,1rem+1.6vw,2.4rem)] font-semibold leading-[1.08] tracking-[-0.03em]">
                      {p.title}
                    </p>
                  </div>
                  <span className="t-label shrink-0 text-grey-500">Coming soon</span>
                </li>
              ))}
            </ul>
            <div className="mt-14 flex flex-wrap items-center gap-6">
              <Button href="/contact" variant="dark">Book a free call</Button>
              <p className="max-w-[34ch] text-grey-500">Got a question you&apos;d like us to write about? Ask us on the call.</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <Dock />
    </>
  );
}
