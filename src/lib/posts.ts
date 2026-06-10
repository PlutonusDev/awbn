import { prisma } from "@/lib/prisma";
import type { Post } from "@/generated/prisma/client";

export type { Post };

export function getPublishedPosts(): Promise<Post[]> {
  return prisma.post.findMany({
    where: { status: "PUBLISHED" },
    orderBy: { date: "desc" },
  });
}

export function getPublishedPostBySlug(slug: string): Promise<Post | null> {
  return prisma.post.findFirst({
    where: { slug, status: "PUBLISHED" },
  });
}

export function getAllPosts(): Promise<Post[]> {
  return prisma.post.findMany({
    orderBy: { date: "desc" },
  });
}

export function getPostById(id: string): Promise<Post | null> {
  return prisma.post.findUnique({ where: { id } });
}

export function getPostBySlugExcept(slug: string, excludeId?: string): Promise<Post | null> {
  return prisma.post.findFirst({
    where: { slug, ...(excludeId ? { id: { not: excludeId } } : {}) },
  });
}
