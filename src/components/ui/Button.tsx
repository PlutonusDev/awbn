import Link from "next/link";
import { ReactNode } from "react";
import clsx from "clsx";

type Variant = "primary" | "secondary" | "outline" | "outline-light";

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-gold text-bark hover:bg-gold-light shadow-sm shadow-bark/10",
  secondary: "bg-bark text-cream hover:bg-bark-light",
  outline: "border border-bark/30 text-bark hover:bg-bark hover:text-cream",
  "outline-light":
    "border border-cream/40 text-cream hover:bg-cream hover:text-bark",
};

const baseClasses =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold tracking-wide uppercase transition-colors duration-200";

type ButtonProps = {
  children: ReactNode;
  className?: string;
  variant?: Variant;
} & (
  | ({ href: string } & Omit<
      React.AnchorHTMLAttributes<HTMLAnchorElement>,
      "href" | "className"
    >)
  | ({ href?: undefined } & Omit<
      React.ButtonHTMLAttributes<HTMLButtonElement>,
      "className"
    >)
);

export function Button({
  children,
  className,
  variant = "primary",
  ...props
}: ButtonProps) {
  const classes = clsx(baseClasses, variantClasses[variant], className);

  if ("href" in props && props.href) {
    const { href, ...rest } = props;
    return (
      <Link href={href} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}
