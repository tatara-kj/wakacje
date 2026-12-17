/**
 * Zimowiska. Edycja w panelu Keystatic („Zimowiska”): src/tresci/zimowiska/<adres>.json,
 * zdjęcia w src/assets/zimowiska/<adres>/… (tak zapisuje je panel). Adres pliku = adres strony: /zimowiska/<adres>.
 * Pierwsze zimowisko według „Kolejności” jest głównym: to ono jest na stronie głównej, w stopce i w banerach.
 */
import type { ImageMetadata } from "astro";
import type { Review } from "./site";

const images = import.meta.glob<{ default: ImageMetadata }>("/src/assets/zimowiska/**/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}", { eager: true });
const img = (path: string | null | undefined) => (path ? images[path]?.default : undefined);

type Pic = { zdjecie: string | null; alt: string };
type WinterJson = {
  title: string;
  kolejnosc?: number | null;
  seo: { title: string; description: string; ogTitle: string; ogDescription: string };
  miejsce: string;
  wiek: string;
  wyjazdZ: string;
  hero: { glowne: Pic; boczne1: Pic; boczne2: Pic };
  facts: string[];
  turnusy: { nazwa: string; termin: string; start: string | null; wolne: number | null; wszystkie: number | null }[];
  pakiety: { id: "start" | "pro"; nazwa: string; cena: number | null; okres: string; punkty: string[] }[];
  packagesTitle: string;
  packagesNote: string;
  bookingNote: string;
  includedTitle: string;
  included: { t: string; d: string }[];
  day: { time: string; text: string; zdjecie: string | null; alt: string }[];
  dayNote: string;
  attractions: { t: string; d: string; zdjecie?: string | null }[];
  venue: { title: string; text: string; facts: string[]; zdjecie: string | null };
  dojazdNotka: string;
  pickups: { city: string; role: string; note: string; time: string; place: string; lat: number | null; lon: number | null; przejazd?: boolean }[];
  faq: { q: string; a: string }[];
  form: { title: string; sub: string; skill: string[]; ages: string[]; consent: string; marketing: string; notBooking: string; done: string };
};

const files = import.meta.glob<WinterJson>("../tresci/zimowiska/*.json", { eager: true, import: "default" });

export type Photo = { src: ImageMetadata; alt: string };
const pic = (p: Pic): Photo | null => {
  const src = img(p.zdjecie);
  return src ? { src, alt: p.alt } : null;
};

/** Sekcje strony wyjazdu (zakładki pod zdjęciami). */
const tabs = [
  { id: "w-cenie", label: "W cenie" },
  { id: "pakiety", label: "Pakiety" },
  { id: "dzien", label: "Dzień" },
  { id: "atrakcje", label: "Atrakcje" },
  { id: "osrodek", label: "Ośrodek" },
  { id: "dojazd", label: "Dojazd" },
  { id: "kadra", label: "Kadra" },
  { id: "opinie", label: "Opinie" },
  { id: "pytania", label: "Pytania" },
];

/** „16–22.01.2027” i „23–29.01.2027” → „16–22.01 i 23–29.01.2027” (wspólny rok tylko na końcu). */
const shortDates = (terms: string[]) => {
  const year = terms.at(-1)?.match(/\.(\d{4})$/)?.[1];
  const same = !!year && terms.every((t) => t.endsWith(`.${year}`));
  return terms.map((t, i) => (same && i < terms.length - 1 ? t.slice(0, -5) : t)).join(" i ");
};

function build(slug: string, P: WinterJson, reviews: Review[]) {
  const place = P.miejsce.trim();
  const prices = P.pakiety.map((p) => p.cena ?? 0).filter((n) => n > 0);
  const placeRe = place ? new RegExp(place.slice(0, Math.max(4, place.length - 2)), "i") : null;
  return {
    slug,
    href: `/zimowiska/${slug}`,
    title: P.title,
    seo: P.seo,
    place,
    age: P.wiek,
    from: P.wyjazdZ,
    /** Terminy wszystkich turnusów w skrócie, np. „16–22.01 i 23–29.01.2027”. */
    dates: shortDates(P.turnusy.map((t) => t.termin)),
    /** Najniższa cena pakietu (0, gdy brak cen). */
    priceFrom: prices.length ? Math.min(...prices) : 0,
    order: P.kolejnosc ?? 99,
    hero: [pic(P.hero.glowne), pic(P.hero.boczne1), pic(P.hero.boczne2)],
    facts: P.facts,
    turnusy: P.turnusy.map((t) => `${t.nazwa}: ${t.termin}`),
    /** Nazwy turnusów z panelu („Turnus” przy jednym, „Turnus 1”, „Turnus 2” przy kilku). */
    names: P.turnusy.map((t) => t.nazwa),
    /** Same terminy turnusów, np. „16–22.01.2027”. */
    terminy: P.turnusy.map((t) => t.termin),
    /** Wolne miejsca: tylko prawdziwe liczby od Mateusza. null = nie pokazujemy. 10 i mniej = boks „Ostatnie miejsca”. */
    availability: P.turnusy.map((t) => ({ start: t.start ?? "", seats: t.wolne ?? null, total: t.wszystkie ?? null })),
    /** Turnus z 0 wolnych miejsc = wyprzedany: nie promujemy go, w formularzach zostaje jako lista rezerwowa. */
    soldOut: P.turnusy.map((t) => t.wolne === 0),
    /** Numer (od 1) pierwszego turnusu z wolnymi miejscami; domyślny wybór w boksie rezerwacji i formularzach. */
    firstOpen: Math.max(0, P.turnusy.findIndex((t) => t.wolne !== 0)) + 1,
    /** Terminy turnusów z wolnymi miejscami w skrócie (gdy wszystkie wyprzedane: wszystkie terminy). */
    openDates: shortDates((P.turnusy.some((t) => t.wolne !== 0) ? P.turnusy.filter((t) => t.wolne !== 0) : P.turnusy).map((t) => t.termin)),
    /** Trasa autokaru na mapie w sekcji „Dojazd”. Bez godziny i miejsca strona pisze, że potwierdzimy je przed wyjazdem. */
    pickups: P.pickups
      .filter((p) => p.lat !== null && p.lon !== null)
      .map((p) => ({ city: p.city, role: p.role, note: p.note, lat: p.lat!, lon: p.lon!, time: p.time || undefined, place: p.place || undefined, via: !!p.przejazd })),
    pickupsNote: P.dojazdNotka,
    packages: P.pakiety.map((p) => ({ id: p.id, name: p.nazwa, price: p.cena ?? 0 })),
    bookingNote: P.bookingNote,
    tabs,
    includedTitle: P.includedTitle,
    included: P.included,
    packagesTitle: P.packagesTitle,
    packageDetails: P.pakiety.map((p) => ({ kind: p.id, name: `Pakiet ${p.nazwa}`, price: `${p.cena ?? 0} zł`, per: p.okres, points: p.punkty })),
    packagesNote: P.packagesNote,
    day: P.day.map((x) => ({ time: x.time, text: x.text, photo: (img(x.zdjecie) ? { src: img(x.zdjecie)!, alt: x.alt } : null) as Photo | null })),
    dayNote: P.dayNote,
    attractions: P.attractions.map((x) => ({ t: x.t, d: x.d || undefined, img: img(x.zdjecie) })),
    venue: { title: P.venue.title, text: P.venue.text, facts: P.venue.facts, img: img(P.venue.zdjecie) },
    // Najpierw opinie o tym miejscu, potem pozostałe zimowe.
    reviews: reviews
      .filter((r) => r.trip === "zima" || r.trip === "oba")
      .sort((a, b) => Number(!!placeRe?.test(b.ctx + b.text)) - Number(!!placeRe?.test(a.ctx + a.text)))
      .slice(0, 3),
    faq: P.faq,
    form: P.form,
  };
}

export type WinterTrip = ReturnType<typeof build>;

export const loadWinterTrips = (reviews: Review[]): WinterTrip[] =>
  Object.entries(files)
    .map(([path, P]) => build(path.split("/").pop()!.replace(/\.json$/, ""), P, reviews))
    .sort((a, b) => a.order - b.order);
