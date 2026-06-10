"use client";

import { useActionState, useRef, useState, type ChangeEvent } from "react";
import { useFormStatus } from "react-dom";
import { CircleAlert, Eye, ImagePlus, Save, Send, X } from "lucide-react";
import clsx from "clsx";
import { MarkdownEditor } from "@/components/admin/MarkdownEditor";
import { savePost, type PostFormState } from "@/app/admin/(protected)/posts/actions";
import { slugify } from "@/lib/slugify";
import type { Post } from "@/generated/prisma/client";

const initialState: PostFormState = {};

const categorySuggestions = ["Genetics", "Production", "Markets", "On the Land", "Producers"];

const fieldClasses =
  "w-full rounded-xl border border-bark/15 bg-paper px-4 py-3 text-sm text-bark placeholder:text-bark-light/50 focus:border-sage-dark focus:ring-2 focus:ring-sage-dark/20 focus:outline-none";

const labelClasses = "mb-2 block text-sm font-semibold text-bark";

function toDateInputValue(date?: Date): string {
  return (date ?? new Date()).toISOString().slice(0, 10);
}

function CoverImageField({ initialUrl }: { initialUrl?: string | null }) {
  const [preview, setPreview] = useState<string | null>(initialUrl ?? null);
  const [removed, setRemoved] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
      setRemoved(false);
    }
  }

  function handleRemove() {
    setPreview(null);
    setRemoved(true);
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  }

  return (
    <div>
      <label className={labelClasses}>Cover image</label>
      <p className="mb-3 text-xs text-bark-light">
        Shown on the News page and at the top of the article. JPG, PNG, WEBP or GIF, up to 5MB.
      </p>

      {preview && (
        <div className="mb-3 aspect-[16/9] w-full max-w-sm overflow-hidden rounded-xl border border-bark/10 bg-cream-dark">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={preview} alt="" className="h-full w-full object-cover" />
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-bark/20 px-4 py-2 text-sm font-semibold text-bark transition-colors hover:bg-cream-dark">
          <ImagePlus className="h-4 w-4" strokeWidth={2} />
          {preview ? "Change image" : "Upload image"}
          <input
            ref={inputRef}
            type="file"
            name="coverImage"
            accept="image/jpeg,image/png,image/webp,image/gif"
            onChange={handleFileChange}
            className="sr-only"
          />
        </label>
        {preview && (
          <button
            type="button"
            onClick={handleRemove}
            className="inline-flex items-center gap-2 rounded-full border border-bark/20 px-4 py-2 text-sm font-semibold text-bark-light transition-colors hover:bg-cream-dark hover:text-timber"
          >
            <X className="h-4 w-4" strokeWidth={2} />
            Remove image
          </button>
        )}
      </div>

      {removed && <input type="hidden" name="removeCoverImage" value="1" />}
    </div>
  );
}

function ActionButtons({ isPublished }: { isPublished: boolean }) {
  const { pending } = useFormStatus();

  return (
    <div className="flex flex-wrap gap-3">
      <button
        type="submit"
        name="intent"
        value="preview"
        disabled={pending}
        className="inline-flex items-center gap-2 rounded-full border border-bark/20 px-5 py-2.5 text-sm font-semibold text-bark transition-colors hover:bg-cream-dark disabled:cursor-not-allowed disabled:opacity-60"
      >
        <Eye className="h-4 w-4" strokeWidth={2} />
        Preview
      </button>
      <button
        type="submit"
        name="intent"
        value="draft"
        disabled={pending}
        className="inline-flex items-center gap-2 rounded-full border border-bark/20 px-5 py-2.5 text-sm font-semibold text-bark transition-colors hover:bg-cream-dark disabled:cursor-not-allowed disabled:opacity-60"
      >
        <Save className="h-4 w-4" strokeWidth={2} />
        Save as Draft
      </button>
      <button
        type="submit"
        name="intent"
        value="publish"
        disabled={pending}
        className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-semibold tracking-wide text-bark uppercase shadow-sm shadow-bark/10 transition-colors hover:bg-gold-light disabled:cursor-not-allowed disabled:opacity-60"
      >
        <Send className="h-4 w-4" strokeWidth={2} />
        {pending ? "Saving..." : isPublished ? "Update Live Post" : "Publish"}
      </button>
    </div>
  );
}

export function PostForm({ post }: { post?: Post }) {
  const [state, formAction] = useActionState(savePost, initialState);
  const [slug, setSlug] = useState(post?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(post));

  return (
    <form action={formAction} className="space-y-6">
      {post && <input type="hidden" name="id" value={post.id} />}

      {state.error && (
        <p
          role="alert"
          className="flex items-start gap-2 rounded-xl border border-timber/30 bg-timber-light/20 px-4 py-3 text-sm text-timber"
        >
          <CircleAlert className="mt-0.5 h-5 w-5 shrink-0" strokeWidth={1.75} />
          {state.error}
        </p>
      )}

      <div>
        <label htmlFor="title" className={labelClasses}>
          Title
        </label>
        <input
          id="title"
          name="title"
          type="text"
          required
          defaultValue={post?.title}
          onChange={(event) => {
            if (!slugTouched) {
              setSlug(slugify(event.target.value));
            }
          }}
          className={fieldClasses}
          placeholder="e.g. New Bulls Joining the Program This Spring"
        />
      </div>

      <div>
        <label htmlFor="slug" className={labelClasses}>
          Web address
        </label>
        <div className="flex items-center gap-2">
          <span className="shrink-0 text-sm text-bark-light">/news/</span>
          <input
            id="slug"
            name="slug"
            type="text"
            value={slug}
            onChange={(event) => {
              setSlugTouched(true);
              setSlug(slugify(event.target.value));
            }}
            className={clsx(fieldClasses, "flex-1")}
            placeholder="auto-generated-from-title"
          />
        </div>
        <p className="mt-2 text-xs text-bark-light">
          This becomes part of the page&apos;s web address. It fills in automatically from the
          title, but you can change it.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="category" className={labelClasses}>
            Category
          </label>
          <input
            id="category"
            name="category"
            type="text"
            list="category-suggestions"
            required
            defaultValue={post?.category}
            className={fieldClasses}
            placeholder="e.g. Genetics"
          />
          <datalist id="category-suggestions">
            {categorySuggestions.map((category) => (
              <option key={category} value={category} />
            ))}
          </datalist>
        </div>
        <div>
          <label htmlFor="date" className={labelClasses}>
            Date
          </label>
          <input
            id="date"
            name="date"
            type="date"
            required
            defaultValue={toDateInputValue(post?.date)}
            className={fieldClasses}
          />
        </div>
      </div>

      <div>
        <label htmlFor="excerpt" className={labelClasses}>
          Short summary
        </label>
        <textarea
          id="excerpt"
          name="excerpt"
          required
          rows={2}
          defaultValue={post?.excerpt}
          className={fieldClasses}
          placeholder="A sentence or two that appears on the News page and in previews."
        />
      </div>

      <CoverImageField initialUrl={post?.coverImage} />

      <div>
        <label className={labelClasses}>Post content</label>
        <MarkdownEditor name="content" defaultValue={post?.content ?? ""} />
      </div>

      <ActionButtons isPublished={post?.status === "PUBLISHED"} />
    </form>
  );
}
