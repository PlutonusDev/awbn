import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { BrandMark } from "@/components/graphics/BrandMark";
import { FacebookIcon } from "@/components/graphics/SocialIcons";
import { exportMarkets, navLinks, services, siteConfig } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-bark text-cream/80">
      <Container className="grid grid-cols-1 gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" className="flex items-center gap-3 text-cream">
            <BrandMark className="h-9 w-9 shrink-0 text-gold-light" />
            <span className="flex flex-col leading-tight">
              <span className="font-display text-lg font-semibold tracking-wide">
                {siteConfig.shortName}
              </span>
              <span className="text-xs tracking-[0.2em] text-cream/60 uppercase">
                Est. 30+ years
              </span>
            </span>
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-cream/65">
            Family-owned Wagyu genetics, production and marketing, based in
            Glen Innes, New South Wales.
          </p>
          <a
            href={siteConfig.social.facebook}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="AWBN on Facebook"
            className="mt-5 inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 text-cream/80 transition-colors hover:border-gold-light hover:text-gold-light"
          >
            <FacebookIcon className="h-4 w-4" />
          </a>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold tracking-[0.2em] text-gold-light uppercase">
            Quick Links
          </h3>
          <ul className="mt-5 space-y-3 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="transition-colors hover:text-gold-light"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold tracking-[0.2em] text-gold-light uppercase">
            Services
          </h3>
          <ul className="mt-5 space-y-3 text-sm">
            {services.map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/services#${service.slug}`}
                  className="transition-colors hover:text-gold-light"
                >
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold tracking-[0.2em] text-gold-light uppercase">
            Get in Touch
          </h3>
          <ul className="mt-5 space-y-4 text-sm">
            <li className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" strokeWidth={1.75} />
              <a href={siteConfig.phoneHref} className="hover:text-gold-light">
                {siteConfig.phone}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" strokeWidth={1.75} />
              <a href={`mailto:${siteConfig.email}`} className="hover:text-gold-light">
                {siteConfig.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" strokeWidth={1.75} />
              <span>
                {siteConfig.location.line1}
                <br />
                {siteConfig.location.line2}
              </span>
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-cream/10">
        <Container className="flex flex-col gap-4 py-6 text-xs text-cream/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {siteConfig.name}. All rights reserved.
          </p>
          <p className="max-w-2xl sm:text-right">
            Exporting Australian Wagyu to {exportMarkets.join(", ")}.
          </p>
        </Container>
      </div>
    </footer>
  );
}
