"use client";
/**
 * Page change: "the agents build the next screen".
 *
 * 1. A gold panel rises with a curved (wave) leading edge — the Crency scene change.
 * 2. Four agent cursors (PDN, Reply, Booking, Follow-up) each drag out a finished block of the
 *    next page (nav, title, intro line, cards). Content is already rendered inside each block;
 *    the drag reveals it, so nothing ever looks half made.
 * 3. Meanwhile the real route loads. We only reveal once it has rendered: pathname changed,
 *    two frames painted, fonts ready, on-screen images decoded (capped so it never hangs).
 * 4. The cursors grab the bottom edge and pull the panel up and away; its trailing edge sags.
 *
 * Sits under the dock (z-60) so the PDN mark stays on screen. Skipped for reduced motion,
 * modifier-clicks, new tabs, downloads, hash links, external links and back/forward.
 */
import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { gsap, registerGsap, prefersReducedMotion, ScrollTrigger } from "./gsap";

declare global {
  interface Window { __pdnTransition?: boolean }
}
export const TRANSITION_END = "pdn:transition-end";

type AgentId = "pdn" | "reply" | "booking" | "followup";
const AGENTS: { id: AgentId; name: string; fill: string; pill: string; text: string }[] = [
  { id: "pdn", name: "PDN", fill: "var(--color-ink)", pill: "bg-ink", text: "text-gold" },
  { id: "reply", name: "Reply agent", fill: "var(--color-coral)", pill: "bg-coral", text: "text-ink" },
  { id: "booking", name: "Booking agent", fill: "var(--color-green)", pill: "bg-green", text: "text-ink" },
  { id: "followup", name: "Follow-up agent", fill: "var(--color-peri)", pill: "bg-peri", text: "text-ink" },
];

type BlockId = "nav" | "title" | "intro" | "card1" | "card2" | "card3";
type Rect = { x: number; y: number; w: number; h: number };
/** Layout of the sketched "next screen", as fractions of the viewport, and who draws what. */
const LAYOUT: Record<"wide" | "narrow", { id: BlockId; by: AgentId; r: Rect }[]> = {
  wide: [
    { id: "nav", by: "pdn", r: { x: 0.04, y: 0.05, w: 0.92, h: 0.075 } },
    { id: "title", by: "reply", r: { x: 0.04, y: 0.19, w: 0.7, h: 0.2 } },
    { id: "intro", by: "followup", r: { x: 0.04, y: 0.42, w: 0.48, h: 0.07 } },
    { id: "card1", by: "booking", r: { x: 0.04, y: 0.55, w: 0.29, h: 0.27 } },
    { id: "card2", by: "followup", r: { x: 0.355, y: 0.55, w: 0.29, h: 0.27 } },
    { id: "card3", by: "pdn", r: { x: 0.67, y: 0.55, w: 0.29, h: 0.27 } },
  ],
  narrow: [
    { id: "nav", by: "pdn", r: { x: 0.05, y: 0.04, w: 0.9, h: 0.06 } },
    { id: "title", by: "reply", r: { x: 0.05, y: 0.15, w: 0.9, h: 0.15 } },
    { id: "intro", by: "followup", r: { x: 0.05, y: 0.33, w: 0.9, h: 0.06 } },
    { id: "card1", by: "booking", r: { x: 0.05, y: 0.43, w: 0.9, h: 0.165 } },
    { id: "card2", by: "followup", r: { x: 0.05, y: 0.62, w: 0.9, h: 0.165 } },
  ],
};

const PAGES: Record<string, [string, string]> = {
  "/": ["Home", "Websites and AI agents for busy businesses."],
  "/websites": ["Websites", "Websites that bring in customers."],
  "/ai-assistants": ["AI assistants", "They reply, book and follow up for you."],
  "/work": ["Our work", "Websites and assistants we've built."],
  "/about": ["About PDN", "Who we are and how we work."],
  "/contact": ["Book a call", "Tell us about your business."],
};
const pageFor = (path: string): [string, string] =>
  PAGES[path] ?? (path.startsWith("/work/") ? ["Case study", "How it came together."] : ["PDN", "Pishon Digital Network."]);

const WAVE_UP = "M0,10 Q50,-6 100,10 Z"; // leading edge bulges up while rising
const FLAT_TOP = "M0,10 Q50,10 100,10 Z";
const WAVE_SAG = "M0,0 Q50,16 100,0 Z"; // trailing edge sags while leaving
const FLAT_BOTTOM = "M0,0 Q50,0 100,0 Z";

const nextFrame = () => new Promise<void>((r) => requestAnimationFrame(() => r()));
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

/** Resolves once the new page has really painted: frames, fonts, visible images. */
async function settled() {
  await nextFrame();
  await nextFrame();
  const fonts = document.fonts?.ready ?? Promise.resolve();
  const imgs = Array.from(document.images).filter((img) => {
    const r = img.getBoundingClientRect();
    return r.bottom > 0 && r.top < window.innerHeight && r.width > 0;
  });
  const decoded = Promise.all(imgs.map((img) => (img.complete ? img.decode().catch(() => {}) : new Promise((r) => {
    img.addEventListener("load", r, { once: true });
    img.addEventListener("error", r, { once: true });
  }))));
  await Promise.race([Promise.all([fonts, decoded]), wait(2200)]);
  await nextFrame();
}

function Pointer({ fill }: { fill: string }) {
  return (
    <svg width="28" height="28" viewBox="0 0 22 22" className="-translate-x-[3px] -translate-y-[3px]">
      <path d="M3 2.5 L19 10 L11.4 12 L8.6 19.5 Z" fill={fill} stroke="var(--color-ink)" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

export default function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const overlay = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const arrived = useRef<{ target: string; resolve: () => void } | null>(null);

  // the route has committed
  useEffect(() => {
    const a = arrived.current;
    if (a && a.target === pathname) {
      arrived.current = null;
      a.resolve();
    }
  }, [pathname]);

  useEffect(() => {
    registerGsap();
    const root = overlay.current!;
    const q = <T extends Element = HTMLElement>(sel: string) => root.querySelector<T & Element>(sel)!;

    async function run(href: string, target: string) {
      busy.current = true;
      window.__pdnTransition = true;
      const W = window.innerWidth, H = window.innerHeight;
      const mode = W < 640 ? "narrow" : "wide";
      const blocks = LAYOUT[mode];
      const [title, intro] = pageFor(target);
      const waveH = Math.round(H * 0.12);

      const panel = q<HTMLDivElement>("[data-panel]");
      const topWave = q<SVGPathElement>("[data-wave-top] path");
      const bottomWave = q<SVGPathElement>("[data-wave-bottom] path");
      q("[data-title-text]").textContent = title;
      q("[data-intro-text]").textContent = intro;

      // place blocks for this viewport, clipped shut at their top-left corner
      root.querySelectorAll<HTMLElement>("[data-block]").forEach((el) => {
        const b = blocks.find((x) => x.id === el.dataset.block);
        if (!b) return gsap.set(el, { display: "none" });
        gsap.set(el, {
          display: "block", left: b.r.x * W, top: b.r.y * H, width: b.r.w * W, height: b.r.h * H,
          clipPath: "inset(0% 100% 100% 0%)",
        });
        gsap.set(el.querySelector("[data-sel]"), { opacity: 0 });
      });
      // fit the page title into its block
      const t = blocks.find((b) => b.id === "title")!.r;
      const titleSize = Math.min(t.h * H * 0.78, (t.w * W) / (title.length * 0.56));
      gsap.set(q("[data-title-text]"), { fontSize: titleSize });

      const entry: Record<AgentId, { x: number; y: number }> = {
        pdn: { x: -60, y: H * 0.1 },
        reply: { x: W + 40, y: H * 0.25 },
        booking: { x: W * 0.2, y: H + 60 },
        followup: { x: W + 40, y: H * 0.7 },
      };
      AGENTS.forEach((a) => gsap.set(`[data-agent='${a.id}']`, { x: entry[a.id].x, y: entry[a.id].y, autoAlpha: 1 }));

      gsap.set(root, { autoAlpha: 1 });
      gsap.set(panel, { y: H + waveH });
      topWave.setAttribute("d", WAVE_UP);
      bottomWave.setAttribute("d", FLAT_BOTTOM);

      // start loading the next page right away; it renders under the panel
      const ready = new Promise<void>((resolve) => {
        arrived.current = { target, resolve };
      });
      router.push(href, { scroll: false });

      // ---- cover + draw ----
      const tl = gsap.timeline();
      tl.to(panel, { y: 0, duration: 0.62, ease: "power3.inOut" })
        .to(topWave, { attr: { d: FLAT_TOP }, duration: 0.5, ease: "power2.out" }, 0.22);

      AGENTS.forEach((a, ai) => {
        const cur = `[data-agent='${a.id}']`;
        const press = `${cur} [data-press]`;
        const at = 0.32 + ai * 0.07;
        const sub = gsap.timeline();
        blocks.filter((b) => b.by === a.id).forEach((b) => {
          const el = root.querySelector(`[data-block='${b.id}']`)!;
          const sel = el.querySelector("[data-sel]");
          const x0 = b.r.x * W, y0 = b.r.y * H, x1 = x0 + b.r.w * W, y1 = y0 + b.r.h * H;
          sub.to(cur, { x: x0, y: y0, duration: 0.34, ease: "power3.inOut" })
            .to(press, { scale: 0.8, duration: 0.08 })
            .set(sel, { opacity: 1 })
            .to(el, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.5, ease: "power2.inOut" }, "+=0.02")
            .to(cur, { x: x1, y: y1, duration: 0.5, ease: "power2.inOut" }, "<")
            .to(press, { scale: 1, duration: 0.14, ease: "back.out(3)" })
            .to(sel, { opacity: 0, duration: 0.25 }, "<");
        });
        tl.add(sub, at);
      });

      // keep the drawing on screen for a beat even when the route is instant
      const covered = new Promise<void>((r) => tl.eventCallback("onComplete", () => r()));
      const routed = ready.then(async () => {
        window.__lenis?.scrollTo(0, { immediate: true, force: true });
        window.scrollTo(0, 0);
        await settled();
        ScrollTrigger.refresh();
      });
      await Promise.all([covered, Promise.race([routed, wait(6000)])]);
      arrived.current = null;

      // ---- reveal: the agents grab the bottom edge and pull it up ----
      const out = gsap.timeline();
      AGENTS.forEach((a, i) => {
        const gx = W * (0.14 + i * 0.24);
        out.to(`[data-agent='${a.id}']`, { x: gx, y: H - 6, duration: 0.34, ease: "power3.inOut" }, i * 0.04)
          .to(`[data-agent='${a.id}'] [data-press]`, { scale: 0.8, duration: 0.08 }, ">");
      });
      out.addLabel("lift")
        .to(panel, { y: -(H + waveH), duration: 0.78, ease: "power3.inOut" }, "lift")
        .fromTo(bottomWave, { attr: { d: FLAT_BOTTOM } }, { attr: { d: WAVE_SAG }, duration: 0.35, ease: "power2.in" }, "lift")
        .to(bottomWave, { attr: { d: FLAT_BOTTOM }, duration: 0.45, ease: "power2.out" }, "lift+=0.35");
      await new Promise<void>((r) => out.eventCallback("onComplete", () => r()));

      gsap.set(root, { autoAlpha: 0 });
      busy.current = false;
      window.__pdnTransition = false;
      window.dispatchEvent(new Event(TRANSITION_END));
    }

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || a.target && a.target !== "_self" || a.hasAttribute("download") || a.dataset.noTransition !== undefined) return;
      const raw = a.getAttribute("href")!;
      if (raw.startsWith("#") || raw.startsWith("mailto:") || raw.startsWith("tel:")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname.startsWith("/api")) return;
      if (url.pathname === location.pathname) return; // same page: let Next/Lenis handle hash or no-op
      if (prefersReducedMotion()) return;
      e.preventDefault();
      if (busy.current) return;
      run(url.pathname + url.search + url.hash, url.pathname).catch(() => {
        gsap.set(root, { autoAlpha: 0 });
        busy.current = false;
        window.__pdnTransition = false;
        window.dispatchEvent(new Event(TRANSITION_END));
      });
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router]);

  return (
    <div ref={overlay} className="pointer-events-auto invisible fixed inset-0 z-[58] overflow-hidden" aria-hidden>
      <div data-panel className="absolute inset-0 bg-gold text-ink will-change-transform">
        <svg data-wave-top viewBox="0 0 100 10" preserveAspectRatio="none" className="absolute bottom-full left-0 h-[12vh] w-full overflow-visible">
          <path d={FLAT_TOP} fill="var(--color-gold)" />
        </svg>
        <svg data-wave-bottom viewBox="0 0 100 10" preserveAspectRatio="none" className="absolute left-0 top-full h-[12vh] w-full overflow-visible">
          <path d={FLAT_BOTTOM} fill="var(--color-gold)" />
        </svg>

        {/* the next screen, built by the agents */}
        <Block id="nav">
          <div className="flex h-full items-center justify-between rounded-full bg-ink px-[3%] text-paper">
            <span className="flex items-center gap-3">
              <span className="h-3 w-3 rounded-full bg-gold" />
              <span className="text-[15px] font-bold tracking-tight">PDN</span>
            </span>
            <span className="hidden gap-6 text-[14px] font-medium text-grey-300 sm:flex">
              <span>Websites</span><span>AI assistants</span><span>Our work</span>
            </span>
            <span className="rounded-full bg-gold px-3 py-1.5 text-[13px] font-bold text-ink">Book a call</span>
          </div>
        </Block>
        <Block id="title">
          <span data-title-text className="block whitespace-nowrap font-[family-name:var(--font-display)] font-semibold leading-[1] tracking-[-0.05em]" />
        </Block>
        <Block id="intro">
          <span data-intro-text className="flex h-full items-center text-[clamp(1rem,0.8rem+0.9vw,1.6rem)] font-medium tracking-[-0.01em]" />
        </Block>
        <Card id="card1" accent="bg-coral" label="Replies in seconds" />
        <Card id="card2" accent="bg-green" label="Books the visit" />
        <Card id="card3" accent="bg-peri" label="Follows up" />

        {AGENTS.map((a) => (
          <div key={a.id} data-agent={a.id} className="absolute left-0 top-0 z-10 will-change-transform">
            <div data-press style={{ transformOrigin: "3px 3px" }}>
              <Pointer fill={a.fill} />
              <span className={`absolute right-[12px] top-[23px] whitespace-nowrap rounded-full border-[1.5px] border-ink px-2.5 py-[3px] text-[12px] font-bold leading-none ${a.pill} ${a.text}`}>
                {a.name}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/** A block of the sketched screen: its content is complete; the selection box shows while drawn. */
function Block({ id, children }: { id: BlockId; children: React.ReactNode }) {
  return (
    <div data-block={id} className="absolute hidden">
      {children}
      <span data-sel className="pointer-events-none absolute inset-0 border-[1.5px] border-ink">
        {["-left-[5px] -top-[5px]", "-right-[5px] -top-[5px]", "-bottom-[5px] -left-[5px]", "-bottom-[5px] -right-[5px]"].map((c) => (
          <span key={c} className={`absolute h-[9px] w-[9px] border-[1.5px] border-ink bg-gold ${c}`} />
        ))}
      </span>
    </div>
  );
}

function Card({ id, accent, label }: { id: BlockId; accent: string; label: string }) {
  return (
    <Block id={id}>
      <div className="flex h-full flex-col overflow-hidden rounded-[18px] bg-ink p-[5%] text-paper">
        <div className={`flex flex-1 items-end rounded-[12px] ${accent} p-[6%]`}>
          <span className="rounded-full bg-ink px-3 py-1.5 text-[12px] font-bold text-paper">Live</span>
        </div>
        <div className="flex items-center justify-between pt-[5%]">
          <span className="text-[clamp(0.9rem,0.8rem+0.4vw,1.15rem)] font-semibold tracking-tight">{label}</span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gold text-ink">→</span>
        </div>
      </div>
    </Block>
  );
}
