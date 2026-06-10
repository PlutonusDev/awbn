import type { Metadata } from "next";
import Link from "next/link";
import { Eye, Pencil, Plus } from "lucide-react";
import clsx from "clsx";
import { Button } from "@/components/ui/Button";
import { DeletePostButton } from "@/components/admin/DeletePostButton";
import { formatDate } from "@/lib/format";
import { getAllPosts } from "@/lib/posts";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Dashboard",
};

export default async function AdminDashboardPage() {
  const posts = await getAllPosts();

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-semibold sm:text-3xl">News Posts</h1>
          <p className="mt-1 text-sm text-bark-light">
            Create, edit and publish updates for the News page.
          </p>
        </div>
        <Button href="/admin/posts/new" className="gap-2">
          <Plus className="h-4 w-4" strokeWidth={2} />
          New Post
        </Button>
      </div>

      <div className="mt-8 overflow-hidden rounded-2xl border border-bark/10 bg-paper">
        {posts.length === 0 ? (
          <p className="p-8 text-center text-bark-light">
            No posts yet. Click &quot;New Post&quot; to write your first update.
          </p>
        ) : (
          <ul className="divide-y divide-bark/10">
            {posts.map((post) => (
              <li
                key={post.id}
                className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-6"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-3">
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
                    <span className="text-xs text-bark-light">{formatDate(post.date)}</span>
                    <span className="text-xs text-bark-light">&middot; {post.category}</span>
                  </div>
                  <h2 className="font-display mt-1 truncate text-lg font-semibold">
                    {post.title}
                  </h2>
                </div>
                <div className="flex shrink-0 flex-wrap items-center gap-2">
                  <Link
                    href={`/admin/posts/${post.id}/preview`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-bark/15 px-4 py-2 text-xs font-semibold text-bark transition-colors hover:bg-cream-dark"
                  >
                    <Eye className="h-3.5 w-3.5" strokeWidth={2} />
                    Preview
                  </Link>
                  <Link
                    href={`/admin/posts/${post.id}/edit`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-bark/15 px-4 py-2 text-xs font-semibold text-bark transition-colors hover:bg-cream-dark"
                  >
                    <Pencil className="h-3.5 w-3.5" strokeWidth={2} />
                    Edit
                  </Link>
                  <DeletePostButton id={post.id} title={post.title} />
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
