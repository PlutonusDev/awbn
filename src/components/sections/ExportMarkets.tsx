import { Globe2 } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { exportMarkets } from "@/lib/site";

export function ExportMarkets() {
  return (
    <Section tone="bark">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
        <SectionHeading
          tone="light"
          eyebrow="Global Reach"
          title="Australian Wagyu, exported to twelve countries"
          description="Three decades of relationships with feedlots, processors and buyers mean producers in our network are connected to demand well beyond the farm gate - from Asia's premium restaurant trade to butchers and retailers across Europe, the UK and the US."
        />
        <div className="flex flex-wrap gap-3">
          {exportMarkets.map((market) => (
            <span
              key={market}
              className="inline-flex items-center gap-2 rounded-full border border-cream/15 bg-cream/5 px-4 py-2 text-sm font-medium text-cream/85"
            >
              <Globe2 className="h-4 w-4 text-gold-light" strokeWidth={1.75} />
              {market}
            </span>
          ))}
        </div>
      </div>
    </Section>
  );
}
