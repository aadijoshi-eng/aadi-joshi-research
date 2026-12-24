import Image from "next/image";
import Link from "next/link";
import { collections, PROJECT_TITLE } from "@/site/lib/content";
import { publicPath } from "@/site/lib/paths";

export default function HomePage() {
  return (
    <main>
      <section className="hero shell">
        <div>
          <p className="eyebrow">North Carolina · 2014–2023</p>
          <h1>{PROJECT_TITLE}</h1>
          <p className="hero-deck">
            I’m a student interested in economics and finance. As banks closed branches, I wanted to know how startup rates changed. I matched bank records with Census data for all 100 counties.
          </p>
          <div className="action-row">
            <Link className="button primary" href="/atlas">Explore Atlas</Link>
            <a className="button secondary" href={publicPath("/downloads/working_paper.pdf")} download>Working Paper (PDF)</a>
          </div>
          <div className="research-links">
            <Link href="/findings">Findings</Link>
            <Link href="/methodology">Methodology</Link>
            <Link href="/data">Data &amp; Code</Link>
          </div>
        </div>
        <figure className="hero-figure">
          <div className="figure-kicker"><span>Bank branches per 10,000 residents</span><span>2013–2022</span></div>
          <Image src={publicPath("/figures/branch-density-change-map.png")}
            alt="County map of changes in full-service branch density. Most counties saw a decline."
            width={2744} height={1463} priority unoptimized />
          <figcaption>North Carolina lost 556 full-service branches. I couldn’t tell whether lower branch density was associated with higher or lower startup rates.</figcaption>
        </figure>
      </section>
      <section className="collections" aria-label="Other research">
        <div className="shell">
          {collections.map(({ href, title, description }) => (
            <article key={href}>
              <h2><Link href={href}>{title}&nbsp;<span aria-hidden="true">→</span></Link></h2>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
