/**
 * Szkice: treści gotowe na localhoście i stagingu, ale jeszcze nie na live (www.mk-sport.pl).
 *
 * Widoczne tylko:
 *  - lokalnie w `npm run dev`,
 *  - na stagingu Sebastiana (Vercel buduje z repo sebastianbarys/mk-sport, zmienna systemowa VERCEL_GIT_REPO_OWNER),
 *  - gdy ustawiono MK_DRAFTS=1 (awaryjnie, np. w ustawieniach projektu Vercel).
 * Wszędzie indziej (live z repo opiekuna, `npm run build`, `npm run build:test`) są ukryte: brak zmiennej = ukryte.
 *
 * Gdy szkic jest gotowy na live, zmień jego wartość na `true`.
 */
const owner = process.env.VERCEL_GIT_REPO_OWNER ?? "";
const preview = import.meta.env.DEV || owner === "sebastianbarys" || process.env.MK_DRAFTS === "1";

export const drafts = {
  /** Kolonie we Włoszech (Lido di Spina): na live od 14.12.2026 (cena „od marca”; wiek, miasto wyjazdu i zdjęcia campingu nadal do potwierdzenia u Mateusza). */
  italy: true,
  /** Kinga Owczarek w kadrze: na live od 14.12.2026 (zdjęcie jest). */
  kinga: true,
};
