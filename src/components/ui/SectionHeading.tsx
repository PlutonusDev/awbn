import { ReactNode } from "react";
import clsx from "clsx";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "dark",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <div
      className={clsx(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <p
          className={clsx(
            "mb-3 text-sm font-semibold tracking-[0.2em] uppercase",
            tone === "dark" ? "text-sage-dark" : "text-gold-light"
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-3xl leading-tight font-semibold sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p
          className={clsx(
            "mt-4 text-base leading-relaxed sm:text-lg",
            tone === "dark" ? "text-bark-light" : "text-cream/80"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
