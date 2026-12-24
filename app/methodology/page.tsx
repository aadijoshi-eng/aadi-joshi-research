import { pageMetadata } from "@/site/lib/content";
import { PageIntro } from "@/site/components/PageIntro";
import { researchSummary } from "@/site/lib/research-summary";

export const metadata = pageMetadata("County and year fixed effects", "I used county fixed effects to account for lasting differences between counties, such as geography. Year fixed effects account for changes that all counties shared in a given year.");

const variables = [
  ["Employer-startup rate", "Establishments at new employer firms ÷ active establishments one year earlier × 1,000", "Census BDS", "March t−1 to March t"],
  ["Branch density", "Full-service branches (BRSERTYP 11/12) ÷ population × 10,000", "FDIC SOD + BEA", "M2: June 30 t−1, inside outcome interval; A4: June 30 t−2"],
  ["Unemployment", "Annual-average county unemployment rate", "BLS LAUS", "M2: t−1; A4: t−2"],
  ["Population", "Natural log of county population", "BEA CAINC1", "M2: t−1; A4: t−2"],
  ["Per-capita income", "Natural log of nominal personal income per person (PCPI)", "BEA CAINC1", "M2: t−1; A4: t−2"],
  ["Nonmetro", "2013 Rural-Urban Continuum Codes (RUCC) 4–9", "USDA ERS", "Fixed"],
] as const;

const robustness = [
  "Official BDS establishment-entry rate",
  "Startup-job creation intensity",
  "Exclude outcome years 2020-2021",
  "Population-weighted fixed effects",
  "Branch count and one-year branch changes",
  "Deposit HHI in a separate model",
  "First differences",
  "2023 RUCC classification",
  "Large-county leave-one-out checks",
  "Poisson count model with exposure offset",
] as const;

const auditChecks = [
  ["A1", "Count new firms instead of establishments", "−1.821 [−5.645, 2.004]"],
  ["A2", "Exclude final BDS outcome year", "−1.671 [−5.802, 2.460]"],
  ["A3", "Exclude both counties with suppressed counts", "−0.291 [−2.770, 2.188]"],
  ["A4", "Measure branches and controls before the startup period (t−2)", "+2.028 [−1.383, 5.439]"],
] as const;

export default function MethodologyPage() {
  const clean = researchSummary.models.cleanPreperiod;

  return (
    <main>
      <PageIntro
        eyebrow="Methodology"
        title="County and year fixed effects"
        description="I used county fixed effects to account for lasting differences between counties, such as geography. Year fixed effects account for changes that all counties shared in a given year."
        aside="Banks may close branches where they expect business activity to slow. Fixed effects cannot rule out that explanation."
      />

      <section className="shell method-overview">
        <div className="method-steps">
          <article><span>01</span><h2>Unit</h2><p>Each row covers one county and one year of Census Business Dynamics Statistics (BDS). The panel covers all 100 counties from 2014 through 2023.</p></article>
          <article><span>02</span><h2>Timing</h2><p>BDS year t covers the transition from March t−1 to March t. The June 30 t−1 branch snapshot falls inside that interval. A4 uses June 30 t−2, before the interval begins.</p></article>
          <article><span>03</span><h2>Inference</h2><p>I clustered standard errors by county because observations from the same county can be related across years.</p></article>
          <article><span>04</span><h2>Claim</h2><p>I also controlled for unemployment, population and income per person. The estimate describes an association.</p></article>
        </div>
      </section>

      <section className="equation-band">
        <div className="shell equation-grid">
          <div><p className="eyebrow light">Main regression (M2)</p><h2>How I estimated the association</h2></div>
          <div>
            <div className="equation" role="img" aria-label="Y i t equals a county fixed effect plus a year fixed effect plus beta times branch density at t minus 1 plus gamma times controls at t minus 1 plus an error term.">
              Y<sub>it</sub> = α<sub>i</sub> +&nbsp;λ<sub>t</sub> +&nbsp;βB<sub>i,t−1</sub> +&nbsp;γ′X<sub>i,t−1</sub> +&nbsp;ε<sub>it</sub>
            </div>
            <dl className="equation-key">
              <div><dt>Y<sub>it</sub></dt><dd>Employer-startup establishments per 1,000 lagged active establishments; BDS flow from March t−1 to March t</dd></div>
              <div><dt>B<sub>i,t−1</sub></dt><dd>June 30 full-service branches per 10,000 residents measured during the startup period</dd></div>
              <div><dt>X<sub>i,t−1</sub></dt><dd>Unemployment, log population, and log personal income per person for the same year as the branch count</dd></div>
              <div><dt>α<sub>i</sub>, λ<sub>t</sub></dt><dd>County and outcome-year fixed effects</dd></div>
            </dl>
          </div>
        </div>
      </section>

      <section className="shell method-section">
        <div className="section-heading-row"><div><p className="eyebrow">Variables</p><h2>How I measured each variable</h2></div><p>For outcome year t, I measured branches and controls in t−1 for M2 and in t−2 for A4.</p></div>
        <div className="table-scroll" role="region" tabIndex={0} aria-label="Variable definitions"><table className="research-table"><thead><tr><th>Variable</th><th>Construction</th><th>Source</th><th>Timing</th></tr></thead><tbody>{variables.map((row) => <tr key={row[0]}><th scope="row">{row[0]}</th><td>{row[1]}</td><td>{row[2]}</td><td>{row[3]}</td></tr>)}</tbody></table></div>
      </section>

      <section className="shell method-two-column">
        <article>
          <p className="eyebrow">Sample</p>
          <h2>How I handled missing data</h2>
          <ul className="plain-list">
            <li>I matched counties by their five-digit FIPS codes and excluded the Census residual code <code>999</code>.</li>
            <li>All 1,000 county-years matched across the main datasets.</li>
            <li>I kept the Census disclosure flags. A <code>D</code> means the Census Bureau withheld the count. I left those five startup rates blank.</li>
            <li>The main regression used 995 observations across 100 counties.</li>
          </ul>
        </article>
        <article>
          <p className="eyebrow">Heterogeneity</p>
          <h2>Does the relationship vary by metro status?</h2>
          <p>I added an interaction between branch density and each county’s 2013 metro status. The slope is β for metro counties and β + θ for nonmetro counties. The wide confidence interval for θ leaves the difference uncertain.</p>
          <div className="method-callout">Using the 2023 codes changes the classification of seven counties. The estimate remains imprecise.</div>
        </article>
      </section>

      <section className="robustness-band">
        <div className="shell robustness-grid">
          <div><p className="eyebrow light">Robustness checks</p><h2>How sensitive are the results?</h2><p>I checked whether the results depended on how I measured startups, which years I included or how I specified the regression. The original plan was recorded internally and was never publicly preregistered.</p></div>
          <ol>{robustness.map((item, index) => <li key={item}><span>{String(index + 1).padStart(2, "0")}</span>{item}</li>)}</ol>
        </div>
      </section>

      <section className="shell technical-appendix">
        <p className="eyebrow">Additional checks</p>
        <h2>Checks added after the original analysis</h2>
        <div className="appendix-grid">
          {auditChecks.map((check) => <article key={check[0]}><h3>{check[0]} · {check[1]}</h3><p>{check[2]}. 95% confidence interval with standard errors clustered by county.</p></article>)}
        </div>
        <div className="method-callout">A4 estimates {clean.estimate.toFixed(3)}, SE {clean.stdError.toFixed(3)}, 95% CI [{clean.ciLow.toFixed(3)}, {clean.ciHigh.toFixed(3)}], p = {clean.pValue.toFixed(3)}, N = {clean.n}. Its opposite sign and wide interval do not establish a positive effect. A4 also drops the first outcome year, so the comparison changes both timing and sample.</div>
      </section>

      <section className="shell technical-appendix">
        <p className="eyebrow">Technical appendix</p>
        <h2>Model details and data sources</h2>
        <div className="appendix-grid">
          <article><h3>Transformations</h3><p>Population and PCPI enter M2 in natural logs. Density is scaled per 10,000 residents. Startup activity is scaled per 1,000 lagged active establishments.</p></article>
          <article><h3>Standard errors</h3><p>I used the CR1 correction for 100 county clusters. This allows the errors to vary in size and to be correlated over time within a county.</p></article>
          <article><h3>Version</h3><p>Atlas v{researchSummary.version}. Census BDS 2023 time series; branch snapshots 2013-2022; outcome years 2014-2023. Data release {researchSummary.date}.</p></article>
          <article><h3>Reproduction</h3><p>The website displays saved results. Data &amp; Code explains how to rerun both regressions.</p></article>
        </div>
      </section>
    </main>
  );
}
