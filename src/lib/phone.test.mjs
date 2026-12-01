import assert from "node:assert/strict";
import { test } from "node:test";

import { parseLoginId } from "./phone.ts";

test("reads an email, lower-cased and trimmed", () => {
  assert.deepEqual(parseLoginId("  Admin@Example.com "), { email: "admin@example.com" });
});

test("reads an Indian mobile number as E.164", () => {
  assert.deepEqual(parseLoginId("98765 43210"), { phone: "+919876543210" });
});

test("rejects anything else", () => {
  for (const value of ["", "hello", "a@b", "12345"]) assert.equal(parseLoginId(value), null);
});
