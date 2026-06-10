import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { ContactForm } from "@/components/contact/ContactForm";
import { FacebookIcon } from "@/components/graphics/SocialIcons";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with the Australian Wagyu Beef Network - phone, email and enquiry form for producers and buyers near Glen Innes, NSW.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's talk about your property"
        description="Whether you're a producer thinking about Wagyu or a buyer after premium beef and genetics, send us a message and we'll get back to you as soon as we can."
        image="/images/awbn/banner-contact.jpg"
      />

      <Section tone="cream">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-5 lg:gap-16">
          <div className="lg:col-span-3">
            <h2 className="font-display text-2xl font-semibold sm:text-3xl">
              Send us a message
            </h2>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>

          <div className="space-y-8 lg:col-span-2">
            <div className="rounded-2xl border border-bark/5 bg-paper p-6 sm:p-8">
              <h2 className="font-display text-xl font-semibold">
                Get in touch directly
              </h2>
              <ul className="mt-6 space-y-5 text-sm sm:text-base">
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-sage-dark" strokeWidth={1.75} />
                  <a href={siteConfig.phoneHref} className="hover:text-sage-dark">
                    {siteConfig.phone}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-sage-dark" strokeWidth={1.75} />
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="hover:text-sage-dark"
                  >
                    {siteConfig.email}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-sage-dark" strokeWidth={1.75} />
                  <span>
                    {siteConfig.location.line1}
                    <br />
                    {siteConfig.location.line2}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-sage-dark" strokeWidth={1.75} />
                  <span>
                    By appointment - we&apos;re often out on the land, so
                    please call or send a message and we&apos;ll get back to
                    you as soon as we can.
                  </span>
                </li>
              </ul>
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noreferrer noopener"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-sage-dark hover:text-sage"
              >
                <FacebookIcon className="h-5 w-5" />
                Follow us on Facebook
              </a>
            </div>

            <PlaceholderImage
              icon={MapPin}
              label="Map: Glen Innes, NSW"
              aspect="aspect-[4/3]"
            />
          </div>
        </div>
      </Section>
    </>
  );
}
