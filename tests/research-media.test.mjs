import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const entries = JSON.parse(readFileSync(new URL("../src/data/researchMedia.json", import.meta.url), "utf8"));
const categories = new Set(["featured", "technical", "contribution", "guest", "paper", "resource"]);
const nonempty = value => typeof value === "string" && value.trim().length > 0;

function checkUrl(value) {
  const url = new URL(value);
  assert.equal(url.protocol, "https:");
  assert.equal(url.username, "");
  assert.equal(url.password, "");
}

test("catalog IDs, types, translations, dates and URLs are valid", () => {
  assert.ok(entries.length > 0);
  assert.equal(new Set(entries.map(entry => entry.id)).size, entries.length);
  assert.equal(new Set(entries.map(entry => entry.url)).size, entries.length);
  for (const entry of entries) {
    assert.ok(/^[a-z0-9-]+$/.test(entry.id));
    assert.ok(categories.has(entry.category));
    assert.ok(nonempty(entry.publisher) && nonempty(entry.title));
    assert.ok(nonempty(entry.titleJa));
    for (const lang of ["ja", "en"]) {
      assert.ok(nonempty(entry.description[lang]));
      assert.ok(nonempty(entry.type[lang]));
    }
    checkUrl(entry.url);
    if (entry.date !== null) {
      assert.match(entry.date, /^\d{4}-\d{2}-\d{2}$/);
      assert.equal(new Date(entry.date).toISOString().slice(0, 10), entry.date);
    }
    if (entry.category === "paper") {
      assert.ok(entry.date);
      assert.ok(Array.isArray(entry.authors) && entry.authors.length > 0 && entry.authors.every(nonempty));
      if (entry.publisher === "Zenodo") {
        assert.match(entry.doi, /^10\.5281\/zenodo\.\d+$/);
        assert.equal(entry.url, "https://doi.org/" + entry.doi);
      } else if (entry.publisher === "SSRN") {
        assert.equal(new URL(entry.url).searchParams.get("abstract_id"), entry.recordId);
      }
    }
    if (entry.related) {
      checkUrl(entry.related.url);
      assert.ok(nonempty(entry.related.title));
      assert.equal(entry.related.url, "https://doi.org/" + entry.related.doi);
    }
  }
});

test("initial source records retain their publication boundaries", () => {
  const byId = new Map(entries.map(entry => [entry.id, entry]));
  assert.equal(byId.get("present").date, null);
  assert.equal(byId.get("signals-feature").date, "2026-11-22");
  assert.equal(byId.get("signals-analysis").date, "2026-11-22");
  assert.equal(byId.get("signals-analysis").seriesTitle, byId.get("signals-feature").title);
  assert.equal(byId.get("elendi").category, "guest");
  assert.equal(byId.get("cyber").category, "contribution");
  assert.deepEqual(byId.get("armb").authors, ["Kiel Green", "Takeshi Fujishita"]);
  assert.equal(byId.get("armb").pages, 22);
  assert.equal(byId.get("effect").version, "1.0");
  assert.equal(byId.get("v2").version, "v2");
  assert.equal(byId.get("effect").doi, "10.5281/zenodo.22844531");
  assert.equal(byId.get("v2").related.doi, "10.5281/zenodo.17838456");
});
