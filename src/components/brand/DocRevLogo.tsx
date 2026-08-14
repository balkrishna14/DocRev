import { Stethoscope } from "lucide-react";

import { cn } from "@/lib/utils";

type DocRevLogoProps = {
  className?: string;
  compact?: boolean;
};

export function DocRevLogo({ className, compact = false }: DocRevLogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <span className="grid size-8 place-items-center rounded-lg bg-[linear-gradient(135deg,#2563eb,#7c3aed)] text-white shadow-sm">
        <Stethoscope aria-hidden="true" className="size-4" />
      </span>
      {!compact && (
        <span className="font-display text-xl font-extrabold tracking-[-0.03em] gradient-text">
          DocRev
        </span>
      )}
    </span>
  );
}
