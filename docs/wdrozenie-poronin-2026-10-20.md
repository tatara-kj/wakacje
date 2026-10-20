# Wdrożenie materiałów Poronin 2027

## Wdrożony zakres

- Podstrona `/zimowisko-poronin-2027` i wersja `/en/zimowisko-poronin-2027`: dwie oferty, porównanie poziomów jazdy, program, baza, rzeczywiste opinie, FAQ i formularz kontaktowy. Link do podstrony widoczny nad główną treścią Start i Oferty.
- Oddzielne START/PRO pozostają w ofertach. Ceny bazowe i strukturalne terminy landingu pochodzą z tych ofert, także w wersji angielskiej; nie z kopii makiety.
- Rzeczywista wysyłka prośby o kontakt przez istniejącą konfigurację Web3Forms, z blokadą powtórzeń podczas wysyłania, obsługą błędów i podziękowaniem dopiero po potwierdzeniu API. Opcjonalny e-mail i zgoda na kolejne wyjazdy.
- Polityka prywatności PL/EN, informacje przy obu formularzach, dane formalne na Kontakt i linki w stopkach.
- Zarządzanie zgodami: odrębne kategorie analityki, marketingu i treści zewnętrznych, odmowa, ponowny wybór, wycofanie, ważność preferencji 180 dni. Wycofanie przeładowuje stronę, aby usunąć uruchomione skrypty.
- Instagram/Elfsight nie ładuje się przed zgodą na treści zewnętrzne. Czcionki przeniesione lokalnie w formacie WOFF2 wraz z licencjami OFL.
- Obsługa pomiaru i weryfikacji domen. `Lead`/`generate_lead` po rzeczywistym sukcesie, start formularza, kliknięcia telefonu/e-maila i wejście na Poronin. Zamknięta lista dozwolonych metadanych; bez kontaktów, danych dziecka, treści formularza i fikcyjnego przychodu.
- Mapa strony obejmuje nowe adresy i obie wersje językowe; dedykowany obraz podglądu Poronina.

## Obsługa w TinaCMS

1. **2. OFERTY**: ceny, terminy, wiek, zakwaterowanie, wyżywienie, transport i program START/PRO. Ukrycie jednej oferty nie zmienia etykiety drugiego pakietu.
2. **13. PORONIN — podstrona kampanii**: tytuły, wstęp, dla kogo są pakiety, plan dnia i pytania/odpowiedzi PL/EN. Zachować kolejność identyfikatorów START, PRO. Daty i ceny edytować w OFERTACH.
3. **14. PRYWATNOŚĆ — dane i polityka**: dane administratora i teksty PL/EN. Te same dane formalne wykorzystują podstrony Kontakt i informacje przy formularzach.
4. **15. POMIAR — analityka i weryfikacje**: prawdziwe identyfikatory i przełącznik pomiaru; wartości tagów weryfikacyjnych bez otaczającego HTML.

Po Save poczekać na zakończenie publikacji Vercel. Schemat Tina i plik blokady są aktualizowane razem; produkcyjny build nadal wymaga kontroli TinaCloud.

## Włączenie pomiaru

Przeszukano konfigurację repozytorium, metadane zmiennych Vercel i powiązaną korespondencję. W projekcie są tylko zmienne TinaCMS. Nie znaleziono prawdziwych identyfikatorów GTM, GA4, Meta Pixel ani Clarity. Pomiar pozostaje wyłączony, a formularze działają niezależnie od niego.

- Bez GTM: wpisać dostępne identyfikatory GA4/Pixel/Clarity w CMS i włączyć pomiar. Zewnętrzne skrypty będą uruchamiane według udzielonych kategorii zgód. W GA4 oznaczyć `generate_lead` jako zdarzenie kluczowe.
- Z GTM: wpisać kontener i włączyć pomiar. Nie są dodatkowo ładowane bezpośrednie integracje, żeby nie podwajać zdarzeń. W kontenerze skonfigurować wyzwalacze `lead_submit`, `form_start`, `click_phone`, `click_email`, `view_poronin`; `lead_submit` mapować na Meta Lead i GA4 generate_lead. Zastosować wymagania właściwej zgody dla KAŻDEGO tagu, również firm trzecich. Same wbudowane sprawdzenia Google nie są równoznaczne z pełnym zablokowaniem żądań przed zgodą.
- Testować w GTM Preview, GA4 DebugView i Meta Test Events. Przy zmianie konfiguracji najpierw wykonać odmowę i sprawdzić brak odpowiednich żądań, potem selektywne zgody i wycofanie.
- Nie dodawać danych osobowych do dataLayer, adresów URL ani parametrów zdarzeń. Clarity ma maskowanie formularzy; nie usuwać atrybutów `data-clarity-mask`.

Konfiguracja kont, płatności, akceptowanie warunków Meta, udostępnianie baz rodziców i nadawanie dostępów nie były wykonywane. Formularz Meta i jego integracja z arkuszem/CRM są osobną konfiguracją; sam landing nie tworzy tych połączeń.

## Dane organizatora i źródła

Wyszukanie po pełnej nazwie MK SPORT Mateusz Kulig oraz NIP dało zgodne dane nazwy, adresu, NIP i REGON w katalogach firm. NIP, REGON i adres dodatkowo potwierdzono w oficjalnym wykazie Ministerstwa Finansów 20.10.2026:

- https://wl-api.mf.gov.pl/api/search/nip/5741906452?date=2026-10-20
- https://www.gowork.pl/opinie_czytaj,27175497
- https://monitorfirm.pb.pl/firma/mk-sport-mateusz-kulig/wlasciciel/

Nie wyciągano wniosków o statusie CEIDG na podstawie katalogów; ich daty/statusy bywają rozbieżne. Na stronie nie opublikowano takich twierdzeń.

Poprawiono wzór polityki: dokumentacja wypoczynku 5 lat od usunięcia zgłoszenia z bazy, aktualny adres UODO. Nie opublikowano roboczych deklaracji o narzędziach jako już działających ani niepotwierdzonych zabezpieczeń kont.

- https://wypoczynek.men.gov.pl/artykul/Przez%20jaki%20czas%20organizator%20powinien%20przechowywa%C4%87%20dokumentac
- https://uodo.gov.pl/p/kontakt
- https://developers.google.com/tag-platform/security/concepts/consent-mode

## Weryfikacja

- Kompilacja: 19 stron, w tym cztery nowe adresy PL/EN.
- TypeScript i 12 testów: poprawne. Test rzeczywistego kodu zgód sprawdza brak providerów przed wyborem, rozdzielenie kategorii, odrzucenie danych osobowych i przeładowanie przy wycofaniu.
- Audyt Tina: 15 kolekcji, poprawny; schemat zawiera trzy nowe kolekcje.
- Statyczna kontrola 1060 lokalnych odwołań: brak brakujących plików/kotwic. Mapa ma 18 indeksowalnych adresów.
- Przeglądarka: wybór PRO przekazywany do formularza; wysyłka do lokalnego odbiorcy zastępującego Web3Forms potwierdziła sukces i błąd, brak wymaganej zgody marketingowej i możliwość ponowienia po błędzie. Nie wysyłano maila testowego do organizatora.
- Zgody w przeglądarce: przed wyborem brak zewnętrznych skryptów; po włączeniu treści zewnętrznych Instagram ładuje Elfsight; po wycofaniu skrypt znika, a informacja o zablokowanej treści powraca.
- Widoki 1280 i 390 px: brak poziomego przepełnienia. Wersja EN i mobilny nagłówek sprawdzone.

## Materiały wymagające potwierdzenia organizatora

Nie wpisano kwot zaliczki, konkretnych rat/rabatów, numeru zgłoszenia wypoczynku, liczby wolnych miejsc ani niepotwierdzonych szczegółów ośrodka. W FAQ wskazano kontakt w tych sprawach. Przykładowa opinia i „12 miejsc” z kreacji reklamowych nie trafiły na stronę. Zasady wizerunku do płatnych reklam pozostają do ustalenia przed publikacją reklam. Nieużywane, puste dokumenty PDF nie otrzymały wymyślonej treści.
