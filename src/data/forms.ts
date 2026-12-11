/** Klasy pól formularzy (wspólne dla wszystkich formularzy). */
export const field = "mt-1 w-full rounded-2xl border border-input bg-snow px-4 py-3 text-[16px] font-semibold";
export const label = "block text-sm font-semibold text-muted-foreground";

/**
 * Pomiar i zgody na cookies (Google Tag Manager, baner cookies, podgląd Instagrama przez Elfsight).
 * WŁĄCZONE od 10.12.2026. GTM ładuje się tylko na domenie mk-sport.pl (warunek w ConsentManager),
 * więc podgląd na Vercelu i wersja testowa niczego nie zliczają, choć baner cookies jest widoczny.
 * Gdy false: nie ma banera ani GTM w kodzie strony, a window.mkTrack nic nie robi.
 */
export const TRACKING_ENABLED = true;

/**
 * Wysyłka formularzy: Web3Forms (ten sam klucz co na obecnej stronie mk-sport.pl).
 * Zgłoszenia przychodzą mailem do MK SPORT. Klucz Web3Forms jest z założenia publiczny (działa w przeglądarce).
 */
export const WEB3FORMS = {
  endpoint: "https://api.web3forms.com/submit",
  key: "f1891bc0-d2c8-494a-93b8-09c276e509c6",
  fromName: "MK SPORT - strona",
};
