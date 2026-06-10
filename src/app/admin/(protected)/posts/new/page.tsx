import type { Metadata } from "next";
import { PostForm } from "@/components/admin/PostForm";

export const metadata: Metadata = {
  title: "New Post",
};

export default function NewPostPage() {
  return (
    <div>
      <h1 className="font-display text-2xl font-semibold sm:text-3xl">New Post</h1>
      <p className="mt-1 text-sm text-bark-light">
        Write your update below. You can save it as a draft and come back later, preview how it
        will look, or publish it straight to the News page.
      </p>

      <div className="mt-8 max-w-3xl">
        <PostForm />
      </div>
    </div>
  );
}
