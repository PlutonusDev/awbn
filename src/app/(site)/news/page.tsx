import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { NewsCard } from "@/components/news/NewsCard";
import { getPublishedPosts } from "@/lib/posts";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "News",
  description:
    "Updates from the Australian Wagyu Beef Network - genetics, production results, markets and life on the land at Glen Innes, NSW.",
};

export default async function NewsPage() {
  const posts = await getPublishedPosts();

  return (
    <>
      <PageHero
        eyebrow="News"
        title="Latest from the network"
        description="Genetics updates, production results, market news and the occasional dispatch from the paddock."
      />
      <Section tone="cream">
        {posts.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <NewsCard key={post.slug} post={post} />
            ))}
          </div>
        ) : (
          <p className="text-center text-bark-light">
            No news posts yet - check back soon.
          </p>
        )}
      </Section>
    </>
  );
}
