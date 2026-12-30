// Verifica dei tre casi di prova (SPEC-CLI.md) eseguendo i blocchi dati e logica del file HTML.
// Uso: node tests/casi-prova.mjs
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const html = readFileSync(new URL("../oha-fit-checker.html", import.meta.url), "utf8");
const block = (id) => {
  const m = html.match(new RegExp(`<script id="${id}">([\\s\\S]*?)</script>`));
  if (!m) throw new Error(`blocco ${id} mancante`);
  return m[1];
};
const { OHA, OHA_DATA } = new Function(
  block("oha-config") + block("oha-data") + block("oha-logic") + "; return { OHA, OHA_DATA };"
)();

// Caso 1: E-5 con familiari, canone 1.500 -> dentro, tetto 1.600, margine 100
const c1 = OHA.check({ grade: "E-5", hasDependents: true, rent: 1500, depositMonths: 1 });
assert.equal(c1.verdict.cap, 1600);
assert.equal(c1.verdict.state, "inside");
assert.equal(c1.verdict.marginMonthly, 100);
assert.equal(c1.verdict.outOfPocketMonthly, 0);
assert.equal(c1.entry.deposit, 1500);
assert.equal(c1.entry.commission, 1830);          // 1.500 + 22% IVA
assert.equal(c1.entry.upfrontTotal, 3330);
assert.equal(c1.entry.potentiallyReimbursable, 1830);
assert.equal(c1.budget.utilityAllowance, 1404);

// Caso 2: O-3 senza familiari, canone 1.600 -> fuori, tetto 1.440, 160/mese, 1.920/anno
const c2 = OHA.check({ grade: "O-3", hasDependents: false, rent: 1600, depositMonths: 1 });
assert.equal(c2.verdict.cap, 1440);
assert.equal(c2.verdict.state, "over");
assert.equal(c2.verdict.outOfPocketMonthly, 160);
assert.equal(c2.verdict.outOfPocketAnnual, 1920);
assert.equal(c2.verdict.overPercent, 11.1);
assert.equal(c2.budget.utilityAllowance, 1053);

// Caso 3: proprietario, canone 2.000
const f = OHA.ownerFit(2000);
const ids = (list, dep) => list.filter((x) => x.hasDependents === dep).map((x) => x.band);
assert.deepEqual(ids(f.inside, true), ["E9", "W3", "W4", "W5", "O4", "O5+"]);
assert.deepEqual(ids(f.inside, false), []);
assert.deepEqual(ids(f.near, true), []);
assert.deepEqual(ids(f.near, false), ["W5", "O5+"]);
assert.ok(f.near.every((x) => x.outOfPocketMonthly === 20 && x.cap === 1980));

// Soglie "al limite": esattamente +5% e appena oltre
assert.equal(OHA.verdict(1600, 1680).state, "near");
assert.equal(OHA.verdict(1600, 1680.01).state, "over");
assert.equal(OHA.verdict(1600, 1600).state, "inside");

// Integrità dati: tutti i gradi presenti una volta, tutti verificati
const grades = OHA_DATA.bands.flatMap((b) => b.grades);
assert.equal(new Set(grades).size, grades.length);
assert.equal(grades.length, 9 + 5 + 10 + 3);
// Gradi E (decisione Progetto 11): O-1E e O-2E nella fascia O1–O3, O-3E nella fascia O4
assert.equal(OHA.bandForGrade("O-1E").id, "O1-O3");
assert.equal(OHA.bandForGrade("O-2E").id, "O1-O3");
assert.equal(OHA.bandForGrade("O-3E").id, "O4");
assert.equal(OHA.check({ grade: "O-3E", hasDependents: true, rent: 1900, depositMonths: 1 }).verdict.cap, 2000);
assert.ok(OHA_DATA.bands.every((b) => b.verified));

// Utility stimate: scostamento visibile
const b = OHA.monthlyBudget({ rent: 1500, condo: 120, utilitiesEstimate: 300, hasDependents: true });
assert.equal(b.utilityDelta, -1104);
assert.equal(b.totalMonthly, 1920);

// Termini vietati e riferimenti esterni ammessi (Google Fonts, Cal.com, WhatsApp)
assert.ok(!/free valuation|valutazione gratuita/i.test(html));
const urls = [...html.matchAll(/https?:\/\/[^\s"'`)<]+/g)].map((m) => m[0]);
const allowed = /^https:\/\/(fonts\.googleapis\.com|fonts\.gstatic\.com|cal\.com\/marco-giuliato-rhqsn0\/primo-contatto-informativo$|wa\.me\/390444525447\?text=)/;
assert.deepEqual(urls.filter((u) => !allowed.test(u)), []);
// Chiusura: due azioni target=_top, nessun incorporamento, testo WhatsApp generico
assert.equal((html.match(/id="cta-(cal|wa)"[^>]*target="_top"/g) || []).length, 2);
assert.ok(!/<iframe/i.test(html));
assert.ok(!/gratuit/i.test(html));
assert.ok(html.includes(readFileSync(new URL("../motion-kit.js", import.meta.url), "utf8")));
assert.ok(Buffer.byteLength(html) < 100 * 1024);

console.log("OK: tutti i casi di prova superati");
