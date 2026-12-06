// The admin area keeps the local app (installs and their activity) apart from Tenzy Cloud (accounts and billing).
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";

const read = (path) => readFileSync(new URL(`../app/admin/${path}`, import.meta.url), "utf8");

test("local app and cloud each have their own page", () => {
  assert.ok(existsSync(new URL("../app/admin/page.tsx", import.meta.url)));
  assert.ok(existsSync(new URL("../app/admin/cloud/page.tsx", import.meta.url)));
  assert.match(read("page.tsx"), /LocalDashboard/);
  assert.match(read("cloud/page.tsx"), /CloudDashboard/);
});

test("the local page never reads cloud data, and the cloud page never reads install data", () => {
  const local = read("local-dashboard.tsx");
  assert.doesNotMatch(local, /admin_cloud|cloud_users|mrr/i, "cloud data leaked into the local page");
  const cloud = read("cloud-dashboard.tsx");
  assert.doesNotMatch(cloud, /admin_kpis|admin_owner_list|admin_growth_daily|waitlist/, "install data leaked into the cloud page");
});

test("the header has separate tabs for the local app, cloud and cloud users", () => {
  const header = read("admin-header.tsx");
  for (const href of ['"/admin"', '"/admin/cloud"', '"/admin/users"']) assert.ok(header.includes(href), `${href} tab is missing`);
  assert.match(header, /Local app/);
});

test("the old combined dashboard is gone", () => {
  assert.ok(!existsSync(new URL("../app/admin/dashboard.tsx", import.meta.url)));
});

test("the local page shows install activity: new installs and who was seen recently", () => {
  const local = read("local-dashboard.tsx");
  assert.match(local, /New today/);
  assert.match(local, /Recently active/);
});

test("the local page says plainly when no install has reported yet", () => {
  assert.match(read("local-dashboard.tsx"), /No installs have reported yet/);
});
