import { cn } from "@/lib/utils";

export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("flex items-center gap-3 text-[11px] font-semibold tracking-[0.18em] sm:tracking-[0.28em] text-primary uppercase", className)}>
      <span aria-hidden className="h-px w-8 bg-primary" />
      {children}
    </p>
  );
}

export const headingClass = "font-display text-3xl leading-[1.05] font-extrabold tracking-tight uppercase sm:text-4xl xl:text-5xl";
