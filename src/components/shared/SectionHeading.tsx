import type { ReactNode } from "react";

import { Eyebrow } from "@/components/ui/eyebrow";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: ReactNode;
  title: ReactNode;
  description: string;
  className?: string;
};

export function SectionHeading({ eyebrow, title, description, className }: SectionHeadingProps) {
  return (
    <div className={cn("mx-auto max-w-2xl text-center", className)}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-4 font-display text-3xl font-extrabold tracking-[-0.035em] text-balance sm:text-4xl">{title}</h2>
      <p className="mt-3 text-pretty text-sm leading-6 text-muted-foreground sm:text-base">{description}</p>
    </div>
  );
}
