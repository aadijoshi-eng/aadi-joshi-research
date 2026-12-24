import type { Metadata } from "next";
import { pageMetadata } from "@/site/lib/content";
import Link from "next/link";
import { notFound } from "next/navigation";
import { valuationProjects } from "@/site/lib/valuation-projects";

type PageProps = { params: Promise<{ slug: string }> };

function money(value: number) {
  return `$${value.toFixed(2)}`;
}

function findProject(slug: string) {
  return valuationProjects.find((project) => project.slug === slug);
}

export function generateStaticParams() {
  return valuationProjects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = findProject(slug);
  if (!project) return {};

  const title = `${project.company} DCF Case Study`;
  const description = project.valuationDate + " · " + project.investmentThesis;
  return pageMetadata(title, description);
}

export default async function ValuationDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = findProject(slug);
  if (!project) notFound();

  return (
    <main>
      <section className="detail-hero valuation-detail-hero">
        <div className="shell detail-hero-grid">
          <div>
            <Link className="back-link" href="/valuation">← Financial Analysis</Link>
            <p className="eyebrow light">{project.ticker} · Discounted cash flow</p>
            <h1>{project.company}</h1>
            <p className="detail-deck">{project.researchQuestion}</p>
          </div>
          <aside className="verdict-card">
            <span>Conclusion</span>
            <strong>{project.conclusion}</strong>
            <small>{project.valuationDate}</small>
          </aside>
        </div>
      </section>

      <section className="shell metric-panel" aria-label={`${project.company} valuation metrics`}>
        <div><span>Closing price</span><strong>{money(project.finalClose)}</strong></div>
        <div><span>Base value</span><strong>{money(project.baseDcfValuePerShare)}</strong></div>
        <div><span>Value range</span><strong>{money(project.scenarioRange.low)}-{money(project.scenarioRange.high)}</strong></div>
        <div><span>Discount rate (WACC)</span><strong>{project.waccPercent.toFixed(2)}%</strong></div>
      </section>

      <section className="shell source-section model-download-section" aria-labelledby="project-files-title">
        <div>
          <p className="eyebrow">Downloads</p>
          <h2 id="project-files-title">Report and model</h2>
        </div>
        <div className="source-link-list">
          <a href={project.reportPath} download>
            <span>{project.reportLabel}</span><span aria-hidden="true">↓</span>
          </a>
          <a href={project.workbookPath} download>
            <span>{project.workbookLabel} (XLSX)</span><span aria-hidden="true">↓</span>
          </a>
        </div>
      </section>

      <section className="shell valuation-report-section" aria-labelledby="full-report-title">
        <div className="valuation-report-heading">
          <p className="eyebrow">Full report</p>
          <h2 id="full-report-title">{project.report.title}</h2>
        </div>
        <div className="valuation-report-layout">
          <article className="valuation-report-copy">
            {project.report.sections.map((section) => (
              <section key={section.heading}>
                <h3>{section.heading}</h3>
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </section>
            ))}
          </article>
        </div>
      </section>

      <section className="shell detail-story-grid">
        <article>
          <h2>How I estimated the value</h2>
          <p className="lead-copy">{project.investmentThesis}</p>
          <p className="date-note">{project.valuationDateNote}</p>
        </article>
        <article>
          <h2>What drives the forecast</h2>
          <ul className="detail-list">
            {project.modelDrivers.map((driver) => <li key={driver}>{driver}</li>)}
          </ul>
        </article>
      </section>

      <section className="detail-band">
        <div className="shell detail-three-column">
          <article>
            <h2>Sensitivity analysis</h2>
            <p className="section-caveat">I varied these assumptions in pairs. The workbook contains the sensitivity tables. The original audit record omits individual cell values.</p>
            <ul>{project.sensitivityThemes.map((item) => <li key={item}>{item}</li>)}</ul>
          </article>
          <article>
            <h2>Main risks</h2>
            <ul>{project.risks.map((risk) => <li key={risk}>{risk}</li>)}</ul>
          </article>
          <article>
            <h2>Model limitations</h2>
            <ul>
              {[...project.limitations, ...project.unavailableAssumptions].map((limitation) => <li key={limitation}>{limitation}</li>)}
            </ul>
          </article>
        </div>
      </section>

      <section className="shell source-section">
        <div>
          <p className="eyebrow">Sources &amp; research files</p>
          <h2>Company filings and disclosures</h2>
          <p>I used information available by the close of trading on {project.valuationDate}.</p>
        </div>
        <div className="source-link-list">
          {project.officialSources.map((source) => (
            <a href={source.url} key={source.url} rel="noreferrer" target="_blank">
              <span>{source.label}</span><span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
