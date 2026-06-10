import { User } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { teamRoles } from "@/lib/site";

export function TeamSection() {
  return (
    <Section tone="cream">
      <SectionHeading
        eyebrow="The Family"
        title="The people behind the network"
        description="AWBN is run day-to-day by our family, with the same hands-on approach that's guided the operation for thirty years."
      />
      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {teamRoles.map((member) => (
          <div
            key={member.role}
            className="rounded-2xl border border-bark/5 bg-paper p-6"
          >
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-sage-light/40 text-sage-dark">
              <User className="h-7 w-7" strokeWidth={1.5} />
            </span>
            <h3 className="font-display mt-5 text-lg font-semibold">
              {member.name ?? member.role}
            </h3>
            {member.name && (
              <p className="mt-1 text-xs font-semibold tracking-[0.2em] text-sage-dark uppercase">
                {member.role}
              </p>
            )}
            <p className="mt-2 text-sm leading-relaxed text-bark-light">
              {member.focus}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
