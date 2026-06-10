import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { geneticTypes } from "@/lib/site";

export function GeneticTypes() {
  return (
    <Section tone="cream">
      <SectionHeading
        eyebrow="Genetics"
        title="Fullblood, Purebred, F1 and beyond"
        description="Not all Wagyu is the same. Genetic percentage plays a major role in marbling potential, growth rate and how cattle perform on a given property."
      />
      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
        {geneticTypes.map((type) => (
          <div
            key={type.name}
            className="rounded-2xl border border-bark/5 bg-paper p-6"
          >
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="font-display text-xl font-semibold">
                {type.name}
              </h3>
              <span className="shrink-0 rounded-full bg-sage-light/40 px-3 py-1 text-xs font-semibold tracking-wide text-sage-dark uppercase">
                {type.purity}
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-bark-light">
              {type.description}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
