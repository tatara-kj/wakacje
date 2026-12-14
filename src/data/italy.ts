/**
 * Wakacje we Włoszech 2027 (Lido di Spina). Źródło: tekst od Mateusza przekazany 11.12.2026.
 * Fakty bez zmian i bez dopisków. Kolonia dla dzieci z kadrą MK SPORT (potwierdził Sebastian 11.12.2026). Wyjazd z Częstochowy (Sebastian, 14.12.2026), cena od marca. Brak w źródle (do potwierdzenia u Mateusza): wiek uczestników,
 * zdjęcia ośrodka. Dopóki ich nie ma, strona ich nie pokazuje.
 */
import type { ImageMetadata } from "astro";
import aerial from "@/assets/kolonie-wlochy/okolica-lotnicze.jpg";
import beach from "@/assets/kolonie-wlochy/plaza.jpg";
import canal from "@/assets/kolonie-wlochy/kanal.jpg";
import venice from "@/assets/kolonie-wlochy/wenecja.jpg";
import sanMarino from "@/assets/kolonie-wlochy/san-marino.jpg";
import mirabilandia from "@/assets/kolonie-wlochy/mirabilandia.jpg";
import florence from "@/assets/kolonie-wlochy/florencja.jpg";
import ferrara from "@/assets/kolonie-wlochy/ferrara.jpg";
import verona from "@/assets/kolonie-wlochy/werona.jpg";
import ferrari from "@/assets/kolonie-wlochy/ferrari.jpg";

/**
 * Zdjęcia okolicy i miejsc wycieczek z Wikimedia Commons (wolne licencje, pobrane 11.12.2026,
 * zmniejszone, bez metadanych; Mirabilandia przycięta, żeby nie było widać ludzi). Licencje CC BY-SA wymagają
 * podpisu autora, licencji i źródła: lista „credits” jest pokazana na dole strony wyjazdu.
 * To NIE są zdjęcia campingu Mare e Pineta ani naszych uczestników. Zdjęcia ośrodka: do uzyskania od Mateusza.
 */
type Credit = { src: ImageMetadata; alt: string; caption: string; author: string; license: string; licenseUrl: string; source: string };
const p = (src: ImageMetadata, alt: string, caption: string, author: string, license: string, licenseUrl: string, file: string): Credit =>
  ({ src, alt, caption, author, license, licenseUrl, source: `https://commons.wikimedia.org/wiki/${file}` });
export const italyPhotos = {
  aerial: p(aerial, "Wybrzeże Lido degli Estensi z lotu ptaka: plaża, morze i sosnowy las", "Lido degli Estensi z lotu ptaka, tuż obok Lido di Spina", "Carsten Steger", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/", "File:Aerial_image_of_Lido_degli_Estensi_(view_from_the_southwest).jpg"),
  beach: p(beach, "Piaszczysta plaża nad Adriatykiem w Lido degli Estensi", "Plaża w Lido degli Estensi", "Wilfred Krause", "CC BY-SA 3.0 DE", "https://creativecommons.org/licenses/by-sa/3.0/de/deed.pl", "File:Estensi_S%C3%BCdstrand_0709.JPG"),
  canal: p(canal, "Kanał Logonovo w Lido degli Estensi, wzdłuż nabrzeża sosny", "Kanał portowy w Lido degli Estensi", "Wilfred Krause", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0/deed.pl", "File:Lido_degli_Estensi_Canale_Logonovo_Juni_2010-25.JPG"),
  venice: p(venice, "Most Rialto i gondole na Canal Grande w Wenecji", "Wenecja, most Rialto", "Saffron Blaze", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0/deed.pl", "File:Rialto_Gondoliers.jpg"),
  sanMarino: p(sanMarino, "Twierdza Guaita na skale w San Marino", "San Marino, twierdza Guaita", "Max Ryazanov", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0/deed.pl", "File:Fortress_of_Guaita_2013-09-19.jpg"),
  mirabilandia: p(mirabilandia, "Brama w kształcie zamku w parku rozrywki Mirabilandia", "Mirabilandia, brama parku", "Angelo Penone", "domena publiczna", "", "File:Mirab-img0004.JPG"),
  florence: p(florence, "Panorama Florencji z katedrą Santa Maria del Fiore", "Florencja, panorama z katedrą", "Lauramcr92", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/deed.pl", "File:Panorama_di_Firenze.jpg"),
  ferrara: p(ferrara, "Zamek Estense w Ferrarze otoczony fosą", "Ferrara, zamek Estense", "Vanni Lazzari", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/deed.pl", "File:Castello_Estense_---_Ferrara_---.jpg"),
  verona: p(verona, "Rzymska Arena w Weronie z lotu ptaka", "Werona, Arena", "Arne Müseler", "domena publiczna", "", "File:Italy_-_Verona_-_Arena.jpg"),
  ferrari: p(ferrari, "Wyścigowe Ferrari w muzeum w Maranello", "Muzeum Ferrari w Maranello", "Wistula", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0/deed.pl", "File:Ferrari-Museum_Maranello_8.JPG"),
};
export const italyCredits = Object.values(italyPhotos);

/** Zdjęcie na karty (lista kolonii, strona główna, Dla firm). */
export const italyImg = { src: italyPhotos.aerial.src, alt: italyPhotos.aerial.alt };

export const italy = {
  slug: "wlochy-2027",
  href: "/kolonie-letnie/wlochy-lido-di-spina",
  title: "Kolonie we Włoszech",
  /** Krótki opis na kartach (lista kolonii, strona główna). */
  short: "Adriatyk, plaża, aquapark i wycieczki po Włoszech",
  camp: "Camping Mare e Pineta",
  stars: 4,
  place: "Lido di Spina",
  region: "Adriatyk, Włochy",
  dates: "24.07–04.08.2027",
  datesShort: "24.07–04.08",
  nights: "9 noclegów we Włoszech",
  departure: "Częstochowa",
  status: "Zapisy trwają",
  lead: "Spędź wakacje nad Adriatykiem na campingu z bezpośrednim dostępem do plaży.",
  intro:
    "Na terenie ośrodka znajdują się aquapark z basenami, place zabaw, restauracje, siłownia i sklepy. Z campingu można przejść na promenadę w Lido degli Estensi, gdzie czekają kawiarnie, lodziarnie i restauracje.",
  amenities: [
    { t: "Plaża", d: "bezpośredni dostęp z campingu" },
    { t: "Aquapark", d: "z basenami na terenie ośrodka" },
    { t: "Boiska", d: "na campingu i przy plaży" },
    { t: "Place zabaw", d: "na terenie ośrodka" },
    { t: "Restauracje i sklepy", d: "na terenie ośrodka" },
    { t: "Siłownia", d: "na terenie ośrodka" },
    { t: "Promenada", d: "Lido degli Estensi: kawiarnie, lodziarnie i restauracje" },
  ],
  included: [
    { icon: "bus", t: "Przejazd autokarem z Częstochowy i z powrotem" },
    { icon: "bed", t: "9 noclegów w domkach typu mobile home" },
    { icon: "utensils", t: "Trzy posiłki dziennie: śniadanie, zupa i obiadokolacja" },
    { icon: "shield", t: "Opieka polskiego rezydenta, punkt medyczny i ubezpieczenie KL, NNW i BP" },
    { icon: "ball", t: "Dostęp do boisk sportowych na terenie campingu i przy plaży" },
  ],
  house: {
    text: "Domki 4–5-osobowe mają dwie oddzielne sypialnie, salon z aneksem bez możliwości gotowania oraz łazienkę z prysznicem.",
    equipment: ["dwie sypialnie", "salon z aneksem", "łazienka z prysznicem", "lodówka", "wentylator", "czajnik", "naczynia i sztućce", "poduszki, kołdry i koce"],
    bring: "Zabierz własną pościel i ręczniki.",
    hours: "Domki są dostępne od godz. 13.00 w dniu przyjazdu do godz. 9.00 w dniu wyjazdu.",
  },
  route: [
    { day: "24 lipca", time: "ok. godz. 18.00", t: "Wyjazd z Częstochowy" },
    { day: "25 lipca", time: "godz. 8.00–12.00", t: "Przyjazd do Włoch" },
    { day: "3 sierpnia", time: "godz. 18.00–20.00", t: "Wyjazd w drogę powrotną" },
    { day: "4 sierpnia", time: "godz. 8.00–12.00", t: "Powrót do Częstochowy" },
  ],
  meals: "Pierwszym i ostatnim posiłkiem jest ciepła zupa podawana około godz. 13.00.",
  trips: [
    { t: "Wenecja", photo: "venice", d: "Dostępny jest wariant z rejsem motorówką." },
    { t: "San Marino", photo: "sanMarino", d: "" },
    { t: "Mirabilandia", photo: "mirabilandia", d: "" },
    { t: "Florencja i Piza", photo: "florence", d: "" },
    { t: "Bolonia i Ferrara", photo: "ferrara", d: "Wycieczka obejmuje wizytę w obu miastach." },
    { t: "Padwa i Werona", photo: "verona", d: "" },
    { t: "Ferrari, Lamborghini i Maserati", photo: "ferrari", d: "Muzea motoryzacji." },
  ],
  extras: [
    "Opłata klimatyczna",
    "Zwrotna kaucja za dziecko",
    "Klimatyzacja w domku za dodatkową opłatą",
    "Obowiązkowe składki na Turystyczny Fundusz Gwarancyjny (TFG) i Turystyczny Fundusz Pomocowy (TFP)",
  ],
  cleaning: "Przed wyjazdem uczestnicy sprzątają domki we własnym zakresie.",
} as const;
