import { LoaderCircle } from "lucide-react";

export default function Loading() {
  return (
    <div role="status" className="grid min-h-svh place-content-center justify-items-center gap-3 text-sm text-muted">
      <LoaderCircle className="size-8 animate-spin text-primary" /> Loading Volt Fit…
    </div>
  );
}
