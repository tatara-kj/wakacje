import { day as winterDay, hero as winterHero, photos } from "./site";
import { photoOf } from "./gallery";

/** Season-dependent homepage content. In Astro pick the season by date with seasonByDate(). */
export type Season = "zima" | "lato";
const TBD = "do uzupełnienia";

export const seasons = {
  zima: {
    accent: "ocean" as const,
    hero: { ...winterHero, visual: "photo" as const, img: photos[2]!, primary: { label: "Zapisz dziecko", kind: "cta" as const }, secondary: { label: "Zobacz program" } },
    featured: "packages" as const,
    zimowiskaStatus: { text: "Zapisy trwają", open: true },
    dayTitle: "Jak wygląda dzień na zimowisku?",
    day: winterDay.map((d) => ({ ...d, photo: d.photo as number | null })),
  },
  lato: {
    accent: "jade" as const,
    hero: {
      label: "Lato 2027",
      title: "Kolonie letnie 2027",
      sub: "Dziesięć dni nad morzem w Jarosławcu albo nad jeziorem na Mazurach. Wyjazd autokarem z Częstochowy, wszystko w cenie.",
      chips: ["Jarosławiec 05–14.07", "Mazury 05–14.08", "8–17 lat", "Cena od marca"],
      visual: "photo" as const,
      img: photoOf("jaroslawiec", "09")!,
      primary: { label: "Zobacz kolonie", kind: "primary" as const },
      secondary: { label: "Kolonie w Jarosławcu" },
    },
    featured: "summer" as const,
    zimowiskaStatus: { text: "Zapisy od października", open: false },
    dayTitle: "Dzień na kolonii",
    day: ["Rano", "Południe", "Popołudnie", "Wieczór", "Noc"].map((time) => ({ time, text: TBD, detail: "Plan dnia na kolonii: do uzupełnienia.", photo: null as number | null })),
  },
};

/** Summer from April to August, winter otherwise. Month ranges: do potwierdzenia. */
export function seasonByDate(d: Date): Season {
  const m = d.getMonth() + 1;
  return m >= 4 && m <= 8 ? "lato" : "zima";
}
