import type { OfferTerm } from "./offer-utils";
export function numericPrice(price: string): number | null {
  const match = price.match(/^\s*(?:od\s+)?(\d[\d\s]*(?:[.,]\d{1,2})?)\s*(?:zł|PLN)?\s*$/i);
  if (!match) return null;
  const result = Number(match[1].replace(/\s/g, "").replace(",", "."));
  return Number.isFinite(result) && result > 0 ? result : null;
}
export function displayTerms(terms: OfferTerm[]) {
  const date = (value: string) => value.split("-").reverse().join(".");
  return terms.map((term) => `${date(term.start)} – ${date(term.end)}`).join(" / ");
}
