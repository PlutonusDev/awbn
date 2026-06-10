import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceDetail } from "@/components/services/ServiceDetail";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Genetics and breeding, production planning, financial assistance, marketing and logistics, and livestock transport - turnkey support for Wagyu producers from AWBN.",
};

const steps = [
  {
    step: "01",
    title: "Get in touch",
    description:
      "Tell us about your country, your current herd and what you're hoping to achieve with Wagyu.",
  },
  {
    step: "02",
    title: "We build a plan",
    description:
      "Together we map out the genetics, feeding program and market specifications that suit your property.",
  },
  {
    step: "03",
    title: "Cattle hit the ground",
    description:
      "Genetics, breeders or feeders are placed on your property under flexible, no-upfront-cost arrangements.",
  },
  {
    step: "04",
    title: "We sell, you get paid",
    description:
      "AWBN markets the finished cattle into the right channel and handles transport, paperwork and logistics.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Turnkey support for Wagyu producers"
        description="From genetics through to the finished product, AWBN supports producers at every stage of the Wagyu supply chain - with no upfront cost to join the network."
        image="/images/awbn/banner-services-cattle.jpg"
      />

      {services.map((service, index) => (
        <ServiceDetail
          key={service.slug}
          service={service}
          reverse={index % 2 === 1}
          tone={index % 2 === 0 ? "cream" : "cream-dark"}
        />
      ))}

      <Section tone="bark">
        <SectionHeading
          tone="light"
          align="center"
          eyebrow="How It Works"
          title="Joining the network, step by step"
          description="Every producer's situation is different, but the process is straightforward."
          className="mx-auto"
        />
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((item) => (
            <div key={item.step}>
              <p className="font-display text-4xl font-semibold text-gold-light">
                {item.step}
              </p>
              <h3 className="font-display mt-3 text-lg font-semibold">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-cream/75">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <CtaBanner
        eyebrow="Ready When You Are"
        title="Let's talk about your property"
        description="There's no cost and no obligation to have a conversation. We'll let you know honestly whether Wagyu is a fit for your country and your goals."
        primaryCta={{ label: "Contact Us", href: "/contact" }}
        secondaryCta={{ label: "View Cattle for Sale", href: "/sales" }}
      />
    </>
  );
}
