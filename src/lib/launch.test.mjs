import assert from "node:assert/strict";
import { test } from "node:test";

import { desktopUrl, isLaunched } from "./launch.ts";

test("is launched only when LAUNCH is true", () => {
  assert.equal(isLaunched("true"), true);
  assert.equal(isLaunched(" TRUE "), true);
  for (const value of [undefined, "", "false", "1", "yes"]) assert.equal(isLaunched(value), false);
});

test("hides the desktop link before launch", () => {
  assert.equal(desktopUrl("false", "https://example.com/app.exe"), null);
});

test("accepts only a valid https desktop link", () => {
  assert.equal(desktopUrl("true", "https://example.com/app.exe"), "https://example.com/app.exe");
  for (const url of [undefined, "", "not a url", "http://example.com/a", "javascript:alert(1)"]) {
    assert.equal(desktopUrl("true", url), null);
  }
});
