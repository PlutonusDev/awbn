import Image from "next/image";
import { Button } from "@/components/ui/Button";
import type { SalesListing } from "@/lib/site";

export function ListingCard({ listing }: { listing: SalesListing }) {
  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-bark/5 bg-paper">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={listing.image}
          alt={listing.title}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <span className="inline-flex w-fit items-center rounded-full bg-sage-light/40 px-3 py-1 text-xs font-semibold tracking-[0.15em] text-sage-dark uppercase">
          {listing.category}
        </span>
        <h3 className="font-display mt-3 text-xl font-semibold">
          {listing.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-bark-light">
          {listing.description}
        </p>
        <p className="mt-4 text-sm font-semibold text-gold">
          {listing.status}
        </p>
        <Button href="/contact" variant="outline" className="mt-4 w-fit">
          Enquire Now
        </Button>
      </div>
    </div>
  );
}
