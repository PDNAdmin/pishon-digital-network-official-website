"use client";
/**
 * Two coded websites for the homepage before/after: the same (made-up) Lagos sneaker store,
 * "Stride Lagos". BEFORE: a dated, cluttered site. AFTER: a modern, interactive store
 * (colourways, category tabs, add to bag with a live bag count and toast).
 * Both size themselves with container query units (cqw), so they scale to any frame width.
 * The AFTER site is responsive like a real one: in a narrow frame (phones) it switches to a
 * mobile store layout. The BEFORE site is not, on purpose: on a phone it's a shrunken desktop page.
 * Fictional brand and products. No real brand names, logos or marks.
 */
import { useEffect, useRef, useState } from "react";

type Colors = { upper: string; accent: string; sole: string; bg: string; name: string; filter?: string };

/**
 * One product photo (public/images/stride/volt-2.webp: black upper, gold accents). The other
 * colourways recolour only the accents: hue-rotate leaves the black upper and white sole alone.
 */
const COLORWAYS: Colors[] = [
  { name: "Volt Gold", upper: "#0f0f10", accent: "#f0c22e", sole: "#ffffff", bg: "#f0c22e", filter: "none" },
  { name: "Coral Rush", upper: "#0f0f10", accent: "#ff6a3d", sole: "#ffffff", bg: "#ff6a3d", filter: "hue-rotate(-30deg) saturate(1.25)" },
  { name: "Lagoon", upper: "#0f0f10", accent: "#6f8bff", sole: "#ffffff", bg: "#6f8bff", filter: "hue-rotate(185deg) saturate(1.1)" },
  { name: "Mint Run", upper: "#0f0f10", accent: "#2ee88a", sole: "#ffffff", bg: "#2ee88a", filter: "hue-rotate(105deg) saturate(1.2)" },
];

/** The product photo in a colourway. */
function Shoe({ c, thumb, className = "" }: { c: Colors; thumb?: boolean; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={thumb ? "/images/stride/volt-2-thumb.webp" : "/images/stride/volt-2.webp"}
      alt={thumb ? "" : `Stride Volt 2 sneaker in ${c.name}`}
      width={thumb ? 320 : 1400}
      height={thumb ? 151 : 658}
      draggable={false}
      loading="lazy"
      decoding="async"
      className={className}
      style={{ filter: c.filter }}
    />
  );
}

/** Original flat sneaker illustration, side profile. */
export function Sneaker({ c, className = "" }: { c: Colors; className?: string }) {
  const ink = "#0f0f10";
  return (
    <svg viewBox="0 0 320 160" className={className} aria-hidden>
      <path d="M18 118c0-10 8-14 22-14h252c12 0 18 8 14 20-4 12-16 16-30 16H40c-14 0-22-8-22-22z" fill={c.sole} stroke={ink} strokeWidth="5" strokeLinejoin="round" />
      <path d="M26 124h276" stroke={c.accent} strokeWidth="5" strokeLinecap="round" />
      <path d="M30 104c0-24 14-42 40-46 26-4 42-18 54-32 6-6 16-8 22-2l22 24c22 10 62 18 94 26 28 6 42 18 38 30z" fill={c.upper} stroke={ink} strokeWidth="5" strokeLinejoin="round" />
      <path d="M232 70c30 4 58 12 68 34h-52c-2-16-8-26-16-34z" fill={c.accent} stroke={ink} strokeWidth="5" strokeLinejoin="round" />
      <path d="M30 104c0-18 6-32 18-38l12 38z" fill={c.accent} stroke={ink} strokeWidth="5" strokeLinejoin="round" />
      <path d="M86 94c34-26 74 4 116-22" fill="none" stroke={c.accent} strokeWidth="10" strokeLinecap="round" />
      <path d="M86 94c34-26 74 4 116-22" fill="none" stroke={ink} strokeWidth="3" strokeLinecap="round" opacity=".35" />
      <path d="M150 40l10 12M162 46l10 10M174 52l10 10" stroke={c.upper === "#ffffff" ? ink : "#ffffff"} strokeWidth="4" strokeLinecap="round" />
      <path d="M70 58c20 6 40-4 54-18" fill="none" stroke={ink} strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

const CATS = {
  Men: [
    { name: "Stride Volt 2", price: 85000, c: 0 },
    { name: "Stride Court Lo", price: 62000, c: 1 },
    { name: "Stride Trail X", price: 74000, c: 2 },
  ],
  Women: [
    { name: "Stride Aura", price: 79000, c: 3 },
    { name: "Stride Volt 2", price: 85000, c: 1 },
    { name: "Stride Glide", price: 68000, c: 2 },
  ],
  Kids: [
    { name: "Stride Mini Volt", price: 38000, c: 0 },
    { name: "Stride Mini Court", price: 32000, c: 3 },
    { name: "Stride Bounce", price: 29000, c: 1 },
  ],
} as const;
type Cat = keyof typeof CATS;

const naira = (n: number) => `₦${n.toLocaleString("en-NG")}`;

export function SneakerAfter() {
  const [cw, setCw] = useState(0);
  const [cat, setCat] = useState<Cat>("Men");
  const [bag, setBag] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const [narrow, setNarrow] = useState(false);
  const rootEl = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // observe the stable parent frame: this component swaps its own root between layouts
    const el = rootEl.current?.parentElement ?? rootEl.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setNarrow(e.contentRect.width < 640));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const add = (name: string) => {
    setBag((b) => b + 1);
    setToast(name);
    window.setTimeout(() => setToast((t) => (t === name ? null : t)), 1600);
  };
  const c = COLORWAYS[cw];

  if (narrow) {
    return (
      <div ref={rootEl} className="absolute inset-0 flex flex-col overflow-hidden bg-[#fafaf7] font-[family-name:var(--font-display)] text-[#0f0f10]">
        <div className="flex items-center justify-between px-4 pb-2 pt-4">
          <span className="text-[22px] font-bold italic tracking-[-0.06em]">STRIDE<span className="text-[#c2410c]">.</span></span>
          <BagIcon bag={bag} className="h-10 w-10" badge="h-5 min-w-5 text-[11px] -right-1 -top-1" />
        </div>
        <div className="flex gap-5 border-b-2 border-[#0f0f10] px-4 pb-2 text-[14px] font-semibold">
          {(["Men", "Women", "Kids"] as Cat[]).map((k) => (
            <button key={k} type="button" onClick={() => setCat(k)} className={`border-b-2 pb-1 ${cat === k ? "border-[#0f0f10]" : "border-transparent opacity-60"}`}>
              {k}
            </button>
          ))}
          <span className="pb-1 text-[#c2410c]">Sale</span>
        </div>

        <div className="flex min-h-0 flex-1 flex-col px-4 pt-3">
          <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#0f0f10]/60">New · {c.name}</p>
          <p className="mt-1 text-[clamp(40px,14vw,56px)] font-semibold leading-[0.86] tracking-[-0.06em]">Run Lagos.</p>
          <div className="relative mx-auto flex min-h-0 w-full max-w-[300px] flex-1 items-center justify-center">
            <span key={`bg${cw}`} className="absolute aspect-square h-[86%] max-h-full animate-[pop_.45s_ease-out] rounded-full border-2 border-[#0f0f10]" style={{ background: c.bg }} />
            <Shoe key={`s${cw}`} c={c} className="relative w-[104%] max-w-none -rotate-[8deg] animate-[pop_.5s_ease-out] drop-shadow-[0_14px_12px_rgba(0,0,0,0.3)]" />
          </div>
          <div className="flex items-center justify-between gap-3 pb-3">
            <div className="flex items-center gap-2">
              {COLORWAYS.map((x, i) => (
                <button
                  key={x.name}
                  type="button"
                  aria-label={`Colourway ${x.name}`}
                  onClick={() => setCw(i)}
                  className={`h-8 w-8 rounded-full border-2 border-[#0f0f10] transition-transform ${i === cw ? "scale-110 ring-2 ring-[#0f0f10] ring-offset-2" : ""}`}
                  style={{ background: `linear-gradient(90deg, ${x.upper} 50%, ${x.accent} 50%)` }}
                />
              ))}
            </div>
            <span className="text-[15px] font-bold">{naira(85000)}</span>
          </div>
          <button type="button" onClick={() => add(`Volt 2 · ${c.name}`)} className="mb-3 h-12 w-full rounded-full bg-[#0f0f10] text-[15px] font-bold text-white transition-transform active:scale-95">
            Add to bag
          </button>
        </div>

        <div className="flex gap-2 overflow-x-auto border-t-2 border-[#0f0f10] bg-white px-4 py-3 [scrollbar-width:none]">
          {CATS[cat].map((p) => (
            <div key={`${cat}${p.name}`} className="flex w-[150px] shrink-0 items-center gap-2 rounded-[14px] border-2 border-[#0f0f10] p-1.5">
              <span className="flex h-10 w-12 shrink-0 items-center justify-center rounded-[10px]" style={{ background: COLORWAYS[p.c].bg }}>
                <Shoe thumb c={COLORWAYS[p.c]} className="w-[112%] max-w-none -rotate-6" />
              </span>
              <span className="min-w-0 flex-1 leading-tight">
                <span className="block truncate text-[12px] font-bold">{p.name}</span>
                <span className="text-[11px] text-[#0f0f10]/60">{naira(p.price)}</span>
              </span>
              <button type="button" onClick={() => add(p.name)} aria-label={`Add ${p.name}`} className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0f0f10] text-[14px] font-bold text-white active:scale-90">
                +
              </button>
            </div>
          ))}
        </div>

        {toast && (
          <div className="absolute inset-x-4 top-[64px] flex animate-[bubble_.35s_ease-out] items-center justify-center rounded-full border-2 border-[#0f0f10] bg-[#2ee88a] px-4 py-2 text-[13px] font-bold">
            ✓ Added: {toast}
          </div>
        )}
      </div>
    );
  }

  return (
    <div ref={rootEl} className="absolute inset-0 flex flex-col overflow-hidden bg-[#fafaf7] font-[family-name:var(--font-display)] text-[#0f0f10] [container-type:inline-size]">
      {/* nav */}
      <div className="flex items-center justify-between border-b-2 border-[#0f0f10] px-[3cqw] py-[1.6cqw]">
        <span className="text-[2.6cqw] font-bold italic tracking-[-0.06em]">STRIDE<span className="text-[#c2410c]">.</span></span>
        <div className="flex gap-[2.4cqw] text-[1.45cqw] font-semibold">
          {(["Men", "Women", "Kids"] as Cat[]).map((k) => (
            <button key={k} type="button" onClick={() => setCat(k)} className={`border-b-2 pb-[0.2cqw] ${cat === k ? "border-[#0f0f10]" : "border-transparent opacity-60 hover:opacity-100"}`}>
              {k}
            </button>
          ))}
          <span className="text-[#c2410c]">Sale</span>
        </div>
        <BagIcon bag={bag} className="h-[4cqw] w-[4cqw]" badge="h-[2.3cqw] min-w-[2.3cqw] text-[1.2cqw] -right-[0.8cqw] -top-[0.8cqw]" />
      </div>

      {/* hero */}
      <div className="grid flex-1 grid-cols-[1fr_1.1fr] items-center gap-[2cqw] pl-[7cqw] pr-[3cqw]">
        <div>
          <p className="text-[1.3cqw] font-bold uppercase tracking-[0.1em] text-[#0f0f10]/60">New · {c.name}</p>
          <p className="mt-[0.6cqw] text-[8.4cqw] font-semibold leading-[0.86] tracking-[-0.06em]">Run<br />Lagos.</p>
          <p className="mt-[1.2cqw] max-w-[30cqw] text-[1.5cqw] leading-snug text-[#0f0f10]/70">The Volt 2. Light, breathable, built for the heat. Free delivery in Lagos.</p>
          <div className="mt-[1.8cqw] flex items-center gap-[1.2cqw]">
            <button type="button" onClick={() => add(`Volt 2 · ${c.name}`)} className="rounded-full bg-[#0f0f10] px-[2.2cqw] py-[1.1cqw] text-[1.45cqw] font-bold text-white transition-transform active:scale-95">
              Add to bag · {naira(85000)}
            </button>
            <span className="text-[1.3cqw] font-semibold underline underline-offset-4">Size guide</span>
          </div>
          <div className="mt-[2cqw] flex items-center gap-[0.9cqw]">
            {COLORWAYS.map((x, i) => (
              <button
                key={x.name}
                type="button"
                aria-label={`Colourway ${x.name}`}
                onClick={() => setCw(i)}
                className={`h-[3.2cqw] w-[3.2cqw] rounded-full border-2 border-[#0f0f10] transition-transform ${i === cw ? "scale-110 ring-2 ring-[#0f0f10] ring-offset-2" : "hover:scale-110"}`}
                style={{ background: `linear-gradient(90deg, ${x.upper} 50%, ${x.accent} 50%)` }}
              />
            ))}
          </div>
        </div>
        <div className="relative flex aspect-square items-center justify-center">
          <span key={`bg${cw}`} className="absolute inset-[6%] animate-[pop_.45s_ease-out] rounded-full border-2 border-[#0f0f10]" style={{ background: c.bg }} />
          <span className="absolute left-[4%] top-[8%] rotate-[-8deg] rounded-full border-2 border-[#0f0f10] bg-white px-[1.2cqw] py-[0.5cqw] text-[1.2cqw] font-bold">New in</span>
          <Shoe key={`s${cw}`} c={c} className="relative w-[100%] max-w-none -rotate-[7deg] animate-[pop_.5s_ease-out] drop-shadow-[0_2.2cqw_1.6cqw_rgba(0,0,0,0.3)]" />
        </div>
      </div>

      {/* product row */}
      <div className="grid grid-cols-3 gap-[1.4cqw] border-t-2 border-[#0f0f10] bg-white px-[3cqw] py-[1.6cqw]">
        {CATS[cat].map((p) => (
          <div key={`${cat}${p.name}`} className="flex items-center gap-[1cqw] rounded-[1.4cqw] border-2 border-[#0f0f10] p-[0.8cqw]">
            <span className="flex h-[6cqw] w-[7cqw] shrink-0 items-center justify-center rounded-[1cqw]" style={{ background: COLORWAYS[p.c].bg }}>
              <Shoe thumb c={COLORWAYS[p.c]} className="w-[112%] max-w-none -rotate-6" />
            </span>
            <span className="min-w-0 flex-1 leading-tight">
              <span className="block truncate text-[1.3cqw] font-bold">{p.name}</span>
              <span className="text-[1.2cqw] text-[#0f0f10]/60">{naira(p.price)}</span>
            </span>
            <button type="button" onClick={() => add(p.name)} aria-label={`Add ${p.name}`} className="flex h-[3cqw] w-[3cqw] shrink-0 items-center justify-center rounded-full bg-[#0f0f10] text-[1.6cqw] font-bold text-white transition-transform active:scale-90">
              +
            </button>
          </div>
        ))}
      </div>

      {/* ticker */}
      <div className="flex overflow-hidden bg-[#0f0f10] py-[0.7cqw] text-[1.2cqw] font-bold uppercase tracking-[0.08em] text-white">
        <div className="flex shrink-0 animate-[marquee_18s_linear_infinite] gap-[3cqw] pr-[3cqw]">
          {Array.from({ length: 2 }).flatMap((_, k) =>
            ["Free delivery in Lagos over ₦100k", "Pay on delivery", "Easy 7-day returns", "New drops every Friday"].map((t) => (
              <span key={`${k}${t}`} className="whitespace-nowrap">{t} <span className="text-[#f0c22e]">●</span></span>
            )),
          )}
        </div>
      </div>

      {/* toast */}
      {toast && (
        <div className="absolute bottom-[7cqw] right-[3cqw] flex animate-[bubble_.35s_ease-out] items-center gap-[1cqw] rounded-full border-2 border-[#0f0f10] bg-[#2ee88a] px-[1.6cqw] py-[0.8cqw] text-[1.3cqw] font-bold">
          ✓ Added: {toast}
        </div>
      )}
    </div>
  );
}

function BagIcon({ bag, className, badge }: { bag: number; className: string; badge: string }) {
  return (
    <span className={`relative flex items-center justify-center rounded-full border-2 border-[#0f0f10] ${className}`} aria-label={`Bag, ${bag} item${bag === 1 ? "" : "s"}`}>
      <svg viewBox="0 0 24 24" className="h-[55%] w-[55%]" aria-hidden><path d="M6 8h12l-1 12H7zM9 8a3 3 0 0 1 6 0" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
      {bag > 0 && (
        <span key={bag} className={`absolute flex animate-[pop_.35s_ease-out] items-center justify-center rounded-full bg-[#ff6a3d] px-1 font-bold text-[#0f0f10] ${badge}`}>
          {bag}
        </span>
      )}
    </span>
  );
}

export function SneakerBefore() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#c0c0c0] font-serif text-black [container-type:inline-size]" style={{ fontFamily: "'Times New Roman', Times, serif" }}>
      <div className="border-b-4 border-double border-black bg-[#000080] px-[2cqw] py-[1.4cqw] text-center">
        <p className="text-[3.6cqw] font-bold text-[#ffff00] [text-shadow:2px_2px_0_#ff0000]">WELCOME TO STRIDE SNEAKERS LAGOS!!!</p>
        <p className="text-[1.4cqw] text-white">The No.1 Best Quality Sneakers Shop In Lagos Since 2009</p>
      </div>
      <div className="overflow-hidden whitespace-nowrap bg-[#ffff00] py-[0.4cqw] text-[1.5cqw] font-bold text-[#ff0000]">
        <span className="inline-block animate-[marquee_14s_linear_infinite]">*** NEW STOCK HAS ARRIVED *** CALL NOW FOR PRICE *** WE DELIVER NATIONWIDE *** NO REFUND AFTER PAYMENT *** NEW STOCK HAS ARRIVED ***</span>
      </div>
      <p className="py-[1cqw] text-center text-[1.6cqw] text-[#0000ee] underline">Home | Products | About Us | Gallery | Contact Us | Guestbook</p>
      <div className="mx-[2cqw] grid grid-cols-[1fr_2fr] gap-[1.6cqw]">
        <div className="border-2 border-black bg-white p-[1cqw] text-[1.4cqw]">
          <p className="bg-[#008000] px-[0.6cqw] font-bold text-white">CATEGORIES</p>
          <ul className="mt-[0.6cqw] list-disc space-y-[0.3cqw] pl-[2cqw] text-[#0000ee] underline">
            <li>Men Sneakers</li><li>Ladies Sneakers</li><li>Kids</li><li>Slippers</li><li>Socks</li>
          </ul>
          <p className="mt-[1.2cqw] text-center text-[1.2cqw]">Visitors: <span className="bg-black px-[0.4cqw] font-mono text-[#00ff00]">000214</span></p>
          <p className="mt-[1cqw] animate-pulse text-center text-[1.3cqw] font-bold text-[#ff0000]">UNDER CONSTRUCTION</p>
        </div>
        <div className="border-2 border-black bg-white p-[1.2cqw]">
          <p className="text-[2.2cqw] font-bold text-[#800000] underline">Our Products</p>
          <div className="mt-[1cqw] grid grid-cols-2 gap-[1cqw]">
            {["Sneakers (imported)", "Canvas Shoe", "Running Shoe", "Sneakers (grade A)"].map((t, i) => (
              <div key={t} className="border border-black p-[0.6cqw] text-center">
                <div className="flex h-[7cqw] items-center justify-center bg-[#e0e0e0] text-[1.1cqw] text-[#666]" style={{ filter: "blur(0.6px)" }}>
                  <Sneaker c={{ name: "", upper: "#8a8a8a", accent: "#5a5a5a", sole: "#dcdcdc", bg: "" }} className="w-[70%] opacity-70" />
                </div>
                <p className="mt-[0.4cqw] text-[1.3cqw] font-bold">{t}</p>
                <p className="text-[1.2cqw] text-[#ff0000]">{i % 2 ? "Call for price" : "N45,000 (negotiable)"}</p>
              </div>
            ))}
          </div>
          <p className="mt-[1.2cqw] text-center text-[1.5cqw] font-bold text-[#0000ee] underline">CLICK HERE TO CALL US!!!</p>
        </div>
      </div>
      <p className="mt-[1.4cqw] text-center text-[1.1cqw]">Best viewed in Internet Explorer 6 at 800x600 · © 2011</p>
    </div>
  );
}
