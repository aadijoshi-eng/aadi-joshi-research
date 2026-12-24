import { publicPath } from "@/site/lib/paths";
import { pageMetadata, repository } from "@/site/lib/content";
import { PageIntro } from "@/site/components/PageIntro";

export const metadata = pageMetadata("Data & Code", "I matched federal data for 100 counties over 10 years, giving me 1,000 county-years from 2014 to 2023. The Census Bureau withheld five startup counts, leaving 995 observations for the main regression.");

const sources = [
  { name: "Census Business Dynamics Statistics", use: "Establishments at new employer firms, active establishments, entry and exit rates, and startup jobs", coverage: "Label years 2014-2023; flows span March t−1 to March t", href: "https://www.census.gov/programs-surveys/bds/data/data-tables.html" },
  { name: "FDIC Summary of Deposits", use: "Full-service branch records, counts, branch-assigned deposits, and deposit HHI", coverage: "June 30 snapshots 2012-2022", href: "https://www.fdic.gov/bank-financial-reports/summary-deposits" },
  { name: "BEA CAINC1", use: "County population and nominal per-capita personal income", coverage: "Lagged controls 2012-2022", href: "https://apps.bea.gov/regional/downloadzip.htm" },
  { name: "BLS Local Area Unemployment Statistics", use: "County annual-average unemployment", coverage: "Lagged controls 2013-2022", href: "https://www.bls.gov/lau/" },
  { name: "USDA Rural-Urban Continuum Codes", use: "2013 metro classifications and 2023 codes for a robustness check", coverage: "Fixed county classification", href: "https://www.ers.usda.gov/data-products/rural-urban-continuum-codes/" },
  { name: "Census cartographic boundaries", use: "County boundaries matched by FIPS code", coverage: "2023 1:500,000 county file", href: "https://www.census.gov/geographies/mapping-files/time-series/geo/cartographic-boundary.html" },
] as const;

const downloads = [
  ["County data by year", publicPath("/downloads/atlas_county_year.csv"), "CSV · 1,000 rows"],
  ["State and metro/nonmetro benchmarks", publicPath("/downloads/state_group_benchmarks.csv"), "CSV · 30 rows"],
  ["Source manifest", publicPath("/downloads/SOURCE_MANIFEST.csv"), "CSV · Sources and retrieval dates"],
  ["Working Paper", publicPath("/downloads/working_paper.pdf"), "PDF · 21 pages"],
  ["North Carolina policy brief", publicPath("/downloads/nc_policy_brief.pdf"), "PDF · 1 page"],
] as const;

export default function DataPage() {
  return (
    <main>
      <PageIntro
        eyebrow="Banking & Startup Atlas"
        title="Data & Code"
        description="I matched federal data for 100 counties over 10 years, giving me 1,000 county-years from 2014 to 2023. The Census Bureau withheld five startup counts, leaving 995 observations for the main regression."
        aside="The county CSV contains the values shown on the map. The research panel includes the additional variables used in the regressions."
      />

      <section className="downloads-band">
        <div className="shell downloads-grid">
          <div><p className="eyebrow light">Downloads</p><h2>Atlas data and papers</h2><p>The benchmarks give annual values for the state, metro counties and nonmetro counties. Blank startup rates indicate suppressed data.</p></div>
          <div className="download-list">{downloads.map((item) => <a href={item[1]} download key={item[0]}><span><strong>{item[0]}</strong><small>{item[2]}</small></span><i aria-hidden="true">↓</i></a>)}</div>
        </div>
      </section>

      <section className="shell usage-notes">
        <article>
          <h2>Reproduce the estimates</h2>
          <p>The <a href={repository + "/blob/main/data/interim/research_panel.csv"}>research panel</a> and <a href={repository + "/tree/main/scripts/research"}>Python scripts</a> reproduce both estimates (M2 and A4), including the county-clustered standard errors and 95% confidence intervals. The map and charts use saved results.</p>
          <p><a href={repository + "#reproducing-the-results"}>Reproduction instructions</a></p>
        </article>
        <article>
          <h2>Original records</h2>
          <p>Only the county boundary file is available in its original form here. The raw API responses, their checksums and some audit files are missing. I can’t verify every step of the original data collection. Agencies may have revised their data since then.</p>
        </article>
      </section>

      <section className="shell data-section">
        <div className="section-heading-row"><div><p className="eyebrow">Federal data</p><h2>Sources</h2></div></div>
        <div className="source-list">{sources.map((source, index) => <article key={source.name}><span>{String(index + 1).padStart(2, "0")}</span><div><h3>{source.name}</h3><p>{source.use}</p></div><p>{source.coverage}</p><a href={source.href}><span className="visually-hidden">{source.name} </span>Source <span aria-hidden="true">↗</span></a></article>)}</div>
      </section>

      <section className="shell dictionary-section">
        <div className="section-heading-row"><div><p className="eyebrow">Definitions</p><h2>Measures in the Atlas</h2></div><p>The paper provides the full variable definitions and model specifications.</p></div>
        <div className="dictionary-grid">
          <article><h3>Employer-startup rate</h3><p>Establishments at new employer firms per 1,000 establishments active the previous year.</p><dl><div><dt>Source</dt><dd>Census BDS</dd></div><div><dt>Coverage</dt><dd>Employer businesses only</dd></div><div><dt>Missing</dt><dd>Five disclosure-suppressed cells</dd></div></dl></article>
          <article><h3>Full-service branch density</h3><p>FDIC SOD branches with BRSERTYP 11 or 12 divided by BEA population, multiplied by 10,000.</p><dl><div><dt>Source</dt><dd>FDIC + BEA</dd></div><div><dt>Timing</dt><dd>June t−1 overlaps the BDS flow; A4 uses June t−2</dd></div><div><dt>Not equivalent to</dt><dd>Distance or credit access</dd></div></dl></article>
          <article><h3>Startup-job intensity</h3><p>Jobs created by age-zero establishment births divided by lagged county employment, multiplied by 1,000.</p><dl><div><dt>Source</dt><dd>Census BDS</dd></div><div><dt>Role</dt><dd>Alternative outcome</dd></div><div><dt>Missing</dt><dd>Disclosure flags preserved</dd></div></dl></article>
          <article><h3>Metro/nonmetro</h3><p>I used USDA’s 2013 codes 1–3 for metro counties and 4–9 for nonmetro counties.</p><dl><div><dt>Source</dt><dd>USDA ERS</dd></div><div><dt>Timing</dt><dd>Fixed 2013 vintage</dd></div><div><dt>Limit</dt><dd>Broad county classification</dd></div></dl></article>
        </div>
      </section>

      <aside className="shell data-note">
        The public data include county totals and boundaries. FDIC deposits refer to the branch where a bank records them. Depositors may live or work elsewhere.
      </aside>
    </main>
  );
}
