import Link from "next/link";
import { pageMetadata } from "@/site/lib/content";
import { corporateAutopsyReports } from "@/site/lib/editorial-projects";

const description = "I compared how three companies responded to early signs of trouble. Arthur Andersen lost its audit practice, Silicon Valley Bank failed, and Boeing kept operating under tighter safety oversight.";
export const metadata = pageMetadata("Corporate Autopsies", description);

export default function CorporateAutopsiesPage() {
  return (
    <main className="shell collection-page">
      <header>
        <p className="eyebrow">Case studies</p>
        <h1>Corporate Autopsies</h1>
        <p className="page-deck">{description}</p>
      </header>
      <div className="case-card-grid">
        {corporateAutopsyReports.map((report) => (
          <article className="case-card" key={report.slug}>
            <span className="case-card-topline">{report.timePeriod}</span>
            <h2><Link href={"/corporate-autopsies/" + report.slug}>{report.name}&nbsp;<span aria-hidden="true">→</span></Link></h2>
            <p>{report.summary}</p>
          </article>
        ))}
      </div>
    </main>
  );
}
