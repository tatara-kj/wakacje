import assert from "node:assert/strict";
import test from "node:test";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import vm from "node:vm";

test("real consent runtime blocks providers, applies separate categories and unloads them on withdrawal", async () => {
  const { build } = await import("vite");
  const folder = await mkdtemp(path.join(tmpdir(), "mk-consent-"));
  try {
    await build({ configFile: false, logLevel: "silent", build: { outDir: folder, lib: { entry: path.resolve("src/scripts/consent.ts"), formats: ["cjs"], fileName: () => "consent.cjs" } } });
    const code = await readFile(path.join(folder, "consent.cjs"), "utf8");
    const node = () => ({ hidden: false, dataset: {}, handlers: {}, addEventListener(name, fn) { this.handlers[name] = fn; } });
    const open = node(), all = node(), reject = node(), save = node(), close = node(), banner = node();
    all.getAttribute = () => "all"; reject.getAttribute = () => "none";
    const fields = Object.fromEntries(["analytics", "marketing", "functional"].map(k => [k, { checked: false }]));
    const dialog = { ...node(), open: false, showModal() { this.open = true; }, close() { this.open = false; }, querySelector(selector) { return selector === "[data-consent-save]" ? save : selector === "[data-consent-close]" ? close : fields[selector.match(/name="(.*?)"/)?.[1]]; } };
    const scripts = [], stored = new Map(); let reloads = 0;
    const config = { enabled: true, ga4Id: "G-TEST1234", pixelId: "123456789", clarityId: "test1234" };
    const document = { cookie: "", getElementById(id) { return id === "mkTrackingConfig" ? { textContent: JSON.stringify(config) } : id === "cookieBanner" ? banner : null; }, querySelector(selector) { return selector === "#cookieSettings" ? dialog : selector === "[data-elfsight-app-lazy]" ? {} : null; }, querySelectorAll(selector) { return selector === "[data-cookie-settings]" ? [open] : selector === "[data-consent-choice]" ? [all,reject] : []; }, createElement() { return node(); }, head: { appendChild(script) { scripts.push(script); } }, addEventListener() {} };
    const window = { location: { hostname: "www.example.test", pathname: "/zimowisko-poronin-2027", reload() { reloads++; } } };
    const sandbox = { document, window, localStorage: { getItem: key => stored.get(key) || null, setItem: (key,value) => stored.set(key,value) }, exports: {} }; sandbox.module = { exports: sandbox.exports };
    vm.runInNewContext(code, sandbox); sandbox.module.exports.initializeConsent();
    assert.equal(scripts.length, 0, "no provider loads before a choice");
    window.mkTrack("lead_submit", { camp: "poronin-2027-pro", email: "secret@example.test" });
    assert.equal(scripts.length, 0);
    open.handlers.click(); fields.analytics.checked = true; save.handlers.click();
    assert.deepEqual(scripts.map(s => s.dataset.mkService), ["ga4", "clarity"], "analytics never starts Meta or Instagram");
    const before = window.dataLayer.length;
    window.mkTrack("lead_submit", { camp: "poronin-2027-pro", email: "secret@example.test", phone: "123456789" });
    assert.ok(window.dataLayer.length > before);
    assert.ok(!JSON.stringify(window.dataLayer).includes("secret@example.test"));
    assert.ok(!JSON.stringify(window.dataLayer).includes("123456789"));
    all.handlers.click();
    assert.ok(scripts.some(s => s.dataset.mkService === "meta"));
    assert.ok(scripts.some(s => s.dataset.mkService === "elfsight"));
    reject.handlers.click();
    assert.equal(reloads, 1, "withdrawal unloads previously injected provider code");
    assert.equal(JSON.parse(stored.get("mk-consent-v1")).marketing, false);
    assert.equal(JSON.parse(stored.get("mk-consent-v1")).analytics, false);
  } finally { await rm(folder, { recursive: true, force: true }); }
});
