import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import Dock from "@/components/layout/Dock";
import ClosingCTA from "@/components/inner/ClosingCTA";
import StampScene from "@/components/inner/three/StampScene";
import Button from "@/components/ui/Button";
import BeforeAfter from "@/components/home/BeforeAfter";
import { FadeUp, RevealText } from "@/components/motion/Reveal";
import { CASES, SERVICE_LABEL, caseBySlug } from "@/lib/work";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return CASES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const c = caseBySlug((await params).slug);
  if (!c) return {};
  return { title: `${c.client}, ${c.place}`, description: c.headline, alternates: { canonical: `/work/${c.slug}` }, robots: c.placeholder ? { index: false } : undefined };
}

/** "01 · Label" with a dot, as on the other inner pages. */
function Label({ children, tone = "paper" }: { children: React.ReactNode; tone?: "paper" | "ink" | "gold" }) {
  return (
    <p className={`t-label flex items-center gap-2.5 ${tone === "ink" ? "text-grey-300" : tone === "gold" ? "text-ink" : "text-grey-500"}`}>
      <span className={`h-2 w-2 rounded-full ${tone === "ink" ? "bg-gold" : "bg-ink"}`} aria-hidden />
      {children}
    </p>
  );
}

export default async function CasePage({ params }: Params) {
  const c = caseBySlug((await params).slug);
  if (!c) notFound();
  const i = CASES.indexOf(c);
  const next = CASES[(i + 1) % CASES.length];
  const services = c.services.map((s) => SERVICE_LABEL[s]).join(" + ");
  const onlyAssistant = c.services.length === 1 && c.services[0] === "assistant";
  const fileNo = String(i + 1).padStart(3, "0");

  return (
    <>
      <Nav scrollAway />
      <main>
        {/* hero: the case file */}
        <section className="relative bg-paper pb-14 pt-[120px] text-ink lg:pb-20 lg:pt-[150px]">
          <div className="container-pdn">
            {/* file header strip */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b-[3px] border-ink pb-4">
              <Link href="/work" className="group inline-flex items-center gap-2 font-semibold">
                <span className="transition-transform group-hover:-translate-x-1" aria-hidden>←</span> All work
              </Link>
              <p className="font-mono text-[13px] uppercase tracking-[0.08em]">
                Case file <span className="text-grey-500">No.</span> {fileNo}
                {c.placeholder && <span className="ml-3 rounded-full bg-ink px-2.5 py-1 text-[11px] text-gold">Sample</span>}
              </p>
            </div>

            {c.placeholder && (
              <p className="mt-6 max-w-[60rem] rounded-[16px] border-2 border-dashed border-ink/40 px-5 py-4 text-[15px] text-grey-700 pretty">
                <b className="text-ink">Placeholder.</b> This case study is a layout sample. Replace it with a real client project in <code className="font-mono text-sm">lib/work.ts</code> before launch. Never publish invented results.
              </p>
            )}

            <div className="mt-10 grid grid-cols-12 items-center gap-x-6 gap-y-6 lg:mt-14">
              <div className="col-span-12 lg:col-span-8">
                <p className="t-label text-grey-500">{c.industry} · {c.place}</p>
                <RevealText as="h1" immediate delay={0.1} className="t-h1 balance mt-5">
                  {c.headline}
                </RevealText>
              </div>
              {/* 3D: the stamp (click to approve) */}
              <StampScene className="col-span-12 h-[220px] sm:h-[260px] lg:col-span-4 lg:h-[340px]" />
            </div>

            {/* the record, typed */}
            <dl className="mt-8 grid border-t border-ink/15 font-mono text-[14px] sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["Client", c.client],
                ["Location", c.place],
                ["Built", services],
                ["Timeline", c.timeline],
              ].map(([k, v]) => (
                <div key={k} className="flex gap-3 border-b border-ink/15 py-4 sm:pr-6">
                  <dt className="w-[6.5rem] shrink-0 uppercase tracking-[0.06em] text-grey-500">{k}</dt>
                  <dd className="font-sans text-[16px] font-semibold">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* cover: full width on ink */}
        <section aria-label="Project photo" className="bg-ink py-6 sm:py-10">
          <FadeUp className="container-pdn">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] sm:aspect-[16/10] lg:aspect-[21/9]">
              <div data-parallax className="absolute inset-0 overflow-hidden">
                <Image src={c.cover} alt={c.coverAlt} fill priority sizes="100vw" className="object-cover" />
              </div>
            </div>
          </FadeUp>
        </section>

        {/* 01 the problem, huge on gold */}
        <section className="section-pad bg-gold text-ink">
          <div className="container-pdn">
            <Label tone="gold">01 · What was going wrong</Label>
            <figure className="relative mt-10 lg:mt-14">
              <span aria-hidden className="pointer-events-none absolute -left-2 -top-16 select-none font-[family-name:var(--font-display)] text-[clamp(10rem,6rem+12vw,18rem)] font-semibold leading-none text-ink/10">
                “
              </span>
              <FadeUp>
                <blockquote className="t-display relative balance max-w-[20ch]">{c.problem}</blockquote>
                <figcaption className="t-label mt-8">The owner, before we started</figcaption>
              </FadeUp>
            </figure>
          </div>
        </section>

        {/* 02 what we built: a ticked checklist */}
        <section className="section-pad bg-paper">
          <div className="container-pdn grid grid-cols-12 gap-x-6 gap-y-10">
            <div className="col-span-12 lg:col-span-4">
              <Label>02 · What we built</Label>
              <p className="t-h2 mt-6 balance">{c.built.length} things, all live.</p>
            </div>
            <div className="col-span-12 lg:col-span-8">
              <FadeUp as="ol" stagger={0.07} className="border-t-[3px] border-ink">
                {c.built.map((b, n) => (
                  <li key={n} className="grid grid-cols-[2.75rem_1fr_auto] items-center gap-4 border-b border-ink/15 py-6">
                    <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-ink text-[16px] font-bold text-gold" aria-hidden>✓</span>
                    <span className="t-body-lg pretty">{b}</span>
                    <span className="font-mono text-[12px] text-grey-500">{String(n + 1).padStart(2, "0")}</span>
                  </li>
                ))}
              </FadeUp>
              {c.before && c.after && (
                <div className="mt-12">
                  <BeforeAfter before={c.before} after={c.after} alt={`${c.client}'s website`} onLight />
                  <p className="mt-4 text-sm text-grey-500">Drag to compare before and after.</p>
                </div>
              )}
              {c.liveUrl && (
                <div className="mt-10">
                  <Button href={c.liveUrl} variant="secondary">Visit the live website</Button>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 03 results: the figures, huge */}
        <section className="on-ink section-pad bg-ink text-paper">
          <div className="container-pdn">
            <Label tone="ink">03 · What changed</Label>
            <FadeUp stagger={0.1} className="mt-12 grid gap-y-12 sm:grid-cols-2 lg:mt-16">
              {c.results.map((r, n) => (
                <div key={n} className={`border-t border-paper/20 pt-8 ${n % 2 ? "sm:border-l sm:pl-10" : "sm:pr-10"}`}>
                  <p className="font-[family-name:var(--font-display)] text-[clamp(4rem,2.5rem+6vw,9rem)] font-semibold leading-[0.85] tracking-[-0.06em] text-gold">{r.figure}</p>
                  <p className="t-body-lg mt-5 max-w-[30ch] text-paper/90 pretty">{r.label}</p>
                </div>
              ))}
            </FadeUp>
            {c.quote && (
              <figure className="mt-20 grid gap-8 border-t border-paper/20 pt-12 lg:grid-cols-12">
                <blockquote className="t-h1 balance lg:col-span-9">“{c.quote.text}”</blockquote>
                <figcaption className="text-grey-300 lg:col-span-3 lg:self-end">
                  <span className="block font-bold text-paper">{c.quote.name}</span>
                  {c.quote.role}
                </figcaption>
              </figure>
            )}
            {c.videoUrl && <video src={c.videoUrl} controls playsInline className="mt-16 aspect-video w-full rounded-[24px] bg-black" />}
          </div>
        </section>

        {/* next file */}
        <section className="bg-paper">
          <Link href={`/work/${next.slug}`} data-cursor="View" className="group block border-b-[3px] border-ink">
            <div className="container-pdn grid items-center gap-8 py-16 md:grid-cols-[1fr_auto] lg:py-24">
              <div>
                <p className="font-mono text-[13px] uppercase tracking-[0.08em] text-grey-500">
                  Next file · No. {String(((i + 1) % CASES.length) + 1).padStart(3, "0")} · {next.client}
                  {next.placeholder && " · Sample"}
                </p>
                <p className="t-h1 balance mt-5 max-w-[22ch] transition-colors group-hover:text-ink/70">{next.headline}</p>
              </div>
              <div className="relative h-40 w-full overflow-hidden rounded-[20px] md:h-48 md:w-72">
                <Image src={next.cover} alt={next.coverAlt} fill sizes="(min-width:768px) 18rem, 100vw" className="object-cover transition-transform duration-[900ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.06]" />
                <span className="absolute bottom-3 right-3 flex h-12 w-12 items-center justify-center rounded-full bg-gold text-[20px] text-ink transition-transform duration-300 group-hover:translate-x-1" aria-hidden>→</span>
              </div>
            </div>
          </Link>
        </section>

        <ClosingCTA
          tone="ink"
          label="Your turn"
          title={onlyAssistant ? <>Want an assistant <em>like this one?</em></> : <>Want results <em>like these?</em></>}
          href={onlyAssistant ? "/contact?for=assistant" : "/contact?for=website"}
          cta="Book a free call"
        />
      </main>
      <Footer showCta={false} />
      <Dock />
    </>
  );
}
