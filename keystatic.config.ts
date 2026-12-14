/**
 * Panel treści MK SPORT (Keystatic). Lokalnie: npm run dev, potem http://localhost:4322/keystatic
 * Pliki z treściami: src/tresci/, zdjęcia: src/assets/galeria/ i src/assets/zimowiska/.
 * Na produkcji (Vercel) storage zmienimy na GitHub, wtedy Mateusz loguje się kontem GitHub.
 */
import { collection, config, fields, singleton } from "@keystatic/core";

const ageOptions = [
  { label: "8–11 lat", value: "8–11" },
  { label: "12–14 lat", value: "12–14" },
  { label: "15–17 lat", value: "15–17" },
];

const ZDJECIE = "JPG albo WebP, najlepiej do 2 MB (zdjęcie z telefonu jest OK, z aparatu zmniejsz). Bez zdjęć, na których widać twarze dzieci z bliska.";

const lista = (label: string, itemLabel: string, opis?: string) =>
  fields.array(fields.text({ label: itemLabel, multiline: true }), { label, description: opis, itemLabel: (p) => p.value });

/** Zdjęcie zimowiska: plik trafia do src/assets/zimowiska/<adres>/… */
const zimaFoto = (label: string, description = ZDJECIE) =>
  fields.image({ label, description, directory: "src/assets/zimowiska", publicPath: "/src/assets/zimowiska/" });
const zimaFotoZOpisem = (label: string) =>
  fields.object(
    { zdjecie: zimaFoto("Zdjęcie"), alt: fields.text({ label: "Opis zdjęcia", description: "Co widać na zdjęciu (dla Google i osób niewidomych), np. Uczestnicy zimowiska na stoku" }) },
    { label },
  );

export default config({
  storage: { kind: "local" },
  locale: "pl-PL",
  ui: {
    brand: { name: "MK SPORT" },
    navigation: {
      Wyjazdy: ["zimowiska", "kolonieLetnie"],
      Strona: ["albumy", "opinie", "kontakt"],
    },
  },
  collections: {
    zimowiska: collection({
      label: "Zimowiska",
      path: "src/tresci/zimowiska/*",
      format: { data: "json" },
      slugField: "title",
      columns: ["kolejnosc", "miejsce"],
      schema: {
        title: fields.slug({
          name: { label: "Tytuł", description: "Np. Zimowisko Poronin 2027" },
          slug: { label: "Adres strony", description: "Końcówka adresu: mk-sport.pl/zimowiska/… (np. poronin-2027). Po publikacji nie zmieniaj, bo zepsujesz linki." },
        }),
        kolejnosc: fields.integer({ label: "Kolejność", description: "1 = główne zimowisko: to ono jest na stronie głównej, w stopce i w banerach.", defaultValue: 1 }),
        miejsce: fields.text({ label: "Miejscowość", description: "Np. Poronin. Do stopki i do wyboru opinii o tym miejscu." }),
        wiek: fields.text({ label: "Wiek", description: "Np. 8–17 lat", defaultValue: "8–17 lat" }),
        wyjazdZ: fields.text({ label: "Skąd wyjazd (krótko)", description: "Np. z Częstochowy", defaultValue: "z Częstochowy" }),
        seo: fields.object(
          {
            title: fields.text({ label: "Tytuł w Google", description: "Do ok. 60 znaków, np. Zimowisko Poronin 2027 dla dzieci 8–17 lat – MK SPORT" }),
            description: fields.text({ label: "Opis w Google", multiline: true, description: "Do ok. 155 znaków: miejsce, atrakcje, terminy, cena." }),
            ogTitle: fields.text({ label: "Tytuł przy udostępnianiu (Facebook)", description: "Puste = jak tytuł w Google." }),
            ogDescription: fields.text({ label: "Opis przy udostępnianiu", multiline: true, description: "Puste = jak opis w Google." }),
          },
          { label: "Google i Facebook" },
        ),
        hero: fields.object(
          { glowne: zimaFotoZOpisem("Duże zdjęcie"), boczne1: zimaFotoZOpisem("Małe zdjęcie 1"), boczne2: zimaFotoZOpisem("Małe zdjęcie 2") },
          { label: "Zdjęcia na górze strony", description: "Duże zdjęcie jest też na stronie głównej i w banerach." },
        ),
        turnusy: fields.array(
          fields.object({
            nazwa: fields.text({ label: "Nazwa", description: "Np. Turnus 1" }),
            termin: fields.text({ label: "Termin", description: "Np. 16–22.01.2027 (półpauza między dniami)" }),
            start: fields.date({ label: "Dzień wyjazdu", description: "Do licznika dni do wyjazdu." }),
            wolne: fields.integer({ label: "Wolne miejsca", description: "Tylko prawdziwa liczba. Puste = nie pokazujemy. 10 i mniej = boks „Ostatnie miejsca”." }),
            wszystkie: fields.integer({ label: "Wszystkie miejsca", description: "Opcjonalnie, do paska zapełnienia." }),
          }),
          { label: "Turnusy i wolne miejsca", itemLabel: (p) => `${p.fields.nazwa.value}: ${p.fields.termin.value} (wolne: ${p.fields.wolne.value ?? "?"})` },
        ),
        facts: lista("Najważniejsze fakty (pod tytułem)", "Fakt", "Pamiętaj zmienić tu terminy i cenę „od”, jeśli zmieniasz je niżej."),
        pakiety: fields.array(
          fields.object({
            id: fields.select({ label: "Rodzaj (naszywka)", options: [{ label: "START", value: "start" }, { label: "PRO", value: "pro" }], defaultValue: "start" }),
            nazwa: fields.text({ label: "Nazwa", description: "Np. START" }),
            cena: fields.integer({ label: "Cena w zł" }),
            okres: fields.text({ label: "Za ile dni", description: "Np. / 7 dni", defaultValue: "/ 7 dni" }),
            punkty: lista("Co zawiera", "Punkt"),
          }),
          { label: "Pakiety i ceny", itemLabel: (p) => `${p.fields.nazwa.value}: ${p.fields.cena.value} zł` },
        ),
        packagesTitle: fields.text({ label: "Nagłówek sekcji pakietów", defaultValue: "Który pakiet dla Twojego dziecka?" }),
        packagesNote: fields.text({ label: "Notka pod pakietami", multiline: true }),
        bookingNote: fields.text({ label: "Notka w boksie rezerwacji", defaultValue: "Nie wiesz, który pakiet? Zostaw numer, dobierzemy go razem." }),
        includedTitle: fields.text({ label: "Nagłówek „W cenie”", defaultValue: "Jedna cena, żadnych dopłat na miejscu" }),
        included: fields.array(
          fields.object({ t: fields.text({ label: "Punkt" }), d: fields.text({ label: "Opis (opcjonalnie)", multiline: true }) }),
          { label: "W cenie", itemLabel: (p) => p.fields.t.value },
        ),
        day: fields.array(
          fields.object({
            time: fields.text({ label: "Pora dnia", description: "Np. Rano" }),
            text: fields.text({ label: "Co się dzieje", multiline: true }),
            zdjecie: zimaFoto("Zdjęcie"),
            alt: fields.text({ label: "Opis zdjęcia" }),
          }),
          { label: "Plan dnia", itemLabel: (p) => p.fields.time.value },
        ),
        dayNote: fields.text({ label: "Notka pod planem dnia", defaultValue: "Chcesz znać program dzień po dniu? Zadzwoń:" }),
        attractions: fields.array(
          fields.object({
            t: fields.text({ label: "Atrakcja", description: "Np. Termy Chochołowskie" }),
            d: fields.text({ label: "Dopisek (opcjonalnie)" }),
            zdjecie: zimaFoto("Zdjęcie (opcjonalnie)"),
          }),
          { label: "Atrakcje (kafelki ze zdjęciami)", itemLabel: (p) => p.fields.t.value },
        ),
        venue: fields.object(
          {
            title: fields.text({ label: "Nazwa ośrodka" }),
            text: fields.text({ label: "Opis", multiline: true }),
            facts: lista("Fakty o ośrodku", "Fakt"),
            zdjecie: zimaFoto("Zdjęcie ośrodka"),
          },
          { label: "Ośrodek" },
        ),
        dojazdNotka: fields.text({ label: "Odręczny dopisek przy „Dojazd”", description: "Np. z Częstochowy albo Katowic. Puste = bez dopisku." }),
        pickups: fields.array(
          fields.object({
            city: fields.text({ label: "Miasto" }),
            role: fields.text({ label: "Rola", description: "Np. Start, Zbiórka po drodze, Na miejscu (ostatni punkt to cel)" }),
            note: fields.text({ label: "Opis" }),
            time: fields.text({ label: "Godzina zbiórki", description: "Np. 6:00. Puste = „potwierdzimy przed wyjazdem”." }),
            place: fields.text({ label: "Miejsce zbiórki", description: "Np. parking przy …" }),
            lat: fields.number({ label: "Szerokość geograficzna (mapa)", step: 0.01, description: "Z Google Maps: pierwsza liczba, np. 50.81" }),
            lon: fields.number({ label: "Długość geograficzna (mapa)", step: 0.01, description: "Druga liczba, np. 19.12" }),
            przejazd: fields.checkbox({ label: "Tylko przejazd (bez zbiórki)", description: "Trasa na mapie idzie przez to miasto, ale bez punktu, numeru i pozycji na liście. Np. Kraków." }),
          }),
          { label: "Dojazd i zbiórki (mapa)", itemLabel: (p) => `${p.fields.city.value}${p.fields.przejazd.value ? " (tylko przejazd)" : ""}${p.fields.time.value ? `, godz. ${p.fields.time.value}` : ""}` },
        ),
        faq: fields.array(
          fields.object({ q: fields.text({ label: "Pytanie", description: "Zawsze ze znakiem zapytania." }), a: fields.text({ label: "Odpowiedź", multiline: true }) }),
          { label: "Pytania i odpowiedzi", itemLabel: (p) => p.fields.q.value },
        ),
        form: fields.object(
          {
            title: fields.text({ label: "Nagłówek", defaultValue: "Zostaw numer, oddzwonimy" }),
            sub: fields.text({ label: "Podtytuł", multiline: true }),
            skill: lista("Odpowiedzi: jak dziecko jeździ na nartach", "Odpowiedź"),
            ages: lista("Odpowiedzi: wiek dziecka", "Odpowiedź"),
            consent: fields.text({ label: "Zgoda na kontakt", multiline: true }),
            marketing: fields.text({ label: "Zgoda na informacje (opcjonalna)", multiline: true }),
            notBooking: fields.text({ label: "Notka „to nie rezerwacja”", multiline: true }),
            done: fields.text({ label: "Tekst po wysłaniu", multiline: true }),
          },
          { label: "Formularz „Poproś o telefon”" },
        ),
      },
    }),
    kolonieLetnie: collection({
      label: "Kolonie letnie",
      path: "src/tresci/kolonie-letnie/*",
      format: { data: "json" },
      slugField: "nazwa",
      columns: ["dates", "status"],
      schema: {
        nazwa: fields.slug({
          name: { label: "Nazwa w panelu", description: "Np. Jarosławiec. Z niej powstaje adres strony." },
          slug: { label: "Adres strony", description: "Końcówka adresu: mk-sport.pl/kolonie-letnie/…" },
        }),
        kolejnosc: fields.integer({ label: "Kolejność na stronie", description: "1 = pierwsza.", defaultValue: 1 }),
        title: fields.text({ label: "Tytuł strony", description: "Np. Kolonie Jarosławiec 2027" }),
        short: fields.text({ label: "Krótki opis na karcie", description: "Jedno zdanie, np. Morze, plaża i domki w sosnowym lesie" }),
        place: fields.text({ label: "Miejsce", description: "Np. Jarosławiec, morze" }),
        region: fields.text({ label: "Region", description: "Np. Morze albo Mazury" }),
        dates: fields.text({ label: "Termin", description: "Np. 05–14.07.2027 (półpauza między dniami)" }),
        age: fields.text({ label: "Wiek (tekst)", description: "Np. 8–17 lat" }),
        ages: fields.multiselect({ label: "Grupy wiekowe (filtr)", options: ageOptions, defaultValue: ["8–11", "12–14", "15–17"] }),
        price: fields.text({ label: "Cena", description: "Np. od marca albo 2400 zł" }),
        status: fields.text({ label: "Status zapisów", description: "Np. Zapisy trwają" }),
        albumId: fields.relationship({ label: "Album ze zdjęciami", collection: "albumy", description: "Nowy album dodasz w „Galeria (albumy)”.", validation: { isRequired: true } }),
        cover: fields.object(
          {
            okladka: fields.text({ label: "Zdjęcie na okładkę", description: "„Nazwa pliku” zdjęcia z wybranego albumu (widać ją po kliknięciu zdjęcia w Galerii), np. 09" }),
            mozaika1: fields.text({ label: "Zdjęcie do mozaiki 1", description: "Jak wyżej." }),
            mozaika2: fields.text({ label: "Zdjęcie do mozaiki 2", description: "Jak wyżej." }),
          },
          { label: "Zdjęcia z albumu" },
        ),
        intro: lista("Wstęp (akapity)", "Akapit"),
        program: lista("Program i atrakcje", "Punkt programu"),
        included: lista("W cenie", "Punkt"),
        details: fields.array(
          fields.object({ t: fields.text({ label: "Nazwa", description: "Np. Termin" }), v: fields.text({ label: "Wartość" }) }),
          { label: "Szczegóły (tabelka)", itemLabel: (p) => `${p.fields.t.value}: ${p.fields.v.value}` },
        ),
        closing: fields.text({ label: "Zdanie na koniec", multiline: true }),
      },
    }),
    albumy: collection({
      label: "Galeria (albumy)",
      path: "src/tresci/albumy/*",
      format: { data: "json" },
      slugField: "nazwa",
      columns: ["rodzaj", "kolejnosc"],
      schema: {
        nazwa: fields.slug({
          name: { label: "Nazwa albumu", description: "Np. Białka Tatrzańska" },
          slug: { label: "Adres albumu", description: "Po utworzeniu nie zmieniaj, bo zdjęcia leżą w folderze o tej nazwie." },
        }),
        kolejnosc: fields.integer({ label: "Kolejność w galerii", defaultValue: 1 }),
        rodzaj: fields.select({ label: "Rodzaj", options: [{ label: "Zima", value: "zima" }, { label: "Lato", value: "lato" }], defaultValue: "lato" }),
        podpis: fields.text({ label: "Podpis", description: "Np. Kolonie nad morzem" }),
        link: fields.text({ label: "Link do wyjazdu", description: "Np. /kolonie-letnie/jaroslawiec albo /zimowiska/poronin-2027" }),
        zdjecia: fields.array(
          fields.object({
            opis: fields.slug({
              name: { label: "Opis zdjęcia", description: "Co widać na zdjęciu, np. Kajaki na jeziorze. Z opisu powstaje nazwa pliku." },
              slug: { label: "Nazwa pliku", description: "Po jej wpisaniu w kolonii zdjęcie staje się okładką albo częścią mozaiki." },
            }),
            plik: fields.image({ label: "Zdjęcie", description: ZDJECIE, directory: "src/assets/galeria", publicPath: "/src/assets/galeria/" }),
          }),
          { label: "Zdjęcia (kolejność przeciąganiem)", slugField: "opis", itemLabel: (p) => `${p.fields.opis.value.slug} · ${p.fields.opis.value.name}` },
        ),
      },
    }),
  },
  singletons: {
    opinie: singleton({
      label: "Opinie",
      path: "src/tresci/opinie",
      format: { data: "json" },
      schema: {
        opinie: fields.array(
          fields.object({
            name: fields.text({ label: "Podpis", description: "Imię i inicjał, np. Anna Z." }),
            ctx: fields.text({ label: "Kontekst", description: "Np. kolonie w Jarosławcu" }),
            trip: fields.select({
              label: "O jakim wyjeździe",
              options: [
                { label: "Ogólna", value: "" },
                { label: "Zimowisko", value: "zima" },
                { label: "Kolonie letnie", value: "lato" },
                { label: "Oba", value: "oba" },
              ],
              defaultValue: "",
            }),
            text: fields.text({ label: "Treść opinii", multiline: true }),
          }),
          { label: "Opinie (najmocniejsze na górze, kolejność przeciąganiem)", itemLabel: (p) => `${p.fields.name.value} · ${p.fields.ctx.value}` },
        ),
      },
    }),
    kontakt: singleton({
      label: "Kontakt",
      path: "src/tresci/kontakt",
      format: { data: "json" },
      schema: {
        telefon: fields.text({ label: "Telefon", description: "Np. 693 298 634" }),
        email: fields.text({ label: "E-mail" }),
        facebook: fields.url({ label: "Facebook" }),
        instagram: fields.url({ label: "Instagram" }),
        tiktok: fields.url({ label: "TikTok" }),
      },
    }),
  },
});
