import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Eye } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { NewsCard } from "@/components/news/NewsCard";
import { ArticleView } from "@/components/news/ArticleView";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { getPostById, getPublishedPosts } from "@/lib/posts";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Preview Post",
};

export default async function PostPreviewPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = await getPostById(id);

  if (!post) {
    notFound();
  }

  const allPosts = await getPublishedPosts();
  const related = allPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <div className="bg-gold-light text-bark">
        <Container className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm font-semibold">
          <span className="flex items-center gap-2">
            <Eye className="h-4 w-4" strokeWidth={2} />
            Preview only -{" "}
            {post.status === "PUBLISHED"
              ? "this post is live on the site."
              : "this draft is not visible to the public."}
          </span>
          <Link
            href={`/admin/posts/${post.id}/edit`}
            className="inline-flex items-center gap-2 underline hover:no-underline"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={2} />
            Back to editor
          </Link>
        </Container>
      </div>

      <Header />

      <main className="flex-1">
        <ArticleView post={post} backHref="/admin" backLabel="Admin Dashboard" />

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
      </main>

      <Footer />
    </>
  );
}
