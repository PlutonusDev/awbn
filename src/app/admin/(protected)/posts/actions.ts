"use server";

import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getPostBySlugExcept } from "@/lib/posts";
import { slugify } from "@/lib/slugify";
import { deleteUploadedImage, saveUploadedImage } from "@/lib/uploads";

export type PostFormState = {
  error?: string;
};

export type ImageUploadResult = {
  url?: string;
  error?: string;
};

export async function uploadImage(formData: FormData): Promise<ImageUploadResult> {
  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) {
    return { error: "Please choose an image to upload." };
  }

  const result = await saveUploadedImage(file);
  if ("error" in result) {
    return { error: result.error };
  }

  return { url: result.url };
}

export async function savePost(
  _prevState: PostFormState,
  formData: FormData
): Promise<PostFormState> {
  const id = String(formData.get("id") || "");
  const intent = String(formData.get("intent") || "draft");
  const title = String(formData.get("title") || "").trim();
  const slugInput = String(formData.get("slug") || "").trim();
  const category = String(formData.get("category") || "").trim();
  const excerpt = String(formData.get("excerpt") || "").trim();
  const content = String(formData.get("content") || "").trim();
  const dateInput = String(formData.get("date") || "");

  if (!title) {
    return { error: "Please give the post a title." };
  }
  if (!category) {
    return { error: "Please choose or type a category for the post." };
  }
  if (!excerpt) {
    return { error: "Please add a short summary - it appears on the News page." };
  }
  if (!content) {
    return { error: "Please write some content for the post." };
  }

  const slug = slugify(slugInput || title);
  if (!slug) {
    return {
      error:
        "Please use a title with some letters or numbers, so we can create a web address for it.",
    };
  }

  const existing = await getPostBySlugExcept(slug, id || undefined);
  if (existing) {
    return {
      error: `The web address "/news/${slug}" is already used by another post. Please change the title or web address.`,
    };
  }

  const date = dateInput ? new Date(dateInput) : new Date();

  const coverImageFile = formData.get("coverImage");
  const removeCoverImage = formData.get("removeCoverImage") === "1";

  let coverImage: string | null | undefined;
  if (coverImageFile instanceof File && coverImageFile.size > 0) {
    const result = await saveUploadedImage(coverImageFile);
    if ("error" in result) {
      return { error: result.error };
    }
    coverImage = result.url;
  } else if (removeCoverImage) {
    coverImage = null;
  }

  let postId = id;

  if (id) {
    const current = await prisma.post.findUnique({ where: { id } });
    if (!current) {
      return { error: "This post no longer exists." };
    }

    const status =
      intent === "publish" ? "PUBLISHED" : intent === "draft" ? "DRAFT" : current.status;

    if (coverImage !== undefined && current.coverImage && current.coverImage !== coverImage) {
      await deleteUploadedImage(current.coverImage);
    }

    await prisma.post.update({
      where: { id },
      data: {
        title,
        slug,
        category,
        excerpt,
        content,
        date,
        status,
        ...(coverImage !== undefined ? { coverImage } : {}),
      },
    });
  } else {
    const status = intent === "publish" ? "PUBLISHED" : "DRAFT";
    const created = await prisma.post.create({
      data: { title, slug, category, excerpt, content, date, status, coverImage },
    });
    postId = created.id;
  }

  if (intent === "preview") {
    redirect(`/admin/posts/${postId}/preview`);
  }

  if (intent === "publish") {
    redirect("/admin?published=1");
  }

  redirect(`/admin/posts/${postId}/edit?saved=1`);
}

export async function deletePost(formData: FormData) {
  const id = String(formData.get("id") || "");
  if (!id) return;

  const deleted = await prisma.post.delete({ where: { id } }).catch(() => null);
  if (deleted?.coverImage) {
    await deleteUploadedImage(deleted.coverImage);
  }

  redirect("/admin");
}
