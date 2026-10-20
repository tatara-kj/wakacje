import assert from "node:assert/strict";
import test from "node:test";
import { readConsent, CONSENT_DAYS, eventDetails, trackingIds } from "../src/data/tracking-utils.ts";
import { trackingCollection } from "../tina/campaign-collections.ts";
import { displayTerms, numericPrice } from "../src/data/campaign-utils.ts";

test("expired, malformed and future-dated preferences cannot silently authorize tracking", () => {
  const now = Date.UTC(2026, 9, 20);
  const choice = { version: 1, at: now, analytics: true, marketing: false, functional: true };
  assert.deepEqual(readConsent(JSON.stringify(choice), now), { analytics: true, marketing: false, functional: true });
  for (const data of ["{}", "broken", JSON.stringify({ ...choice, analytics: "true" }), JSON.stringify({ ...choice, at: now + 1 }), JSON.stringify({ ...choice, at: now - (CONSENT_DAYS + 1) * 86400000 })]) assert.equal(readConsent(data, now), null);
});
test("measurement only accepts known events and strips contact and child information", () => {
  assert.deepEqual(eventDetails("lead_submit", { camp: "poronin-2027-pro", term: "2027-01-16_2027-01-22", form_type: "callback", email: "private@example.test", phone: "123456789", name: "Child", health: "private", value: 2900 }), { event: "lead_submit", camp: "poronin-2027-pro", term: "2027-01-16_2027-01-22", form_type: "callback" });
  assert.deepEqual(eventDetails("form_start", { camp: "parent@example.test", term: "Jan Kowalski" }), { event: "form_start" });
  assert.equal(eventDetails("arbitrary_user_data", { email: "private@example.test" }), null);
});
test("CMS rejects script injection or enabled measurement with no genuine provider identifier", async () => {
  assert.equal(trackingIds({ enabled: true, gtmId: 'GTM-ABC1<script>' }).gtmId, "");
  const save = values => trackingCollection.ui.beforeSubmit({ values });
  await assert.rejects(save({ enabled: true, gtmId: "", ga4Id: "" }), /identyfikator/);
  await assert.rejects(save({ enabled: true, pixelId: "<script>" }), /pixelId/);
  const valid = { enabled: true, ga4Id: "G-ABC12345" };
  assert.deepEqual(await save(valid), valid);
});
test("campaign dates use structured sessions and prices never parse an availability year as money", () => {
  assert.equal(numericPrice("dostępna od marca 2027"), null);
  assert.equal(numericPrice("2 500 zł"), 2500);
  assert.equal(numericPrice("2900,50 PLN"), 2900.5);
  assert.equal(displayTerms([{ label: "Nowy turnus", start: "2027-02-01", end: "2027-02-07" }]), "01.02.2027 – 07.02.2027");
});
