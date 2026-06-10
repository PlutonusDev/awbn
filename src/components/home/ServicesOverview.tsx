import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/lib/site";
import { serviceIcons } from "@/lib/icons";

export function ServicesOverview() {
  return (
    <Section tone="cream-dark">
      <SectionHeading
        align="center"
        eyebrow="What We Do"
        title="Turnkey support for Wagyu producers"
        description="From genetics through to the finished product, AWBN supports producers at every stage - with no upfront cost to join the network."
        className="mx-auto"
      />
      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => {
          const Icon = serviceIcons[service.icon];
          return (
            <Link
              key={service.slug}
              href={`/services#${service.slug}`}
              id={service.slug}
              className="group flex flex-col rounded-2xl border border-bark/5 bg-paper p-6 transition-shadow hover:shadow-lg hover:shadow-bark/5 scroll-mt-24"
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-sage-light/40 text-sage-dark">
                <Icon className="h-6 w-6" strokeWidth={1.5} />
              </span>
              <h3 className="font-display mt-5 text-xl font-semibold">
                {service.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-bark-light">
                {service.summary}
              </p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-sage-dark">
                Learn more
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={2} />
              </span>
            </Link>
          );
        })}
      </div>
    </Section>
  );
}
