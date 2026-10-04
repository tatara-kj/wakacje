export function termLabel(label: string, lang: "pl" | "en") {
  if (lang === "pl") return label;
  if (/^Turnus(?:\s+\d+)?$/i.test(label)) return label.replace(/^Turnus/i, "Session");
  if (/^Turnus letni$/i.test(label)) return "Summer session";
  if (/^Turnus zimowy$/i.test(label)) return "Winter session";
  return label;
}
