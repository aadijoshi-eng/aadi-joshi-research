import Link from "next/link";
import { pageMetadata } from "@/site/lib/content";
import { valuationProjects } from "@/site/lib/valuation-projects";

const description = "I built discounted cash flow (DCF) models for Copart, CAVA and ADP. I varied growth and cost assumptions to see how they affected the value of each share.";
export const metadata = pageMetadata("Financial Analysis", description);

export default function ValuationPage() {
  return (
    <main className="shell collection-page">
      <header>
        <p className="eyebrow">DCF Models</p>
        <h1>Financial Analysis</h1>
        <p className="page-deck">{description} I compared my estimates with closing prices on August 5, 2026.</p>
      </header>
      <div className="case-card-grid">
        {valuationProjects.map((project) => (
          <article className="case-card" key={project.slug}>
            <span className="case-card-topline">{project.ticker}</span>
            <h2><Link href={"/valuation/" + project.slug}>{project.company}&nbsp;<span aria-hidden="true">→</span></Link></h2>
            <p>{project.researchQuestion}</p>
            <dl className="compact-metrics">
              <div><dt>Closing price</dt><dd>${project.finalClose.toFixed(2)}</dd></div>
              <div><dt>Base value per share</dt><dd>${project.baseDcfValuePerShare.toFixed(2)}</dd></div>
            </dl>
          </article>
        ))}
      </div>
    </main>
  );
}
