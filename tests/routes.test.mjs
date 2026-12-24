import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";
import test from "node:test";

import { exportedPage } from "./static-site.mjs";

const basePath = process.env.GITHUB_PAGES_BASE_PATH || "";

const routes = [
  ["/", "North Carolina Banking &amp; Startup Opportunity Atlas"],
  ["/about", "high school student in North Carolina"],
  ["/atlas", "Banking &amp; Startup Atlas"],
  ["/trends", "Historical trends"],
  ["/findings", "Branch density and startup rates"],
  ["/methodology", "County and year fixed effects"],
  ["/data", "Reproduce the estimates"],
  ["/limitations", "What the study can tell us"],
  ["/paper", "Revised December 21, 2026"],
  ["/projects", "Research"],
  ["/valuation", "Financial Analysis"],
  ["/valuation/copart", "Reference price exceeds the base value and lies near the upside case."],
  ["/valuation/cava", "Reference price exceeds all three modeled operating cases."],
  ["/valuation/adp", "The base case offers no margin of safety at the reference price."],
  ["/corporate-autopsies", "Corporate Autopsies"],
  ["/corporate-autopsies/arthur-andersen", "U.S. public-company audit practice"],
  ["/corporate-autopsies/boeing", "engineering oversight and factory inspections"],
  ["/corporate-autopsies/silicon-valley-bank", "FDIC moved deposits and assets to a bridge bank"],
  ["/carolina-business-brief", "Carolina Economic Developments"],
  ["/carolina-business-brief/avidxchange-goes-private", "AvidXchange goes private"],
  ["/carolina-business-brief/genentech-holly-springs", "Genentech expands its plans"],
  ["/carolina-business-brief/jetzero-greensboro", "Construction begins in Greensboro"],
  ["/carolina-business-brief/river-district", "The first apartments open"],
  ["/carolina-business-brief/jabil-rowan-county-ai-supply-chain", "Jabil’s proposed plant"],
];

for (const [route, expected] of routes) {
  test(`renders ${route}`, async () => {
    const response = await exportedPage(new Request(`http://localhost${route}`, { headers: { accept: "text/html" } }));
    assert.equal(response.status, 200);
    assert.match(await response.text(), new RegExp(expected.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i"));
  });
}

test("section indexes expose every requested detail route", async () => {
  const indexes = [
    ["/valuation", ["/valuation/copart", "/valuation/cava", "/valuation/adp"]],
    ["/corporate-autopsies", [
      "/corporate-autopsies/arthur-andersen",
      "/corporate-autopsies/boeing",
      "/corporate-autopsies/silicon-valley-bank",
    ]],
    ["/carolina-business-brief", [
      "/carolina-business-brief/avidxchange-goes-private",
      "/carolina-business-brief/genentech-holly-springs",
      "/carolina-business-brief/jetzero-greensboro",
      "/carolina-business-brief/river-district",
      "/carolina-business-brief/jabil-rowan-county-ai-supply-chain",
    ]],
  ];

  const directory = await (await exportedPage(new Request("http://localhost/projects"))).text();
  let count = 1;
  assert.ok(directory.includes(basePath + "/atlas/"));
  for (const [route, links] of indexes) {
    const html = await (await exportedPage(new Request("http://localhost" + route))).text();
    const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)[1];
    assert.equal((main.match(/<article\b/g) ?? []).length, links.length);
    for (const link of links) {
      count++;
      for (const page of [main, directory]) {
        assert.equal(page.split('href="' + basePath + link + '/"').length - 1, 1, link);
      }
    }
  }
  assert.equal(count, 12);
});

const reports = [
  ["/paper", "working_paper.pdf"],
  ...routes.filter(([path]) => /^\/(corporate-autopsies|carolina-business-brief)\//.test(path))
    .map(([path]) => [path, "articles/" + path.split("/").at(-1) + ".pdf"]),
  ...["Copart", "CAVA", "ADP"].map(name => [
    "/valuation/" + name.toLowerCase(), "valuation-reports/" + name + "_Investment_Report.pdf",
  ]),
];

async function downloadLinks(route) {
  const html = await (await exportedPage(new Request("http://localhost" + route))).text();
  return [...html.matchAll(/<a\b(?=[^>]*\sdownload(?:=|\s|>))[^>]*\shref="([^"]+\.pdf)"[^>]*>/gi)]
    .map(match => match[1]);
}

for (const [route, file] of reports) {
  test(route + " offers its own PDF directly", async () => {
    assert.ok((await downloadLinks(route)).includes(basePath + "/downloads/" + file));
    const bytes = await readFile(new URL("../out/downloads/" + file, import.meta.url));
    assert.equal(bytes.subarray(0, 5).toString(), "%PDF-");
    assert.ok(bytes.subarray(-32).toString().includes("%%EOF"));
  });

  test("Research links directly to " + file, async () => {
    const links = await downloadLinks("/projects");
    assert.equal(links.filter(href => href === basePath + "/downloads/" + file).length, 1);
  });
}

test("Research offers exactly one distinct PDF per project", async () => {
  const links = await downloadLinks("/projects");
  assert.equal(links.length, 12);
  assert.equal(new Set(links).size, 12);
});

test("the Atlas policy brief accompanies the working paper", async () => {
  for (const route of ["/data", "/paper"]) {
    assert.deepEqual((await downloadLinks(route)).sort(), [
      basePath + "/downloads/nc_policy_brief.pdf", basePath + "/downloads/working_paper.pdf",
    ]);
  }
});

test("all published pages load without redirects", async () => {
  for (const [route] of routes) {
    const html = await (await exportedPage(new Request("http://localhost" + route))).text();
    assert.doesNotMatch(html, /http-equiv="refresh"/i);
  }
});

test("the collections and directory lead to research without monitoring interfaces", async () => {
  for (const route of ["/", "/projects", "/corporate-autopsies", "/carolina-business-brief"]) {
    const response = await exportedPage(new Request("http://localhost" + route));
    const html = await response.text();
    assert.doesNotMatch(html, /Corporate Signals Map|Business Monitor|brief-progress|monitor-summary|signals-callout|Next checkpoint|\/corporate-autopsies\/signals/i);
    if (route === "/carolina-business-brief") {
      assert.equal((html.match(/<article\b/g) ?? []).length, 5);
      assert.equal((html.match(/<h2><a [^>]*href="[^"]*\/carolina-business-brief\//g) ?? []).length, 5);
      assert.doesNotMatch(html, /monitor-controls|brief-map-pin|brief-stage-track/);
    }
  }
});

test("dated evidence and primary sources remain with their reports", async () => {
  const evidence = [
    ["/corporate-autopsies/boeing", "July 28, 2026", "$45.9 billion", "boeing.mediaroom.com/2026-07-28-"],
    ["/carolina-business-brief/genentech-holly-springs", "January 20, 2026", "August 2025", "gene.com/media/press-releases/15096/"],
    ["/carolina-business-brief/jetzero-greensboro", "June 15, 2026", "subject to annual verification", "governor.nc.gov/news/press-releases/2026/06/15/"],
  ];
  for (const [route, date, detail, source] of evidence) {
    const response = await exportedPage(new Request("http://localhost" + route));
    const html = await response.text();
    const body = html.match(/<div class="longform-body">([\s\S]*?)<\/div>/)?.[1];
    assert.ok(body?.includes(date) && body.includes(detail), "Missing evidence on " + route);
    assert.ok([...body.matchAll(/href="([^"]+)"/g)].some(([, href]) => href.includes(source)), "Missing citation on " + route);
  }
});

test("Jabil distinguishes the announcement from the grant calculation", async () => {
  const response = await exportedPage(new Request("http://localhost/carolina-business-brief/jabil-rowan-county-ai-supply-chain"));
  const html = await response.text();
  for (const text of ["$500 million", "$264 million", "$11.25 million", "September 14, 2026"]) {
    assert.ok(html.includes(text));
  }
  assert.doesNotMatch(html, /Research draft/);
});

test("all five Carolina briefs credit Aadi Joshi in the byline and metadata", async () => {
  const briefs = routes.filter(([path]) => path.startsWith("/carolina-business-brief/"));
  assert.equal(briefs.length, 5);
  for (const [path] of briefs) {
    const html = await (await exportedPage(new Request("http://localhost" + path))).text();
    const credit = html.match(/<div class="brief-byline">([\s\S]*?)<\/div>/)?.[1];
    assert.match(credit, /<span>By (?:<!-- -->)?Aadi Joshi<\/span>/);
    assert.match(html, /<meta name="author" content="Aadi Joshi"/);
    assert.doesNotMatch(credit, /staff|original byline/i);
    assert.doesNotMatch(html, /Research draft/);
  }
});
