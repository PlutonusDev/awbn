import Image from "next/image";
import { HeartPulse } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { healthFacts } from "@/lib/site";

export function HealthBenefits() {
  return (
    <Section tone="cream-dark">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-bark/10">
          <Image
            src="/images/awbn/thumb-why-wagyu.jpg"
            alt="Wagyu beef showing fine marbling"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div>
          <SectionHeading
            eyebrow="Beyond Flavour"
            title="A different kind of fat"
            description="Wagyu's intramuscular fat isn't just about taste - its composition is genuinely different from standard beef fat."
          />
          <ul className="mt-6 space-y-4">
            {healthFacts.map((fact) => (
              <li
                key={fact}
                className="flex items-start gap-3 text-sm text-bark-light sm:text-base"
              >
                <HeartPulse
                  className="mt-0.5 h-5 w-5 shrink-0 text-sage-dark"
                  strokeWidth={1.75}
                />
                {fact}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
