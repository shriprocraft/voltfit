"use client";

import { useState } from "react";
import Image from "next/image";
import { fallbackImage, type SiteImage } from "@/config/images";
import { cn } from "@/lib/utils";

/** next/image with a loading shimmer and a dark placeholder if the file fails. Parent must be positioned and sized. */
export function Media({
  image, sizes, className, eager = false, label = true, shimmer = true,
}: {
  image: SiteImage; sizes: string; className?: string; eager?: boolean; label?: boolean; shimmer?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      {shimmer && !loaded && <span aria-hidden className="absolute inset-0 animate-pulse bg-secondary" />}
      <Image
        src={failed ? fallbackImage : image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
        className={cn("object-cover", className)}
        style={{ objectPosition: image.position }}
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
      />
      {label && (failed || image.placeholder) && (
        <span className="absolute right-3 bottom-3 rounded-full border border-white/10 bg-black/60 px-3 py-1 text-[10px] font-medium tracking-widest text-muted uppercase">
          Photo coming soon
        </span>
      )}
    </>
  );
}
