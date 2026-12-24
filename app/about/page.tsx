import Link from "next/link";
import { pageMetadata, repository } from "@/site/lib/content";

export const metadata = pageMetadata("About", "Aadi Joshi is a high school student in North Carolina interested in economics and corporate finance.");

export default function AboutPage() {
  return (
    <main className="shell reading-page">
      <p className="eyebrow">About</p>
      <h1>Aadi Joshi</h1>
      <p>I’m a high school student in North Carolina interested in applied economics, data analysis, banking, and corporate finance.</p>
      <p>For the <Link href="/atlas">Banking &amp; Startup Atlas</Link>, I used Python to match bank records with Census data. I compared each county with itself over time to account for lasting differences between counties. I explain the estimates and their uncertainty in the <Link href="/findings">Findings</Link> section.</p>
      <p>I also studied how companies manage risk and built <Link href="/valuation">discounted cash flow models</Link> to see how assumptions about growth and costs affect a company’s value.</p>
      <div className="research-links"><Link href="/projects">Research</Link><a href={repository}>GitHub</a></div>
    </main>
  );
}
