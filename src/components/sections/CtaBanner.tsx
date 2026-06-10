import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ContourPattern } from "@/components/graphics/ContourPattern";

export function CtaBanner({
  eyebrow,
  title,
  description,
  primaryCta,
  secondaryCta,
}: {
  eyebrow?: string;
  title: string;
  description: string;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
}) {
  return (
    <section className="relative overflow-hidden bg-sage-dark text-cream">
      <ContourPattern className="pointer-events-none absolute inset-0 h-full w-full text-cream/10" />
      <Container className="relative py-16 sm:py-20">
        <div className="mx-auto max-w-2xl text-center">
          {eyebrow && (
            <p className="mb-3 text-sm font-semibold tracking-[0.2em] text-gold-light uppercase">
              {eyebrow}
            </p>
          )}
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">
            {title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-cream/80 sm:text-lg">
            {description}
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button href={primaryCta.href}>{primaryCta.label}</Button>
            {secondaryCta && (
              <Button href={secondaryCta.href} variant="outline-light">
                {secondaryCta.label}
              </Button>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
