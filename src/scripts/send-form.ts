/**
 * Wysyłka formularzy przez Web3Forms. Zgłoszenie przychodzi mailem do MK SPORT.
 * Każde pole formularza z atrybutem name trafia do maila (nazwa pola = etykieta w mailu).
 * subject: temat maila, np. „Nowe zgłoszenie MK SPORT: Zimowisko Poronin 2027”.
 */
import { WEB3FORMS } from "@/data/forms";

export type SendResult = { ok: true } | { ok: false; message: string };

export async function sendForm(form: HTMLFormElement, subject: string, extra: Record<string, string> = {}): Promise<SendResult> {
  const data: Record<string, string> = {};
  new FormData(form).forEach((v, k) => {
    if (typeof v !== "string") return;
    const value = v === "on" ? "tak" : v.trim();
    data[k] = data[k] ? `${data[k]}, ${value}` : value;
  });
  // Pułapka na boty (puste, ukryte pole). Wypełnione = spam, Web3Forms je odrzuci.
  const bot = form.querySelector<HTMLInputElement>("[name=botcheck]");
  const payload = {
    access_key: WEB3FORMS.key,
    subject,
    from_name: WEB3FORMS.fromName,
    botcheck: bot?.checked ?? false,
    ...data,
    ...extra,
    "Wysłano ze strony": location.origin + location.pathname,
  };
  try {
    const res = await fetch(WEB3FORMS.endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
    });
    const json = (await res.json().catch(() => ({}))) as { success?: boolean; message?: string };
    if (res.ok && json.success) return { ok: true };
    return { ok: false, message: json.message ?? `Błąd ${res.status}` };
  } catch {
    return { ok: false, message: "Brak połączenia z internetem" };
  }
}

/** Zdarzenie dla GTM (ConsentManager.astro); bez zgody nic nie wysyła. */
export function track(event: string, params: Record<string, string> = {}) {
  (window as unknown as { mkTrack?: (e: string, p: Record<string, string>) => void }).mkTrack?.(event, params);
}

/** „23–29.01.2027” albo „Turnus 2: 23–29.01.2027” → „2027-01-23_2027-01-29” (format zdarzeń ze starej strony). */
export function termId(label: string): string {
  const m = label.match(/(\d{1,2})[–-](\d{1,2})\.(\d{2})\.(\d{4})/);
  if (!m) return "";
  const [, d1, d2, mm, y] = m;
  return `${y}-${mm}-${d1!.padStart(2, "0")}_${y}-${mm}-${d2!.padStart(2, "0")}`;
}

/** Ukryte pole-pułapka na boty, dokładane do formularza przez skrypt. */
export function addHoneypot(form: HTMLFormElement) {
  if (form.querySelector("[name=botcheck]")) return;
  const i = document.createElement("input");
  i.type = "checkbox";
  i.name = "botcheck";
  i.tabIndex = -1;
  i.autocomplete = "off";
  i.style.display = "none";
  i.setAttribute("aria-hidden", "true");
  form.prepend(i);
}

/** Komunikat o błędzie pod przyciskiem wysyłki. */
export function showError(form: HTMLFormElement, message: string | null) {
  let box = form.querySelector<HTMLElement>("[data-send-error]");
  if (!message) {
    box?.remove();
    return;
  }
  if (!box) {
    box = document.createElement("p");
    box.dataset.sendError = "";
    box.setAttribute("role", "alert");
    box.className = "rounded-2xl bg-cta/15 px-4 py-3 text-[15px] font-semibold sm:col-span-full";
    form.append(box);
  }
  box.textContent = `Nie udało się wysłać (${message}). Spróbuj jeszcze raz albo zadzwoń: 693 298 634.`;
}
