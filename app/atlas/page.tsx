import { pageMetadata } from "@/site/lib/content";
import { CountyAtlas } from "@/site/components/CountyAtlas";
import { PageIntro } from "@/site/components/PageIntro";

export const metadata = pageMetadata("Banking & Startup Atlas", "I measured full-service branches per 10,000 residents so I could compare counties of different sizes.");

export default function AtlasPage() {
  return (
    <main>
      <PageIntro
        eyebrow="North Carolina · 2014–2023"
        title="Banking & Startup Atlas"
        description="I measured full-service branches per 10,000 residents so I could compare counties of different sizes."
        aside="For 2023, the Census Bureau counted startups from March 2022 to March 2023. The map pairs that period with the June 2022 branch count."
      />
      <div className="shell atlas-page-body"><CountyAtlas /></div>
    </main>
  );
}
