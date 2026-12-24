import { publicPath } from "@/site/lib/paths";
import { pageMetadata } from "@/site/lib/content";
import Image from "next/image";
import Link from "next/link";
import { PageIntro } from "@/site/components/PageIntro";
import { researchSummary } from "@/site/lib/research-summary";

export const metadata = pageMetadata("Branch density and startup rates", "North Carolina had fewer branches in 2022 than in 2013. I couldn’t tell whether startup rates tended to rise or fall as branch density declined.");

const signed = (value: number, digits = 3) => {
  const magnitude = Math.abs(value).toFixed(digits);
  return value < 0 ? `−${magnitude}` : `+${magnitude}`;
};

const modelLabels: Record<string, string> = {
  M1: "M1 · Fixed effects only",
  M2: "M2 · Fixed effects with controls",
  M3_metro: "M3 · Metro slope",
  M3_nonmetro: "M3 · Nonmetro slope",
  M4: "M4 · Official BDS entry rate",
  M5: "M5 · Startup-job intensity",
  A4: "A4 · Earlier measures (t−2)",
};

const estimates = researchSummary.models.selectedModels.map((model) => [
  modelLabels[model.specId] ?? model.label,
  signed(model.estimate),
  `${signed(model.ciLow)} to ${signed(model.ciHigh)}`,
  model.n.toLocaleString(),
]);

export default function FindingsPage() {
  const frozen = researchSummary.models.frozenHeadline;
  const clean = researchSummary.models.cleanPreperiod;
  const poisson = researchSummary.models.poisson;

  return (
    <main>
      <PageIntro
        eyebrow="Findings"
        title="Branch density and startup rates"
        description="North Carolina had fewer branches in 2022 than in 2013. I couldn’t tell whether startup rates tended to rise or fall as branch density declined."
        aside="Both 95% confidence intervals include zero. The study cannot establish a causal effect."
      />

      <section className="shell evidence-split">
        <article>
          <p className="eyebrow">Descriptive evidence</p>
          <h2>North Carolina lost 556 qualifying full-service branches.</h2>
          <p>FDIC Summary of Deposits records show 2,554 qualifying offices in 2013 and 1,998 in 2022, a 21.8% decline. Statewide branch density fell 28.4%, from 2.606 to 1.865 branches per 10,000 residents.</p>
          <dl className="finding-facts">
            <div><dt>Counties ending with fewer branches</dt><dd>88</dd></div>
            <div><dt>Counties ending unchanged</dt><dd>11</dd></div>
            <div><dt>Counties ending with more</dt><dd>1</dd></div>
          </dl>
        </article>
        <article className="regression-result">
          <p className="eyebrow light">Main regression (M2)</p>
          <div className="estimate-main"><span>Adjusted slope</span><strong>{signed(frozen.estimate)}</strong></div>
          <div className="interval-track" role="img" aria-label={`95 percent confidence interval from ${signed(frozen.ciLow)} to ${signed(frozen.ciHigh)}, centered on estimate ${signed(frozen.estimate)}`}>
            <span className="zero-line" />
            <span className="interval-line" />
            <span className="estimate-dot" />
          </div>
          <div className="interval-labels"><span>{signed(frozen.ciLow)}</span><span>0</span><span>{signed(frozen.ciHigh)}</span></div>
          <p>95% county-clustered confidence interval. N = {frozen.n} county-years; {frozen.clusters} county clusters; p = {frozen.pValue.toFixed(3)}. The June branch count falls within the March-to-March period used by Census Business Dynamics Statistics (BDS).</p>
        </article>
      </section>

      <section className="findings-meaning">
        <div className="shell meaning-grid">
          <div><p className="eyebrow light">Interpretation</p><h2>What does the estimate mean?</h2></div>
          <div>
            <p>In my main regression, one more branch per 10,000 residents was associated with about 1.82 fewer startup establishments per 1,000 establishments active the year before.</p>
            <p>The 95% confidence interval runs from about 5.41 fewer to 1.77 more. That range includes changes in either direction as well as no change.</p>
          </div>
        </div>
      </section>

      <section className="shell results-table-section">
        <div className="section-heading-row">
          <div><p className="eyebrow">Model sequence</p><h2>Regression results</h2></div>
          <p>The main model counts branches during the period when the businesses opened. For A4, I moved the branch count and controls back a year to measure them before that period began.</p>
        </div>
        <div className="table-scroll" role="region" tabIndex={0} aria-label="Regression results">
          <table className="research-table">
            <thead><tr><th>Specification / outcome</th><th>Estimate</th><th>95% CI</th><th>N</th></tr></thead>
            <tbody>{estimates.map((row) => <tr key={row[0]}><th scope="row">{row[0]}</th><td>{row[1]}</td><td>{row[2]}</td><td>{row[3]}</td></tr>)}</tbody>
          </table>
        </div>
        <p className="table-note">All models include county and year fixed effects. I used controls from t−1 for M2–M5 and from t−2 for A4. I clustered standard errors by county.</p>
      </section>

      <section className="shell visual-findings">
        <figure><Image src={publicPath("/figures/coefficient-plot.png")} alt="Coefficient plot showing mostly negative and imprecise internally frozen estimates with confidence intervals crossing zero." width={2589} height={1342} sizes="(max-width: 920px) 95vw, 54vw" unoptimized /><figcaption><strong>Original continuous models.</strong> Most intervals include zero.</figcaption></figure>
        <figure><Image src={publicPath("/figures/metro-nonmetro-slopes.png")} alt="Coefficient plot comparing metro and nonmetro branch-density slopes with wide overlapping confidence intervals." width={2295} height={1120} sizes="(max-width: 920px) 95vw, 42vw" unoptimized /><figcaption><strong>Metro/nonmetro heterogeneity.</strong> Point estimates differ, but the difference is not precise.</figcaption></figure>
      </section>

      <section className="shell secondary-result">
        <div><p className="eyebrow">Timing check (A4)</p><h2>The estimate turns positive in A4.</h2></div>
        <div><p>A4 estimates {signed(clean.estimate)} (95% CI {signed(clean.ciLow)} to {signed(clean.ciHigh)}; p = {clean.pValue.toFixed(3)}; N = {clean.n}). For example, I paired 2023 startup rates with branches counted in June 2021.</p><p>A4 also drops 2014, so it changes both timing and sample. I can’t attribute the change in sign to timing alone. Both estimates are imprecise.</p></div>
      </section>

      <section className="shell secondary-result">
        <div><p className="eyebrow">Model-dependent secondary result</p><h2>The Poisson model gives a negative estimate.</h2></div>
        <div><p>Its log coefficient is {signed(poisson.estimate, 4)} (95% CI {signed(poisson.ciLow, 4)} to {signed(poisson.ciHigh, 4)}; p = {poisson.pValue.toFixed(3)}), corresponding to an incidence-rate ratio of {Math.exp(poisson.estimate).toFixed(3)}. I used a Poisson regression to model startup counts, accounting for the number of active establishments in the previous year.</p><p>This estimate is statistically significant at the 5% level. Banks still choose where to operate, so I can’t conclude that changing the number of branches caused a change in startups.</p></div>
      </section>

      <section className="shell findings-next">
        <div className="action-row"><Link className="button primary" href="/methodology">Methodology</Link><Link className="button secondary" href="/limitations">Limitations</Link></div>
      </section>
    </main>
  );
}
