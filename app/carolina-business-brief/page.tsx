import Link from "next/link";
import { pageMetadata } from "@/site/lib/content";
import { developmentBriefs } from "@/site/lib/editorial-projects";

export const metadata = pageMetadata("Carolina Economic Developments", "North Carolina business deals, construction projects and plans for new jobs.");

export default function DevelopmentsPage() {
  return (
    <main className="shell collection-page">
      <header>
        <p className="eyebrow">Research briefs</p>
        <h1>Carolina Economic Developments</h1>
      </header>
      <div className="brief-list">
        {developmentBriefs.map((brief) => (
          <article key={brief.slug}>
            <h2><Link href={"/carolina-business-brief/" + brief.slug}>{brief.name}&nbsp;<span aria-hidden="true">→</span></Link></h2>
            <p>{brief.deck}</p>
            <span>{brief.date}</span>
          </article>
        ))}
      </div>
    </main>
  );
}
