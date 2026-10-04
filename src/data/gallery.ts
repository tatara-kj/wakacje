import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { offers } from "./offers";

export interface GalleryImage { src: string; width: number; height: number }
export interface GallerySection { folder: string; title: string; subtitle: string; description: string; images: GalleryImage[] }
const imageCache = new Map<string, Promise<GalleryImage[]>>();
function readImages(folder: string) {
  if (imageCache.has(folder)) return imageCache.get(folder)!;
  const root = path.resolve(process.cwd(), "public/images");
  const dir = path.resolve(root, folder);
  if (!dir.startsWith(root + path.sep) || !fs.existsSync(dir)) return Promise.resolve([]);
  const priority = (name: string) => /^main\./i.test(name) ? 0 : /^1\./.test(name) ? 1 : 2;
  const result = Promise.all(fs.readdirSync(dir, { withFileTypes: true })
    .filter((file) => file.isFile() && /\.(jpe?g|jfif|png|webp)$/i.test(file.name))
    .map((file) => file.name)
    .sort((a, b) => priority(a) - priority(b) || a.localeCompare(b, "pl", { numeric: true }))
    .map(async (name) => {
      const metadata = await sharp(path.join(dir, name)).metadata();
      const rotated = (metadata.orientation || 1) >= 5;
      return {
        src: `/images/${encodeURIComponent(folder)}/${encodeURIComponent(name)}`,
        width: (rotated ? metadata.height : metadata.width) || 1,
        height: (rotated ? metadata.width : metadata.height) || 1,
      };
    }));
  imageCache.set(folder, result);
  return result;
}

export async function getGallerySections(lang: "pl" | "en"): Promise<GallerySection[]> {
  const sections = lang === "pl" ? [
    { folder: "jaroslawiec", title: "Jarosławiec", subtitle: "Nadmorski klimat i wakacyjna energia", description: "Wspólne aktywności, integracja i codzienna radość podczas kolonii nad morzem." },
    { folder: "ostrow-pieckowskie", title: "Ostrów Pieckowskie", subtitle: "Mazury, jezioro i aktywny wypoczynek", description: "Natura, zabawa i wspólne przygody podczas wyjazdów na Mazury." },
    { folder: "poronin-zimowy", title: "Poronin", subtitle: "Góry, narty i zimowe atrakcje", description: "Zimowe kadry, górskie krajobrazy i wspólne chwile podczas zimowiska." },
  ] : [
    { folder: "jaroslawiec", title: "Jarosławiec", subtitle: "Seaside atmosphere and summer energy", description: "Shared activities, new friendships and everyday joy at our seaside camps." },
    { folder: "ostrow-pieckowskie", title: "Ostrów Pieckowskie", subtitle: "Masuria, lakes and outdoor adventures", description: "Nature, games and shared adventures during our trips to Masuria." },
    { folder: "poronin-zimowy", title: "Poronin", subtitle: "Mountains, skiing and winter fun", description: "Winter landscapes and shared moments from our mountain camps." },
  ];
  for (const offer of offers) {
    if (offer.galleryFolder && !sections.some((section) => section.folder === offer.galleryFolder)) {
      const content = offer[lang];
      sections.push({ folder: offer.galleryFolder, title: content.title, subtitle: content.place, description: content.short });
    }
  }
  return (await Promise.all(sections.map(async (section) => ({ ...section, images: await readImages(section.folder) }))))
    .filter((section) => section.images.length > 0);
}
