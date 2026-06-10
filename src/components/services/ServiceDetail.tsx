import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { serviceIcons } from "@/lib/icons";
import type { Service } from "@/lib/site";

export function ServiceDetail({
  service,
  reverse,
  tone,
}: {
  service: Service;
  reverse?: boolean;
  tone: "cream" | "cream-dark";
}) {
  const Icon = serviceIcons[service.icon];

  return (
    <Section tone={tone} id={service.slug} className="scroll-mt-20">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div className={reverse ? "lg:order-2" : undefined}>
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-sage-light/40 text-sage-dark">
            <Icon className="h-6 w-6" strokeWidth={1.5} />
          </span>
          <SectionHeading
            title={service.title}
            description={service.description}
            className="mt-5"
          />
          <ul className="mt-6 space-y-3">
            {service.points.map((point) => (
              <li
                key={point}
                className="flex items-start gap-3 text-sm text-bark-light sm:text-base"
              >
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-sage-dark"
                  strokeWidth={1.75}
                />
                {point}
              </li>
            ))}
          </ul>
        </div>
        <div
          className={`relative aspect-[4/3] overflow-hidden rounded-2xl border border-bark/10 ${reverse ? "lg:order-1" : ""}`}
        >
          <Image
            src={service.image}
            alt={service.title}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </Section>
  );
}
