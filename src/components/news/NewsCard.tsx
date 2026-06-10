import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Newspaper } from "lucide-react";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { formatDate } from "@/lib/format";
import type { Post } from "@/lib/posts";

export function NewsCard({ post }: { post: Post }) {
  return (
    <Link
      href={`/news/${post.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-bark/5 bg-paper transition-shadow hover:shadow-lg hover:shadow-bark/5"
    >
      {post.coverImage ? (
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      ) : (
        <PlaceholderImage
          icon={Newspaper}
          aspect="aspect-[16/10]"
          className="rounded-none rounded-t-2xl"
        />
      )}
      <div className="flex flex-1 flex-col p-6">
        <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-sage-dark uppercase">
          <Newspaper className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
          <span>{post.category}</span>
          <span className="text-bark-light/40" aria-hidden="true">
            &middot;
          </span>
          <span className="text-bark-light tracking-normal normal-case">
            {formatDate(post.date)}
          </span>
        </p>
        <h3 className="font-display mt-2 text-lg leading-snug font-semibold">
          {post.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-bark-light">
          {post.excerpt}
        </p>
        <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-sage-dark">
          Read more
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-1"
            strokeWidth={2}
          />
        </span>
      </div>
    </Link>
  );
}
