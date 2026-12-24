import { articlePdf } from "@/site/lib/paths";
import type { Metadata } from "next";
import { pageMetadata } from "@/site/lib/content";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleContents, MarkdownArticle } from "@/site/components/MarkdownArticle";
import { developmentBriefs } from "@/site/lib/editorial-projects";

type PageProps = { params: Promise<{ slug: string }> };

function findArticle(slug: string) {
  return developmentBriefs.find((article) => article.slug === slug);
}

export function generateStaticParams() {
  return developmentBriefs.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = findArticle(slug);
  if (!article) return {};
  return {
    ...pageMetadata(article.name, article.deck),
    authors: [{ name: article.author }],
  };
}

export default async function DevelopmentPage({ params }: PageProps) {
  const { slug } = await params;
  const article = findArticle(slug);
  if (!article || !article.markdown) notFound();

  return (
    <main>
      <article>
        <header className="brief-article-header shell">
          <Link className="back-link dark" href="/carolina-business-brief">← Carolina Economic Developments</Link>
          <p className="eyebrow">{article.category}</p>
          <h1>{article.name}</h1>
          <p className="brief-article-deck">{article.deck}</p>
          <div className="brief-byline">
            <span>By {article.author}</span>
            <span>{article.date}</span>
            <span>{article.estimatedReadTime}</span>
            <a className="article-pdf" href={articlePdf(slug)} download>Download PDF</a>
          </div>
        </header>
        <div className="brief-article-rule" />
        <div className="shell longform-layout">
          <ArticleContents markdown={article.markdown} />
          <MarkdownArticle markdown={article.markdown} />
        </div>
      </article>
    </main>
  );
}
