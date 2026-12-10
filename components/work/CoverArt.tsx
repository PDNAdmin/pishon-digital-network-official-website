/**
 * A project cover: an industry / feeling photo with the client's logo laid over it in white.
 * Without a photo yet, a dark branded backdrop stands in. Fills its (positioned) parent.
 *
 * size: "lg" for full-width heroes, "md" for cards, "sm" for thumbnails (mark only).
 */
import Image from "next/image";
import { Bricolage_Grotesque } from "next/font/google";
import type { CaseStudy } from "@/lib/work";

const bricolage = Bricolage_Grotesque({ subsets: ["latin"], weight: ["700"], display: "swap" });

type Size = "sm" | "md" | "lg";
const SCALE: Record<Size, { mark: number; word: string; sub: string; gap: string }> = {
  sm: { mark: 34, word: "text-[13px]", sub: "hidden", gap: "gap-1.5" },
  md: { mark: 36, word: "text-[clamp(1rem,0.85rem+0.5vw,1.3rem)]", sub: "text-[8px]", gap: "gap-2.5" },
  lg: { mark: 64, word: "text-[clamp(1.3rem,0.9rem+1.6vw,2.4rem)]", sub: "text-[10px] sm:text-[11px]", gap: "gap-3 sm:gap-4" },
};

/** The little tilted "P" from the Precious birthday page, drawn in white. */
function PreciousMark({ size }: { size: number }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden>
      <rect x="6" y="6" width="52" height="52" rx="10" fill="none" stroke="#fff" strokeWidth="4" transform="rotate(-8 32 32)" />
      <text x="32" y="45" fontFamily="Arial Black, Arial, sans-serif" fontSize="34" fontWeight="900" textAnchor="middle" fill="#fff">P</text>
    </svg>
  );
}

export default function CoverArt({
  c,
  size = "md",
  sizes = "100vw",
  priority = false,
  photoClassName = "",
}: {
  c: CaseStudy;
  size?: Size;
  sizes?: string;
  priority?: boolean;
  photoClassName?: string;
}) {
  const s = SCALE[size];
  const { logo } = c;
  const corner = size !== "sm" && !!c.cover;
  const mark = logo.mark ? Math.min(s.mark, logo.markMax ?? s.mark) : 0;
  const wordFont =
    logo.style === "bricolage"
      ? `${bricolage.className} tracking-[-0.02em]`
      : logo.style === "tracked"
        ? "font-sans font-semibold uppercase tracking-[0.32em]"
        : "font-[family-name:var(--font-display)] font-semibold tracking-[-0.03em]";

  return (
    <div className="absolute inset-0 overflow-hidden bg-ink">
      {c.cover ? (
        <Image src={c.cover} alt={c.coverAlt} fill priority={priority} sizes={sizes} className={`object-cover ${photoClassName}`} style={{ objectPosition: c.coverPosition }} />
      ) : (
        // no photo yet: dark backdrop with a soft gold light
        <div className={`absolute inset-0 ${photoClassName}`} style={{ background: "radial-gradient(120% 90% at 85% 10%, rgba(240,194,46,0.28), rgba(240,194,46,0) 55%), radial-gradient(90% 80% at 0% 100%, rgba(255,255,255,0.07), rgba(255,255,255,0) 60%), #0f0f10" }} />
      )}
      {/* keep the white logo readable on any photo: thumbnails get an even veil (logo centred),
          bigger covers a fade from the bottom-left corner, where the logo signs the photo */}
      {corner ? (
        <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(15,15,16,0.82),rgba(15,15,16,0.25)_45%,rgba(15,15,16,0)_70%),linear-gradient(to_right,rgba(15,15,16,0.35),rgba(15,15,16,0)_55%)]" aria-hidden />
      ) : (
        <div className="absolute inset-0 bg-[radial-gradient(closest-side,rgba(15,15,16,0.6),rgba(15,15,16,0.3))]" aria-hidden />
      )}

      <div
        role="img"
        aria-label={`${c.client} logo`}
        className={`absolute flex text-paper drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)] ${s.gap} ${
          corner
            ? `bottom-0 left-0 flex-row items-center text-left ${size === "lg" ? "p-5 sm:p-8 lg:p-10" : "p-4"}`
            : "inset-0 flex-col items-center justify-center px-4 text-center"
        }`}
      >
        {logo.mark === "precious" ? (
          <PreciousMark size={mark} />
        ) : logo.mark ? (
          // any-colour logo turned white
          <Image src={logo.mark} alt="" width={Math.round(mark * (logo.aspect ?? 1))} height={mark} className="h-auto w-auto object-contain [filter:brightness(0)_invert(1)]" style={{ maxWidth: Math.round(mark * (logo.aspect ?? 1)), maxHeight: mark, width: "100%" }} />
        ) : null}
        {logo.word && (size !== "sm" || !logo.mark) && (
          <span className={`flex flex-col leading-none ${corner ? "items-start" : "items-center"}`}>
            <span className={`${wordFont} ${s.word} whitespace-nowrap leading-none`}>{logo.word}</span>
            {logo.sub && <span className={`mt-2 font-sans font-bold uppercase tracking-[0.28em] ${s.sub}`}>{logo.sub}</span>}
          </span>
        )}
      </div>
    </div>
  );
}
