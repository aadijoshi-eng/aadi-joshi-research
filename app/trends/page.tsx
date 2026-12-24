import { pageMetadata } from "@/site/lib/content";
import { PageIntro } from "@/site/components/PageIntro";
import { TrendExplorer } from "@/site/components/TrendExplorer";

export const metadata = pageMetadata("Historical trends", "I compared branch counts from 2013–2022 with employer startup rates for 2014–2023.");

export default function TrendsPage() {
  return (
    <main>
      <PageIntro
        eyebrow="Banking & Startup Atlas"
        title="Historical trends"
        description="I compared branch counts from 2013–2022 with employer startup rates for 2014–2023."
        aside="Each dot represents one county in the selected year. The regression tracks changes within counties over time."
      />
      <div className="shell"><TrendExplorer /></div>
    </main>
  );
}
