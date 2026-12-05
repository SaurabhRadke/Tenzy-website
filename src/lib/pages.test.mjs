// Share previews and first-paint rules that are easy to break by accident.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const PAGES = [
  "(site)/about", "(site)/contact", "(site)/delete-my-data", "(site)/guides", "(site)/tools", "(site)/privacy",
  "(site)/terms", "(site)/pricing", "(site)/refund-policy", "(site)/app", "(auth)/signup",
];

test("every public page has its own share image", () => {
  for (const page of PAGES) {
    assert.ok(existsSync(new URL(`../app/${page}/opengraph-image.tsx`, import.meta.url)), `${page}: no image`);
    assert.match(read(`app/${page}/page.tsx`), /ownImage: true/, `${page}: metadata hides its image`);
  }
});

test("the hero text does not wait for JavaScript to appear", () => {
  assert.doesNotMatch(read("components/home/hero.tsx"), /data-reveal/);
});

test("text entrance never starts invisible", () => {
  const rise = read("app/globals.css").match(/@keyframes settle \{[\s\S]*?\n\}/)?.[0];
  assert.ok(rise);
  assert.doesNotMatch(rise, /opacity/);
});
