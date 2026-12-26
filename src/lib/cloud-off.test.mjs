// While Tenzy Cloud is not offered, nothing on the site may link to it or advertise it.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { cloudEnabled } from "./features.ts";

const read = (path) => readFileSync(new URL(`../../${path}`, import.meta.url), "utf8");

test("Cloud is switched off", () => {
  assert.equal(cloudEnabled, false);
});

test("the cloud pages redirect away while Cloud is off", () => {
  const config = read("next.config.ts");
  for (const path of ["/pricing", "/refund-policy", "/login", "/signup", "/forgot-password", "/account", "/admin/cloud", "/admin/users", "/admin/users/:id"]) {
    assert.ok(config.includes(`"${path}"`), `${path} is still open`);
  }
});

test("the admin area and its sign-in hide Cloud behind the switch", () => {
  assert.match(read("src/app/admin/admin-header.tsx"), /cloudEnabled \|\| !CLOUD_TABS/);
  assert.match(read("src/app/admin/local-dashboard.tsx"), /cloudEnabled && \(\s*<Link href="\/admin\/cloud"/);
  assert.match(read("src/components/auth-shell.tsx"), /cloudEnabled \? CLOUD_ART : LOCAL_ART/);
});

test("text for people and AI search never mentions Cloud", () => {
  for (const file of ["public/llms.txt", "src/lib/faq-data.ts", "src/lib/content.ts", "src/app/manifest.ts"]) {
    assert.doesNotMatch(read(file), /tenzy cloud|cloud backup|\bsync/i, file);
  }
});
