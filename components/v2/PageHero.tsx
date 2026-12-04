import type { ReactNode } from "react";
import Button from "@/components/ui/Button";
import { FadeUp, RevealText } from "@/components/motion/Reveal";

/**
 * v2 inner-page hero (onyx, like the homepage hero): label pill with an accent dot, a big
 * display headline (wrap a phrase in <em> to set it in gold), support text, up to two actions,
 * and the page's own visual underneath (`children`), which rises in after the words.
 */
export default function PageHero({
  label,
  dot = "bg-gold",
  title,
  sub,
  primary,
  secondary,
  children,
  id,
}: {
  label: string;
  dot?: string;
  title: ReactNode;
  sub?: ReactNode;
  primary?: { href: string; label: string };
  secondary?: { href: string; label: string };
  children?: ReactNode;
  id?: string;
}) {
  return (
    <section aria-labelledby={id} className="on-ink relative overflow-hidden bg-ink pb-20 pt-[120px] text-paper lg:pb-28 lg:pt-[152px]">
      <div className="container-pdn relative">
        <FadeUp>
          <p className="inline-flex items-center gap-2 rounded-full border border-paper/25 px-3 py-1.5 font-mono text-[12px] uppercase tracking-[0.06em] text-paper">
            <span className={`h-2 w-2 rounded-full ${dot}`} aria-hidden />
            {label}
          </p>
        </FadeUp>
        <div className="mt-7 grid grid-cols-12 items-end gap-x-6 gap-y-8 lg:mt-9">
          <RevealText
            as="h1"
            id={id}
            immediate
            delay={0.1}
            className="t-hero balance col-span-12 max-w-[18ch] lg:col-span-8 [&_em]:not-italic [&_em]:text-gold"
          >
            {title}
          </RevealText>
          <FadeUp className="col-span-12 lg:col-span-4" delay={0.35}>
            {sub && <p className="t-body-lg max-w-[40ch] text-grey-300 pretty">{sub}</p>}
            {(primary || secondary) && (
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                {primary && <Button href={primary.href}>{primary.label}</Button>}
                {secondary && (
                  <a href={secondary.href} className="group inline-flex items-center gap-2 font-medium text-paper">
                    {secondary.label}
                    <span className="inline-block transition-transform duration-300 group-hover:translate-y-1" aria-hidden>↓</span>
                  </a>
                )}
              </div>
            )}
          </FadeUp>
        </div>
        {children && (
          <FadeUp delay={0.45} className="mt-14 lg:mt-20">
            {children}
          </FadeUp>
        )}
      </div>
    </section>
  );
}
