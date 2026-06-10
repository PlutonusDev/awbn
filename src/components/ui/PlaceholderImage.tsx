import { ImageIcon } from "lucide-react";
import clsx from "clsx";
import type { LucideIcon } from "lucide-react";

export function PlaceholderImage({
  label,
  icon: Icon = ImageIcon,
  aspect = "aspect-[4/3]",
  className,
}: {
  label?: string;
  icon?: LucideIcon;
  aspect?: string;
  className?: string;
}) {
  return (
    <div
      className={clsx(
        "relative overflow-hidden rounded-2xl border border-bark/10 bg-gradient-to-br from-sage-light/50 via-cream-dark to-timber-light/30",
        aspect,
        className
      )}
    >
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
        <Icon className="h-10 w-10 text-bark/25" strokeWidth={1.25} />
        {label && (
          <p className="text-xs font-semibold tracking-[0.15em] text-bark/35 uppercase">
            {label}
          </p>
        )}
      </div>
    </div>
  );
}
