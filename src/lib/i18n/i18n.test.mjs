import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import { test } from "node:test";

import { homePath, LANGUAGES, localizeHref, pickLanguage } from "./languages.ts";

test("follows the first browser language the site supports", () => {
  assert.equal(pickLanguage(null, ["fr-FR", "ta-IN", "en-US"]), "ta");
  assert.equal(pickLanguage(null, ["mai"]), "mai");
});

test("a saved choice wins over the browser", () => {
  assert.equal(pickLanguage("ur", ["hi-IN"]), "ur");
  assert.equal(pickLanguage("xx", ["hi-IN"]), "hi");
});

test("falls back to English", () => {
  assert.equal(pickLanguage(null, ["fr", "de"]), "en");
  assert.equal(pickLanguage(null, []), "en");
});

test("every language has every sentence, with the same placeholders", async () => {
  const dir = new URL("./dict/", import.meta.url);
  assert.equal(readdirSync(dir).length, LANGUAGES.length);
  const { default: en } = await import("./dict/en.ts");
  const holes = (text) => (text.match(/\{\w+\}/g) ?? []).sort();
  for (const { code } of LANGUAGES) {
    const { default: dict } = await import(`./dict/${code}.ts`);
    assert.deepEqual(Object.keys(dict).sort(), Object.keys(en).sort(), code);
    for (const key of Object.keys(en)) {
      assert.ok(dict[key].trim(), `${code}.${key}`);
      assert.deepEqual(holes(dict[key]), holes(en[key]), `${code}.${key}`);
    }
  }
});

test("translated page text covers the same sentences in every language", async () => {
  const keys = async (code) => Object.keys((await import(`./phrases/${code}.ts`)).default).sort();
  const files = readdirSync(new URL("./phrases/", import.meta.url));
  assert.equal(files.length, LANGUAGES.length - 1);
  const first = await keys("hi");
  for (const file of files) assert.deepEqual(await keys(file.replace(".ts", "")), first, file);
});

test("every language except English has its own home page URL", () => {
  assert.equal(homePath("hi"), "/hi");
  assert.equal(homePath("mr"), "/mr");
  assert.equal(homePath("en"), "/");
  assert.equal(homePath("ta"), "/ta");
  assert.equal(homePath("mai"), "/mai");
});

test("home page links stay in the page's language, other links are left alone", () => {
  assert.equal(localizeHref("/", "hi"), "/hi");
  assert.equal(localizeHref("/#waitlist", "mr"), "/mr#waitlist");
  assert.equal(localizeHref("/#features", "en"), "/#features");
  assert.equal(localizeHref("/pricing", "hi"), "/pricing");
});
