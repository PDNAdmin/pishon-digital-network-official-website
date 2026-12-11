import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import Dock from "@/components/layout/Dock";
import ClosingCTA from "@/components/inner/ClosingCTA";
import CoverArt from "@/components/work/CoverArt";
import CaseMotion from "@/components/work/CaseMotion";
import JourneyMap from "@/components/work/JourneyMap";
import PagesScene from "@/components/inner/three/PagesScene";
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
  return { title: c.place ? `${c.client}, ${c.place}` : c.client, description: c.headline, alternates: { canonical: `/work/${c.slug}` }, robots: c.placeholder ? { index: false } : undefined };
}

/** "01 · Label" with a dot, as on the other inner pages. */
function Label({ children, tone = "paper" }: { children: React.ReactNode; tone?: "paper" | "ink" | "gold" }) {
  return (
    <h2 className={`t-label flex items-center gap-2.5 ${tone === "ink" ? "text-grey-300" : tone === "gold" ? "text-ink" : "text-grey-500"}`}>
      <span className={`h-2 w-2 rounded-full ${tone === "ink" ? "bg-gold" : "bg-ink"}`} aria-hidden />
      {children}
    </h2>
  );
}

const host = (url: string) => url.replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/$/, "");

export default async function CasePage({ params }: Params) {
  const c = caseBySlug((await params).slug);
  if (!c) notFound();
  const i = CASES.indexOf(c);
  const next = CASES[(i + 1) % CASES.length];
  const services = c.services.map((s) => SERVICE_LABEL[s]).join(" + ");
  const onlyAssistant = c.services.length === 1 && c.services[0] === "assistant";
  const site = c.services.includes("website");
  const hasResults = !!(c.results?.length || c.quote || c.videoUrl);
  // number the sections that are actually shown, in order
  let count = 0;
  const num = () => String(++count).padStart(2, "0");
  const nBrief = c.brief ? num() : "";
  const nProblem = c.problem ? num() : "";
  const nApproach = c.approach || c.screens ? num() : "";
  const nJourney = c.journey?.length ? num() : "";
  const nDesign = c.design ? num() : "";
  const nResults = hasResults ? num() : "";

  return (
    <>
      <Nav scrollAway />
      <main>
        <CaseMotion />
        {/* hero */}
        <section className="relative bg-paper pb-14 pt-[120px] text-ink lg:pb-20 lg:pt-[150px]">
          <div className="container-pdn">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/20 pb-4">
              <Link href="/work" className="group inline-flex items-center gap-2 font-semibold">
                <span className="transition-transform group-hover:-translate-x-1" aria-hidden>←</span> All work
              </Link>
              <p className="font-mono text-[13px] uppercase tracking-[0.08em] text-grey-500">
                Case {String(i + 1).padStart(2, "0")} / {String(CASES.length).padStart(2, "0")}
                {c.placeholder && <span className="ml-3 rounded-full bg-ink px-2.5 py-1 text-[11px] text-gold">Sample</span>}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-12 items-center gap-x-6 gap-y-6 lg:mt-14">
              <div className="col-span-12 lg:col-span-8">
                <p className="t-label text-grey-500">{[c.industry, c.place].filter(Boolean).join(" · ")}</p>
                <RevealText as="h1" immediate delay={0.1} className="t-h1 balance mt-5">
                  {c.headline}
                </RevealText>
              </div>
              <PagesScene className="col-span-12 h-[220px] sm:h-[260px] lg:col-span-4 lg:h-[340px]" />
            </div>

            <dl className="mt-8 grid font-mono text-[14px] sm:grid-cols-2 lg:grid-cols-4">
              {([
                ["Client", c.client],
                ["Location", c.place],
                ["Built", services],
                ["Timeline", c.timeline],
              ].filter(([, v]) => v) as [string, string][]).map(([k, v]) => (
                <div key={k} className="flex gap-3 border-t border-ink/20 py-4 sm:pr-6">
                  <dt className="w-[6.5rem] shrink-0 uppercase tracking-[0.06em] text-grey-500">{k}</dt>
                  <dd className="font-sans text-[16px] font-semibold">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* cover */}
        <section aria-label="Project photo" className="bg-ink py-6 sm:py-10">
          <FadeUp className="container-pdn">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] sm:aspect-[16/10] lg:aspect-[21/9]">
              <div data-parallax className="absolute inset-0 overflow-hidden">
                <CoverArt c={c} size="lg" priority sizes="100vw" />
              </div>
            </div>
          </FadeUp>
        </section>

        {/* the brief: who they are and what the site had to do, on solid gold */}
        {c.brief && (
          <section className="section-pad bg-gold text-ink">
            <div className="container-pdn grid grid-cols-12 gap-x-6 gap-y-8">
              <div className="col-span-12 lg:col-span-3">
                <Label tone="gold">{nBrief} · The brief</Label>
              </div>
              <div className="col-span-12 lg:col-span-9">
                <p data-read className="t-h2 balance">{c.brief}</p>
              </div>
            </div>
          </section>
        )}

        {/* the problem, in the owner's words (only once we have them) */}
        {c.problem && (
          <section className="section-pad bg-paper text-ink">
            <div className="container-pdn">
              <Label>{nProblem} · What was going wrong</Label>
              <FadeUp>
                <blockquote className="t-display mt-10 balance max-w-[20ch]">“{c.problem}”</blockquote>
                <p className="t-label mt-8 text-grey-500">The owner, before we started</p>
              </FadeUp>
            </div>
          </section>
        )}

        {/* our approach: the one big idea, then the site itself */}
        {nApproach && (
          <section className="on-ink section-pad bg-ink text-paper">
            <div className="container-pdn">
              <div className="grid grid-cols-12 gap-x-6 gap-y-8">
                <div className="col-span-12 lg:col-span-3">
                  <Label tone="ink">{nApproach} · Our approach</Label>
                </div>
                {c.approach && (
                  <div className="col-span-12 lg:col-span-9">
                    <p data-read className="t-h2 balance">{c.approach}</p>
                  </div>
                )}
              </div>

              {c.screens && (
                <FadeUp className="relative mt-16 pb-10 lg:mt-24">
                  <div className="overflow-hidden rounded-[18px] bg-[#1c1c1f] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)] sm:mr-[16%]">
                    <div className="flex items-center gap-2 px-4 py-3" aria-hidden>
                      <span className="h-2.5 w-2.5 rounded-full bg-paper/25" />
                      <span className="h-2.5 w-2.5 rounded-full bg-paper/25" />
                      <span className="h-2.5 w-2.5 rounded-full bg-paper/25" />
                      {c.liveUrl && <span className="ml-3 truncate font-mono text-[12px] text-paper/50">{host(c.liveUrl)}</span>}
                    </div>
                    <Image src={c.screens.desktop} alt={`The first screen of ${c.client}’s website on a computer`} width={1280} height={800} sizes="(min-width:1024px) 70vw, 100vw" className="block h-auto w-full" />
                  </div>
                  <div data-drift="36" className="absolute bottom-0 right-0 hidden w-[22%] overflow-hidden rounded-[28px] border-[6px] border-[#2a2a2d] bg-black shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9)] sm:block">
                    <Image src={c.screens.mobile} alt={`The first screen of ${c.client}’s website on a phone`} width={560} height={1212} sizes="22vw" className="block aspect-[9/19] h-auto w-full object-cover object-top" />
                  </div>
                </FadeUp>
              )}
            </div>
          </section>
        )}

        {/* the journey: page by page, what each part has to do and how we built it to do that */}
        {c.journey?.length ? (
          <section className="section-pad bg-paper text-ink">
            <div className="container-pdn">
              <div className="grid grid-cols-12 gap-x-6 gap-y-6">
                <div className="col-span-12 lg:col-span-3">
                  <Label>{nJourney} · The journey</Label>
                </div>
                <p className="t-h1 balance col-span-12 lg:col-span-9">Walk through it the way a visitor does.</p>
              </div>

              <JourneyMap stops={c.journey.map((t, n) => ({ id: `stop-${n + 1}`, where: t.where }))} />

              <ol className="mt-6 lg:mt-10">
                {c.journey.map((t, n) => (
                  <li key={t.title} id={`stop-${n + 1}`} className="scroll-mt-40 grid grid-cols-12 items-center gap-x-6 gap-y-8 border-t border-ink/15 py-12 lg:gap-x-12 lg:py-20">
                    <FadeUp className={`col-span-12 ${t.shot ? `lg:col-span-5 ${n % 2 ? "lg:order-2" : ""}` : "lg:col-span-9 lg:col-start-4"}`}>
                      <p className="flex items-baseline gap-4">
                        <span className="font-[family-name:var(--font-display)] text-[clamp(2.5rem,2rem+2vw,4rem)] font-semibold leading-none tracking-[-0.05em] text-ink">{String(n + 1).padStart(2, "0")}</span>
                        <span className="t-label text-grey-500">{t.where}</span>
                      </p>
                      <h3 className="t-h2 mt-5 balance">{t.title}</h3>
                      <div className="mt-6 rounded-[16px] bg-ink p-5 text-paper sm:p-6">
                        <p className="t-label text-gold">The goal</p>
                        <p className="mt-2 text-[17px] font-semibold leading-snug pretty">{t.goal}</p>
                      </div>
                      <p className="t-label mt-7 text-grey-500">How we built it</p>
                      <p className="t-body-lg mt-2 max-w-[52ch] text-ink/85 pretty">{t.how}</p>
                    </FadeUp>
                    {t.shot && (
                      <div className={`col-span-12 lg:col-span-7 ${n % 2 ? "lg:order-1" : ""}`}>
                        <div data-load className="relative overflow-hidden rounded-[16px] bg-ink shadow-[0_30px_60px_-30px_rgba(15,15,16,0.55)]">
                          <span data-load-bar aria-hidden className="absolute inset-x-0 top-0 z-10 h-[3px] origin-left bg-gold opacity-0" />
                          <div data-load-img className="overflow-hidden">
                            <Image src={t.shot} alt={t.alt ?? t.title} width={1280} height={800} sizes="(min-width:1024px) 58vw, 100vw" className="block h-auto w-full" />
                          </div>
                        </div>
                      </div>
                    )}
                  </li>
                ))}
              </ol>
              <p className="font-mono text-[12px] text-grey-500">Screenshots of the live site, December 2026.</p>
            </div>
          </section>
        ) : null}

        {/* their look: colours and type, read from the live site */}
        {c.design && (
          <section className="on-ink section-pad bg-ink text-paper">
            <div className="container-pdn grid grid-cols-12 gap-x-6 gap-y-12">
              <div className="col-span-12 lg:col-span-3">
                <Label tone="ink">{nDesign} · The look</Label>
              </div>
              <div className="col-span-12 lg:col-span-9">
                <p className="t-h1 balance">Their colours, their type, and why.</p>
                <div data-deal className="mt-12 grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-7">
                  {c.design.colors.map((col) => (
                    <div key={col.hex}>
                      <div className="aspect-square rounded-[12px] ring-1 ring-inset ring-paper/15" style={{ background: col.hex }} />
                      <p className="mt-2 text-[14px] font-semibold">{col.name}</p>
                      <p className="font-mono text-[12px] text-paper/55">{col.hex}</p>
                    </div>
                  ))}
                </div>
                <dl className="mt-12">
                  {c.design.fonts.map((ft) => (
                    <div key={ft.name} className="grid gap-2 border-t border-paper/15 py-5 sm:grid-cols-[1fr_1.4fr]">
                      <dt className="t-h3">{ft.name}</dt>
                      <dd className="text-paper/75 sm:self-center">{ft.use}</dd>
                    </div>
                  ))}
                </dl>
                <ul className="mt-10 grid gap-3 sm:grid-cols-3">
                  {c.design.notes.map((note) => (
                    <li key={note} className="rounded-[16px] bg-paper/[0.07] p-5 text-paper/90 pretty">{note}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        )}

        {/* results: the figures, huge (only real, measured ones) */}
        {hasResults && (
          <section className="section-pad bg-paper text-ink">
            <div className="container-pdn">
              <Label>{nResults} · What changed</Label>
              <FadeUp stagger={0.1} className="mt-12 grid gap-y-12 sm:grid-cols-2 lg:mt-16">
                {(c.results ?? []).map((r, n) => (
                  <div key={n} className={`border-t border-ink/20 pt-8 ${n % 2 ? "sm:border-l sm:pl-10" : "sm:pr-10"}`}>
                    <p className="font-[family-name:var(--font-display)] text-[clamp(4rem,2.5rem+6vw,9rem)] font-semibold leading-[0.85] tracking-[-0.06em]">{r.figure}</p>
                    <p className="t-body-lg mt-5 max-w-[30ch] text-ink/85 pretty">{r.label}</p>
                  </div>
                ))}
              </FadeUp>
              {c.quote && (
                <figure className="mt-20 grid gap-8 border-t border-ink/20 pt-12 lg:grid-cols-12">
                  <blockquote className="t-h1 balance lg:col-span-9">“{c.quote.text}”</blockquote>
                  <figcaption className="text-grey-500 lg:col-span-3 lg:self-end">
                    <span className="block font-bold text-ink">{c.quote.name}</span>
                    {c.quote.role}
                  </figcaption>
                </figure>
              )}
              {c.videoUrl && <video src={c.videoUrl} controls playsInline className="mt-16 aspect-video w-full rounded-[24px] bg-black" />}
              {c.before && c.after && (
                <div className="mt-16">
                  <BeforeAfter before={c.before} after={c.after} alt={`${c.client}'s website`} onLight />
                  <p className="mt-4 text-sm text-grey-500">Drag to compare before and after.</p>
                </div>
              )}
            </div>
          </section>
        )}

        {/* see it live: one solid gold band */}
        {c.liveUrl && (
          <a href={c.liveUrl} target="_blank" rel="noopener noreferrer" className="group block bg-gold text-ink">
            <div className="container-pdn flex flex-col gap-6 py-16 sm:flex-row sm:items-end sm:justify-between lg:py-24">
              <div>
                <p className="t-label">See it for yourself</p>
                <p className="mt-4 font-[family-name:var(--font-display)] text-[clamp(2.2rem,1.4rem+4vw,6rem)] font-semibold leading-[0.95] tracking-[-0.05em] break-all">{host(c.liveUrl)}</p>
              </div>
              <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-ink text-[24px] text-gold transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 lg:h-20 lg:w-20" aria-hidden>↗</span>
            </div>
          </a>
        )}

        {/* next case */}
        <section className="bg-paper">
          <Link href={`/work/${next.slug}`} data-cursor="View" className="group block">
            <div className="container-pdn grid items-center gap-8 py-16 md:grid-cols-[1fr_auto] lg:py-24">
              <div>
                <p className="font-mono text-[13px] uppercase tracking-[0.08em] text-grey-500">
                  Next case · {next.client}
                  {next.placeholder && " · Sample"}
                </p>
                <p className="t-h1 balance mt-5 max-w-[22ch] transition-colors group-hover:text-ink/70">{next.headline}</p>
              </div>
              <div className="relative h-40 w-full overflow-hidden rounded-[20px] md:h-48 md:w-72">
                <CoverArt c={next} size="md" sizes="(min-width:768px) 18rem, 100vw" photoClassName="transition-transform duration-[900ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.06]" />
                <span className="absolute bottom-3 right-3 flex h-12 w-12 items-center justify-center rounded-full bg-gold text-[20px] text-ink transition-transform duration-300 group-hover:translate-x-1" aria-hidden>→</span>
              </div>
            </div>
          </Link>
        </section>

        <ClosingCTA
          tone="ink"
          label="Your turn"
          title={hasResults ? <>Want results <em>like these?</em></> : onlyAssistant ? <>Want an assistant <em>like this one?</em></> : site ? <>Want a website <em>built this carefully?</em></> : <>Want something <em>like this?</em></>}
          href={onlyAssistant ? "/contact?for=assistant" : "/contact?for=website"}
          cta="Book a free call"
        />
      </main>
      <Footer showCta={false} />
      <Dock />
    </>
  );
}
