import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

function Eyebrow({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1.5 text-xs font-bold text-secondary-foreground",
        className,
      )}
      {...props}
    />
  );
}

export { Eyebrow };
