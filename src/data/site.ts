import type { IconName } from "@/components/Icon.astro";
import p05 from "@/assets/photos/poronin_05.jpg";
import p11 from "@/assets/photos/poronin_11.jpg";
import p16 from "@/assets/photos/poronin_16.jpg";
import p27 from "@/assets/photos/poronin_27.jpg";
import p39 from "@/assets/photos/poronin_39.jpg";
import logo from "@/assets/logo-mk-sport.png";
import kEwelina from "@/assets/kadra/ewelina.jpg";
import kEwa from "@/assets/kadra/ewa-wieczorek.jpg";
import kSylwia from "@/assets/kadra/sylwia.jpg";
import kTomasz from "@/assets/kadra/tomasz-pokorski.jpg";
import kMarta from "@/assets/kadra/marta.jpg";
import kBarti from "@/assets/kadra/barti.jpg";
import kKinga from "@/assets/kadra/kinga-owczarek.jpg"; // zdjęcie od Sebastiana (14.12.2026, WhatsApp 384 px), wyostrzone w Gemini (Nano Banana) za zgodą Sebastiana, kadr 4:5 z twarzą na środku
/** Mateusz: kadr z albumu Poronin (17), wskazany przez Sebastiana 02.12.2026; tło z dziećmi wycięte. */
import kMateusz from "@/assets/kadra/mateusz-kulig.jpg"; // zdjęcie od Mateusza (02.12.2026), kadr 4:5 z twarzą na środku, wyostrzony
import type { ImageMetadata } from "astro";
import { photoOf } from "./gallery";
import { summerTrips } from "./summer";
import { italy, italyImg } from "./italy";
import { drafts } from "./drafts";
/** Treści edytowane w panelu Keystatic (/keystatic): pliki w src/tresci/. */
import kontakt from "@/tresci/kontakt.json";
import opinieJson from "@/tresci/opinie.json";
import { loadWinterTrips } from "./winter";

export { logo };
export const phone = kontakt.telefon;
/** Źródło: stopka obecnej strony mk-sport.pl (23.11.2026). Edycja: panel, „Kontakt”. */
export const email = kontakt.email;
export const social = {
  facebook: kontakt.facebook,
  instagram: kontakt.instagram,
  tiktok: kontakt.tiktok,
};
export const phoneHref = `tel:+48${kontakt.telefon.replace(/\D/g, "").replace(/^48(?=\d{9}$)/, "")}`;

export const photos = [
  { src: p05, alt: "Stok narciarski w Zakopanem z lotu ptaka" },
  { src: p11, alt: "Zimowisko MK SPORT w Poroninie" },
  { src: p16, alt: "Uczestnicy zimowiska w Poroninie" },
  // 11.12.2026: zamiast poronin_20 (brak zgody rodzica na wizerunek dziecka) kulig z albumu Poronin.
  { src: photoOf("poronin", "13")!.src, alt: "Kulig z końmi w zimowym lesie" },
  { src: p27, alt: "Grupa na zimowisku w Poroninie" },
  { src: p39, alt: "Wspólny czas na zimowisku" },
];

export type NavItem = { label: string; href: string; children?: { label: string; href: string }[] };
export const nav: NavItem[] = [
  { label: "O nas", href: "/o-nas", children: [
    { label: "O nas", href: "/o-nas" },
    { label: "Kadra", href: "/o-nas#kadra" },
    { label: "Opinie", href: "/opinie" },
  ] },
  { label: "Zimowiska", href: "/zimowiska" },
  { label: "Kolonie letnie", href: "/kolonie-letnie" },
  { label: "Dla firm", href: "/kolonie-dla-dzieci-pracownikow" },
  { label: "Zdjęcia i filmy", href: "/galeria" },
  { label: "FAQ", href: "/faq" },
  { label: "Kontakt", href: "/kontakt" },
];

export const footerCols = [
  { title: "Dla rodziców", links: [["Jak zapisać dziecko?", "/faq/jak-zapisac-dziecko"], ["Co spakować?", "/faq/co-spakowac"], ["Płatności", "/faq/platnosci"], ["Kontakt z dzieckiem", "/faq/kontakt-z-dzieckiem"], ["Wszystkie pytania", "/faq/pytania"]] },
  { title: "MK SPORT", links: [["Zimowiska", "/zimowiska"], ["Kolonie letnie", "/kolonie-letnie"], ["Dla firm", "/kolonie-dla-dzieci-pracownikow"], ["O nas i kadra", "/o-nas"], ["Opinie rodziców", "/opinie"], ["Zdjęcia i filmy", "/galeria"], ["Kontakt", "/kontakt"]] },
] as const;

export const hero = {
  label: "Zima 2027 · Poronin",
  title: "Ferie w Poroninie",
  sub: "Tydzień w górach dla dzieci 8–17 lat. Wszystko w jednej cenie.",
  chips: ["Turnus 1: 16–22.01.2027", "Turnus 2: 23–29.01.2027", "8–17 lat", "od 2500 zł"],
};

export const packages = [
  { kind: "start" as const, cta: "Wybieram START", name: "Pakiet START", price: "2500 zł", per: "za 7 dni", text: "Pierwszy raz na nartach albo dopiero początki. Nauka z instruktorem na łagodnym wyciągu U Pyrnicki." },
  { kind: "pro" as const, cta: "Wybieram PRO", name: "Pakiet PRO", price: "2900 zł", per: "za 7 dni", text: "Dla tych, którzy już dobrze jeżdżą. Stok Małe Ciche i doskonalenie techniki." },
];

export const included = [
  "Autokar z Częstochowy",
  "Narty, buty i karnety",
  "Nocleg w OW Weronika Inn i 3 posiłki",
  "Opieka kadry 24 h i ubezpieczenie NNW",
  "Zakopane i Gubałówka",
  "Termy Chochołowskie",
  "Snowlandia",
  "Kulig z ogniskiem",
];

export type TripKind = "zima" | "lato";
/** Sekcja „Nasze wyjazdy” na stronie głównej (i lista w wyszukiwarce wyjazdów). */
export type TripTile = {
  kind: TripKind; title: string; to: string; status: string; open: boolean; text: string;
  img?: { src: ImageMetadata; alt: string };
  facts?: string[];
  links?: { label: string; sub: string; href: string }[];
};
export const trips: TripTile[] = [
  {
    kind: "zima", title: "Zimowiska", to: "/zimowiska", status: "Zapisy trwają", open: true,
    text: "Tydzień w górach: narty z instruktorem, a po południu Zakopane, termy i kulig.",
    img: { src: p11, alt: "Zimowisko MK SPORT w Poroninie" },
    facts: ["8–17 lat", "od 2500 zł"],
    links: [{ label: "Poronin 2027", sub: "16–22.01 i 23–29.01", href: "/zimowiska/poronin-2027" }],
  },
  {
    kind: "lato", title: "Kolonie letnie", to: "/kolonie-letnie", status: "Zapisy trwają", open: true,
    text: "Dziesięć dni nad morzem albo nad jeziorem, wszystko w cenie.",
    img: photoOf("jaroslawiec", "09")!,
    facts: ["8–17 lat", "cena od marca"],
    links: summerTrips.map((t) => ({ label: t.slug === "jaroslawiec" ? "Jarosławiec" : "Mazury, Ostrów Pieckowskie", sub: t.dates.replace(".2027", ""), href: `/kolonie-letnie/${t.slug}` })).concat(drafts.italy ? [{ label: "Włochy, Lido di Spina", sub: italy.datesShort, href: italy.href }] : []),
  },
];

/**
 * „Wybierz po wieku dziecka”: teksty tylko z faktów oferty, a pod nimi wyjazdy pasujące do wieku
 * (zimowisko i kolonie 8–17 lat; liczone z danych, więc zmiana wieku w ofercie zmienia panele).
 */
type AgeTrip = { label: string; sub: string; href: string };
const ageTrips = (from: number, to: number): AgeTrip[] => [
  ...(from <= 17 ? [{ label: "Zimowisko Poronin", sub: "16–22.01 i 23–29.01", href: "/zimowiska/poronin-2027" }] : []),
  ...summerTrips
    .filter(() => from <= 16)
    .map((t) => ({ label: t.slug === "jaroslawiec" ? "Kolonie Jarosławiec" : "Kolonie Mazury", sub: `${t.dates.replace(".2027", "")}${to > 16 ? ", do 16 lat" : ""}`, href: `/kolonie-letnie/${t.slug}` })),
];
export const ages = [
  { range: "8–11 lat", tone: "jade", text: "Pierwszy wyjazd bez rodziców? Na zimowisku pakiet START uczy jazdy na nartach od podstaw, a latem czeka morze albo jezioro.", trips: ageTrips(8, 11) },
  { range: "12–14 lat", tone: "ocean", text: "Zimą narty w pakiecie START albo PRO, zależnie od umiejętności. Latem dziesięć dni nad morzem albo na Mazurach.", trips: ageTrips(12, 14) },
  { range: "15–17 lat", tone: "tomato", text: "Dobrze jeżdżący wybierają PRO na stoku Małe Ciche. Na kolonie zabieramy młodzież do 16 lat.", trips: ageTrips(15, 17) },
] as const;

export type Person = {
  slug: string;
  name: string;
  role: string;
  badge: string;
  placeholder: boolean;
  /** Portret 4:5 (przycięty z plików od Mateusza, „Content i fotki do strony”, 02.12.2026). */
  photo?: ImageMetadata;
  /** Pierwsze zdanie z opisu: krótki lead pod imieniem. */
  tagline?: string;
  /** Opis z pliku „Opisy EKPIY.docx” (bez emoji, poprawione literówki, treść bez zmian). */
  bio?: string[];
  /** „W skrócie”: tylko fakty z opisu. */
  facts?: string[];
  /** Uprawnienia tej osoby. Puste: profil pokazuje ogólne zdanie o uprawnieniach kadry (jak na stronie O nas). */
  licenses?: string[];
};
const kinga: Person[] = [
  {
    // Opis od Kingi (14.12.2026), w pierwszej osobie jak w oryginale, bez emoji. Zdjęcie od 14.12.2026.
    slug: "kinga-owczarek", name: "Kinga Owczarek", role: "Wychowawczyni, nauczycielka WF-u", badge: "WYCHOWAWCZYNI · MK SPORT ·", placeholder: false, photo: kKinga,
    tagline: "Sport to moja pasja, a szczególne miejsce w moim sercu zajmują bieganie i piłka nożna.",
    bio: [
      "Jestem absolwentką Akademii Wychowania Fizycznego w Katowicach. Na co dzień pracuję w szkole podstawowej jako nauczycielka wychowania fizycznego oraz trenerka. Sport to moja pasja, a szczególne miejsce w moim sercu zajmują bieganie i piłka nożna. Uwielbiam aktywnie spędzać czas, poznawać nowe miejsca i podróżować.",
      "Podczas kolonii i obozów stawiam na dobrą atmosferę, uśmiech, wspólną zabawę i aktywność. Jestem osobą pełną energii, otwartą i zaangażowaną. Zależy mi, aby każdy uczestnik czuł się bezpiecznie, swobodnie i wrócił z wyjazdu z głową pełną pięknych wspomnień oraz nowymi przyjaźniami.",
      "Nie mogę się doczekać wspólnych przygód, sportowych wyzwań i mnóstwa pozytywnej energii! Do zobaczenia na wyjeździe!",
    ],
    facts: ["Absolwentka AWF w Katowicach", "Nauczycielka WF-u i trenerka w szkole podstawowej", "Bieganie i piłka nożna"],
  },
];
export const staff: Person[] = [
  {
    // Opis tylko z faktów ze strony (O nas, Kontakt). Bez zdjęcia karta i profil pokazałyby naszywkę MK SPORT.
    slug: "mateusz-kulig", name: "Mateusz Kulig", role: "Założyciel i organizator wyjazdów", badge: "ZAŁOŻYCIEL · MK SPORT ·", placeholder: false, photo: kMateusz,
    tagline: "Założyciel MK SPORT i organizator zimowisk oraz kolonii.",
    bio: [
      "MK SPORT to zespół pedagogów z Częstochowy, który od lat organizuje kolonie, obozy i zimowiska dla dzieci i młodzieży.",
      `Masz pytanie o wyjazd, zapisy albo dokumenty? Zadzwoń: ${phone}.`,
    ],
    facts: ["Założyciel MK SPORT", "Organizator zimowisk i kolonii", "Osoba kontaktowa dla rodziców"],
  },
  {
    slug: "ewelina-michon", name: "Ewelina Michoń", role: "Wychowawczyni i konferansjerka", badge: "WYCHOWAWCZYNI · MK SPORT ·", placeholder: false, photo: kEwelina,
    tagline: "Wulkan energii, kolorowa osobowość i kobieta, której wszędzie pełno!",
    bio: [
      "Aktywna, wymagająca, doświadczona i zawsze z poczuciem humoru. Organizatorka niezliczonych obozów harcerskich i kolonii, dla której nie ma rzeczy niemożliwych, a nuda zdecydowanie nie znajduje miejsca w programie!",
      "W wolnym czasie zamienia obozowy plan na padla, badmintona lub leśne wędrówki.",
      "A kiedy bierze do ręki mikrofon… scena należy do niej! Nasza niezastąpiona konferansjerka, mistrzyni dobrej atmosfery i specjalistka od rozkręcania każdej imprezy!",
      "Z Eweliną nie ma czasu na nudę – jest energia, charakter i przygoda na całego!",
    ],
    facts: ["Organizatorka obozów harcerskich i kolonii", "Konferansjerka i mistrzyni dobrej atmosfery", "Padel, badminton i leśne wędrówki"],
  },
  {
    slug: "ewa-wieczorek", name: "Ewa Wieczorek", role: "Opiekunka do zadań specjalnych", badge: "OPIEKUNKA · MK SPORT ·", placeholder: false, photo: kEwa,
    tagline: "Niczym kameleon dopasuje się do każdej sytuacji!",
    bio: [
      "Raz animatorka, raz tancerka, wokalistka, mediatorka, pocieszycielka, a czasem pogromczyni kolonijnego chaosu! Przyklei plasterek, zaparzy herbatkę, otrze łzy, rozwiąże konflikt, wymyśli zabawę, nakręci TikToka, zatańczy, zaśpiewa, a gdy trzeba – zamieni się w motywatorkę i osobistą trenerkę dobrego humoru!",
      "Uśmiechnięta, energiczna, z głową pełną szalonych pomysłów i poczuciem humoru. Dziecięce sprawy traktuje poważnie, ale siebie nie zawsze!",
      "Na co dzień pracuje z dziećmi i wkłada w to całe serce. Kocha przygody, wyzwania i ludzi. A kiedy nie ogarnia kolonijnego szaleństwa, można ją spotkać na siłowni, gdzie zamiast kolonijnych problemów dźwiga ciężary. Nuda? Nie zna! Energia? W pakiecie! Pomysły? Czasem trzeba ją trochę hamować!",
      "Z Ewą nie zawsze jest spokojnie, ale zawsze jest wesoło!",
    ],
    facts: ["Na co dzień pracuje z dziećmi", "Animatorka, tancerka i wokalistka", "Po godzinach na siłowni"],
  },
  {
    slug: "sylwia-ligudzinska", name: "Sylwia Ligudzińska", role: "Wychowawczyni kolonijna", badge: "WYCHOWAWCZYNI · MK SPORT ·", placeholder: false, photo: kSylwia,
    tagline: "Radosna, pełna pozytywnej energii i zaangażowania wychowawczyni kolonijna.",
    bio: [
      "Jako nauczycielka historii potrafi z pasją opowiadać o świecie, a dzięki zamiłowaniu do podróży chętnie odkrywa nowe miejsca, poznaje ludzi i różne kultury. Jest świetną organizatorką, osobą otwartą, kreatywną i zawsze gotową na nowe wyzwania.",
      "Uwielbia muzykę, spacery ze swoim psem, kontakt z kulturą oraz spotkania z przyjaciółmi. Wolny czas, szczególnie wakacje i ferie, z przyjemnością spędza na obozach z dziećmi i młodzieżą, dzieląc się z nimi swoją energią, uśmiechem i pasją do odkrywania świata.",
      "To osoba, która potrafi stworzyć wspaniałą atmosferę i sprawić, że wspólnie spędzony czas staje się niezapomnianą przygodą!",
    ],
    facts: ["Nauczycielka historii", "Podróże i poznawanie kultur", "Muzyka i spacery z psem"],
  },
  {
    slug: "tomasz-pokorski", name: "Tomasz Pokorski", role: "Wychowawca, nauczyciel WF-u", badge: "WYCHOWAWCA · MK SPORT ·", placeholder: false, photo: kTomasz,
    tagline: "Człowiek wielu talentów!",
    bio: [
      "Nauczyciel WF-u, trener męskiej Reprezentacji Polski w speedrowerze oraz drużyny Lwy Częstochowa.",
      "Miłośnik dwóch kółek, gór i dobrej zabawy! Człowiek z ogromnym poczuciem humoru, dystansem do siebie i niespożytą energią, za którą trudno nadążyć!",
      "Potrafi rozkręcić każdą ekipę, a na dodatek skrywa w sobie prawdziwy talent aktorski. Kto wie, może właśnie podczas kolonii odkryjemy w nim przyszłą gwiazdę sceny?",
      "Z Tomkiem nie ma mowy o nudzie! Jest ruch, śmiech, pozytywna energia i zabawa na całego!",
    ],
    facts: ["Nauczyciel WF-u", "Trener męskiej Reprezentacji Polski w speedrowerze", "Trener drużyny Lwy Częstochowa"],
  },
  {
    slug: "marta-modrof", name: "Marta Modrof", role: "Wychowawczyni", badge: "WYCHOWAWCZYNI · MK SPORT ·", placeholder: false, photo: kMarta,
    tagline: "Ciepła, empatyczna, potrafiąca słuchać.",
    bio: [
      "Nauczycielka wychowania przedszkolnego, nauczycielka wspomagająca i wychowawczyni na koloniach letnich. Praca z dziećmi to jej codzienność. Prywatnie lubi łapać równowagę między ciszą natury a światem kultury.",
      "Doświadczenie w zawodzie nauczyło ją indywidualnego podejścia do każdego i uważności na emocje innych. Gdy trzeba, udzieli wsparcia w trudnych sytuacjach i doda otuchy tym bardziej nieśmiałym. Zadba o to, by każde dziecko czuło się ważne i akceptowane. Na koloniach wykorzystuje swoją wiedzę, aby integrować grupę, otwierać na nowe przyjaźnie i ciekawe doświadczenia.",
      "Oprócz świetnej zabawy liczy się dla niej przede wszystkim bezpieczeństwo. Dba o to, by każdy kolonijny dzień był radosny, a dzieci wróciły do domu nie tylko z masą dobrych wspomnień, ale też z większą samodzielnością i wiarą we własne możliwości.",
    ],
    facts: ["Nauczycielka wychowania przedszkolnego", "Nauczycielka wspomagająca", "Wychowawczyni na koloniach letnich"],
  },
  {
    slug: "bartek-modrof", name: "Bartek Modrof", role: "Wychowawca", badge: "WYCHOWAWCA · MK SPORT ·", placeholder: false, photo: kBarti,
    tagline: "Rozsądny, z dużym poczuciem humoru.",
    bio: [
      "Z wykształcenia pedagog, z zawodu przedstawiciel handlowy, z zamiłowania człowiek sceny. Codzienność zamienia na próby, teatr, śpiew i występy.",
      "Ma w sobie dużo pozytywnej energii, jest otwarty na ludzi i rozmowy. Człowiek pełen humoru, dystansu do siebie i charyzmy, obdarzony radiowym głosem, którego świetnie się słucha. Te wszystkie cechy sprawiają, że świetnie łapie kontakt z dziećmi i młodzieżą.",
      "Pomimo dużego luzu w pracy jest odpowiedzialny i godny zaufania, a bezpieczeństwo stawia na pierwszym miejscu.",
    ],
    facts: ["Pedagog z wykształcenia", "Teatr, śpiew i występy", "Radiowy głos"],
  },
  ...(drafts.kinga ? kinga : []),
];

/** Profile template content. Every field is a placeholder until the person sends their details. */
export const profileTemplate = {
  since: "[rok] (do uzupełnienia)",
  bio: "Tu pojawi się krótki opis w pierwszej osobie: kim jestem, czym zajmuję się na co dzień i dlaczego jeżdżę z dziećmi na wyjazdy MK SPORT. (do uzupełnienia)",
  licenses: ["Wychowawca wypoczynku (do uzupełnienia)", "Kierownik wypoczynku (do uzupełnienia)", "Instruktor narciarstwa (do uzupełnienia)", "Pierwsza pomoc (do uzupełnienia)"],
  trips: ["poronin-2027"],
  quote: "Tu pojawi się jedno zdanie od uczestnika wyjazdu. (do uzupełnienia)",
  gallery: [1, 3, 5],
};

export const about = {
  title: "Mała ekipa z Częstochowy, którą znasz z imienia",
  heroPhoto: 2,
  // Tekst z zakładki „O nas” na obecnej stronie mk-sport.pl, podzielony na krótkie bloki (bez nowych faktów).
  lead: "Zespół pedagogów z Częstochowy, który od lat organizuje kolonie, obozy i zimowiska dla dzieci i młodzieży.",
  highlights: ["Pedagodzy pracujący na co dzień z dziećmi", "Kolonie i zimowiska od lat", "Wyjazdy z Częstochowy", "Dzieci i młodzież 8–17 lat"],
  blocks: [
    { t: "Kim jesteśmy?", d: "Na co dzień pracujemy z dziećmi w szkołach, przedszkolach i klubach sportowych. Łączy nas praca z dziećmi i tworzenie dla nich miejsca do rozwoju, zabawy i budowania dobrych wspomnień." },
    { t: "Co robimy?", d: "Od wielu lat organizujemy kolonie, obozy i wyjazdy zimowe. W programie są zajęcia sportowe, rekreacyjne i animacyjne, a doświadczenie z poprzednich lat przekłada się na dobrą organizację i bezpieczeństwo uczestników." },
    { t: "Dlaczego to robimy?", d: "Największą satysfakcję daje nam radość i wdzięczność uczestników. Co roku wprowadzamy nowe pomysły, żeby każdy wyjazd z MK SPORT był dla dziecka prawdziwą przygodą, a nie tylko chwilą poza domem." },
  ],
  quote: "Wszystko, co robimy, ma jeden cel: uśmiech na twarzach dzieci.",
  safety: [
    "Wyjazdy zgłaszane do Kuratorium Oświaty.",
    "Ubezpieczenie NNW dla każdego uczestnika.",
    "Gwarancja ubezpieczeniowa organizatora turystyki chroni wpłaty rodziców.",
    "Kadra z uprawnieniami wychowawcy i kierownika wypoczynku.",
    "Instruktorzy z uprawnieniami.",
    "Wychowawcy w ośrodku przez całą dobę.",
    "Stały kontakt z rodzicami w czasie wyjazdu.",
  ],
  documents: [
    // `v` puste: pokazuje się `fallback`. Gdy Mateusz poda numer zgłoszenia i polisę, wpisz je w `v`.
    { t: "Zgłoszenie w Kuratorium Oświaty", v: "Zimowisko Poronin 2027: turnus 1 (16–22.01.2027) nr 159/SLA/2027-Z, turnus 2 (23–29.01.2027) nr 123/SLA/2027-Z. Zgłoszenie można sprawdzić w bazie wypoczynku na wypoczynek.mein.gov.pl.", fallback: "Każdy wyjazd zgłaszamy do Kuratorium Oświaty. Numer zgłoszenia podamy na prośbę rodzica." },
    // Z certyfikatu Compensa TU S.A. VIG (PDF od Mateusza, 02.12.2026). Po `validTo` wiersz znika przy następnym buildzie: odnów gwarancję i podmień PDF.
    {
      t: "Gwarancja ubezpieczeniowa organizatora turystyki",
      v: "Compensa TU S.A. Vienna Insurance Group, nr COR756097, ważna od 02.02.2026 do 01.02.2027. Beneficjent: Marszałek Województwa Śląskiego. Gwarancja pokrywa zwrot wpłat i koszty powrotu, gdyby organizator nie zrealizował wyjazdu.",
      fallback: "",
      href: "/dokumenty/gwarancja-ubezpieczeniowa-2026.pdf",
      validTo: "2027-02-01",
    },
    { t: "Ubezpieczenie NNW", v: "", fallback: "Każdy uczestnik jest ubezpieczony od następstw nieszczęśliwych wypadków. Szczegóły polisy przekazujemy przed wyjazdem." },
    { t: "Dane firmy", fallback: "", v: "MK SPORT Mateusz Kulig, ul. Księcia Leszka Białego 1, 42-202 Częstochowa, NIP 5741906452, REGON 241724487" },
  ],
};

export const opinionsPage = {
  title: "Opinie rodziców",
  intro: "Opinie rodziców dzieci, które jeździły z nami na zimowiska i kolonie.",
  photos: [4, 1],
  more: [
    { label: "Opinie na Facebooku", href: "https://www.facebook.com/profile.php?id=100064176668643" },
    // Link do opinii Google: wpisz adres w href, a przycisk pojawi się sam.
    { label: "Opinie w Google", href: "" },
  ],
};

export const galleryPage = {
  title: "Galeria",
  note: "Zdjęcia publikujemy za zgodą rodziców.",
  albums: [
    { title: "Zimowisko Poronin", sub: "Zimowisko w Poroninie", photos: [0, 1, 2, 3, 4, 5] },
    { title: "Wcześniejsze edycje", sub: "Albumy z poprzednich wyjazdów: do uzupełnienia", photos: [] as number[] },
  ],
};

export const day = [
  { time: "Rano", text: "Stok z instruktorem", detail: "Grupa START na wyciągu U Pyrnicki, grupa PRO na Małym Cichym.", photo: 1 },
  { time: "Południe", text: "Obiad i odpoczynek", detail: "Ciepły obiad w OW Weronika Inn i chwila przerwy przed popołudniem.", photo: 2 },
  { time: "Popołudnie", text: "Wycieczka dnia", detail: "Zakopane i Gubałówka, Termy Chochołowskie, Snowlandia albo kulig.", photo: 4 },
  { time: "Wieczór", text: "Turnieje, kino, dyskoteka", detail: "Ognisko po kuligu, gry zespołowe i wieczory filmowe.", photo: 5 },
  { time: "Noc", text: "Wychowawcy czuwają całą dobę", detail: "Kadra śpi na tym samym piętrze i jest pod telefonem przez całą noc.", photo: 3 },
];

export const faq = [
  // Odpowiedzi na podstawie obecnej strony mk-sport.pl i informatora „Poronin 2027 · przed wyjazdem” (PDF).
  { q: "Co spakować?", a: "Na zimowisko: kurtkę i spodnie na stok, dwie pary rękawiczek, warstwę termiczną, ciepłe skarpety i buty zimowe. Poza stokiem przydadzą się buty sportowe, strój kąpielowy i ręcznik. Podpisz rzeczy dziecka." },
  { q: "Jak wygląda opieka?", a: "Nad całym wyjazdem czuwa doświadczona kadra pedagogiczna, a na stoku instruktorzy. O szczegóły opieki i przygotowanie dziecka zapytaj organizatora." },
  { q: "Czy dziecko bez doświadczenia sobie poradzi?", a: "Tak. Pakiet START jest właśnie dla początkujących: nauka od podstaw z instruktorem na łagodnym wyciągu." },
  { q: "Jak zapłacić?", a: "Dane do wpłaty przekazujemy po zgłoszeniu dziecka i rozmowie z organizatorem. O zaliczkę, raty i warunki rezygnacji zapytaj przed potwierdzeniem udziału." },
  { q: "Jak się zapisać?", a: "Kliknij „Zapisz dziecko” i wypełnij formularz, a my skontaktujemy się w sprawie szczegółów, dokumentów i płatności. Możesz też zadzwonić: 693 298 634." },
];

/* ---------- Kategoria: Zimowiska ---------- */
export type AgeKey = "8–11" | "12–14" | "15–17";
export const ageFilters: AgeKey[] = ["8–11", "12–14", "15–17"];

export type TripCardData = {
  slug: string; title: string; place: string; dates: string[]; age: string; ages: AgeKey[]; price: string; status: string;
  /** Zdjęcie z `photos` (zimowiska) albo podane wprost (kolonie z albumu galerii). */
  photo?: number; img?: { src: ImageMetadata; alt: string };
  /** Krótki opis pod tytułem (karty w układzie „columns”). */
  short?: string;
  /** Co jest w cenie, z ikonami (karty w układzie „columns”). */
  included?: { icon: IconName; t: string }[];
  href?: string; open?: boolean; priceNote?: string; ctaNote?: string;
};
export type ExampleTrip = { label: string; title: string; facts: { t: string; v: string }[] };
export type CrossLink = { kicker: string; title: string; text: string; href: string; cta: string };
export type CategoryData = {
  crossLink?: CrossLink;
  kind: TripKind;
  accent: "ocean" | "jade";
  mode: "trips" | "notify" | "b2b";
  /** „columns”: karty obok siebie, zdjęcie na górze, bez filtra wieku (gdy wyjazdów jest mało i wszystkie dla tego samego wieku). */
  layout?: "rows" | "columns";
  crumb: string;
  title: string;
  intro: string;
  status?: string;
  trips: TripCardData[];
  whyTitle?: string;
  why?: string[];
  faqTeaser: string[];
  highlight?: { title: string; points: string[]; details: { t: string; v: string }[] };
  example?: ExampleTrip;
  notify?: { title: string; sub: string; consent: string; done: string };
  b2b?: { types: string[]; how: { t: string; d: string }[]; form: { title: string; done: string } };
};

const TBD = "do uzupełnienia";
const notifyBox = {
  title: "Daj mi znać, gdy ruszą zapisy",
  sub: "Zostaw kontakt, a damy znać jako pierwsi.",
  consent: "Zgadzam się na kontakt w sprawie zapisów na wyjazd.",
  done: "Damy znać, gdy ruszą zapisy.",
};
const exampleSummer: ExampleTrip = {
  label: "PRZYKŁAD, dane do uzupełnienia",
  title: "Kolonie letnie 2027",
  facts: [{ t: "Miejsce", v: TBD }, { t: "Terminy", v: TBD }, { t: "Wiek", v: TBD }, { t: "Cena", v: TBD }],
};

export const categories: Record<"zimowiska" | "kolonie", CategoryData> = {
  zimowiska: {
    kind: "zima",
    accent: "ocean",
    mode: "trips",
    whyTitle: "Dlaczego zimowisko z MK SPORT?",
    crumb: "Zimowiska",
    title: "Zimowiska dla dzieci i młodzieży",
    intro: "Tydzień w górach z nartami, instruktorem i opieką kadry. Wyjazd autokarem z Częstochowy.",
    trips: [
      {
        slug: "poronin-2027",
        title: "Zimowisko Poronin 2027",
        place: "Poronin, Tatry",
        dates: ["16–22.01.2027", "23–29.01.2027"],
        age: "8–17 lat",
        ages: ["8–11", "12–14", "15–17"],
        price: "od 2500 zł",
        status: "Turnus 1: ostatnie miejsca, turnus 2: wolne miejsca",
        photo: 2,
        priceNote: "autokar, sprzęt, karnety i atrakcje w cenie",
      },
    ],
    why: [
      "Wszystko w cenie: autokar, sprzęt, karnety, nocleg, posiłki i atrakcje. Bez dopłat na miejscu.",
      "Codziennie rano narty z instruktorem, w małych grupach według umiejętności.",
      "Dwa pakiety: START dla początkujących i PRO dla tych, którzy już dobrze jeżdżą.",
      "Popołudnia poza stokiem: Zakopane, Gubałówka, Termy Chochołowskie, Snowlandia i kulig.",
      "Opieka wychowawców przez całą dobę i ubezpieczenie NNW.",
    ],
    faqTeaser: ["Co spakować?", "Jak wygląda opieka?", "Jak zapłacić?"],
  },
  kolonie: {
    kind: "lato",
    accent: "jade",
    mode: "trips",
    layout: "columns",
    whyTitle: "Dlaczego kolonie z MK SPORT?",
    crumb: "Kolonie letnie",
    title: "Kolonie letnie dla dzieci i młodzieży",
    intro: "Dziesięć dni nad morzem w Jarosławcu, nad jeziorem na Mazurach albo nad Adriatykiem we Włoszech. Wyjazd autokarem, opieka kadry MK SPORT.",
    trips: summerTrips.map((t) => ({
      slug: t.slug,
      title: t.title,
      place: t.place,
      dates: [t.dates],
      age: t.age,
      ages: t.ages,
      price: t.price,
      status: t.status,
      img: photoOf(t.albumId, t.cover[0])!,
      short: t.short,
      included: [
        { icon: "ticket", t: "Bilety" },
        { icon: "bus", t: "Autokar" },
        { icon: "bed", t: "Nocleg" },
        { icon: "utensils", t: "Posiłki" },
      ],
      href: `/kolonie-letnie/${t.slug}`,
      priceNote: "bilety, autokar, nocleg i posiłki w cenie",
      ctaNote: "program, co jest w cenie i zdjęcia",
    })).concat(drafts.italy ? [{
      slug: italy.slug,
      title: `${italy.title} 2027, ${italy.place}`,
      place: `${italy.place}, Włochy`,
      dates: [italy.dates],
      age: "dzieci i młodzież",
      ages: ["8–11", "12–14", "15–17"] as AgeKey[],
      price: "do potwierdzenia",
      status: italy.status,
      img: italyImg,
      short: italy.short,
      included: [
        { icon: "bus", t: "Autokar" },
        { icon: "bed", t: "Domki" },
        { icon: "utensils", t: "Posiłki" },
        { icon: "shield", t: "NNW" },
      ],
      href: italy.href,
      priceNote: "autokar, domki, posiłki i ubezpieczenie w cenie",
      ctaNote: "program, wycieczki i co jest w cenie",
    }] : []),
    why: [
      "Jedna cena obejmuje wszystko: bilety na atrakcje, autokar, nocleg, trzy posiłki dziennie i ubezpieczenie NNW.",
      "Kadra to pedagodzy z doświadczeniem w pracy z dziećmi.",
      "Czas spędzamy aktywnie, na świeżym powietrzu: plaża, jezioro, las i sport.",
      "Wyjazd autokarem z Częstochowy.",
    ],
    faqTeaser: ["Co spakować?", "Jak wygląda opieka?", "Jak zapłacić?"],
    crossLink: { kicker: "Dla pracodawców", title: "Kolonie dla dzieci pracowników", text: "Benefit dla firm i funduszu socjalnego. Przygotujemy ofertę dla Twojej firmy.", href: "/kolonie-dla-dzieci-pracownikow", cta: "Oferta dla firm" },
  },
};

/* ---------- Opinie (prawdziwe, nie dopisywać) ---------- */
/**
 * Wszystkie opinie z obecnej strony mk-sport.pl (23.11.2026), prawdziwe, nie dopisywać.
 * Treść bez zmian poza usunięciem emoji i uzupełnieniem interpunkcji tam, gdzie emoji rozdzielało zdania.
 * trip: o jakim wyjeździe mówi opinia (tylko gdy wynika to z jej treści). Kolejność: najmocniejsze na początku.
 */
export type Review = { name: string; ctx: string; text: string; trip: "zima" | "lato" | "oba" | null };
export const reviews: Review[] = opinieJson.opinie.map((r) => ({ ...r, trip: r.trip || null })) as Review[];

/* ---------- Zimowiska (panel: „Zimowiska”, dane: src/data/winter.ts) ---------- */
export const winterTrips = loadWinterTrips(reviews);
/** Główne zimowisko (pierwsze według kolejności w panelu): strona główna, stopka, banery. */
export const poronin = winterTrips[0]!;
