/**
 * Reguły polskiego składu (twarda spacja   zamiast zwykłej):
 * 1. Jednoliterowe wyrazy (a, i, o, u, w, z) nie zostają na końcu wiersza.
 * 2. Skróty przed wyrazem (np., ok., nr, ul., tel., godz., tzw., m.in., tj., św., r.) idą z następnym wyrazem.
 * 3. Liczba nie odrywa się od tego, co po niej (8 lat, 30 zł, 5 dni, 15%).
 * 4. Grupy cyfr (693 298 634, 2 500) się nie rozdzielają.
 * 5. Półpauza i pauza nie zaczynają wiersza (twarda spacja przed nimi).
 * 6. W nagłówkach (h1–h4) także krótkie przyimki i spójniki (dla, nad, na, do, od…) idą z następnym wyrazem,
 *    żeby tytuł nie łamał się po „dla” czy „na”.
 * 7. Kod pocztowy (42-202) i zakresy (8–17, 16–22.01.2027) nie łamią się; NIP, REGON, KRS, PESEL, BDO trzymają się numeru.
 */
const NBSP = " ";
// Bloki, w których nic nie ruszamy, oraz pojedyncze znaczniki.
const SKIP = /(<(script|style|pre|code|textarea|title|option)\b[\s\S]*?<\/\2>|<!--[\s\S]*?-->|<[^>]+>)/gi;
// Przed wyrazem: początek tekstu, odstęp albo znak otwierający.
const B = "(?<=^|[\\s\\u00a0(\\[„\"'«—–-])";

const rules: [RegExp, string][] = [
  // Polski myślnik to półpauza „–”: pauza „—” i dywiz otoczony spacjami („ - ”) zamieniamy na nią.
  [/[ \t ]*—[ \t ]*/gu, " – "],
  [/(?<=\S)[ \t ]+-[ \t ]+(?=\S)/gu, " – "],
  // Także na końcu fragmentu przed znacznikiem („jedzie z <strong>…”).
  [new RegExp(`${B}([aiouwzAIOUWZ])(?:[ \\t\\r\\n]+(?=\\S)| (?=$))`, "gu"), `$1${NBSP}`],
  [new RegExp(`${B}(np\\.|ok\\.|nr|ul\\.|tel\\.|godz\\.|tzw\\.|m\\.in\\.|tj\\.|św\\.|pt\\.|ds\\.)[ \\t\\r\\n]+(?=\\S)`, "gu"), `$1${NBSP}`],
  [/(?<=\d)[ \t\r\n]+(?=\d{3}(?!\d))/gu, NBSP],
  [/(?<=\d)[ \t\r\n]+(?=[\p{L}%])/gu, NBSP],
  [/[ \t\r\n]+(?=[–—](?:\s|$))/gu, NBSP],
  // NIP, REGON, KRS, PESEL i BDO trzymają się swojego numeru.
  [new RegExp(`${B}(NIP|REGON|KRS|PESEL|BDO)[ \\t\\r\\n]+(?=\\d)`, "gu"), `$1${NBSP}`],
  // Kod pocztowy (42-202): dywiz to miejsce łamania wiersza, więc owijamy kod w span bez łamania.
  [/(?<![\d-])(\d{2}-\d{3})(?![\d-])/gu, '<span class="whitespace-nowrap">$1</span>'],
  // Zakresy liczb i dat z półpauzą (8–17, 16–22.01.2027) też w jednym kawałku.
  [/(?<![\d.])(\d+(?:\.\d+)*–\d+(?:\.\d+)*)(?![\d])/gu, '<span class="whitespace-nowrap">$1</span>'],
];

const SHORT = "dla|nad|pod|bez|przy|przed|na|do|od|po|za|ze|we|ku|że|czy|lub|oraz|bo";
const headingRule: [RegExp, string] = [new RegExp(`${B}(${SHORT})(?:[ \\t\\r\\n]+(?=\\S)| (?=$))`, "giu"), `$1${NBSP}`];

export function fixText(text: string, heading = false): string {
  for (const [re, to] of rules) text = text.replace(re, to);
  if (heading) text = text.replace(headingRule[0], headingRule[1]);
  return text;
}

export function polishTypography(html: string): string {
  let out = "";
  let last = 0;
  let heading = 0;
  for (const m of html.matchAll(SKIP)) {
    out += fixText(html.slice(last, m.index), heading > 0) + m[0];
    last = m.index! + m[0].length;
    if (/^<h[1-4][\s>]/i.test(m[0])) heading++;
    else if (/^<\/h[1-4]>/i.test(m[0])) heading = Math.max(0, heading - 1);
  }
  return out + fixText(html.slice(last), heading > 0);
}
