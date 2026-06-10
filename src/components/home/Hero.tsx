import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ContourPattern } from "@/components/graphics/ContourPattern";
import { HillsDivider } from "@/components/graphics/HillsDivider";
import { siteConfig } from "@/lib/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-bark text-cream lg:flex lg:min-h-[calc(100vh-5rem)] lg:items-center">
      <Image
        src="/images/awbn/hero-awbn.webp"
        alt=""
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-bark/90 via-bark/75 to-bark/50" />
      <ContourPattern className="pointer-events-none absolute inset-0 h-full w-full text-cream/[0.06]" />
      <Container className="relative flex flex-col gap-10 py-24 sm:py-32 lg:flex-row lg:items-center lg:gap-16 lg:py-24">
        <div className="max-w-2xl">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-cream/15 bg-cream/5 px-4 py-1.5 text-xs font-semibold tracking-[0.25em] text-gold-light uppercase">
            Glen Innes &middot; New South Wales
          </p>
          <h1 className="font-display text-4xl leading-[1.1] font-semibold sm:text-5xl lg:text-6xl">
            {siteConfig.heroHeadline}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-cream/75 sm:text-lg">
            {siteConfig.description}
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button href="/services">
              Our Services <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </Button>
            <Button href="/why-wagyu" variant="outline-light">
              Why Wagyu
            </Button>
          </div>
        </div>
      </Container>
      <HillsDivider className="absolute right-0 bottom-0 left-0 text-cream" />
    </section>
  );
}
