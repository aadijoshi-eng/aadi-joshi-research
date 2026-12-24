import type { Metadata } from "next";
import "./globals.css";
import { Footer } from "@/site/components/Footer";
import { Header } from "@/site/components/Header";

const siteDescription =
  "I study banking and business formation in North Carolina, corporate risk and company valuations.";
const basePath = process.env.GITHUB_PAGES_BASE_PATH || "";

export const metadata: Metadata = {
  metadataBase: new URL("https://aadijoshi-eng.github.io"),
  title: {
    default: "Aadi Joshi — Research Portfolio",
    template: "%s | Aadi Joshi",
  },
  description: siteDescription,
  icons: {
    icon: basePath + "/favicon.svg",
    shortcut: basePath + "/favicon.svg",
  },
  openGraph: {
    type: "website",
    title: "Aadi Joshi — Research Portfolio",
    description: siteDescription,
    url: `${basePath}/`,
    images: [
      {
        url: `${basePath}/og.png`,
        width: 1731,
        height: 909,
        alt: "Aadi Joshi research portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aadi Joshi — Research Portfolio",
    description: siteDescription,
    images: [`${basePath}/og.png`],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Header />
        <div id="main-content" tabIndex={-1}>{children}</div>
        <Footer />
      </body>
    </html>
  );
}
