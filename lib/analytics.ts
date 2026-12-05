/** Send a GA4 event if Analytics is loaded; a no-op otherwise (no ID, blocked, or server). */
export function track(event: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  const gtag = (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag;
  gtag?.("event", event, params);
}
