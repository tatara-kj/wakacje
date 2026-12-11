/**
 * Albumy galerii. Edycja w panelu Keystatic („Galeria”): src/tresci/albumy/<album>.json,
 * zdjęcia w src/assets/galeria/<album>/zdjecia/<nazwa-pliku>/plik.jpg (tak zapisuje je panel).
 * Kolejność zdjęć: jak w panelu. Nazwa pliku (np. „09”) służy do wskazania zdjęcia w kodzie: photoOf("jaroslawiec", "09").
 * Źródło pierwszych zdjęć: galeria na obecnej stronie mk-sport.pl (pobrane 23.11.2026, bez plakatów i kolaży).
 */
import type { ImageMetadata } from "astro";

const images = import.meta.glob<{ default: ImageMetadata }>("/src/assets/galeria/**/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}", { eager: true });

type AlbumJson = {
  nazwa: string;
  kolejnosc?: number | null;
  rodzaj: "zima" | "lato";
  podpis: string;
  link: string;
  zdjecia: { opis: { name: string; slug: string }; plik: string | null }[];
};
const files = import.meta.glob<AlbumJson>("../tresci/albumy/*.json", { eager: true, import: "default" });

export type GalleryPhoto = { src: ImageMetadata; alt: string; file: string };
export type Album = {
  id: string;
  /** Dawne identyfikatory z ?oboz= na starej stronie. */
  aliases: string[];
  title: string;
  kind: "zima" | "lato";
  sub: string;
  href: string;
  photos: GalleryPhoto[];
};

/** Dawne adresy albumów ze starej strony (?oboz=…). */
const aliases: Record<string, string[]> = { poronin: ["poronin-zimowy"] };

export const albums: Album[] = Object.entries(files)
  .map(([path, a]) => {
    const id = path.split("/").pop()!.replace(/\.json$/, "");
    const photos = a.zdjecia
      .filter((z) => z.plik && images[z.plik])
      .map((z) => ({ src: images[z.plik!]!.default, alt: z.opis.name, file: z.opis.slug }));
    return { id, aliases: aliases[id] ?? [], title: a.nazwa, kind: a.rodzaj, sub: a.podpis, href: a.link, photos, order: a.kolejnosc ?? 99 };
  })
  .sort((a, b) => a.order - b.order)
  .map(({ order: _o, ...a }) => a);

export const albumById = (id: string) => albums.find((a) => a.id === id || a.aliases.includes(id));

/** Zdjęcie z albumu po nazwie pliku, np. photoOf("jaroslawiec", "09"). */
export const photoOf = (album: string, file: string) => albumById(album)?.photos.find((p) => p.file === file);
