import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { marbleScale } from "@/lib/site";

const widths = ["20%", "38%", "58%", "78%", "100%"];

export function WhyWagyuTeaser() {
  return (
    <Section tone="paper">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="Why Wagyu"
            title="Marbling that sets Wagyu apart"
            description="Wagyu's signature is intramuscular fat - marbling - measured on the Beef Marble Score (BMS) scale. The higher the score, the richer the flavour, the more tender the texture, and the more sought-after the carcase. Our genetics and feeding programs are built around lifting marble score without losing growth."
          />
          <Button href="/why-wagyu" variant="outline" className="mt-8">
            Learn About Wagyu
          </Button>
        </div>
        <div className="space-y-4 rounded-2xl border border-bark/10 bg-cream p-6 sm:p-8">
          {marbleScale.map((item, index) => (
            <div key={item.score}>
              <div className="flex items-baseline justify-between gap-4">
                <span className="font-display text-sm font-semibold sm:text-base">
                  BMS {item.score} &middot; {item.label}
                </span>
              </div>
              <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-cream-dark">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-sage to-gold"
                  style={{ width: widths[index] }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
