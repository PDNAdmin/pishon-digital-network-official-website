import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import Dock from "@/components/layout/Dock";
import FinalCTA from "@/components/home/FinalCTA";
import Button from "@/components/ui/Button";
import BeforeAfter from "@/components/home/BeforeAfter";
import { FadeUp, RevealText } from "@/components/motion/Reveal";
import { CASES, SERVICE_LABEL, caseBySlug, type Service } from "@/lib/work";
import ScrollStage from "@/components/motion/ScrollStage";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return CASES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const c = caseBySlug((await params).slug);
  if (!c) return {};
  return { title: `${c.client}, ${c.place}`, description: c.headline, alternates: { canonical: `/work/${c.slug}` }, robots: c.placeholder ? { index: false } : undefined };
}

const SERVICE_TONE: Record<Service, string> = { website: "bg-peri", assistant: "bg-green" };
const STEP_TONES = ["bg-gold", "bg-peri", "bg-green", "bg-coral"];
const RESULT_TONES = ["bg-gold", "bg-green", "bg-peri", "bg-coral"];

/** "01 · Label" with a dot, as on the other v2 pages. */
function Label({ children, dark }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <p className={`t-label flex items-center gap-2.5 ${dark ? "text-grey-300" : "text-grey-500"}`}>
      <span className={`h-2 w-2 rounded-full ${dark ? "bg-gold" : "bg-ink"}`} aria-hidden />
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

  return (
    <>
      <Nav scrollAway dark />
      <main>
        {/* hero */}
        <section className="on-ink relative overflow-hidden bg-ink pb-20 pt-[120px] text-paper lg:pb-28 lg:pt-[152px]">
          <div className="container-pdn">
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/work"
                className="group inline-flex items-center gap-2 rounded-full border border-paper/25 px-3 py-1.5 text-sm text-paper transition-colors hover:border-gold hover:text-gold"
              >
                <span className="transition-transform group-hover:-translate-x-1" aria-hidden>←</span> All work
              </Link>
              <p className="inline-flex items-center gap-2 rounded-full border border-paper/25 px-3 py-1.5 font-mono text-[12px] uppercase tracking-[0.06em]">
                <span className="h-2 w-2 rounded-full bg-gold" aria-hidden />
                {c.industry} · {c.place}
              </p>
              {c.placeholder && <span className="t-label rotate-[-3deg] rounded-full border-2 border-paper bg-coral px-3 py-1.5 text-ink">Sample</span>}
            </div>

            {c.placeholder && (
              <div className="mt-8 flex max-w-[60rem] items-start gap-4 rounded-[24px] border-2 border-dashed border-coral p-5">
                <span className="t-label shrink-0 rounded-full bg-coral px-2.5 py-1 text-ink">Placeholder</span>
                <p className="text-grey-300 pretty">
                  This case study is a layout placeholder. Replace it with a real client project in <code className="font-mono text-sm text-paper">lib/work.ts</code> before launch. Never publish invented results.
                </p>
              </div>
            )}

            <div className="mt-10 grid grid-cols-12 items-end gap-x-6 gap-y-8 lg:mt-12">
              <RevealText as="h1" immediate delay={0.1} className="t-h1 balance col-span-12 lg:col-span-9">
                {c.headline}
              </RevealText>
              <FadeUp className="col-span-12 flex flex-wrap gap-2 lg:col-span-3 lg:justify-end" delay={0.3}>
                {c.services.map((s) => (
                  <span key={s} className={`rounded-full border-2 border-ink px-3 py-1.5 text-[14px] font-bold text-ink ${SERVICE_TONE[s]}`}>
                    {SERVICE_LABEL[s]}
                  </span>
                ))}
              </FadeUp>
            </div>

            <FadeUp delay={0.35} className="mt-12 lg:mt-16">
              <div className="rounded-[40px] border-[3px] border-paper bg-gold p-3 sm:p-5 lg:p-6">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] border-[3px] border-ink bg-grey-200 sm:aspect-[16/10] lg:aspect-[21/9]">
                  <div data-parallax className="absolute inset-0 overflow-hidden">
                    <Image src={c.cover} alt={c.coverAlt} fill priority sizes="100vw" className="object-cover" />
                  </div>
                </div>
              </div>
            </FadeUp>

            {/* facts */}
            <dl className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
              {[
                ["Client", c.client],
                ["Location", c.place],
                ["What we built", services],
                ["Timeline", c.timeline],
              ].map(([k, v]) => (
                <div key={k} className="rounded-[20px] border-2 border-paper/15 p-4 sm:p-5">
                  <dt className="t-label text-grey-300">{k}</dt>
                  <dd className="mt-2 font-bold text-paper">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* 01 the problem: in the owner's words */}
        <section className="section-pad bg-paper">
          <div className="container-pdn grid grid-cols-12 gap-x-6 gap-y-8">
            <div className="col-span-12 lg:col-span-3">
              <Label>01 · What was going wrong</Label>
            </div>
            <FadeUp className="col-span-12 lg:col-span-8 lg:col-start-5">
              <figure className="relative rounded-[32px] rounded-bl-[8px] border-[3px] border-ink bg-paper p-8 shadow-[8px_8px_0_0_var(--color-ink)] sm:p-10">
                <span className="absolute -top-6 left-8 flex h-12 w-12 items-center justify-center rounded-full border-[3px] border-ink bg-gold font-[family-name:var(--font-display)] text-[34px] font-semibold leading-none" aria-hidden>
                  “
                </span>
                <blockquote className="t-h2 balance">{c.problem}</blockquote>
                <figcaption className="t-label mt-6 text-grey-500">The owner, before we started</figcaption>
              </figure>
            </FadeUp>
          </div>
        </section>

        {/* 02 what we built */}
        <section className="section-pad bg-paper pt-0 lg:pt-0">
          <div className="container-pdn grid grid-cols-12 gap-x-6 gap-y-10">
            <div className="col-span-12 lg:col-span-3">
              <Label>02 · What we built</Label>
            </div>
            <div className="col-span-12 lg:col-span-8 lg:col-start-5">
              <FadeUp as="ol" stagger={0.06} className="flex flex-col gap-3">
                {c.built.map((b, n) => (
                  <li key={n} className="flex items-center gap-5 rounded-[24px] border-2 border-ink p-5 sm:p-6">
                    <span
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-ink font-[family-name:var(--font-display)] text-[17px] font-semibold ${STEP_TONES[n % STEP_TONES.length]}`}
                    >
                      {String(n + 1).padStart(2, "0")}
                    </span>
                    <span className="t-body-lg pretty">{b}</span>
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

        {/* 03 results */}
        <ScrollStage className="on-ink section-pad bg-ink text-paper">
          <div className="container-pdn grid grid-cols-12 gap-x-6 gap-y-12">
            <div className="col-span-12 lg:col-span-3">
              <Label dark>03 · What changed</Label>
            </div>
            <div className="col-span-12 lg:col-span-8 lg:col-start-5">
              <FadeUp stagger={0.08} className="grid gap-4 sm:grid-cols-2">
                {c.results.map((r, n) => (
                  <div key={n} className={`rounded-[28px] border-[3px] border-ink p-7 text-ink sm:p-8 ${RESULT_TONES[n % RESULT_TONES.length]}`}>
                    <p className="t-display">{r.figure}</p>
                    <p className="mt-4 font-medium pretty">{r.label}</p>
                  </div>
                ))}
              </FadeUp>
              {c.quote && (
                <figure className="mt-16 rounded-[32px] border-2 border-paper/15 p-8 sm:p-10">
                  <blockquote className="t-h2 balance">“{c.quote.text}”</blockquote>
                  <figcaption className="mt-8 text-grey-300">
                    <span className="block font-bold text-paper">{c.quote.name}</span>
                    {c.quote.role}
                  </figcaption>
                </figure>
              )}
              {c.videoUrl && (
                <video src={c.videoUrl} controls playsInline className="mt-16 aspect-video w-full rounded-[28px] border-[3px] border-paper/15 bg-black" />
              )}
            </div>
          </div>
        </ScrollStage>

        {/* next project */}
        <section className="bg-paper py-20 lg:py-28">
          <div className="container-pdn">
            <Label>Next project</Label>
            <Link
              href={`/work/${next.slug}`}
              data-cursor="View"
              className="group mt-8 grid overflow-hidden rounded-[36px] border-[3px] border-ink bg-paper transition-[transform,box-shadow] duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:shadow-[8px_8px_0_0_var(--color-ink)] md:grid-cols-[1fr_minmax(0,30rem)]"
            >
              <div className="flex flex-col justify-between gap-10 p-8 sm:p-10 lg:p-12">
                <div>
                  <p className="t-label flex flex-wrap items-center gap-2 text-grey-500">
                    {next.client} · {next.place}
                    {next.placeholder && <span className="rounded-full border-2 border-ink bg-coral px-2 py-0.5 text-[10px] text-ink">Sample</span>}
                  </p>
                  <p className="t-h1 balance mt-6">{next.headline}</p>
                </div>
                <span className="inline-flex items-center gap-3 font-bold">
                  See this project
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-gold transition-transform duration-300 group-hover:translate-x-1" aria-hidden>
                    →
                  </span>
                </span>
              </div>
              <div className="relative min-h-[260px] overflow-hidden border-t-[3px] border-ink md:border-l-[3px] md:border-t-0">
                <Image
                  src={next.cover}
                  alt={next.coverAlt}
                  fill
                  sizes="(min-width:768px) 30rem, 100vw"
                  className="object-cover transition-transform duration-[900ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]"
                />
              </div>
            </Link>
          </div>
        </section>

        <FinalCTA defaultPick={onlyAssistant ? 1 : 0} label="Your turn" />
      </main>
      <Footer showCta={false} />
      <Dock />
    </>
  );
}
