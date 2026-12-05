/**
 * First visit to the homepage (once per browser session): the page-change scene as a loader.
 *
 * - An inline script runs before first paint. Only on a fresh document load of "/" that hasn't
 *   been seen this session (and without reduced motion) does it mark <html data-boot> and hold
 *   the hero intro (window.__pdnTransition), so client navigations and repeat visits never see it.
 * - The agents build the sketched screen in pure CSS, so it animates from the first frame,
 *   before any JavaScript has loaded.
 * - Meanwhile the real homepage loads underneath: fonts, images, the 3D hero's first frame.
 *   <BootReveal> waits for that (min ~1.9 s so the build finishes, max 3.2 s so it never drags),
 *   then the agents grab the bottom edge and pull the panel away, and the hero intro plays.
 * - Hidden by default: no JS, a blocked script or a crash means no loader, never a stuck one
 *   (the inline script also gives up by itself after 6 s).
 *
 * A server component on purpose: the inline <script> must come from the server HTML.
 */
import BootReveal from "./BootReveal";

const BOOT_SCRIPT = `(function(){try{var d=document.documentElement;if(location.pathname!=="/"||sessionStorage.getItem("pdn-boot")||matchMedia("(prefers-reduced-motion: reduce)").matches)return;d.setAttribute("data-boot","");window.__pdnTransition=true;window.__pdnBoot=true;window.__pdnBootAt=performance.now();setTimeout(function(){if(d.hasAttribute("data-boot")&&!window.__pdnBootJs){d.removeAttribute("data-boot");window.__pdnTransition=false;window.__pdnBoot=false;window.dispatchEvent(new Event("pdn:transition-end"))}},6000)}catch(e){}})();`;

type AgentId = "pdn" | "reply" | "booking" | "followup";
const AGENTS: { id: AgentId; name: string; fill: string; pill: string; text: string }[] = [
  { id: "pdn", name: "PDN", fill: "var(--color-ink)", pill: "bg-ink", text: "text-gold" },
  { id: "reply", name: "Reply agent", fill: "var(--color-coral)", pill: "bg-coral", text: "text-ink" },
  { id: "booking", name: "Booking agent", fill: "var(--color-green)", pill: "bg-green", text: "text-ink" },
  { id: "followup", name: "Follow-up agent", fill: "var(--color-peri)", pill: "bg-peri", text: "text-ink" },
];

export default function HomeLoader() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: BOOT_SCRIPT }} />
      <div id="pdn-boot" className="pdn-boot fixed inset-0 z-[58] overflow-hidden" aria-hidden data-lenis-prevent>
        <div data-panel className="absolute inset-0 bg-gold text-ink will-change-transform">
          <svg data-wave-bottom viewBox="0 0 100 10" preserveAspectRatio="none" className="absolute left-0 top-full h-[12vh] w-full overflow-visible">
            <path d="M0,0 Q50,0 100,0 Z" fill="var(--color-gold)" />
          </svg>

          {/* the homepage, sketched by the agents */}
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
            <span className="boot-title block whitespace-nowrap font-[family-name:var(--font-display)] font-semibold leading-[1] tracking-[-0.05em]">
              Who&apos;s answering?
            </span>
          </Block>
          <Block id="intro">
            <span className="flex h-full items-center text-[clamp(1rem,0.8rem+0.9vw,1.6rem)] font-medium tracking-[-0.01em]">
              Websites and AI agents for busy businesses.
            </span>
          </Block>
          <Card id="card1" accent="bg-coral" label="Replies in seconds" />
          <Card id="card2" accent="bg-green" label="Books the visit" />
          <Card id="card3" accent="bg-peri" label="Follows up" />

          {AGENTS.map((a) => (
            <div key={a.id} data-agent={a.id} className="boot-agent absolute left-0 top-0 z-10 will-change-transform">
              <div data-press className="boot-press" style={{ transformOrigin: "3px 3px" }}>
                <svg width="28" height="28" viewBox="0 0 22 22" className="-translate-x-[3px] -translate-y-[3px]">
                  <path d="M3 2.5 L19 10 L11.4 12 L8.6 19.5 Z" fill={a.fill} stroke="var(--color-ink)" strokeWidth="1.6" strokeLinejoin="round" />
                </svg>
                <span className={`absolute right-[12px] top-[23px] whitespace-nowrap rounded-full border-[1.5px] border-ink px-2.5 py-[3px] text-[12px] font-bold leading-none ${a.pill} ${a.text}`}>
                  {a.name}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <BootReveal />
    </>
  );
}

function Block({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <div data-boot-block={id} className="boot-block absolute">
      {children}
      <span className="boot-sel pointer-events-none absolute inset-0 border-[1.5px] border-ink">
        {["-left-[5px] -top-[5px]", "-right-[5px] -top-[5px]", "-bottom-[5px] -left-[5px]", "-bottom-[5px] -right-[5px]"].map((c) => (
          <span key={c} className={`absolute h-[9px] w-[9px] border-[1.5px] border-ink bg-gold ${c}`} />
        ))}
      </span>
    </div>
  );
}

function Card({ id, accent, label }: { id: string; accent: string; label: string }) {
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
