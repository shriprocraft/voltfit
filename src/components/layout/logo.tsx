import { cn } from "@/lib/utils";

/** Custom mark: a dumbbell struck through by a lightning bolt. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <svg viewBox="0 0 48 32" className="h-7 w-10 sm:h-8 sm:w-12" aria-hidden>
        <g fill="#A8D52A">
          <rect x="0" y="10" width="4" height="12" rx="1.5" />
          <rect x="5.5" y="5" width="6" height="22" rx="2" />
          <rect x="36.5" y="5" width="6" height="22" rx="2" />
          <rect x="44" y="10" width="4" height="12" rx="1.5" />
          <rect x="11" y="14.5" width="8" height="3" />
          <rect x="29" y="14.5" width="8" height="3" />
          <path d="M27 0 16 18h7l-3 14 12-19h-7.5z" />
        </g>
      </svg>
      <span aria-hidden className="font-display text-lg leading-none font-black tracking-tight whitespace-nowrap text-white italic sm:text-xl">
        VOLT<span className="text-primary">FIT</span>
      </span>
      <span className="sr-only">Volt Fit</span>
    </span>
  );
}
