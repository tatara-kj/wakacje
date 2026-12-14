/**
 * Formularze na stronie (kontakt, oddzwonienie, powiadomienia, zapytania firm):
 * kontener [data-send="Temat maila"] z <form> i <ThankYou> w środku.
 * Po wysłaniu chowamy formularz i pokazujemy podziękowanie (CSS: [data-sent]).
 * Formularz zapisów (/zapisy) ma własny skrypt, ale korzysta z tej samej wysyłki.
 */
import { addHoneypot, goToThanks, sendForm, showError, termId, track } from "./send-form";

document.querySelectorAll<HTMLElement>("[data-send]").forEach((box) => {
  const form = box.querySelector("form");
  if (!form) return;
  addHoneypot(form);
  const formType = box.dataset.formType === "callback" ? { form_type: "callback" } : {};
  form.addEventListener("focusin", () => track("form_start", formType), { once: true });
  const button = form.querySelector<HTMLButtonElement>("button[type=submit], button:not([type])");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!form.reportValidity() || form.dataset.busy) return;
    form.dataset.busy = "";
    const label = button?.textContent ?? "";
    if (button) {
      button.disabled = true;
      button.textContent = "Wysyłam…";
    }
    showError(form, null);
    const res = await sendForm(form, `MK SPORT: ${box.dataset.send || "wiadomość ze strony"}`);
    delete form.dataset.busy;
    if (button) {
      button.disabled = false;
      button.textContent = label;
    }
    if (!res.ok) return showError(form, res.message);
    const turnus = form.querySelector<HTMLSelectElement>("[name=Turnus]")?.value ?? "";
    track("lead_submit", { ...formType, ...(box.dataset.camp ? { camp: box.dataset.camp } : {}), ...(termId(turnus) ? { term: termId(turnus) } : {}) });
    box.setAttribute("data-sent", "");
    box.querySelector<HTMLElement>("[data-thanks]")?.focus?.();
    // Rodzaj strony podziękowania: data-thanks-page (np. "firma"), prośba o telefon sama z siebie = "telefon".
    const kind = box.dataset.thanksPage ?? (box.dataset.formType === "callback" ? "telefon" : "");
    goToThanks(kind ? `/dziekujemy/${kind}` : "/dziekujemy");
  });
});
