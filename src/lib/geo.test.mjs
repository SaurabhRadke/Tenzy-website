// Generative-engine optimisation (GEO) rules: what AI search engines need in order to find, understand and cite Tenzy.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const publicFile = (path) => readFileSync(new URL(`../../public/${path}`, import.meta.url), "utf8");
const words = (text) => text.trim().split(/\s+/).length;

// Reads each entry of src/lib/content.ts on its own, so one entry's href is never paired with the next entry's kind.
const hrefs = (kind) =>
  read("lib/content.ts")
    .split(/\n  \{\n/)
    .filter((entry) => entry.includes(`kind: "${kind}",`))
    .map((entry) => entry.match(/href: "([^"]+)"/)[1]);
const GUIDES = hrefs("guide");
const TOOLS = hrefs("tool");

test("robots.txt names the AI search and answer bots explicitly", () => {
  const robots = read("app/robots.ts");
  for (const bot of ["OAI-SearchBot", "ChatGPT-User", "GPTBot", "PerplexityBot", "Claude-SearchBot", "ClaudeBot", "Google-Extended", "Applebot-Extended", "Bingbot"]) {
    assert.ok(robots.includes(`"${bot}"`), `${bot} is not named in robots.ts`);
  }
  assert.doesNotMatch(robots, /disallow: \["\/"\]/, "no bot may be blocked from the whole site");
});

test("llms.txt lists every guide, tool and key page", () => {
  const llms = publicFile("llms.txt");
  for (const href of [...GUIDES, ...TOOLS, "/faq", "/pg-management-software", "/farmhouse-rental-app", "/about"]) {
    assert.ok(llms.includes(`https://tenzy.in${href})`), `${href} is missing from llms.txt`);
  }
  assert.match(llms, /^# Tenzy/m);
  assert.match(llms, /^> /m, "llms.txt needs a one-paragraph summary");
});

test("every guide opens with a quick answer and ends with real questions", () => {
  assert.equal(GUIDES.length, 5);
  for (const href of GUIDES) {
    const page = read(`app/(site)${href}/page.tsx`);
    assert.match(page, /quickAnswer=/, `${href}: no quick answer`);
    assert.match(page, /faqs=/, `${href}: no questions`);
  }
});

test("the article layout shows the quick answer, the questions and the sources", () => {
  const article = read("components/article.tsx");
  assert.match(article, /quick-answer/);
  assert.match(article, /FaqSection/);
  assert.match(article, /SpeakableSpecification/);
});

test("new pages exist, have their own share image and are in the sitemap", () => {
  const sitemap = read("app/sitemap.ts");
  for (const path of ["faq", "pg-management-software"]) {
    assert.ok(existsSync(new URL(`../app/(site)/${path}/page.tsx`, import.meta.url)), `${path}: no page`);
    assert.ok(existsSync(new URL(`../app/(site)/${path}/opengraph-image.tsx`, import.meta.url)), `${path}: no share image`);
    assert.match(read(`app/(site)/${path}/page.tsx`), /ownImage: true/);
    assert.ok(sitemap.includes(`"/${path}"`), `/${path} is not in the sitemap`);
  }
});

test("question answers are short enough to quote and long enough to stand alone", () => {
  const faq = read("lib/faq-data.ts");
  const answers = [...faq.matchAll(/ a: "(.*?)" \}/g)].map((m) => m[1]);
  assert.ok(answers.length >= 12, `only ${answers.length} answers`);
  for (const a of answers) {
    assert.ok(words(a) >= 25 && words(a) <= 110, `${words(a)} words: ${a.slice(0, 60)}`);
  }
});

test("the FAQ names Tenzy in each answer so a quoted passage never loses its subject", () => {
  const faq = read("lib/faq-data.ts");
  const answers = [...faq.matchAll(/ a: "(.*?)" \}/g)].map((m) => m[1]);
  const unnamed = answers.filter((a) => !/Tenzy/.test(a));
  assert.ok(unnamed.length <= Math.floor(answers.length / 4), `${unnamed.length} answers never say Tenzy`);
});

test("the home page opens with a plain definition of Tenzy", () => {
  assert.match(read("components/home/home-content.tsx"), /WhatIsTenzy/);
  const def = read("components/home/what-is.tsx");
  assert.match(def, /Tenzy is a/);
  assert.match(def, /id="what-is-tenzy"/);
});

test("the organisation entity helps engines tell Tenzy apart from other products with a similar name", () => {
  const seo = read("lib/home-seo.ts");
  assert.match(seo, /alternateName/);
  assert.match(seo, /disambiguatingDescription/);
  assert.match(seo, /knowsAbout/);
});

test("guide and tool index pages describe their lists to search engines", () => {
  const seo = read("lib/seo.ts");
  assert.match(seo, /collectionSchema/);
  assert.match(read("app/(site)/guides/page.tsx"), /collectionSchema/);
  assert.match(read("app/(site)/tools/page.tsx"), /collectionSchema/);
});

test("the about page explains how guides are written and corrected", () => {
  const about = read("app/(site)/about/page.tsx");
  assert.match(about, /How we write our guides/);
  assert.match(about, /correction/i);
});

test("the footer links the new pages", () => {
  const footer = read("components/site-footer.tsx");
  for (const href of ["/faq", "/pg-management-software"]) assert.ok(footer.includes(`"${href}"`), `${href} is not in the footer`);
});

test("every tool and product page has a quick answer and visible questions", () => {
  for (const path of [...TOOLS, "/farmhouse-rental-app", "/pg-management-software"]) {
    const page = read(`app/(site)${path}/page.tsx`);
    assert.match(page, /className="quick-answer"/, `${path}: no quick answer`);
    assert.match(page, /<FaqSection /, `${path}: no questions`);
  }
});

test("structured data outside the home page names the organisation instead of only pointing at it", () => {
  assert.match(read("lib/seo.ts"), /ORG_REF = \{\s*"@type": "Organization",[\s\S]*?name: site\.name/);
  const files = ["lib/seo.ts", "components/article.tsx", ...[...TOOLS, "/farmhouse-rental-app"].map((p) => `app/(site)${p}/page.tsx`)];
  for (const file of files) {
    assert.doesNotMatch(read(file), /\{ "@id": `\$\{site\.url\}\/#(org|website)` \}/, `${file}: bare reference to an entity defined on another page`);
  }
});

test("legal guides cite their sources", () => {
  for (const guide of ["tenant-police-verification", "rent-agreement"]) {
    assert.match(read(`app/(site)/guides/${guide}/page.tsx`), /sources=\{SOURCES\}/, `${guide}: no sources`);
  }
});

test("the devices answer follows the launch switch", () => {
  assert.match(read("lib/faq-data.ts"), /launched\s*\?/);
});
