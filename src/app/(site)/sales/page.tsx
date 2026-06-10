import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ListingCard } from "@/components/sales/ListingCard";
import { ExportMarkets } from "@/components/sections/ExportMarkets";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { salesListings } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sales",
  description:
    "Wagyu bulls, heifers, feeder cattle, breeders and genetics available through the Australian Wagyu Beef Network, Glen Innes NSW.",
};

const buyingSteps = [
  {
    step: "01",
    title: "Tell us what you need",
    description:
      "Breeders, feeders, genetics or finished cattle - and any specifications around weight, age or genetic percentage.",
  },
  {
    step: "02",
    title: "We check availability",
    description:
      "We look across our own herd and the wider AWBN producer network for cattle or genetics that match your brief.",
  },
  {
    step: "03",
    title: "Inspect & confirm",
    description:
      "Arrange an on-property inspection, or we'll provide photos, video and performance data where distance is a factor.",
  },
  {
    step: "04",
    title: "Transport & settlement",
    description:
      "Once confirmed, we coordinate pickup and transport to your property, Australia-wide.",
  },
];

export default function SalesPage() {
  return (
    <>
      <PageHero
        eyebrow="Sales"
        title="Cattle & genetics for sale"
        description="Availability changes with the season, so the categories below reflect what we typically have on offer. Get in touch for current numbers, pricing and specifications."
        image="/images/awbn/banner-sales-truck.jpg"
      />

      <Section tone="cream-dark">
        <SectionHeading
          eyebrow="Available Now"
          title="What's typically on offer"
          description="From Fullblood genetics through to commercial feeders, here's where to start."
        />
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {salesListings.map((listing) => (
            <ListingCard key={listing.title} listing={listing} />
          ))}
        </div>
      </Section>

      <Section tone="cream">
        <SectionHeading
          align="center"
          eyebrow="How It Works"
          title="Buying through AWBN"
          className="mx-auto"
        />
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {buyingSteps.map((item) => (
            <div key={item.step}>
              <p className="font-display text-4xl font-semibold text-gold">
                {item.step}
              </p>
              <h3 className="font-display mt-3 text-lg font-semibold">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-bark-light">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <ExportMarkets />

      <CtaBanner
        eyebrow="Get In Touch"
        title="Ask about current availability"
        description="Numbers and specifications change throughout the year. Send us an enquiry and we'll come back to you with what's currently available."
        primaryCta={{ label: "Contact Us", href: "/contact" }}
        secondaryCta={{ label: "Our Services", href: "/services" }}
      />
    </>
  );
}
