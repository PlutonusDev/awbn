import { ReactNode } from "react";
import clsx from "clsx";
import { Container } from "./Container";

type Tone = "cream" | "cream-dark" | "bark" | "sage" | "paper";

const toneClasses: Record<Tone, string> = {
  cream: "bg-cream text-bark",
  "cream-dark": "bg-cream-dark text-bark",
  bark: "bg-bark text-cream",
  sage: "bg-sage-dark text-cream",
  paper: "bg-paper text-bark",
};

export function Section({
  children,
  className,
  containerClassName,
  tone = "cream",
  id,
}: {
  children: ReactNode;
  className?: string;
  containerClassName?: string;
  tone?: Tone;
  id?: string;
}) {
  return (
    <section
      id={id}
      className={clsx("py-16 sm:py-24", toneClasses[tone], className)}
    >
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
