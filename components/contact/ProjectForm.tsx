"use client";
/**
 * The project inquiry form (/contact). One step, no distractions.
 * Fields (owner's reference form): name*, email*, phone (optional), business name (optional),
 * budget* (₦ / $ switch + ranges), when to start*, where they heard about us*, project details*.
 *
 * Low friction:
 * - big targets, autocomplete on every text field, the right keyboard on phones
 * - fields are checked when you leave them (never while typing), and on send we jump to the
 *   first one that needs fixing
 * - a draft is kept in this tab (sessionStorage) so a refresh or a wrong tap loses nothing
 * - a live "N of 6 answered" next to the button
 * Spam: honeypot + minimum fill time, checked again on the server (/api/lead).
 */
import Link from "next/link";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { BUDGETS, CURRENCIES, SOURCES, STARTS, type Currency, type Interest } from "@/lib/inquiry";
import { site } from "@/lib/site";
import { SENT_EVENT, TYPING_EVENT } from "./FormScene";

type Values = {
  name: string;
  email: string;
  phone: string;
  business: string;
  currency: Currency;
  budget: string;
  start: string;
  source: string;
  sourceOther: string;
  details: string;
};
const EMPTY: Values = { name: "", email: "", phone: "", business: "", currency: "NGN", budget: "", start: "", source: "", sourceOther: "", details: "" };
const REQUIRED = ["name", "email", "budget", "start", "source", "details"] as const;
type Req = (typeof REQUIRED)[number];
const DRAFT_KEY = "pdn-inquiry-draft";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function check(k: Req, v: Values): string {
  switch (k) {
    case "name": return v.name.trim() ? "" : "Please tell us your name.";
    case "email":
      if (!v.email.trim()) return "We need an email to reply to you.";
      return EMAIL_RE.test(v.email.trim()) ? "" : "That email doesn't look quite right.";
    case "budget": return v.budget ? "" : "Pick the range closest to yours (or “Not sure yet”).";
    case "start": return v.start ? "" : "Pick one.";
    case "source": return v.source ? "" : "Pick one.";
    case "details": return v.details.trim().length >= 10 ? "" : "A sentence or two is plenty.";
  }
}

const PLACEHOLDER: Record<Interest, string> = {
  website: "e.g. We're a clinic in Lekki. Our website is old and doesn't work well on phones. We'd like a new one where patients can book.",
  assistant: "e.g. We get lots of WhatsApp and Instagram messages after hours and miss most of them. We'd like an assistant that answers and books.",
  both: "e.g. What your business does, what's not working today, and what you'd like a website or assistant to do for you.",
  updates: "e.g. What your business does and what you're thinking about for later.",
};

function track(event: string, data?: Record<string, unknown>) {
  if (typeof window !== "undefined") (window as unknown as { dataLayer?: unknown[] }).dataLayer?.push({ event, ...data });
}

/* ---------- small parts ---------- */

function Label({ htmlFor, children, optional }: { htmlFor?: string; children: React.ReactNode; optional?: boolean }) {
  const cls = "mb-2.5 block text-[15px] font-bold text-ink";
  const inner = (
    <>
      {children}
      {optional && <span className="ml-1.5 font-medium text-grey-500">(optional)</span>}
    </>
  );
  return htmlFor ? <label htmlFor={htmlFor} className={cls}>{inner}</label> : <span className={cls}>{inner}</span>;
}

function Err({ id, msg }: { id: string; msg?: string }) {
  if (!msg) return null;
  return (
    <p id={id} className="mt-2 flex items-center gap-2 text-[14px] font-medium text-[#b3261e]">
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v6M12 16.5v.5" strokeLinecap="round" />
      </svg>
      {msg}
    </p>
  );
}

function Chips({
  name, options, value, onChange, invalid, describedBy, cols = "",
}: {
  name: string;
  options: readonly { v: string; label: string }[];
  value: string;
  onChange: (v: string) => void;
  invalid?: boolean;
  describedBy?: string;
  cols?: string;
}) {
  // native radios: arrow keys, form semantics and screen readers work for free
  return (
    <div role="radiogroup" aria-invalid={invalid || undefined} aria-describedby={describedBy} className={`flex flex-wrap gap-2 ${cols}`}>
      {options.map((o) => {
        const on = value === o.v;
        return (
          <label
            key={o.v}
            className={`relative flex min-h-12 cursor-pointer items-center gap-2 rounded-full border-2 px-4 text-[15px] font-semibold transition-[background-color,border-color,color] duration-150 has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-gold/60 ${
              on ? "border-ink bg-ink text-paper" : invalid ? "border-[#b3261e]/60 bg-paper text-ink hover:border-ink" : "border-ink/15 bg-paper text-ink hover:border-ink"
            }`}
          >
            <input type="radio" name={name} value={o.v} checked={on} onChange={() => onChange(o.v)} className="sr-only" />
            <span
              aria-hidden
              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${on ? "border-gold bg-gold text-ink" : "border-ink/25"}`}
            >
              {on && (
                <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
              )}
            </span>
            {o.label}
          </label>
        );
      })}
    </div>
  );
}

/* ---------- the form ---------- */

export default function ProjectForm({ interest = "both" }: { interest?: Interest }) {
  const uid = useId();
  const [v, setV] = useState<Values>(EMPTY);
  const [touched, setTouched] = useState<Partial<Record<Req, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [limited, setLimited] = useState(false);
  const mountedAt = useRef(0);
  const started = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);
  const restored = useRef(false);

  // restore a draft from this tab, then keep it updated
  useEffect(() => {
    mountedAt.current = Date.now();
    try {
      const raw = sessionStorage.getItem(DRAFT_KEY);
      if (raw) setV({ ...EMPTY, ...JSON.parse(raw) });
    } catch {}
    restored.current = true;
  }, []);
  useEffect(() => {
    if (!restored.current || status === "done") return;
    try { sessionStorage.setItem(DRAFT_KEY, JSON.stringify(v)); } catch {}
  }, [v, status]);

  const errors = useMemo(() => Object.fromEntries(REQUIRED.map((k) => [k, check(k, v)])) as Record<Req, string>, [v]);
  const shown = (k: Req) => (submitted || touched[k] ? errors[k] : "");
  const done = REQUIRED.filter((k) => !errors[k]).length;

  const set = <K extends keyof Values>(k: K, val: Values[K]) => {
    setV((p) => ({ ...p, [k]: val })); // switching currency keeps the same band
    if (!started.current) { started.current = true; track("form_start", { form: "inquiry" }); }
    window.dispatchEvent(new Event(TYPING_EVENT));
  };
  const blur = (k: Req) => () => setTouched((t) => ({ ...t, [k]: true }));
  const errId = (k: string) => `${uid}-${k}-e`;
  const aria = (k: Req) => ({ "aria-invalid": !!shown(k) || undefined, "aria-describedby": shown(k) ? errId(k) : undefined });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
    const first = REQUIRED.find((k) => errors[k]);
    if (first) {
      const el = formRef.current?.querySelector<HTMLElement>(`[data-field="${first}"]`);
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
      el?.querySelector<HTMLElement>("input,textarea")?.focus({ preventScroll: true });
      return;
    }
    setStatus("sending");
    const params = new URLSearchParams(window.location.search);
    const utm = Object.fromEntries([...params].filter(([k]) => k.startsWith("utm_")));
    const hp = (formRef.current?.elements.namedItem("website") as HTMLInputElement | null)?.value ?? "";
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "inquiry", ...v, interest, utm, page: window.location.pathname, website: hp, startedAt: mountedAt.current }),
      });
      setLimited(res.status === 429);
      if (!res.ok) throw new Error("bad response");
      setStatus("done");
      try { sessionStorage.removeItem(DRAFT_KEY); } catch {}
      track("form_submit", { form: "inquiry", interest, start: v.start, source: v.source });
      window.dispatchEvent(new Event(SENT_EVENT));
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div role="status" className="rounded-[32px] border-[3px] border-ink bg-paper p-8 text-ink sm:p-12">
        <span className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-ink bg-green" aria-hidden>
          <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
        </span>
        <p className="mt-8 font-[family-name:var(--font-display)] text-[clamp(2.2rem,1.4rem+2.6vw,3.6rem)] font-semibold leading-[0.98] tracking-[-0.045em]">
          Thanks, {v.name.trim().split(/\s+/)[0]}.<br />Your inquiry is in.
        </p>
        <p className="mt-5 max-w-[44ch] text-[17px] text-grey-700 pretty">
          A real person at PDN will read it and reply to <span className="font-bold text-ink">{v.email.trim()}</span>
          {v.phone.trim() ? <> or on <span className="font-bold text-ink">{v.phone.trim()}</span></> : null}.
        </p>
        <Link href="/" className="group mt-10 inline-flex h-[52px] items-center gap-3 rounded-full bg-ink pl-6 pr-[6px] text-[15px] font-bold text-paper">
          Back to the homepage
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold text-ink transition-transform group-hover:translate-x-1" aria-hidden>→</span>
        </Link>
      </div>
    );
  }

  const input =
    "h-14 w-full rounded-[16px] border-2 bg-paper px-4 text-[16px] text-ink placeholder:text-grey-500 outline-none transition-[border-color,box-shadow] duration-150 focus:border-ink focus:shadow-[0_0_0_4px_rgba(240,194,46,0.55)]";
  const border = (k?: Req) => (k && shown(k) ? "border-[#b3261e]" : "border-ink/15 hover:border-ink/40");

  return (
    <form ref={formRef} noValidate onSubmit={onSubmit} className="relative rounded-[32px] border-[3px] border-ink bg-paper p-5 text-ink sm:p-9 lg:p-10" aria-label="Project inquiry">
      {/* honeypot: hidden from people and screen readers */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>Website<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      {/* 01 you */}
      <fieldset>
        <legend className="mb-5 flex items-center gap-3 font-mono text-[12px] uppercase tracking-[0.08em] text-grey-500">
          <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-ink px-1.5 text-paper">01</span> About you
        </legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <div data-field="name">
            <Label htmlFor={`${uid}-name`}>Name</Label>
            <input id={`${uid}-name`} name="name" autoComplete="name" maxLength={80} placeholder="Tolu Adebayo" value={v.name} onChange={(e) => set("name", e.target.value)} onBlur={blur("name")} className={`${input} ${border("name")}`} {...aria("name")} />
            <Err id={errId("name")} msg={shown("name")} />
          </div>
          <div data-field="email">
            <Label htmlFor={`${uid}-email`}>Email</Label>
            <input id={`${uid}-email`} name="email" type="email" inputMode="email" autoComplete="email" autoCapitalize="none" spellCheck={false} maxLength={120} placeholder="you@business.com" value={v.email} onChange={(e) => set("email", e.target.value)} onBlur={blur("email")} className={`${input} ${border("email")}`} {...aria("email")} />
            <Err id={errId("email")} msg={shown("email")} />
          </div>
          <div>
            <Label htmlFor={`${uid}-phone`} optional>Phone number</Label>
            <input id={`${uid}-phone`} name="phone" type="tel" inputMode="tel" autoComplete="tel" maxLength={30} placeholder="+234 801 234 5678" value={v.phone} onChange={(e) => set("phone", e.target.value)} className={`${input} ${border()}`} />
          </div>
          <div>
            <Label htmlFor={`${uid}-biz`} optional>Business name</Label>
            <input id={`${uid}-biz`} name="business" autoComplete="organization" maxLength={120} placeholder="Prime Homes Realty" value={v.business} onChange={(e) => set("business", e.target.value)} className={`${input} ${border()}`} />
          </div>
        </div>
      </fieldset>

      {/* 02 project */}
      <fieldset className="mt-10 border-t-2 border-ink/10 pt-8">
        <legend className="sr-only">Your project</legend>
        <p aria-hidden className="mb-6 flex items-center gap-3 font-mono text-[12px] uppercase tracking-[0.08em] text-grey-500">
          <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-ink px-1.5 text-paper">02</span> Your project
        </p>

        <div data-field="budget">
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-3">
            <span id={`${uid}-budget-l`} className="text-[15px] font-bold">Budget</span>
            <div role="radiogroup" aria-label="Currency" className="flex rounded-full border-2 border-ink p-0.5">
              {CURRENCIES.map((c) => (
                <label key={c.v} className={`flex h-8 cursor-pointer items-center rounded-full px-3.5 text-[13px] font-bold transition-colors has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-gold/60 ${v.currency === c.v ? "bg-ink text-paper" : "text-ink hover:bg-ink/[0.06]"}`}>
                  <input type="radio" name="currency" value={c.v} checked={v.currency === c.v} onChange={() => set("currency", c.v)} className="sr-only" />
                  {c.label}
                </label>
              ))}
            </div>
          </div>
          <div aria-labelledby={`${uid}-budget-l`}>
            <Chips name="budget" options={BUDGETS[v.currency]} value={v.budget} onChange={(x) => { set("budget", x); setTouched((t) => ({ ...t, budget: true })); }} invalid={!!shown("budget")} describedBy={shown("budget") ? errId("budget") : undefined} />
          </div>
          <Err id={errId("budget")} msg={shown("budget")} />
        </div>

        <div data-field="start" className="mt-8">
          <Label>When are you ready to start?</Label>
          <Chips name="start" options={STARTS} value={v.start} onChange={(x) => { set("start", x); setTouched((t) => ({ ...t, start: true })); }} invalid={!!shown("start")} describedBy={shown("start") ? errId("start") : undefined} />
          <Err id={errId("start")} msg={shown("start")} />
        </div>

        <div data-field="source" className="mt-8">
          <Label>Where did you hear about us?</Label>
          <Chips name="source" options={SOURCES} value={v.source} onChange={(x) => { set("source", x); setTouched((t) => ({ ...t, source: true })); }} invalid={!!shown("source")} describedBy={shown("source") ? errId("source") : undefined} />
          <Err id={errId("source")} msg={shown("source")} />
          {v.source === "other" && (
            <div className="mt-3 animate-[bubble_.3s_var(--ease-out-expo)]">
              <label htmlFor={`${uid}-other`} className="sr-only">Where did you hear about us? (other)</label>
              <input id={`${uid}-other`} name="sourceOther" maxLength={80} placeholder="Tell us where (optional)" value={v.sourceOther} onChange={(e) => set("sourceOther", e.target.value)} className={`${input} ${border()}`} autoFocus />
            </div>
          )}
        </div>
      </fieldset>

      {/* 03 details */}
      <fieldset className="mt-10 border-t-2 border-ink/10 pt-8">
        <legend className="sr-only">Project details</legend>
        <p aria-hidden className="mb-6 flex items-center gap-3 font-mono text-[12px] uppercase tracking-[0.08em] text-grey-500">
          <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-ink px-1.5 text-paper">03</span> The details
        </p>
        <div data-field="details">
          <Label htmlFor={`${uid}-details`}>Project details</Label>
          <textarea
            id={`${uid}-details`}
            name="details"
            rows={5}
            maxLength={1500}
            placeholder={PLACEHOLDER[interest]}
            value={v.details}
            onChange={(e) => set("details", e.target.value)}
            onBlur={blur("details")}
            className={`${input} ${border("details")} h-auto min-h-[150px] resize-y py-3.5 leading-relaxed`}
            {...aria("details")}
          />
          <div className="mt-2 flex items-start justify-between gap-4">
            <Err id={errId("details")} msg={shown("details")} />
            <span className="ml-auto shrink-0 pt-0.5 font-mono text-[12px] text-grey-500" aria-hidden>{v.details.length} / 1500</span>
          </div>
        </div>
      </fieldset>

      {/* send */}
      <div className="mt-10 flex flex-col gap-4 border-t-2 border-ink/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center gap-3 text-[14px] font-medium text-grey-700" aria-live="polite">
          <span className="flex gap-1" aria-hidden>
            {REQUIRED.map((k) => (
              <span key={k} className={`h-2 w-5 rounded-full transition-colors duration-300 ${errors[k] ? "bg-ink/12" : "bg-ink"}`} />
            ))}
          </span>
          {done === REQUIRED.length ? "All set." : `${done} of ${REQUIRED.length} answered`}
        </p>
        <button
          type="submit"
          disabled={status === "sending"}
          className="group inline-flex h-[60px] items-center justify-between gap-5 rounded-full bg-gold pl-7 pr-[7px] text-[17px] font-bold text-ink transition-[background-color,scale] duration-200 hover:bg-ink hover:text-paper active:scale-[0.98] disabled:cursor-wait disabled:opacity-70"
        >
          {status === "sending" ? "Sending…" : "Send inquiry"}
          <span className="flex h-[46px] w-[46px] items-center justify-center rounded-full bg-ink text-gold transition-[translate,background-color,color] duration-300 group-hover:translate-x-1 group-hover:bg-gold group-hover:text-ink" aria-hidden>
            {status === "sending" ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-gold border-t-transparent" /> : "→"}
          </span>
        </button>
      </div>

      {status === "error" && (
        <p className="mt-5 rounded-[16px] border-2 border-[#b3261e] bg-[#b3261e]/[0.06] p-4 text-[15px]" role="alert">
          {limited ? "That's a few tries in a row. Please wait a few minutes and try again" : "Something went wrong on our side and your inquiry didn't send. Please try again"}
          , or message us on WhatsApp at{" "}
          <a className="font-bold underline underline-offset-4" href={site.whatsappHref}>{site.whatsappDisplay}</a>. Your answers are saved.
        </p>
      )}
    </form>
  );
}
