import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { marbleScale } from "@/lib/site";

const barColors = [
  "from-sage-light to-sage",
  "from-sage to-sage-dark",
  "from-gold-light to-gold",
  "from-gold to-timber-light",
  "from-timber-light to-timber",
];

export function MarbleScale() {
  return (
    <Section tone="cream-dark">
      <SectionHeading
        eyebrow="Marbling Explained"
        title="The Beef Marble Score (BMS) scale"
        description="Marbling is the visible flecks and streaks of intramuscular fat running through a cut of beef. The more marbling, the higher the BMS score - and the richer the flavour, the more tender the texture and the higher the value of the carcase. Wagyu consistently grades at the top end of the scale."
      />
      <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {marbleScale.map((item, index) => (
          <div
            key={item.score}
            className="overflow-hidden rounded-2xl border border-bark/5 bg-paper"
          >
            <div className={`h-2 bg-gradient-to-r ${barColors[index]}`} />
            <div className="p-5">
              <p className="font-display text-2xl font-semibold">
                {item.score}
              </p>
              <p className="mt-1 text-sm font-semibold tracking-[0.15em] text-sage-dark uppercase">
                {item.label}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-bark-light">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
