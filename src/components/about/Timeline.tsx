import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { timeline } from "@/lib/site";

export function Timeline() {
  return (
    <Section tone="cream-dark">
      <SectionHeading
        eyebrow="Our Journey"
        title="Three decades at Glen Innes"
        description="From a single commercial herd to a network supplying premium Wagyu around the world."
      />
      <div className="relative mt-12 space-y-10 border-l border-bark/15 pl-8 sm:pl-10">
        {timeline.map((item) => (
          <div key={item.title} className="relative">
            <span className="absolute top-1.5 -left-[2.6rem] flex h-5 w-5 items-center justify-center rounded-full border-2 border-cream-dark bg-sage-dark sm:-left-[3.1rem]" />
            <p className="text-sm font-semibold tracking-[0.2em] text-sage-dark uppercase">
              {item.period}
            </p>
            <h3 className="font-display mt-2 text-xl font-semibold sm:text-2xl">
              {item.title}
            </h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-bark-light sm:text-base">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
