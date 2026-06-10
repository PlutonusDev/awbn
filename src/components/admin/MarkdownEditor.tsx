"use client";

import { useRef, useState, type ChangeEvent } from "react";
import {
  Bold,
  Eye,
  Heading2,
  ImagePlus,
  Italic,
  Link as LinkIcon,
  List,
  ListOrdered,
  Loader2,
  Pencil,
  Quote,
} from "lucide-react";
import clsx from "clsx";
import { ArticleContent } from "@/components/news/ArticleContent";
import { uploadImage } from "@/app/admin/(protected)/posts/actions";

type ToolbarAction = {
  label: string;
  icon: typeof Bold;
  before: string;
  after?: string;
  placeholder: string;
  block?: boolean;
};

const toolbarActions: ToolbarAction[] = [
  { label: "Bold", icon: Bold, before: "**", after: "**", placeholder: "bold text" },
  { label: "Italic", icon: Italic, before: "_", after: "_", placeholder: "italic text" },
  { label: "Heading", icon: Heading2, before: "## ", placeholder: "Heading", block: true },
  { label: "Bullet list", icon: List, before: "- ", placeholder: "List item", block: true },
  {
    label: "Numbered list",
    icon: ListOrdered,
    before: "1. ",
    placeholder: "List item",
    block: true,
  },
  { label: "Quote", icon: Quote, before: "> ", placeholder: "Quoted text", block: true },
  { label: "Link", icon: LinkIcon, before: "[", after: "](https://)", placeholder: "link text" },
];

export function MarkdownEditor({
  name,
  defaultValue = "",
  rows = 18,
}: {
  name: string;
  defaultValue?: string;
  rows?: number;
}) {
  const [value, setValue] = useState(defaultValue);
  const [view, setView] = useState<"write" | "preview">("write");
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);

  function insertImageMarkdown(url: string) {
    const textarea = textareaRef.current;
    const markdown = `![Image](${url})`;

    if (!textarea) {
      setValue((current) => (current ? `${current}\n\n${markdown}\n` : `${markdown}\n`));
      return;
    }

    const { selectionStart, selectionEnd } = textarea;
    const needsLeadingNewline = selectionStart > 0 && value[selectionStart - 1] !== "\n";
    const insertion = `${needsLeadingNewline ? "\n\n" : ""}${markdown}\n`;

    const newValue = value.slice(0, selectionStart) + insertion + value.slice(selectionEnd);
    setValue(newValue);

    const cursor = selectionStart + insertion.length;
    requestAnimationFrame(() => {
      textarea.focus();
      textarea.setSelectionRange(cursor, cursor);
    });
  }

  async function handleImageSelected(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    setUploading(true);
    setUploadError(null);

    const formData = new FormData();
    formData.append("file", file);
    const result = await uploadImage(formData);

    setUploading(false);

    if (!result.url) {
      setUploadError(result.error ?? "Something went wrong uploading the image.");
      return;
    }

    insertImageMarkdown(result.url);
  }

  function applyAction(action: ToolbarAction) {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const { selectionStart, selectionEnd } = textarea;
    const selected = value.slice(selectionStart, selectionEnd) || action.placeholder;
    const after = action.after ?? "";

    let before = action.before;
    if (action.block && selectionStart > 0 && value[selectionStart - 1] !== "\n") {
      before = `\n${before}`;
    }

    const newValue =
      value.slice(0, selectionStart) + before + selected + after + value.slice(selectionEnd);

    setValue(newValue);

    const cursorStart = selectionStart + before.length;
    const cursorEnd = cursorStart + selected.length;

    requestAnimationFrame(() => {
      textarea.focus();
      textarea.setSelectionRange(cursorStart, cursorEnd);
    });
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-bark/15 bg-paper">
      <div className="flex flex-wrap items-center gap-1 border-b border-bark/10 bg-cream-dark/60 p-2">
        {toolbarActions.map((action) => (
          <button
            key={action.label}
            type="button"
            title={action.label}
            onClick={() => applyAction(action)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-bark-light transition-colors hover:bg-cream-dark hover:text-bark"
          >
            <action.icon className="h-4 w-4" strokeWidth={2} />
            <span className="sr-only">{action.label}</span>
          </button>
        ))}

        <button
          type="button"
          title="Insert image"
          disabled={uploading}
          onClick={() => imageInputRef.current?.click()}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-bark-light transition-colors hover:bg-cream-dark hover:text-bark disabled:cursor-not-allowed disabled:opacity-60"
        >
          {uploading ? (
            <Loader2 className="h-4 w-4 animate-spin" strokeWidth={2} />
          ) : (
            <ImagePlus className="h-4 w-4" strokeWidth={2} />
          )}
          <span className="sr-only">Insert image</span>
        </button>
        <input
          ref={imageInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          onChange={handleImageSelected}
          className="sr-only"
        />

        <div className="ml-auto flex items-center gap-1 rounded-lg bg-cream p-1 text-xs font-semibold lg:hidden">
          <button
            type="button"
            onClick={() => setView("write")}
            className={clsx(
              "flex items-center gap-1.5 rounded-md px-3 py-1.5 transition-colors",
              view === "write" ? "bg-paper text-bark shadow-sm" : "text-bark-light"
            )}
          >
            <Pencil className="h-3.5 w-3.5" strokeWidth={2} />
            Write
          </button>
          <button
            type="button"
            onClick={() => setView("preview")}
            className={clsx(
              "flex items-center gap-1.5 rounded-md px-3 py-1.5 transition-colors",
              view === "preview" ? "bg-paper text-bark shadow-sm" : "text-bark-light"
            )}
          >
            <Eye className="h-3.5 w-3.5" strokeWidth={2} />
            Preview
          </button>
        </div>
      </div>

      <p className="border-b border-bark/10 bg-cream/60 px-4 py-2 text-xs text-bark-light">
        Tip: select some text and click a button above to format it - or just type plain
        sentences and paragraphs. Use the picture button to add a photo. The preview shows
        exactly how your post will look.
      </p>

      {uploadError && (
        <p className="border-b border-bark/10 bg-timber-light/20 px-4 py-2 text-xs text-timber">
          {uploadError}
        </p>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div
          className={clsx(
            view === "preview" && "hidden lg:block",
            "lg:border-r lg:border-bark/10"
          )}
        >
          <textarea
            ref={textareaRef}
            name={name}
            value={value}
            onChange={(event) => setValue(event.target.value)}
            rows={rows}
            className="h-full w-full resize-y bg-transparent p-4 font-mono text-sm leading-relaxed text-bark focus:outline-none"
            placeholder="Write your post here..."
          />
        </div>
        <div
          className={clsx(
            view === "write" && "hidden lg:block",
            "max-h-[36rem] overflow-y-auto bg-cream/40 p-4"
          )}
        >
          {value.trim() ? (
            <ArticleContent content={value} className="prose-sm" />
          ) : (
            <p className="text-sm text-bark-light/60 italic">
              A preview of your post will appear here as you type.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
