"use client";

import { useEffect, useRef, useState } from "react";
import { LoaderCircle } from "lucide-react";
import { links } from "@/config/site";

/** Mounts the Google Map when it nears the viewport and shows a loader until it is ready. */
export function MapEmbed() {
  const box = useRef<HTMLDivElement>(null);
  const [mount, setMount] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setMount(true); io.disconnect(); }
    }, { rootMargin: "400px" });
    if (box.current) io.observe(box.current);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={box} className="relative h-full min-h-[360px] overflow-hidden rounded-3xl border border-border bg-card">
      {!ready && (
        <div role="status" className="absolute inset-0 grid place-content-center justify-items-center gap-3 text-sm text-muted">
          <LoaderCircle className="size-7 animate-spin text-primary" /> Loading map…
          <a href={links.mapSearch} target="_blank" rel="noopener noreferrer" className="relative z-10 text-xs underline hover:text-primary">Open in Google Maps</a>
        </div>
      )}
      {mount && (
        <iframe
          title="Map showing VOLT FIT at VGP Prem Nagar, Saravanampatti, Coimbatore"
          src={links.mapEmbed}
          onLoad={() => setReady(true)}
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className={`absolute inset-0 size-full border-0 [filter:invert(0.92)_hue-rotate(180deg)_saturate(0.7)] ${ready ? "" : "pointer-events-none opacity-0"}`}
        />
      )}
    </div>
  );
}
