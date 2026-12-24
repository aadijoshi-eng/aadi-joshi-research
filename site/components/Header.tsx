"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { atlasNavigation, portfolioNavigation } from "@/site/lib/content";

export function Header() {
  const path = usePathname().replace(/\/$/, "") || "/";
  const inAtlas = atlasNavigation.some(({ href }) => path === href);
  function navLink({ href, label }: { href: string; label: string }) {
    return <Link key={href} href={href} aria-current={href === path ? "page" : undefined}>{label}</Link>;
  }

  return (
    <header className="site-header">
      <div className="header-primary shell">
        <Link className="wordmark" href="/">
          <span className="wordmark-mark" aria-hidden="true">AJ</span>
          <span>Aadi Joshi <i>Research Portfolio</i></span>
        </Link>
        <nav className="site-nav" aria-label="Primary">{portfolioNavigation.map(navLink)}</nav>
      </div>
      {inAtlas && (
        <nav className="atlas-nav" aria-label="Banking & Startup Atlas">
          <div className="shell atlas-nav-scroll">{atlasNavigation.map(navLink)}</div>
        </nav>
      )}
    </header>
  );
}
