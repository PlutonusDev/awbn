import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import clsx from "clsx";

export function ArticleContent({
  content,
  className,
}: {
  content: string;
  className?: string;
}) {
  return (
    <div
      className={clsx(
        "prose prose-lg max-w-none",
        "prose-headings:font-display prose-headings:font-semibold prose-headings:text-bark",
        "prose-p:text-bark-light prose-li:text-bark-light prose-strong:text-bark",
        "prose-a:text-sage-dark prose-a:no-underline hover:prose-a:underline",
        "prose-blockquote:border-l-sage-dark prose-blockquote:font-normal prose-blockquote:not-italic prose-blockquote:text-bark-light/90",
        "prose-hr:border-bark/10",
        "prose-img:rounded-xl prose-img:border prose-img:border-bark/10",
        className
      )}
    >
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
    </div>
  );
}
