import { ReactNode } from "react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { ContourPattern } from "@/components/graphics/ContourPattern";
import { HillsDivider } from "@/components/graphics/HillsDivider";

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  children,
}: {
  eyebrow: string;
  title: string;
  description?: ReactNode;
  image?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-bark text-cream">
      {image && (
        <>
          <Image
            src={image}
            alt=""
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-bark/90 via-bark/75 to-bark/55" />
        </>
      )}
      <ContourPattern className="pointer-events-none absolute inset-0 h-full w-full text-cream/[0.06]" />
      <Container className="relative py-20 sm:py-28">
        <p className="mb-4 text-sm font-semibold tracking-[0.25em] text-gold-light uppercase">
          {eyebrow}
        </p>
        <h1 className="font-display max-w-3xl text-4xl leading-tight font-semibold sm:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-cream/75 sm:text-lg">
            {description}
          </p>
        )}
        {children}
      </Container>
      <HillsDivider className="absolute right-0 bottom-0 left-0 text-cream" />
    </section>
  );
}
