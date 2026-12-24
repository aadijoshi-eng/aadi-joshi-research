import Link from "next/link";
import { pageMetadata } from "@/site/lib/content";
import { publicPath } from "@/site/lib/paths";
import { researchSummary } from "@/site/lib/research-summary";

export const metadata = pageMetadata("Working Paper", "I compared bank branch density and employer startup rates across North Carolina’s 100 counties from 2014 to 2023. Revised December 21, 2026.");

export default function PaperPage() {
  return (
    <main className="shell reading-page">
      <p className="eyebrow">Working Paper · Revised December 21, 2026</p>
      <h1>Bank Branch Network Contraction and Employer Startup Activity in North Carolina Counties, 2014–2023</h1>
      <p>New businesses often need financing before they have a long credit history. A local banker may know things about a business that a standard loan application misses. I studied whether counties with declining branch density also saw fewer employer startups. The estimates changed sign when I used earlier branch counts and dropped the first year. Both 95% confidence intervals include zero.</p>
      <div className="paper-downloads">
        <a className="button primary" href={publicPath("/downloads/working_paper.pdf")} download>Working Paper (PDF · 21 pages)</a>
        <a className="button secondary" href={publicPath("/downloads/nc_policy_brief.pdf")} download>Policy brief (PDF · 1 page)</a>
      </div>
      <p className="date-note">The study and policy brief date to {researchSummary.date}. The December revision follows the November 7, 2026 draft. The paper has not been peer reviewed.</p>
      <div className="research-links">
        <Link href="/methodology">Methodology</Link>
        <Link href="/limitations">Limitations</Link>
        <Link href="/data">Data &amp; Code</Link>
      </div>
    </main>
  );
}
