// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import react from "@astrojs/react";
import keystatic from "@keystatic/astro";

// Wersja testowa: TEST=1 npm run build:test (adres testowy, cała strona noindex, robots.txt blokuje roboty).
const TEST = process.env.TEST === "1";
const SITE = TEST ? process.env.SITE_URL ?? "https://mksport.dfirma.pl" : "https://www.mk-sport.pl";
// Panel treści Keystatic (/keystatic) na razie tylko lokalnie w `npm run dev`.
// Build statyczny (dist, dist-test) zostaje bez panelu; na Vercelu dołożymy adapter i logowanie GitHubem.
const DEV = process.argv.includes("dev");
const cms = DEV ? [react(), keystatic()] : [];

export default defineConfig({
  site: SITE,
  // Adresy bez ukośnika: /kontakt, /zimowiska/poronin-2027 (pliki kontakt.html itd.).
  trailingSlash: "never",
  build: { format: "file" },
  // Stare adresy z obecnej strony mk-sport.pl. Na serwerze warto ustawić też prawdziwe 301.
  redirects: {
    "/dla-firm": "/kolonie-dla-dzieci-pracownikow",
    "/zimowisko-poronin-2027": "/zimowiska/poronin-2027",
    "/oferta": "/",
    "/imprezy-tematyczne": "/kolonie-dla-dzieci-pracownikow",
  },
  // Poza mapą: podgląd sezonów i szablonowe profile kadry (mają noindex).
  integrations: [...cms, sitemap({ filter: (page) => !page.includes("/podglad/") && !page.includes("/dziekujemy") && !/\/(dla-firm|oferta|zimowisko-poronin-2027|imprezy-tematyczne)$/.test(page) && !/\/o-nas\/osoba-\d/.test(page) })],
  vite: { plugins: [tailwindcss()], define: { __TEST_BUILD__: JSON.stringify(TEST) } },
});
