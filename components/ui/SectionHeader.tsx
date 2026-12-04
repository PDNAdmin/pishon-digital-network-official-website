import type { ReactNode } from "react";
import { RevealText, FadeUp } from "@/components/motion/Reveal";

type Props = {
  index?: string;
  label: string;
  title: ReactNode;
  aside?: ReactNode;
  dark?: boolean;
  /** on a gold / peri / green ground: label and support text in full ink for contrast */
  onColor?: boolean;
  id?: string;
  /** split: headline left, support right. stacked: very large full-width headline, support below. */
  layout?: "split" | "stacked";
};

/**
 * v2 section header (inner pages): "01 · Label" in mono with an accent dot, a big display headline
 * (wrap a phrase in <em> to set it in gold on dark / highlighter on light), support text aside.
 */
export default function SectionHeader({ index, label, title, aside, dark, onColor, id, layout = "split" }: Props) {
  const muted = dark ? "text-grey-300" : onColor ? "text-ink" : "text-grey-500";
  const support = dark ? "text-grey-300" : onColor ? "text-ink" : "text-grey-700";
  const em = dark ? "[&_em]:not-italic [&_em]:text-gold" : "[&_em]:not-italic [&_em]:bg-[linear-gradient(transparent_62%,var(--color-gold)_62%,var(--color-gold)_92%,transparent_92%)] [&_em]:[box-decoration-break:clone]";
  return (
    <header className={dark ? "text-paper" : "text-ink"}>
      <p className={`t-label mb-6 flex items-center gap-2.5 lg:mb-8 ${muted}`}>
        <span className={`h-2 w-2 rounded-full ${dark ? "bg-gold" : "bg-ink"}`} aria-hidden />
        {index && <span>{index} ·</span>}
        {label}
      </p>
      {layout === "stacked" ? (
        <div className="grid grid-cols-12 gap-x-6 gap-y-10">
          <RevealText as="h2" id={id} className={`t-display balance col-span-12 max-w-[16ch] ${em}`}>
            {title}
          </RevealText>
          {aside && (
            <FadeUp className={`col-span-12 t-body-lg pretty md:col-span-6 md:col-start-7 lg:col-span-4 lg:col-start-9 ${support}`}>
              {aside}
            </FadeUp>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-12 items-end gap-x-6 gap-y-6">
          <RevealText as="h2" id={id} className={`t-h1 balance col-span-12 lg:col-span-7 ${em}`}>
            {title}
          </RevealText>
          {aside && (
            <FadeUp className={`col-span-12 lg:col-span-4 lg:col-start-9 t-body-lg pretty ${support}`}>
              {aside}
            </FadeUp>
          )}
        </div>
      )}
    </header>
  );
}
