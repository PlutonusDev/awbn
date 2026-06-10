import type { Metadata } from "next";
import { notFound } from "next/navigation";
import clsx from "clsx";
import { PostForm } from "@/components/admin/PostForm";
import { getPostById } from "@/lib/posts";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Edit Post",
};

export default async function EditPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = await getPostById(id);

  if (!post) {
    notFound();
  }

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="font-display text-2xl font-semibold sm:text-3xl">Edit Post</h1>
        <span
          className={clsx(
            "rounded-full px-3 py-1 text-xs font-semibold tracking-wide uppercase",
            post.status === "PUBLISHED"
              ? "bg-sage-light/40 text-sage-dark"
              : "bg-gold-light/40 text-timber"
          )}
        >
          {post.status === "PUBLISHED" ? "Published" : "Draft"}
        </span>
      </div>
      <p className="mt-1 text-sm text-bark-light">
        Make your changes below, then save as a draft, preview, or publish.
      </p>

      <div className="mt-8 w-full">
        <PostForm post={post} />
      </div>
    </div>
  );
}
