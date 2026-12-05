/**
 * Server only: hands a validated lead to the Google Apps Script "lead inbox"
 * (integrations/google-apps-script), which saves it to the team's Google Sheet and emails an alert.
 *
 * Environment (set in .env.local locally and in the hosting dashboard in production):
 *   LEADS_WEBHOOK_URL     the Apps Script web app URL (ends in /exec)
 *   LEADS_WEBHOOK_SECRET  shared secret, also saved as SHARED_SECRET in the script's properties
 *
 * Every lead is also written to the server log first, so if Google is ever down the lead can
 * still be recovered from the hosting logs (search for "[lead-backup]").
 */

const TIMEOUT_MS = 10_000;

export type DeliverResult = { ok: true } | { ok: false; reason: string };

export async function deliverLead(lead: Record<string, unknown>): Promise<DeliverResult> {
  const receivedAt = new Date().toISOString();
  const record = { ...lead, receivedAt };
  // backup copy, always
  console.log("[lead-backup]", JSON.stringify(record));

  // tolerate stray spaces or quotes pasted into the hosting dashboard
  const env = (v?: string) => v?.trim().replace(/^["']|["']$/g, "").trim() || undefined;
  const url = env(process.env.LEADS_WEBHOOK_URL);
  const secret = env(process.env.LEADS_WEBHOOK_SECRET);
  if (!url || !secret) {
    if (process.env.NODE_ENV === "production") {
      console.error("[lead] LEADS_WEBHOOK_URL / LEADS_WEBHOOK_SECRET are not set: lead only in logs");
      return { ok: false, reason: "not configured" };
    }
    // local development without the sheet connected: the log line above is enough
    return { ok: true };
  }

  // one retry for a temporary hiccup
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...record, secret }),
        redirect: "follow", // Apps Script answers via a redirect to googleusercontent.com
        cache: "no-store",
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      const data = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (res.ok && data?.ok) return { ok: true };
      const reason = data?.error ?? `HTTP ${res.status}`;
      // a wrong secret or bad data won't fix itself: don't retry
      if (reason === "unauthorised" || reason === "unknown kind" || reason === "bad json") {
        console.error("[lead] sheet rejected the lead:", reason);
        return { ok: false, reason };
      }
      console.error(`[lead] delivery attempt ${attempt} failed:`, reason);
    } catch (err) {
      console.error(`[lead] delivery attempt ${attempt} failed:`, err instanceof Error ? err.message : err);
    }
  }
  return { ok: false, reason: "unreachable" };
}
