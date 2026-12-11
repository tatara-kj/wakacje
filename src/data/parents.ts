import { faq as homeFaq, phone, poronin } from "./site";

export const lastUpdated = "23.11.2026";

export type Block =
  | { type: "p"; text: string }
  | { type: "steps"; items: { t: string; d: string }[] }
  | { type: "list"; items: string[] }
  | { type: "checklist"; groups: { t: string; items: string[] }[] }
  | { type: "facts"; items: { t: string; v: string }[] }
  | { type: "faq"; groups: { t: string; items: { q: string; a: string }[] }[] }
  | { type: "files"; items: { t: string; href: string; d: string; sign: string }[] };

export type Article = {
  slug: string;
  title: string;
  tile: string;
  lead: string;
  note?: string;
  print?: boolean;
  sections: { id: string; title: string; blocks: Block[] }[];
  related: string[];
};

const allFaq = [...poronin.faq, ...homeFaq];
const q = (question: string) => allFaq.find((f) => f.q === question)!;

export const articles: Article[] = [
  {
    slug: "jak-zapisac-dziecko",
    title: "Jak zapisać dziecko?",
    tile: "Sześć kroków od zgłoszenia do zbiórki przed wyjazdem.",
    lead: "Zapis zajmuje kilka minut. Resztę ustalamy razem przez telefon.",
    sections: [
      { id: "kroki", title: "Krok po kroku", blocks: [{ type: "steps", items: [
        { t: "Zgłoszenie", d: `Wypełnij formularz na stronie albo zadzwoń: ${phone}.` },
        { t: "Oddzwaniamy", d: "Dobieramy razem wyjazd lub pakiet do umiejętności dziecka." },
        { t: "Wpłata zaliczki", d: "Zaliczka rezerwuje miejsce. Kwotę i termin wpłaty podajemy przy potwierdzeniu zapisu." },
        { t: "Karta kwalifikacyjna", d: "Wypełniasz kartę kwalifikacyjną uczestnika. Termin jej oddania podajemy przy potwierdzeniu zapisu." },
        { t: "Dopłata", d: "Pozostałą kwotę wpłacasz do terminu, który ustalamy przy zapisie." },
        { t: "Informacja o zbiórce", d: "Przed wyjazdem wysyłamy miejsce i godzinę zbiórki w Częstochowie." },
      ] }] },
    ],
    related: ["platnosci", "co-spakowac", "dokumenty"],
  },
  {
    slug: "co-spakowac",
    title: "Co spakować?",
    tile: "Lista do wydruku: ubrania, rzeczy na stok, dokumenty.",
    lead: "Lista rzeczy na zimowisko. Zaznaczaj, co już jest w walizce, albo wydrukuj.",
    print: true,
    sections: [
      { id: "lista", title: "Lista rzeczy", blocks: [{ type: "checklist", groups: [
        { t: "Ubrania", items: ["Bielizna termoaktywna", "Ciepłe skarpety (kilka par)", "Polar lub ciepła bluza", "Wygodne ubrania na co dzień", "Piżama", "Kapcie", "Strój kąpielowy na termy"] },
        { t: "Na stok", items: ["Kurtka i spodnie narciarskie", "Rękawice (najlepiej dwie pary)", "Czapka i komin", "Gogle", "Kask (jeśli dziecko ma własny)"] },
        { t: "Kosmetyczka", items: ["Szczoteczka i pasta do zębów", "Szampon i żel", "Ręcznik", "Krem z filtrem i pomadka ochronna"] },
        { t: "Dokumenty i leki", items: ["Legitymacja szkolna", "Leki przyjmowane na stałe z opisem dawkowania"] },
        { t: "Czego nie zabierać", items: ["Cennych rzeczy i biżuterii", "Dużych kwot pieniędzy"] },
      ] }] },
    ],
    related: ["jak-zapisac-dziecko", "kontakt-z-dzieckiem", "pytania"],
  },
  {
    slug: "platnosci",
    title: "Płatności i raty",
    tile: "Zaliczka, raty, faktura, zniżki dla rodzeństwa i za polecenie.",
    lead: "Cena obejmuje wszystko, co jest w programie. Na miejscu nie ma dopłat.",
    sections: [
      // Gdy Mateusz poda kwoty i terminy, można dodać blok { type: "facts", items: [{ t: "Kwota zaliczki", v: "…" }] }.
      { id: "zaliczka", title: "Zaliczka", blocks: [{ type: "p", text: "Wpłata zaliczki rezerwuje miejsce na wybranym turnusie. Kwotę i termin wpłaty podajemy przy potwierdzeniu zapisu." }] },
      { id: "raty", title: "Raty", blocks: [{ type: "p", text: "Chcesz rozłożyć płatność na części? Zapytaj o to przy zapisie." }] },
      { id: "faktura", title: "Faktura", blocks: [{ type: "p", text: "Na życzenie wystawiamy fakturę. Poproś o nią przy zapisie." }, { type: "p", text: "Dane do przelewu przekazujemy po zgłoszeniu dziecka i rozmowie z organizatorem." }] },
      { id: "znizki", title: "Zniżki", blocks: [{ type: "p", text: `Zapisujesz rodzeństwo albo polecasz nas znajomym? Zapytaj o aktualne zniżki: ${phone}.` }] },
    ],
    related: ["jak-zapisac-dziecko", "dokumenty", "pytania"],
  },
  {
    slug: "bezpieczenstwo",
    title: "Bezpieczeństwo i opieka",
    tile: "Kto opiekuje się dziećmi na stoku, w ośrodku i w nocy?",
    lead: "Jak dbamy o dzieci w czasie wyjazdu?",
    sections: [
      { id: "zasady", title: "Zasady", blocks: [{ type: "list", items: ["Wyjazdy zgłaszane do Kuratorium Oświaty. Zimowisko Poronin 2027: turnus 1 nr 159/SLA/2027-Z, turnus 2 nr 123/SLA/2027-Z.", "Ubezpieczenie NNW.", "Gwarancja ubezpieczeniowa organizatora turystyki (Compensa TU S.A., nr COR756097): zwrot wpłat i koszty powrotu, gdyby organizator nie zrealizował wyjazdu.", "Kadra z uprawnieniami wychowawcy i kierownika wypoczynku.", "Na stoku małe grupy według umiejętności, z instruktorem i wychowawcą.", "Wychowawcy w ośrodku przez całą dobę."] }, { type: "p", text: `Masz pytanie o opiekę nad dzieckiem? Zadzwoń: ${phone}.` }] },
    ],
    related: ["kontakt-z-dzieckiem", "pytania", "dokumenty"],
  },
  {
    slug: "kontakt-z-dzieckiem",
    title: "Kontakt z dzieckiem w czasie wyjazdu",
    tile: "Telefony, godziny kontaktu i informacje od kadry.",
    lead: "Jak i kiedy możesz porozmawiać z dzieckiem?",
    sections: [
      { id: "zasady", title: "Zasady kontaktu", blocks: [{ type: "p", text: "Przez cały wyjazd jesteśmy w stałym kontakcie z rodzicami." }, { type: "p", text: `W czasie wyjazdu dzwoń do organizatora: ${phone}. Zapisz ten numer także w telefonie dziecka.` }, { type: "p", text: "O zasady korzystania z telefonów przez dzieci zapytaj przy zapisie." }] },
    ],
    related: ["bezpieczenstwo", "co-spakowac", "pytania"],
  },
  {
    slug: "dokumenty",
    title: "Dokumenty",
    tile: "Karty kwalifikacyjne, informator, upoważnienie i zasady w PDF.",
    lead: "Karty kwalifikacyjne, informator przed wyjazdem i zasady. Pliki PDF do pobrania i wydruku.",
    sections: [
      // Pliki i opisy z zakładki Zapisy na obecnej stronie mk-sport.pl (informator z 03.11.2026).
      { id: "karty", title: "Karta kwalifikacyjna", blocks: [
        { type: "p", text: "Wybierz kartę dla swojego turnusu. Część I wypełnia i podpisuje organizator, rodzic wypełnia i podpisuje część II. Sposób i termin zwrotu karty ustal z MK SPORT. Dane o zdrowiu dziecka podajesz tylko w karcie, nigdy w formularzu na stronie." },
        { type: "files", items: [
          { t: "Karta kwalifikacyjna: Poronin 16–22.01.2027", href: "/dokumenty/poronin-2027-karta-1.pdf", d: "Pakiet START i PRO. Część I ma już termin i adres, organizator datuje ją i podpisuje przed przekazaniem.", sign: "Do podpisu" },
          { t: "Karta kwalifikacyjna: Poronin 23–29.01.2027", href: "/dokumenty/poronin-2027-karta-2.pdf", d: "Pakiet START i PRO. Część I ma już termin i adres, organizator datuje ją i podpisuje przed przekazaniem.", sign: "Do podpisu" },
          { t: "Karta kwalifikacyjna: pozostałe wyjazdy", href: "/dokumenty/karta-kwalifikacyjna.pdf", d: "Urzędowy wzór. Poproś organizatora o egzemplarz z wypełnioną i podpisaną częścią I dla Twojego turnusu.", sign: "Do podpisu" },
        ] },
      ] },
      { id: "przed-wyjazdem", title: "Przed wyjazdem", blocks: [
        { type: "files", items: [
          { t: "Poronin 2027: przed wyjazdem", href: "/dokumenty/poronin-informator.pdf", d: "Informator dla rodzin z obu turnusów: pakiety, nocleg, dojazd, sprzęt i co spakować.", sign: "Do przeczytania" },
          { t: "Zasady na obozie", href: "/dokumenty/bezpieczenstwo-uczestnika.pdf", d: "Do przeczytania razem z dzieckiem: w grupie, na stoku i w wodzie, gdy coś się dzieje.", sign: "Do przeczytania" },
          { t: "Upoważnienie do odbioru dziecka", href: "/dokumenty/odbior-dziecka.pdf", d: "Gdy dziecko odbiera inna osoba. Uzgodnij odbiór z MK SPORT, wypełnij i podpisz formularz.", sign: "Do podpisu" },
        ] },
      ] },
      { id: "zasady", title: "Zasady i zmiany", blocks: [
        { type: "files", items: [
          { t: "Gwarancja ubezpieczeniowa organizatora turystyki", href: "/dokumenty/gwarancja-ubezpieczeniowa-2026.pdf", d: "Certyfikat Compensa TU S.A. Vienna Insurance Group, nr COR756097, ważny od 02.02.2026 do 01.02.2027. Chroni wpłaty rodziców.", sign: "Do wglądu" },
          { t: "Zasady zgłoszeń i udziału", href: "/dokumenty/zasady-zgloszen.pdf", d: "Przeczytaj przed zgłoszeniem i wpłatą. Indywidualne warunki umowy dostaniesz od organizatora.", sign: "Do przeczytania" },
          { t: "Zmiana lub rezygnacja z wyjazdu", href: "/dokumenty/zmiana-rezygnacja.pdf", d: "Wzory wiadomości o zmianie albo rezygnacji. Wybierz jeden i wyślij do MK SPORT. Samo pobranie niczego nie zmienia.", sign: "Wzór wiadomości" },
          { t: "Korzystanie ze strony i formularzy", href: "/dokumenty/regulamin-serwisu.pdf", d: "Zasady korzystania ze strony i formularzy oraz zgłaszania problemów.", sign: "Do przeczytania" },
        ] },
        { type: "p", text: "Polityka prywatności jest na osobnej stronie: mk-sport.pl/polityka-prywatnosci." },
      ] },
    ],
    related: ["jak-zapisac-dziecko", "platnosci", "pytania"],
  },
  {
    slug: "pytania",
    title: "Pytania i odpowiedzi",
    tile: "Wszystkie odpowiedzi w jednym miejscu, pogrupowane tematycznie.",
    lead: "Najczęstsze pytania rodziców. Nie ma tu Twojego? Zadzwoń, chętnie odpowiemy.",
    sections: [
      { id: "faq", title: "Pytania", blocks: [{ type: "faq", groups: [
        { t: "Zapisy", items: [q("Jak się zapisać?")] },
        { t: "Płatności", items: [q("Jak zapłacić?"), q("Jak wyglądają płatności i rezerwacja?")] },
        { t: "Opieka", items: [q("Jak wygląda opieka?")] },
        { t: "Na miejscu", items: [q("Co spakować?"), q("Czy sprzęt i karnety są w cenie?")] },
        { t: "Zimowisko", items: [q("Czy dziecko musi umieć jeździć na nartach?"), q("Skąd jest wyjazd?")] },
      ] }] },
    ],
    related: ["jak-zapisac-dziecko", "platnosci", "bezpieczenstwo"],
  },
];

export const parentsHub = {
  title: "Wszystko, co rodzic chce wiedzieć przed wyjazdem",
  intro: "Zapisy, płatności, pakowanie i opieka. Krótko i konkretnie.",
};

export const legal = {
  // Treść z dokumentów PDF z obecnej strony mk-sport.pl: „Zasady zgłoszeń i udziału” oraz „Korzystanie ze strony i formularzy” (03.11.2026).
  regulamin: {
    title: "Regulamin",
    paragraphs: [
      { t: "Organizator i strona", items: ["Stronę mk-sport.pl prowadzi MK SPORT Mateusz Kulig, ul. Księcia Leszka Białego 1, 42-202 Częstochowa, NIP 5741906452, REGON 241724487.", "Oferty przeglądasz i dokumenty pobierasz bezpłatnie. Do korzystania ze strony nie potrzebujesz konta."] },
      { t: "Zgłoszenie dziecka", items: ["Na stronie Zapisz dziecko wybierasz wyjazd i termin, podajesz dane uczestnika oraz kontakt do rodzica lub opiekuna. Formularz prośby o telefon służy tylko do zamówienia kontaktu.", "Komunikat na stronie potwierdza wysłanie zgłoszenia. Dostępność miejsca ustalasz z organizatorem. Przed decyzją sprawdź cenę całkowitą, program, świadczenia w cenie, ubezpieczenie i warunki umowy dla konkretnego wyjazdu."] },
      { t: "Płatność, zmiana i rezygnacja", items: ["Przed wpłatą uzyskaj od MK SPORT warunki płatności i rezygnacji dla swojego turnusu i zachowaj treść ustaleń.", "Aby zgłosić zmianę lub rezygnację, skontaktuj się z organizatorem i podaj wyjazd oraz turnus. Możesz skorzystać ze wzoru wiadomości w Dokumentach dla rodziców."] },
      { t: "Karta kwalifikacyjna i zbiórka", items: ["Po otrzymaniu karty z podpisem organizatora w części I rodzic wypełnia i podpisuje część II. Dane medyczne podajesz w karcie, nigdy w formularzu na stronie.", "Przed wyjazdem potwierdź miejsce i godzinę odjazdu oraz odbioru. Jeśli po dziecko ma przyjść inna osoba, uzgodnij to z organizatorem i przygotuj upoważnienie."] },
      { t: "Formularze na stronie", items: ["Podaj prawdziwe dane, które masz prawo przekazać. Zabronione jest przesyłanie treści bezprawnych. Do czasu wysłania możesz poprawić dane albo zamknąć formularz.", "Strona pokazuje wynik wysyłki. Gdy widzisz błąd, sprawdź połączenie i spróbuj ponownie albo skontaktuj się z organizatorem."] },
      { t: "Problemy ze stroną i reklamacje", items: ["Opisz, z której funkcji korzystasz, datę i treść błędu oraz podaj adres do odpowiedzi. Zgłoszenie wyślij e-mailem na mksport.zgrupowania@gmail.com albo pocztą na adres organizatora. Na zrzutach ekranu zasłoń dane dziecka.", "Indywidualne warunki umowy o wyjazd dostajesz od organizatora."] },
    ],
  },
  // Na podstawie polityki z obecnej strony mk-sport.pl (aktualizacja 20.10.2026), dopasowanej do nowej strony:
  // bez Google Tag Manager, Clarity, Meta Pixel i Elfsight, bo nowa strona ich nie używa. Po dodaniu analityki: uzupełnić + baner zgód.
  prywatnosc: {
    title: "Polityka prywatności",
    paragraphs: [
      { t: "Administrator i kontakt", items: ["MK SPORT Mateusz Kulig, ul. Księcia Leszka Białego 1, 42-202 Częstochowa. NIP 5741906452, REGON 241724487.", `Kontakt w sprawie danych: mksport.zgrupowania@gmail.com, tel. ${phone}.`] },
      { t: "Jakie dane otrzymujemy?", items: ["W formularzu zapisów: imię i nazwisko rodzica, telefon, e-mail, imię i nazwisko dziecka, datę urodzenia, wybrany wyjazd i termin, miejsce wyjazdu oraz dodatkowe informacje, które zdecydujesz się przekazać. W formularzach kontaktu i prośby o telefon: imię, telefon lub e-mail i treść wiadomości.", "Dane uczestnika podaje rodzic lub opiekun prawny. Nie podawaj w formularzach danych o zdrowiu ani numeru PESEL."] },
      { t: "Cele i podstawy przetwarzania", items: ["Obsługujemy zapytania i zgłoszenia oraz działania podejmowane na Twoje żądanie przed zawarciem umowy, a potem realizujemy umowę o wyjazd (art. 6 ust. 1 lit. b RODO).", "Odpowiadamy na pozostałą korespondencję i chronimy nasze prawa na podstawie uzasadnionego interesu (art. 6 ust. 1 lit. f RODO).", "Dokumentację organizatora wypoczynku i rozliczenia przetwarzamy, żeby wykonać obowiązki prawne (art. 6 ust. 1 lit. c RODO).", "Informacje o kolejnych wyjazdach wysyłamy tylko po odrębnej, dobrowolnej zgodzie, którą możesz w każdej chwili wycofać. Ta zgoda nie jest warunkiem odpowiedzi na zapytanie ani udziału w wyjeździe."] },
      { t: "Odbiorcy danych", items: [`Formularze obsługuje Web3Forms, który przekazuje zgłoszenie do organizatora. Pocztę obsługuje Google (Gmail). Stronę utrzymuje zewnętrzny dostawca usług hostingowych.`, "Po Twojej zgodzie: Google (Tag Manager, Analytics, reklamy), Meta Platforms (pomiar reklam), Microsoft (Clarity) i Elfsight (podgląd Instagrama).", "Dostęp do zgłoszeń mają osoby upoważnione do ich obsługi. W zakresie potrzebnym do organizacji wyjazdu dane mogą otrzymać kadra, przewoźnik, ośrodek i ubezpieczyciel, a gdy wymagają tego przepisy, właściwe organy.", "Kliknięcie odnośnika do Facebooka lub Instagrama otwiera osobny serwis, w którym obowiązują jego zasady prywatności."] },
      { t: "Jak długo przechowujemy dane?", items: ["Zapytania, które nie skończyły się umową: do 12 miesięcy od ostatniego kontaktu.", "Dane związane z umową: przez czas jej wykonania i okres wymagany do rozliczeń lub ochrony roszczeń.", "Dokumentację zgłoszenia wypoczynku i dokumentację wypoczynku: 5 lat od usunięcia zgłoszenia z bazy wypoczynku. Dokumenty podatkowe: przez okres wymagany przepisami podatkowymi.", "Dane do informacji o kolejnych wyjazdach: do wycofania zgody."] },
      { t: "Twoje prawa", items: ["Na zasadach z RODO możesz żądać dostępu do danych i ich kopii, sprostowania, usunięcia, ograniczenia przetwarzania i przeniesienia danych, wnieść sprzeciw wobec przetwarzania na podstawie uzasadnionego interesu oraz wycofać zgodę. Rodzic lub opiekun działa także w sprawie danych dziecka.", "Możesz wnieść skargę do Prezesa Urzędu Ochrony Danych Osobowych: ul. Stanisława Moniuszki 1A, 00-014 Warszawa, uodo.gov.pl."] },
      { t: "Dobrowolność i bezpieczeństwo", items: ["Podanie danych jest dobrowolne, ale pola wymagane są potrzebne do obsługi formularza. Nie podejmujemy wobec Ciebie decyzji wyłącznie w sposób zautomatyzowany. Połączenia ze stroną i usługą formularzy są szyfrowane."] },
      { t: "Dostawcy poza EOG", items: ["Dostawcy infrastruktury, poczty, formularzy, pomiaru i treści zewnętrznych mogą przetwarzać dane poza Europejskim Obszarem Gospodarczym. Stosuje się wtedy mechanizmy ochrony przewidziane w RODO, na przykład standardowe klauzule umowne albo decyzję o odpowiednim stopniu ochrony. Szczegóły podamy na Twoją prośbę."] },
      { t: "Cookies i treści zewnętrzne", id: "cookies", items: [
        "W pamięci przeglądarki zapisujemy Twój wybór w sprawie cookies na 180 dni. Bez zgody strona nie używa cookies analitycznych ani marketingowych. Czcionki są przechowywane na naszym serwerze. Formularz wysyła dane do Web3Forms dopiero po kliknięciu przycisku wysyłki.",
        "Po zgodzie na analitykę lub marketing ładujemy Google Tag Manager. Pomiar analityczny i marketingowy zależy od udzielonych zgód (Google Consent Mode). Narzędzia mogą zapisywać cookies: Google _ga (do 2 lat), Meta _fbp i _fbc (do 90 dni), Microsoft Clarity _clck (do roku) i _clsk (1 dzień). Pola formularzy są maskowane dla Clarity. Nie przekazujemy treści formularzy ani danych dziecka jako parametrów zdarzeń pomiarowych.",
        "Podgląd Instagrama (Elfsight) ładuje się dopiero po zgodzie na treści zewnętrzne. Wybór możesz zmienić albo wycofać przyciskiem poniżej i w stopce strony.",
      ] },
    ],
  },
};

export const signup = {
  title: "Zapisz dziecko",
  intro: "Trzy krótkie kroki. Po zgłoszeniu skontaktujemy się w sprawie szczegółów, dokumentów i płatności.",
  steps: ["Wyjazd", "Dziecko", "Rodzic"],
  skill: ["nie jeździ", "jeździ niepewnie", "jeździ dobrze"],
  consent: "Potwierdzam, że podane dane są prawidłowe, i zgadzam się na kontakt w sprawie wyjazdu.",
  privacy: "Administratorem danych jest MK SPORT Mateusz Kulig, ul. Księcia Leszka Białego 1, 42-202 Częstochowa. Dane służą obsłudze zgłoszenia i kontaktowi w sprawie wyjazdu.",
  health: "Nie wpisuj w formularzu danych o zdrowiu dziecka ani numeru PESEL. Te informacje podajesz w karcie kwalifikacyjnej.",
  thanks: "Dziękujemy, zgłoszenie zostało wysłane.",
  thanksNote: "Skontaktujemy się w sprawie szczegółów wyjazdu, terminu i płatności. Kartę kwalifikacyjną i dokumenty znajdziesz w Dla rodziców, w części Dokumenty.",
  after: [
    "Zgłoszenie trafia na adres e-mail organizatora.",
    "Kontaktujemy się w sprawie szczegółów i potwierdzenia miejsca.",
    "Dane do wpłaty przekazujemy po zgłoszeniu.",
    "W razie pytań zadzwoń albo napisz.",
  ],
  faq: [
    { q: "Jak wygląda zgłoszenie dziecka na wyjazd?", a: "Wypełniasz formularz na stronie, a my kontaktujemy się w sprawie szczegółów, dokumentów i płatności." },
    { q: "Kiedy dostanę dane do wpłaty?", a: "Dane do wpłaty przekazujemy po zgłoszeniu dziecka i rozmowie z organizatorem." },
    { q: "Skąd jest wyjazd?", a: "Wyjazd jest z Częstochowy i okolic. Szczegóły transportu przekazujemy przy zapisach." },
    { q: "W jakim wieku są uczestnicy?", a: "Na wszystkie nasze wyjazdy, zimowisko w Poroninie i kolonie w Jarosławcu i na Mazurach, zapisujemy dzieci i młodzież w wieku 8–17 lat." },
    { q: "Mam jeszcze pytania. Co zrobić?", a: "Zadzwoń albo napisz. Dane kontaktowe są obok formularza i na stronie Kontakt." },
  ],
};

export const contact = {
  title: "Kontakt",
  intro: "Najszybciej przez telefon. Odbieramy i oddzwaniamy.",
  email: "mksport.zgrupowania@gmail.com",
  address: "ul. Księcia Leszka Białego 1, 42-202 Częstochowa",
  company: "MK SPORT Mateusz Kulig",
  ids: "NIP 5741906452 · REGON 241724487",
  /** Godziny kontaktu: wpisz np. "pon.–pt. 9:00–17:00", a pojawią się na stronie Kontakt. */
  hours: "" as string,
  hoursFallback: "Najszybciej przez telefon. Jeśli nie odbierzemy, oddzwonimy.",
  facebook: { label: "MK SPORT na Facebooku", href: "https://www.facebook.com/profile.php?id=100064176668643" },
  instagram: { label: "@_m_k_sport_ na Instagramie", href: "https://www.instagram.com/_m_k_sport_/" },
  tiktok: { label: "@mksport.pl na TikToku", href: "https://www.tiktok.com/@mksport.pl" },
};
