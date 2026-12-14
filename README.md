# Serwis MK SPORT (Astro)

Nowa strona mk-sport.pl przeniesiona z prototypu Lovable (`../lovable-export`) na Astro. Strona jest statyczna, bez Reacta. Interaktywne elementy to małe skrypty w plikach `.astro`.

## Uruchomienie

```
npm install
npm run dev      # podgląd lokalny: http://localhost:4321
npm run build    # gotowa strona w katalogu dist/
npm run preview  # podgląd zbudowanej wersji
```

## Gdzie co jest

- `src/data/site.ts`: telefon, menu, zdjęcia, oferta, kadra, opinie, Zimowisko Poronin 2027
- `src/data/parents.ts`: artykuły Dla rodziców, regulamin, polityka prywatności, zapisy, kontakt
- `src/data/season.ts`: treści sezonowe strony głównej (zima i lato) oraz miesiące przełączania
- `src/pages/`: podstrony (adres = ścieżka pliku)
- `src/components/`: elementy wspólne (nagłówek, stopka, naszywki, strzałki, karty)
- `src/assets/photos/`: zdjęcia; Astro sam robi z nich lekkie pliki WebP
- `src/styles/global.css`: kolory i czcionki z brandbooka Pomelli

## Sezon na stronie głównej

Sezon wybiera się przy budowaniu strony (kwiecień do sierpnia lato, reszta roku zima; do potwierdzenia z Mateuszem). Po zmianie miesiąca trzeba stronę zbudować ponownie, najlepiej automatycznie (np. raz w miesiącu na hostingu). Wymuszenie sezonu: `SEZON=lato npm run build`.

Podgląd obu wersji: `/podglad/zima` i `/podglad/lato` (nie są indeksowane i nie ma ich w mapie strony).

## Do zrobienia przed publikacją

- Formularze wysyłają zgłoszenia do własnego odbiornika MK SPORT na Google Apps Script (mail + arkusz; kod `apps-script/odbiornik-formularzy.gs`, adres w `src/data/forms.ts`, `src/scripts/send-form.ts`, `src/scripts/forms.ts`, zapisy: `src/pages/zapisy.astro`). Kontener formularza ma atrybut `data-send="temat maila"`, a nazwa pola (`name`) jest etykietą w mailu. Testując, nie wysyłaj prawdziwych zgłoszeń: przyjdą do Mateusza.
- Dokumenty PDF dla rodziców leżą w `public/dokumenty/` (lista i opisy: artykuł „Dokumenty” w `src/data/parents.ts`).
- Galeria: zdjęcia w `src/assets/galeria/<album>/`, kolonie letnie w `src/data/summer.ts`, filmy w `public/filmy/`.
- Cookies i pomiar: `src/components/ConsentManager.astro`. **Teraz wyłączone** przełącznikiem `TRACKING_ENABLED = false` w `src/data/forms.ts` (wersja testowa, nic się nie zlicza); przed publikacją ustawić `true`. GTM-N32TLF59 ładuje się tylko na domenie mk-sport.pl i dopiero po zgodzie (Consent Mode v2). Zdarzenia dla GTM jak na starej stronie: `window.mkTrack(...)`. Zgody zapisywane pod tym samym kluczem co na starej stronie (`mk-consent-v1`).
- Wszystkie znaczniki „do uzupełnienia” czekają na dane od Mateusza.
- Adresy są bez ukośnika na końcu (`/kontakt`). Hosting musi serwować `kontakt.html` pod `/kontakt` (Netlify, Cloudflare Pages i Vercel robią to same).

## Wersja testowa (mksport.dfirma.pl)

`npm run build:test` buduje stronę pod adres testowy (inny: `SITE_URL=https://adres npm run build:test`):
cała strona ma `noindex`, `robots.txt` blokuje roboty, `.htaccess` dodaje nagłówek `X-Robots-Tag`.
Gotowa kopia do wgrania trafia do `../dist-test` (folder obok `serwis`, nie nadpisuje go zwykły build). Całą jej zawartość, razem z ukrytym plikiem `.htaccess`, wgrać do katalogu głównego domeny.
Wersję produkcyjną buduje zwykłe `npm run build` (bez noindex, adres https://mk-sport.pl).
`public/.htaccess` obsługuje adresy bez `.html` na serwerach Apache.
