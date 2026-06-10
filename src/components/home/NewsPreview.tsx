import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { NewsCard } from "@/components/news/NewsCard";
import { getPublishedPosts } from "@/lib/posts";

export async function NewsPreview() {
  const posts = await getPublishedPosts();
  const latest = posts.slice(0, 3);

  if (latest.length === 0) {
    return null;
  }

  return (
    <Section tone="cream">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading
          eyebrow="From the Network"
          title="Latest news"
          description="Updates on genetics, production results, markets and life on the land."
        />
        <Button href="/news" variant="outline" className="shrink-0">
          All News
        </Button>
      </div>
      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {latest.map((post) => (
          <NewsCard key={post.slug} post={post} />
        ))}
      </div>
    </Section>
  );
}
