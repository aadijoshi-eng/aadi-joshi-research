import type { Metadata } from "next";

export const PROJECT_TITLE = "North Carolina Banking & Startup Opportunity Atlas";
export const repository = "https://github.com/aadijoshi-eng/aadi-joshi-research";

export const portfolioNavigation = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Research" },
  { href: "/atlas", label: "Atlas" },
  { href: "/about", label: "About" },
];

export const atlasNavigation = [
  { href: "/atlas", label: "County map" },
  { href: "/trends", label: "Trends" },
  { href: "/findings", label: "Findings" },
  { href: "/methodology", label: "Methodology" },
  { href: "/data", label: "Data & Code" },
  { href: "/limitations", label: "Limitations" },
  { href: "/paper", label: "Working Paper" },
];

export const collections = [
  { id: "corporate", href: "/corporate-autopsies", title: "Corporate Autopsies", description: "How decisions about risk affected Arthur Andersen, Silicon Valley Bank and Boeing." },
  { id: "developments", href: "/carolina-business-brief", title: "Carolina Economic Developments", description: "How much companies planned to invest in North Carolina and which projects had broken ground." },
  { id: "financial", href: "/valuation", title: "Financial Analysis", description: "Discounted cash flow models for Copart, CAVA and ADP." },
] as const;

export function pageMetadata(title: string, description: string): Metadata {
  return {
    title,
    description,
    openGraph: { title, description, images: [] },
    twitter: { card: "summary", title, description, images: [] },
  };
}
