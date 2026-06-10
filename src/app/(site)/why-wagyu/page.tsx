import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MarbleScale } from "@/components/why-wagyu/MarbleScale";
import { GeneticTypes } from "@/components/why-wagyu/GeneticTypes";
import { HealthBenefits } from "@/components/why-wagyu/HealthBenefits";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = {
  title: "Why Wagyu",
  description:
    "What makes Wagyu beef different - marbling, genetics, the Beef Marble Score scale, and why Glen Innes, NSW suits Wagyu production.",
};

const facts = [
  "Japanese Black (Kuroge Washu) is the dominant strain behind almost all Australian Fullblood genetics",
  "Australia holds the largest Wagyu herd outside Japan",
  "Full traceability from genetics through to the finished carcase",
];

export default function WhyWagyuPage() {
  return (
    <>
      <PageHero
        eyebrow="Why Wagyu"
        title="The world's most sought-after beef"
        description="'Wagyu' simply means 'Japanese cattle' - 'Wa' (Japanese) and 'gyu' (cattle). Originally bred in Japan as draught animals, the breed developed a unique capacity to store fat within the muscle rather than around it - the trait that gives Wagyu beef its signature marbling."
        image="/images/awbn/banner-why-wagyu.jpg"
      />

      <Section tone="cream">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-bark/10">
            <Image
              src="/images/awbn/hero-wagyu-1.webp"
              alt="Wagyu cattle on pasture at Glen Innes, NSW"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <SectionHeading
              eyebrow="A Brief History"
              title="From Japanese draught cattle to global icon"
              description="Wagyu cattle were bred for centuries in Japan as working animals, prized for their stamina. That selection pressure - alongside genetic isolation - produced cattle with an unusual ability to deposit fat within the muscle fibre itself. Genetics, including the Tajima bloodlines behind Kobe beef, were exported to Australia and the US in the early 1990s and have been refined here ever since."
            />
            <ul className="mt-6 space-y-3">
              {facts.map((fact) => (
                <li
                  key={fact}
                  className="flex items-start gap-3 text-sm text-bark-light sm:text-base"
                >
                  <CheckCircle2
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

      <MarbleScale />
      <GeneticTypes />
      <HealthBenefits />

      <CtaBanner
        eyebrow="Taste the Difference"
        title="Source genetics, breeders or finished cattle"
        description="Whether you're after Wagyu genetics for your own program or finished cattle ready for the next step, get in touch to see what's currently available."
        primaryCta={{ label: "View Sales", href: "/sales" }}
        secondaryCta={{ label: "Contact Us", href: "/contact" }}
      />
    </>
  );
}
