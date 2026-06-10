import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Section } from "@/components/ui/Section";
import { NewsCard } from "@/components/news/NewsCard";
import { ArticleView } from "@/components/news/ArticleView";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { getPublishedPostBySlug, getPublishedPosts } from "@/lib/posts";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function NewsArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPublishedPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const allPosts = await getPublishedPosts();
  const related = allPosts.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <>
      <ArticleView post={post} />

      {related.length > 0 && (
        <Section tone="cream-dark">
          <h2 className="font-display text-2xl font-semibold sm:text-3xl">
            More from the network
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <NewsCard key={p.slug} post={p} />
            ))}
          </div>
        </Section>
      )}

      <CtaBanner
        eyebrow="Stay In Touch"
        title="Want updates like this in your inbox?"
        description="Get in touch and we'll keep you posted on genetics releases, market updates and what's happening on the land."
        primaryCta={{ label: "Contact Us", href: "/contact" }}
        secondaryCta={{ label: "All News", href: "/news" }}
      />
    </>
  );
}
