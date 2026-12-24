import Link from "next/link";
import { repository } from "@/site/lib/content";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <Link href="/">Aadi Joshi</Link>
        <div className="footer-links">
          <Link href="/projects">Research</Link>
          <Link href="/data">Data &amp; Code</Link>
          <a href={repository}>GitHub</a>
        </div>
      </div>
    </footer>
  );
}
