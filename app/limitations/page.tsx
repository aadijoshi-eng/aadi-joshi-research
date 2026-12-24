import { publicPath } from "@/site/lib/paths";
import { pageMetadata } from "@/site/lib/content";
import Link from "next/link";
import { PageIntro } from "@/site/components/PageIntro";

export const metadata = pageMetadata("What the study can tell us", "The estimates describe how branch density and startup rates varied together. They cannot predict how many businesses would open if a county gained a branch.");

const limitations = [
  ["Other local changes", "A slowdown could discourage new businesses and lead banks to close branches. I couldn’t account for every local change that might affect both."],
  ["Distance and access", "Branches per 10,000 residents do not measure distance, drive time, service quality, relationship continuity, or credit availability."],
  ["Other lenders", "I counted full-service bank offices in FDIC records. That leaves out credit unions, nonbank community development lenders and other providers, including some online lenders."],
  ["Employer businesses only", "The Census data exclude businesses without employees. The startup rate cannot tell me how many people applied to start a business."],
  ["County averages", "A county average can hide a neighborhood with no branches or a bank just across the county line."],
  ["Timing of the branch count", "The June branch count in M2 falls within the Census period from March t−1 to March t. I used June t−2 in A4 and lost the first year of observations. The estimate turned positive, but it remained imprecise."],
  ["Uncertainty", "My main confidence interval is wide. The interval for the difference between metro and nonmetro counties is wider still. Neither rules out a meaningful relationship."],
  ["Choice of model", "The Poisson confidence interval lies below zero. The continuous-rate and branch-count estimates are inconclusive. These results apply to North Carolina in 2014–2023."],
] as const;

export default function LimitationsPage() {
  return (
    <main>
      <PageIntro
        eyebrow="Limitations"
        title="What the study can tell us"
        description="The estimates describe how branch density and startup rates varied together. They cannot predict how many businesses would open if a county gained a branch."
        aside="Banks choose where to operate. A branch count also tells us little about how easily residents can reach a bank."
      />

      <section className="shell limitation-grid">{limitations.map((item, index) => <article key={item[0]}><span>{String(index + 1).padStart(2, "0")}</span><h2>{item[0]}</h2><p>{item[1]}</p></article>)}</section>

      <section className="shell stronger-design">
        <div><p className="eyebrow">A stronger next study</p><h2>Measuring access more directly</h2></div>
        <div><p>A study of individual closures could measure changes in travel time to nearby branches and credit unions, including those across county lines. It would also need to test earlier trends and identify closures unrelated to local business conditions. Merger decisions might offer one way to do that.</p><div className="action-row"><Link className="button primary" href="/methodology">Methodology</Link><a className="button secondary" href={publicPath("/downloads/working_paper.pdf")}>Read the full paper</a></div></div>
      </section>
    </main>
  );
}
