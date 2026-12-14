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
 * Wysyłka formularzy: WŁASNY odbiornik MK SPORT na Google Apps Script (od 14.12.2026).
 * Konto mksport.zgrupowania@gmail.com, projekt „MK SPORT – odbiornik formularzy” (script.google.com),
 * kod: apps-script/odbiornik-formularzy.gs. Każde zgłoszenie: mail na mksport.zgrupowania@gmail.com
 * + wiersz w arkuszu „MK SPORT – zgłoszenia ze strony” (Dysk Google konta MK).
 * Dlaczego nie Web3Forms: darmowy plan ma filtr spamu nie do wyłączenia, który odrzucał
 * WSZYSTKIE zgłoszenia z www.mk-sport.pl i ze stagingu (przechodził tylko localhost), także stary klucz opiekuna.
 * Adres odbiornika jest z założenia publiczny (działa w przeglądarce). Zmiana kodu skryptu = „Zarządzaj wdrożeniami”
 * → edytuj → Nowa wersja (adres zostaje ten sam).
 */
export const FORM_ENDPOINT =
  "https://script.google.com/macros/s/AKfycby6L3bI_rXGq3y2vSP-1dL6BGbWxW39KP25sRpE73-M7ZTN16X7xQjq03Il1SHNVfk/exec";
