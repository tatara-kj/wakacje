export type Consent = { analytics: boolean; marketing: boolean; functional: boolean };
export const CONSENT_KEY = "mk-consent-v1";
export const CONSENT_DAYS = 180;
export const denied: Consent = { analytics: false, marketing: false, functional: false };
export function readConsent(raw: string | null, now = Date.now()): Consent | null {
  try {
    const value = JSON.parse(raw || "null");
    if (!value || value.version !== 1 || !Number.isFinite(value.at) || value.at > now || now - value.at > CONSENT_DAYS * 86400000) return null;
    if (["analytics", "marketing", "functional"].some((key) => typeof value[key] !== "boolean")) return null;
    return { analytics: value.analytics, marketing: value.marketing, functional: value.functional };
  } catch { return null; }
}
export function trackingIds(input: Record<string, unknown>) {
  const id = (key: string, pattern: RegExp) => typeof input[key] === "string" && pattern.test(input[key] as string) ? input[key] as string : "";
  return { enabled: input.enabled === true, gtmId: id("gtmId", /^GTM-[A-Z0-9]{4,20}$/), ga4Id: id("ga4Id", /^G-[A-Z0-9]{4,20}$/), pixelId: id("pixelId", /^\d{5,30}$/), clarityId: id("clarityId", /^[a-z0-9]{5,30}$/) };
}
// Deliberate allowlist: never copy form data, contact details, arbitrary URLs or query strings.
export function eventDetails(name: string, input: Record<string, unknown> = {}) {
  if (!["form_start", "lead_submit", "click_phone", "click_email", "view_poronin"].includes(name)) return null;
  const result: Record<string, string> = { event: name };
  if (typeof input.camp === "string" && /^[a-z0-9-]{1,80}$/.test(input.camp)) result.camp = input.camp;
  if (typeof input.term === "string" && /^\d{4}-\d{2}-\d{2}_\d{4}-\d{2}-\d{2}$/.test(input.term)) result.term = input.term;
  if (input.form_type === "callback" || input.form_type === "registration") result.form_type = input.form_type;
  return result;
}
