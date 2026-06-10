import { mkdir, unlink, writeFile } from "fs/promises";
import path from "path";

const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads");
const MAX_FILE_SIZE = 5 * 1024 * 1024;

const ALLOWED_TYPES: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/gif": ".gif",
};

export type UploadResult = { url: string } | { error: string };

export async function saveUploadedImage(file: File): Promise<UploadResult> {
  if (!(file.size > 0)) {
    return { error: "Please choose an image to upload." };
  }

  const extension = ALLOWED_TYPES[file.type];
  if (!extension) {
    return { error: "Please upload a JPG, PNG, WEBP or GIF image." };
  }

  if (file.size > MAX_FILE_SIZE) {
    return { error: "Images must be smaller than 5MB." };
  }

  await mkdir(UPLOAD_DIR, { recursive: true });

  const filename = `${crypto.randomUUID()}${extension}`;
  const buffer = Buffer.from(await file.arrayBuffer());
  await writeFile(path.join(UPLOAD_DIR, filename), buffer);

  return { url: `/uploads/${filename}` };
}

export async function deleteUploadedImage(url: string | null | undefined): Promise<void> {
  if (!url || !url.startsWith("/uploads/")) return;

  const filename = path.basename(url);
  await unlink(path.join(UPLOAD_DIR, filename)).catch(() => {});
}
