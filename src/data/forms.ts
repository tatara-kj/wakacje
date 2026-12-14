/** Klasy pól formularzy (wspólne dla wszystkich formularzy). */
export const field = "mt-1 w-full rounded-2xl border border-input bg-snow px-4 py-3 text-[16px] font-semibold";
export const label = "block text-sm font-semibold text-muted-foreground";

/**
 * Pomiar i zgody na cookies (Google Tag Manager, baner cookies).
 * WŁĄCZONE od 10.12.2026. GTM ładuje się tylko na domenie mk-sport.pl (warunek w ConsentManager),
 * więc podgląd na Vercelu i wersja testowa niczego nie zliczają, choć baner cookies jest widoczny.
 * Gdy false: nie ma banera ani GTM w kodzie strony, a window.mkTrack nic nie robi.
 */
export const TRACKING_ENABLED = true;

/**
 * Wysyłka formularzy: Web3Forms, WŁASNE konto MK SPORT (mksport.zgrupowania@gmail.com, formularz „MK SPORT strona”,
 * klucz od 14.12.2026). Zgłoszenia przychodzą mailem na mksport.zgrupowania@gmail.com, panel: app.web3forms.com.
 * Stary klucz z konta poprzedniego opiekuna (f1891bc0-…) przyjmował zgłoszenia, ale od 8.12 maile nie dochodziły.
 * Klucz Web3Forms jest z założenia publiczny (działa w przeglądarce).
 */
export const WEB3FORMS = {
  endpoint: "https://api.web3forms.com/submit",
  key: "1eda27e8-9de7-4a5c-8f94-e310c4f322f0",
  fromName: "MK SPORT - strona",
};
