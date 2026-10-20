import { CONSENT_KEY, denied, eventDetails, readConsent, trackingIds, type Consent } from "../data/tracking-utils";

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
    fbq: any;
    _fbq: any;
    clarity: any;
    mkTrack: (name: string, details?: Record<string, unknown>) => void;
  }
}

export function initializeConsent() {
  const configNode = document.getElementById("mkTrackingConfig");
  const config = trackingIds(JSON.parse(configNode?.textContent || "{}"));
  const banner = document.getElementById("cookieBanner");
  const dialog = document.querySelector<HTMLDialogElement>("#cookieSettings");
  let saved: Consent | null = null;
  try { saved = readConsent(localStorage.getItem(CONSENT_KEY)); } catch { /* Storage may be unavailable. */ }
  let current = saved || { ...denied };
  const loaded = new Set<string>();
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  const googleConsent = (value: Consent) => ({ analytics_storage: value.analytics ? "granted" : "denied", ad_storage: value.marketing ? "granted" : "denied", ad_user_data: value.marketing ? "granted" : "denied", ad_personalization: value.marketing ? "granted" : "denied" });
  window.gtag("consent", "default", { ...googleConsent(denied), wait_for_update: 500 });
  function script(id: string, src: string) {
    if (loaded.has(id)) return;
    loaded.add(id);
    const node = document.createElement("script"); node.async = true; node.src = src; node.dataset.mkService = id;
    document.head.appendChild(node);
  }
  function apply(value: Consent) {
    current = value;
    window.gtag("consent", "update", googleConsent(value));
    if (value.functional && document.querySelector("[data-elfsight-app-lazy]")) script("elfsight", "https://static.elfsight.com/platform/platform.js");
    document.querySelectorAll<HTMLElement>("[data-external-placeholder]").forEach((node) => { node.hidden = value.functional; });
    if (!config.enabled) return;
    // With a container, its owner manages provider tags. Do not also inject direct tags.
    if (config.gtmId) {
      if (value.analytics || value.marketing) {
        if (!loaded.has("gtm")) window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
        script("gtm", `https://www.googletagmanager.com/gtm.js?id=${config.gtmId}`);
        window.dataLayer.push({ event: "consent_update", analytics_consent: value.analytics, marketing_consent: value.marketing });
      }
      return;
    }
    if (value.analytics && config.ga4Id && !loaded.has("ga4")) {
      script("ga4", `https://www.googletagmanager.com/gtag/js?id=${config.ga4Id}`);
      window.gtag("js", new Date()); window.gtag("config", config.ga4Id, { send_page_view: true, allow_google_signals: value.marketing, allow_ad_personalization_signals: value.marketing });
    }
    if (value.marketing && config.pixelId && !loaded.has("meta")) {
      const fbq: any = function (...args: unknown[]) { fbq.callMethod ? fbq.callMethod(...args) : fbq.queue.push(args); };
      fbq.queue = []; fbq.push = fbq; fbq.loaded = true; fbq.version = "2.0";
      window.fbq = fbq; window._fbq = fbq;
      fbq("set", "autoConfig", false, config.pixelId); fbq("init", config.pixelId); fbq("consent", "grant"); fbq("track", "PageView");
      script("meta", "https://connect.facebook.net/en_US/fbevents.js");
    }
    if (value.analytics && config.clarityId && !loaded.has("clarity")) {
      const clarity: any = function (...args: unknown[]) { (clarity.q = clarity.q || []).push(args); };
      window.clarity = clarity;
      clarity("consentv2", { analytics_Storage: "granted", ad_Storage: value.marketing ? "granted" : "denied" });
      script("clarity", `https://www.clarity.ms/tag/${config.clarityId}`);
    }
  }
  window.mkTrack = (name, details = {}) => {
    const event = eventDetails(name, details);
    if (!event || !config.enabled || !(current.analytics || current.marketing)) return;
    if (config.gtmId) { window.dataLayer.push(event); return; }
    const { event: _event, ...params } = event;
    if (current.analytics && config.ga4Id) window.gtag("event", name === "lead_submit" ? "generate_lead" : name, params);
    if (current.marketing && config.pixelId && window.fbq) {
      if (name === "lead_submit") window.fbq("track", "Lead", params);
      else if (name === "view_poronin") window.fbq("track", "ViewContent", params);
      else if (name === "click_phone" || name === "click_email") window.fbq("track", "Contact", params);
      else window.fbq("trackCustom", "StartForm", params);
    }
  };
  apply(current);
  if (banner) banner.hidden = !!saved;
  function eraseMeasurementCookies() {
    document.cookie.split(";").map((item) => item.split("=")[0].trim()).filter((name) => /^(_ga($|_)|_gid$|_gat|_fbp$|_fbc$|_clck$|_clsk$)/.test(name)).forEach((name) => {
      for (const domain of ["", window.location.hostname, window.location.hostname.replace(/^www\./, "")]) {
        document.cookie = `${name}=; Max-Age=0; path=/; SameSite=Lax${domain ? `; domain=${domain}` : ""}`;
      }
    });
  }
  function save(value: Consent) {
    const withdrawal = (current.analytics && !value.analytics) || (current.marketing && !value.marketing) || (current.functional && !value.functional);
    try { localStorage.setItem(CONSENT_KEY, JSON.stringify({ ...value, version: 1, at: Date.now() })); } catch { /* Reloading still unloads revoked providers. */ }
    if (banner) banner.hidden = true;
    dialog?.close();
    if (withdrawal) {
      window.fbq?.("consent", "revoke");
      window.clarity?.("consentv2", { analytics_Storage: "denied", ad_Storage: "denied" });
      eraseMeasurementCookies();
      window.location.reload(); return;
    }
    apply(value);
    // No replay of events recorded before consent.
  }
  document.querySelectorAll<HTMLElement>("[data-cookie-settings]").forEach((button) => button.addEventListener("click", () => {
    if (!dialog) return;
    for (const key of ["analytics", "marketing", "functional"] as const) {
      const field = dialog.querySelector<HTMLInputElement>(`[name="${key}"]`); if (field) field.checked = current[key];
    }
    dialog.showModal();
  }));
  document.querySelectorAll("[data-consent-choice]").forEach((button) => button.addEventListener("click", () => {
    const yes = button.getAttribute("data-consent-choice") === "all";
    save({ analytics: yes, marketing: yes, functional: yes });
  }));
  dialog?.querySelector("[data-consent-save]")?.addEventListener("click", () => {
    const value = (key: string) => dialog.querySelector<HTMLInputElement>(`[name="${key}"]`)?.checked === true;
    save({ analytics: value("analytics"), marketing: value("marketing"), functional: value("functional") });
  });
  dialog?.querySelector("[data-consent-close]")?.addEventListener("click", () => dialog.close());
  dialog?.addEventListener("click", (event) => { if (event.target !== dialog) return; const r = dialog.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close(); });
  document.addEventListener("click", (event) => {
    const anchor = (event.target as Element)?.closest?.("a[href]"); const href = anchor?.getAttribute("href") || "";
    if (href.startsWith("tel:")) window.mkTrack("click_phone");
    if (href.startsWith("mailto:")) window.mkTrack("click_email");
  });
  if (window.location.pathname.includes("zimowisko-poronin-2027")) window.mkTrack("view_poronin", { camp: "poronin-2027" });
}
