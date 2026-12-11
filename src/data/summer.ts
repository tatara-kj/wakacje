/**
 * Kolonie letnie 2027. Źródło: zakładka „Oferta” na obecnej stronie mk-sport.pl (23.11.2026).
 * Teksty lekko wygładzone, fakty bez zmian i bez dopisków. Cena: „dostępna od marca”.
 */
import { albumById } from "./gallery";
import type { AgeKey } from "./site";

export type SummerTrip = {
  slug: string;
  albumId: string;
  title: string;
  short: string;
  place: string;
  region: string;
  dates: string;
  age: string;
  ages: AgeKey[];
  price: string;
  status: string;
  /** Pliki z albumu (src/assets/galeria/<album>/): okładka i dwa do mozaiki. */
  cover: [string, string, string];
  intro: string[];
  program: string[];
  included: string[];
  details: { t: string; v: string }[];
  closing: string;
};

/** Pliki z panelu (Keystatic, „Kolonie letnie”): src/tresci/kolonie-letnie/<adres>.json. */
type SummerJson = Omit<SummerTrip, "slug" | "cover"> & { nazwa: string; kolejnosc?: number | null; cover: { okladka: string; mozaika1: string; mozaika2: string } };
const files = import.meta.glob<SummerJson>("../tresci/kolonie-letnie/*.json", { eager: true, import: "default" });

/** Okładka i mozaika: wskazane zdjęcia z albumu, a gdy nazwy pliku nie ma w albumie, kolejne zdjęcia albumu. */
function safeCover(albumId: string, wanted: string[]): [string, string, string] {
  const photos = albumById(albumId)?.photos ?? [];
  const used = new Set<string>();
  const pick = (f: string) => {
    const ok = photos.some((p) => p.file === f) ? f : photos.find((p) => !used.has(p.file))?.file ?? "";
    used.add(ok);
    return ok;
  };
  return [pick(wanted[0] ?? ""), pick(wanted[1] ?? ""), pick(wanted[2] ?? "")];
}

export const summerTrips: SummerTrip[] = Object.entries(files)
  .map(([path, { nazwa: _n, kolejnosc, cover, ...t }]) => ({
    ...t,
    slug: path.split("/").pop()!.replace(/\.json$/, ""),
    cover: safeCover(t.albumId, [cover.okladka, cover.mozaika1, cover.mozaika2]),
    _order: kolejnosc ?? 99,
  }))
  .sort((a, b) => a._order - b._order)
  .map(({ _order, ...t }) => t);

export const summerAlbum = (t: SummerTrip) => albumById(t.albumId)!;
