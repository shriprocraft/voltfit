import * as React from "react";
import { cn } from "@/lib/utils";

export function Input({ className, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      data-slot="input"
      className={cn(
        "h-12 w-full min-w-0 rounded-lg bg-transparent px-4 text-base outline-none placeholder:text-neutral-500 focus-visible:ring-2 focus-visible:ring-neutral-900 sm:text-sm",
        className,
      )}
      {...props}
    />
  );
}
