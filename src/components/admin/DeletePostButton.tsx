"use client";

import { Trash2 } from "lucide-react";
import { deletePost } from "@/app/admin/(protected)/posts/actions";

export function DeletePostButton({ id, title }: { id: string; title: string }) {
  return (
    <form
      action={deletePost}
      onSubmit={(event) => {
        if (!confirm(`Delete "${title}"? This can't be undone.`)) {
          event.preventDefault();
        }
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button
        type="submit"
        className="inline-flex items-center gap-1.5 rounded-full border border-timber/30 px-4 py-2 text-xs font-semibold text-timber transition-colors hover:bg-timber-light/20"
      >
        <Trash2 className="h-3.5 w-3.5" strokeWidth={2} />
        Delete
      </button>
    </form>
  );
}
