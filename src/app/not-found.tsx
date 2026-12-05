import Link from "next/link";
import { Logo } from "@/components/layout/logo";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="grid min-h-svh place-content-center justify-items-center gap-6 px-5 text-center">
      <Logo />
      <h1 className="font-display text-4xl font-black uppercase">Page not found</h1>
      <p className="text-muted">That page doesn&apos;t exist. Let&apos;s get you back on track.</p>
      <Button asChild size="lg"><Link href="/">Back to home</Link></Button>
    </main>
  );
}
