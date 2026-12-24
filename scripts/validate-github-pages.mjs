import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile, readdir, stat } from 'node:fs/promises';
import { resolve, sep } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const out = resolve(root, 'out');
const basePath = process.env.GITHUB_PAGES_BASE_PATH || '';
const cases = ['arthur-andersen', 'silicon-valley-bank', 'boeing'];
const briefs = [
  'avidxchange-goes-private', 'genentech-holly-springs', 'jetzero-greensboro',
  'river-district', 'jabil-rowan-county-ai-supply-chain',
];
const htmlFiles = (await readdir(out, { recursive: true }))
  .filter(name => name.endsWith('.html'))
  .map(name => resolve(out, name));
const companies = ['Copart', 'CAVA', 'ADP'];
const requiredRoutes = [
  '', 'about', 'atlas', 'trends', 'findings', 'methodology', 'data', 'limitations', 'paper', 'projects',
  'valuation', 'corporate-autopsies', 'carolina-business-brief',
  ...companies.map(company => `valuation/${company.toLowerCase()}`),
  ...cases.map(slug => `corporate-autopsies/${slug}`),
  ...briefs.map(slug => `carolina-business-brief/${slug}`),
];
for (const route of requiredRoutes) {
  const file = resolve(out, route, 'index.html');
  assert.ok((await stat(file)).size > 0, `Empty route: /${route}`);
}

const allowedPages = new Set([
  ...requiredRoutes.map(route => resolve(out, route, 'index.html')),
  ...['404.html', '404/index.html', '_not-found/index.html', '_global-error/index.html'].map(file => resolve(out, file)),
]);
for (const file of htmlFiles) assert.ok(allowedPages.has(file), 'Unexpected page: ' + file);

const urls = new Set();
for (const file of htmlFiles) {
  const html = await readFile(file, 'utf8');
  for (const match of html.matchAll(/\b(?:href|src|action|poster)=(['"])(\/[^'"#?]*)\1/g)) {
    const url = match[2];
    if (url.startsWith('//')) continue;
    if (basePath) assert.ok(url === basePath || url.startsWith(`${basePath}/`), `Unprefixed Pages URL ${url} in ${file}`);
    urls.add(url);
  }
}
for (const url of urls) {
  const pathname = url.slice(basePath.length) || '/';
  const decoded = decodeURIComponent(pathname);
  let target = resolve(out, `.${decoded}`);
  if (!target.startsWith(`${out}${sep}`) && target !== out) throw new Error(`URL escapes export directory: ${url}`);
  if ((await stat(target).catch(() => null))?.isDirectory()) target = resolve(target, 'index.html');
  assert.ok(await stat(target).catch(() => null), `Broken internal URL ${url} -> ${target}`);
}

assert.deepEqual(await readFile(resolve(root, 'SOURCE_MANIFEST.csv')),
  await readFile(resolve(out, 'downloads/SOURCE_MANIFEST.csv')));
const paperPage = await readFile(resolve(out, 'paper/index.html'), 'utf8');
assert.match(paperPage, new RegExp(`${basePath}/downloads/working_paper\\.pdf`));
const dataPage = await readFile(resolve(out, 'data/index.html'), 'utf8');
for (const html of [paperPage, dataPage]) assert.match(html, /PDF · 21 pages/);
assert.match(paperPage, /Revised December 21, 2026/);
const atlasJson = JSON.parse(await readFile(resolve(out, 'data/atlas.json'), 'utf8'));
assert.equal(atlasJson.records.length, 1000);
assert.equal(atlasJson.records.filter((record) => record.startupRate === null).length, 5);

// Keep the public downloads consistent with the reviewed versions.
const downloadHashes = {
  'downloads/articles/arthur-andersen.pdf': 'ab6f18b9a9097c0147c865de36238d4ff2afe3ffd05d948045ee59e6f8487f5a',
  'downloads/articles/avidxchange-goes-private.pdf': '241c31100c2b1b4b641809f8303b38f965daf4853e4699b3a64f375829a8b19e',
  'downloads/articles/boeing.pdf': '21a774370be99d4f6370e85a0dcae55b2e0c6f43d0da02437fba0db5a222d2cb',
  'downloads/articles/genentech-holly-springs.pdf': 'beab03833e105f43efdfe9af89b3a042c24015e67cabdb14593b0e0512ac1796',
  'downloads/articles/jabil-rowan-county-ai-supply-chain.pdf': '80d2e35bea2851fa51831c6012aba9a77426b2e312b8b3962aeb38bcce1dff7e',
  'downloads/articles/jetzero-greensboro.pdf': 'bceef7189d435026f8f0c52e3ac71375b44ffa923ddc39be10e69e9eecf26e20',
  'downloads/articles/river-district.pdf': '31d53f89934ebeaf3c3225fdaadec6c4b144008a3945f11fe27b17378ff7ae61',
  'downloads/articles/silicon-valley-bank.pdf': '959f70b12f3f26f85f6da7d161a9c17ba421f612d9bdba888679641c2ae490cb',
  'downloads/SOURCE_MANIFEST.csv': 'b21ffa5be41be02ba70419862e4eaedbcef110cb8cf4981590469f4a5f3ce457',
  'downloads/atlas_county_year.csv': '1e7f76bb9651f82471c5d4aa9946075a67101e4c3fa40382bbf0a990dbdef2b8',
  'downloads/nc_policy_brief.pdf': 'caaf6b8366f1b1d37dc1e6d3d9fcecbc66f76df789dc3ee7289e92651ffc77ae',
  'downloads/state_group_benchmarks.csv': '81fc0ac3e5bcc0f95b24c706a1d9482809b6f657edc808ac72ad192f346d2ff5',
  'downloads/working_paper.pdf': 'd69dad42346eb96690f47cfe169625717c2733263bb739c4dcacef4dac9c64a2',
  'downloads/valuation-models/ADP_DCF.xlsx': '7cadfc28ef318a88fa638a9a4c71bff9505f4695497fa9304b21c6b48e348753',
  'downloads/valuation-models/CAVA_DCF.xlsx': 'c8f9fd758bee9ef044833cdcb7facb91e45eda1cf0e3709933305d7a2cb1662b',
  'downloads/valuation-models/Copart_DCF.xlsx': 'f30ec87f8f8ed54d36e7dacc3d825ec7beb0a645eec039169052fd095f80df83',
  'downloads/valuation-reports/ADP_Investment_Report.pdf': 'c00d995873b86f6a1325c2b62cf6ba4e9ac265e3cea118c99f0c0e4e85c11748',
  'downloads/valuation-reports/CAVA_Investment_Report.pdf': 'ad4805c11c1167c9069e6f8c5e19c8b6630bfde6ec08c7d2c9c42ae058113d33',
  'downloads/valuation-reports/Copart_Investment_Report.pdf': 'e48cc15fd5447f8bb82bd2c8be13e900d12b5fdbe8d7c87ad59333dc7885210e',
};
const requiredAssets = [
  'data/atlas.json', 'data/nc_counties.json', 'favicon.svg', 'og.png',
  'figures/branch-density-change-map.png', 'figures/coefficient-plot.png',
  'figures/metro-nonmetro-slopes.png', 'figures/statewide-trends.png',
  ...Object.keys(downloadHashes),
];
const publicFiles = (await readdir(resolve(root, 'public'), { recursive: true, withFileTypes: true }))
  .filter(entry => entry.isFile())
  .map(entry => resolve(entry.parentPath, entry.name));
assert.deepEqual(publicFiles.sort(), requiredAssets.map(file => resolve(root, 'public', file)).sort(),
  'Public files must match the reviewed asset list');
for (const filename of requiredAssets) {
  const original = await readFile(resolve(root, 'public', filename));
  const exported = await readFile(resolve(out, filename));
  assert.ok(exported.length > 0, `Empty asset: ${filename}`);
  assert.equal(createHash('sha256').update(exported).digest('hex'), createHash('sha256').update(original).digest('hex'), `${filename} changed during export`);
  if (filename.startsWith('downloads/')) {
    assert.equal(createHash('sha256').update(exported).digest('hex'), downloadHashes[filename], filename);
    assert.ok(urls.has(`${basePath}/${filename}`), `Unlinked download: ${filename}`);
  }
}
console.log(`GitHub Pages validation passed: ${requiredRoutes.length} routes, ${requiredAssets.length} assets, ${urls.size} internal URLs, ${atlasJson.records.length} county-years and five missing startup cells.`);
