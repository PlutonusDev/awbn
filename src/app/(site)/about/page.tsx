import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Timeline } from "@/components/about/Timeline";
import { TeamSection } from "@/components/about/TeamSection";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "AWBN is a family-owned Wagyu genetics, production and marketing business based in Glen Innes, NSW, with over 30 years of experience breeding premium Wagyu cattle.",
};

const values = [
  "Integrity in every transaction, large or small",
  "Genetics backed by data and three decades of feedback",
  "Long-term relationships over one-off sales",
  "A genuine commitment to Glen Innes and the local district",
];

const locationFacts = [
  { label: "Elevation", value: "~1,073m above sea level" },
  { label: "Region", value: "Glen Innes, NSW" },
  { label: "Country", value: "Granite belt grazing land" },
  { label: "Nearby centres", value: "Armidale, Inverell, Tenterfield" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About AWBN"
        title="Three generations, one paddock at a time"
        description="The Australian Wagyu Beef Network grew out of a single family's cattle breeding operation in Glen Innes, NSW. Three decades on, it's a network of producers connected by shared genetics, shared knowledge and a shared commitment to quality."
        image="/images/awbn/banner-about-farm.jpg"
      />

      <Section tone="cream">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div className="lg:order-2">
            <SectionHeading
              eyebrow="Our Mission"
              title="Bred for quality, built on relationships"
              description="AWBN exists to help Australian producers succeed with Wagyu by sharing the genetics, planning and market access we've spent thirty years building. Whether you're running a handful of breeders or a commercial herd, our goal is the same: consistent, well-marbled cattle that find a home in the right market, every time."
            />
            <ul className="mt-6 space-y-3">
              {values.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm text-bark-light sm:text-base"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-sage-dark"
                    strokeWidth={1.75}
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-bark/10 lg:order-1">
            <Image
              src="/images/awbn/thumb-about-us.jpg"
              alt="On the property at Glen Innes"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </Section>

      <Timeline />

      <Section tone="cream">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-bark/10">
            <Image
              src="/images/awbn/promo-services.webp"
              alt="Granite belt country near Glen Innes, NSW"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <SectionHeading
              eyebrow="Where We Are"
              title="Granite belt country, built for cattle"
              description="Glen Innes, in New South Wales, is granite belt country known for cold winters, reliable rainfall and some of the best improved pasture in the state. It's a climate that rewards patience: cooler temperatures slow finishing just enough to encourage the kind of marbling Wagyu is famous for."
            />
            <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4">
              {locationFacts.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-xs font-semibold tracking-[0.2em] text-sage-dark uppercase">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 text-sm text-bark-light sm:text-base">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Section>

      <TeamSection />

      <CtaBanner
        eyebrow="Get Involved"
        title="Want to know more about how we work?"
        description="Whether you're a producer thinking about Wagyu, or a buyer looking for a reliable supply of premium beef, we're happy to talk you through how the network operates."
        primaryCta={{ label: "Contact Us", href: "/contact" }}
        secondaryCta={{ label: "Our Services", href: "/services" }}
      />
    </>
  );
}
