import { Hero } from "@/components/home/Hero";
import { StatsBar } from "@/components/home/StatsBar";
import { IntroSection } from "@/components/home/IntroSection";
import { ServicesOverview } from "@/components/home/ServicesOverview";
import { WhyWagyuTeaser } from "@/components/home/WhyWagyuTeaser";
import { ExportMarkets } from "@/components/sections/ExportMarkets";
import { NewsPreview } from "@/components/home/NewsPreview";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <>
      <Hero />
      <StatsBar />
      <IntroSection />
      <ServicesOverview />
      <WhyWagyuTeaser />
      <ExportMarkets />
      <NewsPreview />
      <CtaBanner
        eyebrow="Join the Network"
        title="Turnkey solutions for Wagyu producers"
        description="Genetics, production planning, finance, marketing and transport - all coordinated for you, with no upfront cost to join. If you're ready to add Wagyu to your operation, we'd love to talk."
        primaryCta={{ label: "Get in Touch", href: "/contact" }}
        secondaryCta={{ label: "Our Services", href: "/services" }}
      />
    </>
  );
}
