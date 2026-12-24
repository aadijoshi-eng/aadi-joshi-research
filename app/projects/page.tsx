import { articlePdf, publicPath } from "@/site/lib/paths";
import Link from "next/link";
import { collections, pageMetadata, PROJECT_TITLE } from "@/site/lib/content";
import { corporateAutopsyReports, developmentBriefs } from "@/site/lib/editorial-projects";
import { valuationProjects } from "@/site/lib/valuation-projects";

export const metadata = pageMetadata("Research", "County banking data, corporate case studies, North Carolina development briefs and financial models.");

function article({ slug, name }: { slug: string; name: string }) {
  return { slug, name, pdf: articlePdf(slug) };
}

const studies = {
  corporate: corporateAutopsyReports.map(article),
  developments: developmentBriefs.map(article),
  financial: valuationProjects.map(({ slug, company, reportPath }) => ({ slug, name: company, pdf: reportPath })),
};

export default function ResearchPage() {
  return (
    <main className="shell directory">
      <h1>Research</h1>
      <section>
        <h2><Link href="/atlas">{PROJECT_TITLE}</Link></h2>
        <div className="research-links">
          <Link href="/findings">Findings</Link>
          <a href={publicPath("/downloads/working_paper.pdf")} download>Working Paper (PDF)</a>
          <Link href="/data">Data &amp; Code</Link>
        </div>
      </section>
      {collections.map(({ id, href, title }) => (
        <section key={href}>
          <h2><Link href={href}>{title}</Link></h2>
          <ul>
            {studies[id].map(({ slug, name, pdf }) => (
              <li key={slug}>
                <Link href={href + "/" + slug}>{name}</Link>
                <a className="pdf-link" href={pdf} download aria-label={"Download " + name + " PDF"}>PDF ↓</a>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
