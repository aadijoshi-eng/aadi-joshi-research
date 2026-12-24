import { articlePdf } from "@/site/lib/paths";
import type { Metadata } from "next";
import { pageMetadata } from "@/site/lib/content";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleContents, MarkdownArticle } from "@/site/components/MarkdownArticle";
import { corporateAutopsyReports } from "@/site/lib/editorial-projects";

type PageProps = { params: Promise<{ slug: string }> };

function findReport(slug: string) {
  return corporateAutopsyReports.find((report) => report.slug === slug);
}

export function generateStaticParams() {
  return corporateAutopsyReports.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const report = findReport(slug);
  if (!report) return {};
  const title = report.title;
  const description = report.mainBusinessProblem + " " + report.crisisOutcome + ".";
  return pageMetadata(title, description);
}

export default async function CorporateAutopsyDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const report = findReport(slug);
  if (!report) notFound();

  return (
    <main>
      <section className="detail-hero autopsy-detail-hero">
        <div className="shell detail-hero-grid">
          <div>
            <Link className="back-link" href="/corporate-autopsies">← Corporate Autopsies</Link>
            <p className="eyebrow light">Corporate Autopsy · {report.timePeriod}</p>
            <h1>{report.name}</h1>
            <p className="detail-deck">{report.mainBusinessProblem}</p>
            <a className="article-pdf" href={articlePdf(slug)} download>Download PDF</a>
          </div>
          <aside className="verdict-card">
            <span>Outcome</span>
            <strong>{report.crisisOutcome}.</strong>
            <small>{report.industry} · {report.readTime} read</small>
          </aside>
        </div>
      </section>

      <article className="shell longform-layout">
        <ArticleContents markdown={report.markdown} />
        <MarkdownArticle markdown={report.markdown} />
      </article>
    </main>
  );
}
