// Notifications sent from the admin page: the ready-made update text and the checks before anything is sent.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";

import { LANGUAGES } from "../i18n/languages.ts";
import { buildPush } from "./draft.ts";
import { updateTexts } from "./templates.ts";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const draft = (over = {}) => ({
  texts: { en: { title: " Hello ", body: "World" }, hi: { title: "", body: "" } },
  audience: "all",
  language: "",
  olderThan: "",
  device: "",
  open: "home",
  ...over,
});
const DEVICE = "3f2b8c1e-1111-4222-8333-444455556666";

test("the new-version message is ready in all 14 languages with the version filled in", () => {
  const texts = updateTexts("1.0.2");
  assert.deepEqual(Object.keys(texts).sort(), LANGUAGES.map((l) => l.code).sort());
  for (const [code, { title, body }] of Object.entries(texts)) {
    assert.ok(body.includes("1.0.2"), `${code} misses the version`);
    assert.doesNotMatch(title + body, /[{}]/, code);
    if (code !== "en") assert.notEqual(body, texts.en.body, `${code} is still English`);
  }
  assert.ok(!("error" in buildPush(draft({ texts }))));
});

test("trims text and leaves out languages that were not written", () => {
  assert.deepEqual(buildPush(draft()), { texts: { en: { title: "Hello", body: "World" } }, audience: {}, open: "home" });
});

test("needs an English message, and never half a message", () => {
  assert.match(buildPush(draft({ texts: { en: { title: "", body: "" } } })).error, /English/);
  assert.match(buildPush(draft({ texts: { en: { title: "a", body: "b" }, hi: { title: "क", body: "" } } })).error, /हिन्दी/);
});

test("refuses text that phones would cut off", () => {
  assert.match(buildPush(draft({ texts: { en: { title: "x".repeat(66), body: "b" } } })).error, /65/);
  assert.match(buildPush(draft({ texts: { en: { title: "a", body: "x".repeat(241) } } })).error, /240/);
});

test("builds each audience", () => {
  assert.deepEqual(buildPush(draft({ audience: "older", olderThan: " 1.0.2 " })).audience, { older_than: "1.0.2" });
  assert.deepEqual(buildPush(draft({ audience: "device", device: DEVICE, language: "hi" })).audience, { device: DEVICE });
  assert.deepEqual(buildPush(draft({ language: "hi" })).audience, { languages: ["hi"] });
});

test("refuses a missing version, phone, language or screen", () => {
  assert.match(buildPush(draft({ audience: "older", olderThan: "new" })).error, /1\.0\.1/);
  assert.match(buildPush(draft({ audience: "device" })).error, /phone/);
  assert.ok(buildPush(draft({ language: "xx" })).error);
  assert.ok(buildPush(draft({ open: "https://example.com" })).error);
  for (const bad of [null, "x", {}, { texts: null }]) assert.ok(buildPush(bad).error);
});

test("the page exists, has a tab, and is for the owner only", () => {
  assert.ok(existsSync(new URL("../../app/admin/notifications/page.tsx", import.meta.url)));
  assert.ok(read("../../app/admin/admin-header.tsx").includes('"/admin/notifications"'));
  assert.match(read("../../app/admin/notifications/page.tsx"), /role !== "owner"/);
});
