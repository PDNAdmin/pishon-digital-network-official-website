/**
 * The project inquiry form (/contact): field options shared by the form and /api/lead,
 * so what the page offers and what the server accepts can never drift apart.
 * Fields mirror the reference form the owner chose (name, email, phone, business, budget,
 * start date, how they heard, project details).
 */

export const CURRENCIES = [
  { v: "NGN", label: "₦ NGN" },
  { v: "USD", label: "$ USD" },
] as const;
export type Currency = (typeof CURRENCIES)[number]["v"];

// TODO [CONFIRM WITH BOSS]: budget bands. Placeholders until the owner sets real ones.
export const BUDGETS: Record<Currency, { v: string; label: string }[]> = {
  NGN: [
    { v: "b1", label: "Under ₦500k" },
    { v: "b2", label: "₦500k – ₦1.5m" },
    { v: "b3", label: "₦1.5m – ₦3m" },
    { v: "b4", label: "₦3m – ₦6m" },
    { v: "b5", label: "₦6m+" },
    { v: "unsure", label: "Not sure yet" },
  ],
  USD: [
    { v: "b1", label: "Under $500" },
    { v: "b2", label: "$500 – $1.5k" },
    { v: "b3", label: "$1.5k – $3k" },
    { v: "b4", label: "$3k – $6k" },
    { v: "b5", label: "$6k+" },
    { v: "unsure", label: "Not sure yet" },
  ],
};

export const STARTS = [
  { v: "today", label: "Today" },
  { v: "tomorrow", label: "Tomorrow" },
  { v: "month", label: "Within 1 month" },
  { v: "exploring", label: "Just exploring" },
] as const;

export const SOURCES = [
  { v: "linkedin", label: "LinkedIn" },
  { v: "x", label: "X" },
  { v: "google", label: "Google Search" },
  { v: "friend", label: "Referral from a friend" },
  { v: "client", label: "Referral from a client" },
  { v: "tiktok", label: "TikTok" },
  { v: "instagram", label: "Instagram" },
  { v: "website", label: "Another website" },
  { v: "other", label: "Other" },
] as const;

export const INTERESTS = ["website", "assistant", "both", "updates"] as const;
export type Interest = (typeof INTERESTS)[number];

export const budgetLabel = (cur: string, v: string) =>
  (BUDGETS[cur as Currency] ?? []).find((b) => b.v === v)?.label ?? v;
