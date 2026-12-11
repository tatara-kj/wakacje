// Build wersji testowej (np. mksport.dfirma.pl): cała strona noindex, robots.txt blokuje roboty,
// nagłówek X-Robots-Tag w .htaccess, gotowa paczka zip do wgrania.
// Użycie: npm run build:test   (inny adres: SITE_URL=https://adres npm run build:test)
import { execSync } from "node:child_process";
import { appendFileSync, cpSync, rmSync, writeFileSync } from "node:fs";

const site = process.env.SITE_URL ?? "https://mksport.dfirma.pl";
execSync("npx astro build", { stdio: "inherit", env: { ...process.env, TEST: "1", SITE_URL: site } });

writeFileSync("dist/robots.txt", "User-agent: *\nDisallow: /\n");
appendFileSync(
  "dist/.htaccess",
  '\n# Wersja testowa: nie indeksować.\n<IfModule mod_headers.c>\n  Header set X-Robots-Tag "noindex, nofollow"\n</IfModule>\n',
);
// Osobna kopia do wgrywania, której nie nadpisze zwykły build: ../dist-test (obok folderu serwis).
rmSync("../dist-test", { recursive: true, force: true });
cpSync("dist", "../dist-test", { recursive: true });
console.log(`\nWersja testowa gotowa w ../dist-test (adres: ${site}).`);
