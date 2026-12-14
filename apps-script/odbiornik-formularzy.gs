/**
 * MK SPORT: odbiornik formularzy ze strony www.mk-sport.pl (Google Apps Script).
 * Konto: mksport.zgrupowania@gmail.com, projekt „MK SPORT – odbiornik formularzy”.
 * Wdrożenie: aplikacja internetowa, wykonuj jako „Ja”, dostęp „Każdy”. Usługi: Gmail API (zaawansowana usługa „Gmail”).
 *
 * Każde zgłoszenie:
 *   1) trafia do Odebranych skrzynki MK jako mail od „MK SPORT - strona” (temat taki jak w formularzu),
 *   2) trafia jako wiersz do arkusza „MK SPORT – zgłoszenia ze strony” (kopia, nic nie ginie).
 * Strona wysyła JSON (fetch POST, bez nagłówków, żeby nie było zapytania CORS preflight).
 * Kopia źródła: serwis/apps-script/odbiornik-formularzy.gs (po zmianie wkleić w edytor i wdrożyć NOWĄ WERSJĘ).
 */
const ODBIORCA = "mksport.zgrupowania@gmail.com";
const NADAWCA = "MK SPORT - strona";
// Adres widoczny przy nadawcy. Odpowiedź idzie na Reply-To (e-mail klienta albo skrzynka MK), nie tutaj.
const ADRES_NADAWCY = "formularz@mk-sport.pl";
// Etykieta Gmaila, którą dostaje każde zgłoszenie (oprócz Odebranych). Pusta = bez etykiety.
const ETYKIETA = "mk-sport";
const POMIJANE = ["subject", "botcheck", "access_key", "from_name"];
const LIMIT_NA_MINUTE = 20;

function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) || "";
    if (!raw || raw.length > 20000) return odpowiedz(false, "Nieprawidłowe zgłoszenie");
    const d = JSON.parse(raw);

    // Pułapka na boty: ukryte pole zaznaczone = bot. Udajemy sukces i nic nie wysyłamy.
    if (d.botcheck === true || d.botcheck === "true" || d.botcheck === "tak") return odpowiedz(true);

    const pola = Object.keys(d)
      .filter((k) => POMIJANE.indexOf(k) === -1)
      .map((k) => [String(k).slice(0, 80), String(d[k] == null ? "" : d[k]).slice(0, 5000)])
      .filter((p) => p[1] !== "");
    if (!pola.length) return odpowiedz(false, "Puste zgłoszenie");

    // Prosty bezpiecznik na zalew zgłoszeń.
    const cache = CacheService.getScriptCache();
    const ile = Number(cache.get("ile") || 0);
    if (ile >= LIMIT_NA_MINUTE) return odpowiedz(false, "Za dużo zgłoszeń, spróbuj za minutę");
    cache.put("ile", String(ile + 1), 60);

    const temat = String(d.subject || "MK SPORT: zgłoszenie ze strony").slice(0, 150);
    wyslijMail(temat, pola);
    try {
      zapiszWArkuszu(temat, pola);
    } catch (err) {
      console.error("Arkusz: " + err);
    }
    return odpowiedz(true);
  } catch (err) {
    console.error(err);
    return odpowiedz(false, "Błąd serwera");
  }
}

/** Sprawdzenie, czy odbiornik żyje (wejście na adres w przeglądarce). */
function doGet() {
  return odpowiedz(true, "Odbiornik formularzy MK SPORT działa");
}

function wyslijMail(temat, pola) {
  const tekst = pola.map((p) => p[0] + ": " + p[1]).join("\n");
  const wiersze = pola
    .map(
      (p) =>
        '<tr><td style="padding:6px 12px 6px 0;color:#555;vertical-align:top;white-space:nowrap"><b>' +
        esc(p[0]) +
        '</b></td><td style="padding:6px 0;white-space:pre-wrap">' +
        esc(p[1]) +
        "</td></tr>"
    )
    .join("");
  const html =
    '<div style="font-family:Arial,sans-serif;font-size:15px"><p><b>' +
    esc(temat) +
    '</b></p><table style="border-collapse:collapse">' +
    wiersze +
    "</table></div>";
  const email = pola.map((p) => p[1]).join(" ").match(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/);
  const odpowiedzDo = email ? email[0] : ODBIORCA;
  // Wkładamy wiadomość prosto do Odebranych (Gmail API, usługa zaawansowana „Gmail”), z nadawcą
  // „MK SPORT - strona”. Zwykła wysyłka (MailApp) pokazywała w skrzynce nadawcę „ja”.
  try {
    wlozDoSkrzynki(temat, tekst, html, odpowiedzDo);
  } catch (err) {
    console.error("Gmail import: " + err + " (wysyłam zwykłym mailem)");
    const opcje = { to: ODBIORCA, subject: temat, body: tekst, htmlBody: html, name: NADAWCA };
    if (email) opcje.replyTo = email[0];
    MailApp.sendEmail(opcje);
  }
}

/** Wiadomość MIME od „MK SPORT - strona” zaimportowana do Odebranych (nieprzeczytana, karta Główne). */
function wlozDoSkrzynki(temat, tekst, html, odpowiedzDo) {
  const b64 = (s) => Utilities.base64Encode(s, Utilities.Charset.UTF_8);
  const naglowek = (s) => "=?UTF-8?B?" + b64(s) + "?=";
  const granica = "mk" + Utilities.getUuid().replace(/-/g, "");
  const mime = [
    "From: " + naglowek(NADAWCA) + " <" + ADRES_NADAWCY + ">",
    "To: " + ODBIORCA,
    "Reply-To: " + odpowiedzDo,
    "Subject: " + naglowek(temat),
    "Date: " + new Date().toUTCString().replace("GMT", "+0000"),
    "MIME-Version: 1.0",
    'Content-Type: multipart/alternative; boundary="' + granica + '"',
    "",
    "--" + granica,
    "Content-Type: text/plain; charset=UTF-8",
    "Content-Transfer-Encoding: base64",
    "",
    b64(tekst).replace(/.{76}/g, "$&\r\n"),
    "--" + granica,
    "Content-Type: text/html; charset=UTF-8",
    "Content-Transfer-Encoding: base64",
    "",
    b64(html).replace(/.{76}/g, "$&\r\n"),
    "--" + granica + "--",
    "",
  ].join("\r\n");
  const raw = Utilities.base64EncodeWebSafe(mime, Utilities.Charset.UTF_8);
  const importuj = (etykiety) =>
    Gmail.Users.Messages.import(
      { raw: raw, labelIds: ["INBOX", "UNREAD", "CATEGORY_PERSONAL"].concat(etykiety) },
      "me",
      null,
      { neverMarkSpam: true, internalDateSource: "receivedTime" }
    );
  const etykiety = idEtykiety();
  try {
    importuj(etykiety);
  } catch (err) {
    if (!etykiety.length) throw err;
    // Np. etykietę usunięto albo zmieniono jej nazwę: zapominamy id i wkładamy bez etykiety.
    console.error("Import z etykietą: " + err);
    PropertiesService.getScriptProperties().deleteProperty("ETYKIETA_ID");
    importuj([]);
  }
}

/** Id etykiety ETYKIETA (zapamiętane we właściwościach skryptu); [] gdy jej nie ma. */
function idEtykiety() {
  if (!ETYKIETA) return [];
  const props = PropertiesService.getScriptProperties();
  const zapisane = props.getProperty("ETYKIETA_ID");
  if (zapisane) return [zapisane];
  try {
    const lista = Gmail.Users.Labels.list("me").labels || [];
    const e = lista.find((l) => l.name === ETYKIETA);
    if (!e) return [];
    props.setProperty("ETYKIETA_ID", e.id);
    return [e.id];
  } catch (err) {
    console.error("Etykieta: " + err);
    return [];
  }
}

function zapiszWArkuszu(temat, pola) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const arkusz = pobierzArkusz();
    const ostatnia = Math.max(arkusz.getLastColumn(), 1);
    const naglowki = arkusz.getRange(1, 1, 1, ostatnia).getValues()[0].map(String);
    if (!naglowki[0]) {
      naglowki.length = 0;
      naglowki.push("Data", "Temat");
    }
    pola.forEach((p) => {
      if (naglowki.indexOf(p[0]) === -1) naglowki.push(p[0]);
    });
    arkusz.getRange(1, 1, 1, naglowki.length).setValues([naglowki]).setFontWeight("bold");
    const wiersz = naglowki.map((h) => {
      if (h === "Data") return new Date();
      if (h === "Temat") return temat;
      const p = pola.find((x) => x[0] === h);
      return p ? p[1] : "";
    });
    arkusz.appendRow(wiersz);
  } finally {
    lock.releaseLock();
  }
}

function pobierzArkusz() {
  const props = PropertiesService.getScriptProperties();
  let id = props.getProperty("ARKUSZ_ID");
  let plik;
  if (id) {
    try {
      plik = SpreadsheetApp.openById(id);
    } catch (err) {
      plik = null;
    }
  }
  if (!plik) {
    plik = SpreadsheetApp.create("MK SPORT – zgłoszenia ze strony");
    plik.getSheets()[0].setName("Zgłoszenia").setFrozenRows(1);
    props.setProperty("ARKUSZ_ID", plik.getId());
  }
  return plik.getSheets()[0];
}

function odpowiedz(ok, wiadomosc) {
  const body = ok ? { success: true, message: wiadomosc || "OK" } : { success: false, message: wiadomosc };
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON);
}

function esc(s) {
  return String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
}

/** Uruchom raz ręcznie w edytorze: nada uprawnienia, założy arkusz i wyśle mail próbny. */
function konfiguracja() {
  const arkusz = pobierzArkusz();
  wyslijMail("MK SPORT: odbiornik formularzy uruchomiony", [
    ["Informacja", "Od teraz zgłoszenia ze strony przychodzą tutaj i do arkusza."],
    ["Arkusz", arkusz.getParent().getUrl()],
  ]);
  console.log("Arkusz: " + arkusz.getParent().getUrl());
}

/** Uruchom ręcznie: wkłada do Odebranych wiadomość próbną od „MK SPORT - strona”. */
function testNadawcy() {
  wyslijMail("MK SPORT: test nadawcy odbiornika", [["Informacja", "Ta wiadomość powinna mieć nadawcę MK SPORT - strona, a nie ja."]]);
}
