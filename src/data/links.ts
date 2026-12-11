export type SignupSearch = { wyjazd?: string; turnus?: number; pakiet?: string };

/** Link do formularza zapisu z wybranym wyjazdem, turnusem i pakietem. */
export function signupHref(search: SignupSearch = {}): string {
  const qs = new URLSearchParams(
    Object.entries(search)
      .filter(([, v]) => v !== undefined && v !== "")
      .map(([k, v]) => [k, String(v)]),
  ).toString();
  return `/zapisy${qs ? `?${qs}` : ""}`;
}
