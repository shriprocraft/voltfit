"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react";
import { Dialog } from "radix-ui";
import { Media } from "@/components/shared/media";
import { Reveal } from "@/components/shared/motion";
import { Eyebrow, headingClass } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { gallery } from "@/config/images";
import { cn } from "@/lib/utils";

const photos = gallery.filter((g) => !g.placeholder);

export function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  const step = (d: number) => setOpen((i) => (i === null ? i : (i + d + photos.length) % photos.length));
  const current = open === null ? null : photos[open];

  return (
    <section id="gallery" className="section-y">
      <div className="container-x">
        <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <Eyebrow>Gallery</Eyebrow>
            <h2 className={`${headingClass} mt-5`}>Iron. Sweat. <span className="text-primary">Progress.</span></h2>
          </div>
          <p className="max-w-xs text-sm text-muted">Training inspiration. Representative photography, not taken at Volt Fit.</p>
        </Reveal>

        <ul className="mt-10 grid auto-rows-[170px] grid-cols-2 gap-3 sm:auto-rows-[220px] sm:gap-4 lg:grid-cols-4">
          {gallery.map((item) => {
            const index = photos.indexOf(item);
            const tile = "group relative block size-full overflow-hidden rounded-2xl border border-border bg-card";
            const picture = <Media image={item} sizes="(max-width: 1023px) 100vw, 600px" label={false} className="transition-transform duration-700 group-hover:scale-105" />;
            return (
              <li key={item.src} className={cn(item.layout)}>
                <Reveal className="size-full" y={20}>
                  {item.placeholder ? (
                    <div className={tile}>{picture}</div>
                  ) : (
                    <button type="button" onClick={() => setOpen(index)} aria-label={`View photo: ${item.alt}`} className={`${tile} cursor-pointer outline-none transition-colors hover:border-primary focus-visible:ring-2 focus-visible:ring-ring`}>
                      {picture}
                      <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
                      <span aria-hidden className="absolute right-3 bottom-3 grid size-9 place-items-center rounded-full bg-primary text-background opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"><Expand className="size-4" /></span>
                    </button>
                  )}
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>

      <Dialog.Root open={open !== null} onOpenChange={(o) => !o && setOpen(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-black/90" />
          <Dialog.Content
            aria-describedby={undefined}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") step(1);
              if (e.key === "ArrowLeft") step(-1);
            }}
            className="fixed top-1/2 left-1/2 z-50 w-[min(94vw,1000px,110svh)] -translate-x-1/2 -translate-y-1/2 outline-none"
          >
            <Dialog.Title className="sr-only">Gallery photo</Dialog.Title>
            {current && (
              <>
                <div className="relative aspect-[3/2] overflow-hidden rounded-2xl border border-border bg-card">
                  <Media key={current.src} image={{ ...current, position: undefined }} sizes="(max-width: 1023px) 94vw, 1000px" className="!object-contain" eager />
                </div>
                <div className="mt-4 flex items-center justify-between gap-4">
                  <p className="text-sm text-muted" aria-live="polite">{open! + 1} / {photos.length} · {current.alt}</p>
                  <div className="flex shrink-0 gap-2">
                    <Button size="icon" variant="outline" onClick={() => step(-1)} aria-label="Previous photo"><ArrowLeft /></Button>
                    <Button size="icon" onClick={() => step(1)} aria-label="Next photo"><ArrowRight /></Button>
                  </div>
                </div>
              </>
            )}
            <Dialog.Close aria-label="Close photo" className="absolute -top-12 right-0 cursor-pointer rounded-md p-2 text-white hover:text-primary"><X className="size-6" /></Dialog.Close>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
