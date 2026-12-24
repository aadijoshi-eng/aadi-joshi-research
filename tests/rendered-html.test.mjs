import assert from "node:assert/strict";
import test from "node:test";

import { exportedPage } from "./static-site.mjs";

const basePath = process.env.GITHUB_PAGES_BASE_PATH || "";

function metaTag(html, attribute, value) {
  const escaped = value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return html.match(new RegExp(`<meta(?=[^>]*\\b${attribute}=["']${escaped}["'])[^>]*>`, "i"))?.[0] ?? "";
}

test("root metadata uses the portfolio identity and published social image", async () => {
  const response = await exportedPage(new Request("http://localhost/", { headers: { accept: "text/html", host: "portfolio.test" } }));

  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  const html = await response.text();
  assert.match(html, /<title>Aadi Joshi — Research Portfolio<\/title>/i);
  assert.match(metaTag(html, "property", "og:title"), /Aadi Joshi — Research Portfolio/i);
  assert.ok(metaTag(html, "property", "og:url").includes(`content="https://aadijoshi-eng.github.io${basePath}/"`));
  assert.ok(html.includes('href="https://github.com/aadijoshi-eng/aadi-joshi-research"'));
  assert.ok(metaTag(html, "property", "og:image").includes(`https://aadijoshi-eng.github.io${basePath}/og.png`));
  assert.match(metaTag(html, "name", "twitter:card"), /summary_large_image/i);
  if (basePath) assert.doesNotMatch(html, /["]\/favicon\.svg/, "Hydration must keep the Pages base path");
});

for (const [route, visibleTitle, metadataTitle, descriptionNeedle] of [
  ["/valuation/copart", "Copart", "Copart DCF Case Study", "yard investment limits distributable cash"],
  ["/corporate-autopsies/boeing", "Boeing", "Corporate Autopsy: Boeing", "engineering oversight"],
  ["/carolina-business-brief/jabil-rowan-county-ai-supply-chain", "Jabil", "Jabil Rowan County", "potential incentive"],
]) {
  test(`${route} emits record-specific share metadata without the root social card`, async () => {
    const response = await exportedPage(new Request(`http://portfolio.test${route}`, { headers: { accept: "text/html" } }));
    assert.equal(response.status, 200);
    const html = await response.text();
    assert.match(html, new RegExp(visibleTitle, "i"));
    assert.match(html, new RegExp(`<title>[^<]*${metadataTitle.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}[^<]*<\\/title>`, "i"));
    assert.match(metaTag(html, "property", "og:title"), new RegExp(metadataTitle.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i"));
    assert.match(metaTag(html, "property", "og:description"), new RegExp(descriptionNeedle, "i"));
    assert.match(metaTag(html, "name", "twitter:title"), new RegExp(metadataTitle.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i"));
    assert.match(metaTag(html, "name", "twitter:description"), new RegExp(descriptionNeedle, "i"));
    assert.doesNotMatch(html, /og\.png/i);
  });
}

test("Atlas navigation stays with the study and its supporting pages", async () => {
  for (const route of ["", "about", "projects", "valuation", "corporate-autopsies", "carolina-business-brief",
    "atlas", "methodology", "findings", "data", "trends", "limitations", "paper"]) {
    const html = await (await exportedPage(new Request("http://localhost/" + route))).text();
    assert.equal((html.match(/<h1\b/g) ?? []).length, 1, route);
    const nav = html.match(/<nav class="atlas-nav"[^>]*>([\s\S]*?)<\/nav>/)?.[1];
    const study = ["atlas", "methodology", "findings", "data", "trends", "limitations", "paper"];
    assert.equal(Boolean(nav), study.includes(route), route);
    if (nav) {
      for (const target of study) assert.ok(nav.includes('href="' + basePath + '/' + target + '/"'));
    }
  }
});

test("the findings display both intervals and the change in sample", async () => {
  const html = await (await exportedPage(new Request("http://localhost/findings"))).text();
  const table = html.match(/<tbody>([\s\S]*?)<\/tbody>/)[1];
  assert.match(table, /M2 · [^<]+<\/th><td>−1\.823<\/td><td>−5\.412 to \+1\.767<\/td><td>995/);
  assert.match(table, /A4 · [^<]+<\/th><td>\+2\.028<\/td><td>−1\.383 to \+5\.439<\/td><td>895/);
  assert.match(html, /changes both timing and sample/);
});
