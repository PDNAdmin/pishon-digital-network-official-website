import type { Metadata } from "next";
import Link from "next/link";
import { LogoHorizontal } from "@/components/Logo";
import ProjectForm from "@/components/contact/ProjectForm";
import FormScene from "@/components/contact/FormScene";
import { INTERESTS, type Interest } from "@/lib/inquiry";
import { site } from "@/lib/site";

/**
 * /contact: the lead form page. Nothing else on it, on purpose (owner: "no distractions at all,
 * this is where we capture our lead"). Onyx like the hero, one 3D render (the hero's gold
 * bubble) for continuity, the form, and a WhatsApp fallback. No nav menu, no footer, no dock.
 * ?for=website|assistant|both|updates (from the site's CTAs) sets the headline and is sent
 * with the inquiry. The old long-form ad page lives at /free-plan.
 */
export const metadata: Metadata = {
  title: "Start your project",
  alternates: { canonical: "/contact" },
  description: "Tell us about your business and what you need: a website, an AI assistant, or both. Two minutes to fill in.",
};

const HEAD: Record<Interest, { label: string; h: string }> = {
  website: { label: "Start your website", h: "Let's talk about your website." },
  assistant: { label: "Start your AI assistant", h: "Let's set up your AI assistant." },
  both: { label: "Start your project", h: "Tell us about your business." },
  updates: { label: "Start your project", h: "Tell us about your business." },
};

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ for?: string }> }) {
  const sp = await searchParams;
  const interest: Interest = (INTERESTS as readonly string[]).includes(sp.for ?? "") ? (sp.for as Interest) : "both";
  const head = HEAD[interest];

  return (
    <main className="on-ink relative min-h-[100svh] bg-ink text-paper">
      {/* header: logo only, plus a quiet way back */}
      <header className="container-pdn flex h-[72px] items-center justify-between lg:h-[84px]">
        <Link href="/" aria-label="PDN home">
          <LogoHorizontal className="h-8 w-auto lg:h-9" />
        </Link>
        <Link href="/" className="-my-3 flex items-center gap-2 py-3 text-[14px] font-medium text-grey-300 transition-colors hover:text-paper">
          <span aria-hidden>←</span> Back to site
        </Link>
      </header>

      <div className="container-pdn grid gap-10 pb-20 pt-6 lg:grid-cols-12 lg:gap-8 lg:pb-28 lg:pt-10">
        {/* left: what this is (sticky on desktop) */}
        <div className="relative lg:col-span-5">
          <div className="lg:sticky lg:top-10">
            <p className="t-label text-grey-300">{head.label}</p>
            <h1 className="mt-4 max-w-[13ch] pr-36 font-[family-name:var(--font-display)] text-[clamp(2.4rem,1.3rem+3.6vw,4.6rem)] font-semibold leading-[0.96] tracking-[-0.045em] sm:pr-52 lg:pr-0">
              {head.h}
            </h1>
            <p className="mt-5 max-w-[34ch] text-[17px] text-grey-300 pretty">
              Two minutes to fill in. A real person at PDN reads every one.
            </p>

            {/* one render: tucked top-right on phones, under the words on desktop */}
            <FormScene className="pointer-events-none absolute -right-2 -top-4 h-28 w-40 sm:h-36 sm:w-52 lg:static lg:mt-6 lg:h-[min(38vh,340px)] lg:w-full lg:max-w-[460px]" />

            <p className="mt-8 text-[15px] text-grey-300 lg:mt-4">
              Prefer to chat?{" "}
              <a href={site.whatsappHref} className="font-bold text-paper underline decoration-gold decoration-2 underline-offset-[5px] hover:text-gold">
                WhatsApp {site.whatsappDisplay}
              </a>
            </p>
          </div>
        </div>

        {/* right: the form */}
        <div className="lg:col-span-7">
          <ProjectForm interest={interest} />
        </div>
      </div>
    </main>
  );
}
