import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { ContourPattern } from "@/components/graphics/ContourPattern";
import { HillsDivider } from "@/components/graphics/HillsDivider";
import { ArticleContent } from "@/components/news/ArticleContent";
import { formatDate } from "@/lib/format";

export function ArticleView({
  post,
  backHref = "/news",
  backLabel = "All News",
}: {
  post: {
    title: string;
    category: string;
    date: Date | string;
    content: string;
    coverImage?: string | null;
  };
  backHref?: string;
  backLabel?: string;
}) {
  return (
    <>
      <section className="relative overflow-hidden bg-bark text-cream">
        <ContourPattern className="pointer-events-none absolute inset-0 h-full w-full text-cream/[0.06]" />
        <Container className="relative py-20 sm:py-28">
          <Link
            href={backHref}
            className="inline-flex items-center gap-2 text-sm font-semibold text-cream/70 hover:text-gold-light"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={2} />
            {backLabel}
          </Link>
          <p className="mt-6 text-sm font-semibold tracking-[0.25em] text-gold-light uppercase">
            {post.category} &middot; {formatDate(post.date)}
          </p>
          <h1 className="font-display mt-4 max-w-3xl text-4xl leading-tight font-semibold sm:text-5xl">
            {post.title}
          </h1>
        </Container>
        <HillsDivider className="absolute right-0 bottom-0 left-0 text-cream" />
      </section>

      <Section tone="cream">
        <div className="mx-auto max-w-2xl">
          {post.coverImage && (
            <div className="relative mb-10 aspect-[16/9] overflow-hidden rounded-2xl border border-bark/10">
              <Image
                src={post.coverImage}
                alt={post.title}
                fill
                sizes="(min-width: 1024px) 42rem, 100vw"
                className="object-cover"
                priority
              />
            </div>
          )}
          <ArticleContent content={post.content} />
        </div>
      </Section>
    </>
  );
}
