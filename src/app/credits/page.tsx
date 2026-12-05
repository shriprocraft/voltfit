import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { Button } from "@/components/ui/button";
import credits from "@/config/credits.json";

export const metadata: Metadata = {
  title: "Photo Credits | VOLT FIT",
  description: "Sources and licences for photography used on the VOLT FIT website.",
  alternates: { canonical: "/credits" },
};

export default function Credits() {
  return (
    <main className="container-x py-10">
      <Link href="/"><Logo /></Link>
      <h1 className="mt-10 font-display text-3xl font-black uppercase sm:text-4xl">Photo <span className="text-primary">credits</span></h1>
      <p className="mt-3 max-w-2xl text-sm text-muted">
        These representative photographs come from Wikimedia Commons. They were resized, converted, cropped for layout and in places darkened or desaturated. No author or person shown endorses Volt Fit.
      </p>
      <ul className="mt-8 grid gap-3 sm:grid-cols-2">
        {credits.map((c) => (
          <li key={c.file} className="rounded-xl border border-border bg-card p-4 text-sm">
            <a href={c.source} target="_blank" rel="noopener noreferrer" className="font-semibold hover:text-primary">{c.title}</a>
            <p className="mt-1 text-muted">
              {c.author} · <a href={c.licenseUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-primary">{c.license}</a>
            </p>
          </li>
        ))}
      </ul>
      <Button asChild className="mt-8"><Link href="/"><ArrowLeft /> Back to home</Link></Button>
    </main>
  );
}
