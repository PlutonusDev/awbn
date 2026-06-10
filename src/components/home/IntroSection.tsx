import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

const highlights = [
  "Three generations of cattle breeding experience",
  "Genetics built for marbling and doing-ability",
  "A producer network based around Glen Innes, NSW",
];

export function IntroSection() {
  return (
    <Section tone="cream">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-bark/10">
          <Image
            src="/images/awbn/hero-wagyu.webp"
            alt="Wagyu cattle on pasture at Glen Innes"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div>
          <SectionHeading
            eyebrow="Our Story"
            title="A family farm in Glen Innes, NSW"
            description="For more than thirty years, our family has bred and finished cattle on the granite belt country around Glen Innes - country that's cold in winter, green in spring, and ideally suited to producing heavily marbled Wagyu beef. What began as a single property has grown into a network of producers across the district, all backed by the same genetics, planning and market access that built our reputation."
          />
          <ul className="mt-6 space-y-3">
            {highlights.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-bark-light sm:text-base">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-sage-dark" strokeWidth={1.75} />
                {item}
              </li>
            ))}
          </ul>
          <Button href="/about" variant="outline" className="mt-8">
            Read Our Story
          </Button>
        </div>
      </div>
    </Section>
  );
}
