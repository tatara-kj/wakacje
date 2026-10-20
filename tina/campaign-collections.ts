import type { Collection, TinaField } from "tinacms";
import { trackingIds } from "../src/data/tracking-utils.ts";
const text = (name: string, label: string, required = false): TinaField => ({ type: "string", name, label, required, ui: { component: "textarea" } });
const sections = (name: string, label: string): TinaField => ({ type: "object", name, label, list: true, fields: [text("title", "Nagłówek", true), text("text", "Treść", true)], ui: { itemProps: (item) => ({ label: item.title }) } });
const singleton = { allowedActions: { create: false, delete: false } };
export const campaignCollection: Collection = {
  name: "winterCampaign", label: "13. PORONIN — podstrona kampanii", path: "content/campaigns", format: "json", ui: singleton,
  fields: [
    { type: "string", name: "offerSlugs", label: "Identyfikatory ofert START i PRO", list: true, description: "Kolejność: najpierw START, potem PRO. Ceny, terminy, wiek i program pochodzą z kolekcji OFERTY. Nie wpisuj ich ponownie w treści podstrony." },
    { type: "image", name: "heroImage", label: "Plakat / zdjęcie oferty", required: true },
    ...(["pl", "en"] as const).map((lang): TinaField => ({ type: "object", name: lang, label: lang === "pl" ? "Treści polskie" : "English content", fields: [text("title", "Tytuł podstrony", true), text("headline", "Nagłówek główny", true), text("lead", "Opis wstępny", true), text("startFor", "Dla kogo START", true), text("proFor", "Dla kogo PRO", true), sections("day", "Przykładowy dzień"), sections("faq", "Pytania i odpowiedzi — tylko potwierdzone informacje")] })),
  ],
};
export const privacyCollection: Collection = {
  name: "privacyPolicy", label: "14. PRYWATNOŚĆ — dane i polityka", path: "content/privacy", format: "json", ui: singleton,
  fields: [text("administrator", "Pełna nazwa administratora", true), text("address", "Adres administratora", true), text("nip", "NIP", true), text("regon", "REGON", true), text("updated", "Data aktualizacji RRRR-MM-DD", true),
    ...(["pl", "en"] as const).map((lang): TinaField => ({ type: "object", name: lang, label: lang === "pl" ? "Polityka PL" : "Privacy EN", fields: [text("title", "Tytuł", true), text("intro", "Wstęp", true), sections("sections", "Sekcje polityki")] })),
  ],
};
export const trackingCollection: Collection = {
  name: "trackingSettings", label: "15. POMIAR — analityka i weryfikacje", path: "content/tracking", format: "json",
  ui: { ...singleton, beforeSubmit: async ({ values }) => {
    const valid = trackingIds(values);
    for (const key of ["gtmId", "ga4Id", "pixelId", "clarityId"] as const) if (values[key] && !valid[key]) throw new Error(`Sprawdź identyfikator ${key}. Wpisz sam identyfikator, bez skryptu.`);
    if (values.enabled && ![valid.gtmId, valid.ga4Id, valid.pixelId, valid.clarityId].some(Boolean)) throw new Error("Dodaj prawidłowy identyfikator narzędzia przed włączeniem pomiaru.");
    return values;
  } },
  fields: [
    { type: "boolean", name: "enabled", label: "Włącz skonfigurowany pomiar", description: "Narzędzia uruchamiają się zgodnie ze zgodami użytkownika. Bez prawdziwych identyfikatorów pozostaw wyłączone." },
    text("gtmId", "Kontener GTM, np. GTM-ABC1234. Jeśli wpisany, tagami zarządzasz w GTM, a poniższe bezpośrednie integracje nie są dodatkowo ładowane."),
    text("ga4Id", "GA4, np. G-ABC1234567 (tryb bez GTM)"), text("pixelId", "Meta Pixel — sam numer (tryb bez GTM)"), text("clarityId", "Clarity — ID projektu (tryb bez GTM)"),
    text("googleVerification", "Weryfikacja Search Console — sama wartość content"), text("metaVerification", "Weryfikacja domeny Meta — sama wartość content"),
  ],
};
