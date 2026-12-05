"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ExternalLink, Quote, Star } from "lucide-react";
import { Reveal } from "@/components/shared/motion";
import { headingClass } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { links, site } from "@/config/site";
import { cn } from "@/lib/utils";

/** Verbatim excerpts supplied by the business. Do not edit or add names. */
const reviews = [
  "Really enjoy working out at this gym! It's always clean, well-maintained, and air-conditioned. The trainers are knowledgeable and helpful.",
  "Really happy with this gym! It's always clean, the staff are friendly and welcoming, and all the equipment is in great condition.",
  "Advance modern gym around 1-2kms. Staffs are very polite. Maintain very cleaness. No complaints.",
];

function Stars() {
  return (
    <span className="flex gap-1" aria-hidden>
      {Array.from({ length: 5 }, (_, i) => <Star key={i} className="size-5 fill-primary text-primary" />)}
    </span>
  );
}

const slide = {
  enter: (d: number) => ({ opacity: 0, x: 40 * d }),
  center: { opacity: 1, x: 0 },
  exit: (d: number) => ({ opacity: 0, x: -40 * d }),
};

export function Reviews() {
  const [[index, dir], setSlide] = useState([0, 1]);
  const step = (d: number) => setSlide(([i]) => [(i + d + reviews.length) % reviews.length, d]);

  return (
    <section id="reviews" className="section-y">
      <div className="container-x grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <Reveal className="lg:order-2">
          <h2 className={headingClass}>Real experiences.<br /><span className="text-primary">Real community.</span></h2>
          <div className="mt-8 flex items-center gap-5">
            <p className="font-display text-6xl font-black whitespace-nowrap">{site.rating}<span className="text-2xl text-muted"> / 5</span></p>
            <div>
              <Stars />
              <p className="mt-2 text-[11px] font-semibold tracking-[0.2em] text-muted uppercase">{site.reviewCount} Google reviews</p>
            </div>
          </div>
          <Button asChild variant="outline" className="mt-8">
            <a href={links.reviews} target="_blank" rel="noopener noreferrer">Google Reviews <ExternalLink /></a>
          </Button>
        </Reveal>

        <Reveal delay={0.1} className="min-w-0 lg:order-1">
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Member reviews"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") step(1);
              if (e.key === "ArrowLeft") step(-1);
            }}
            className="rounded-3xl border border-border bg-card p-6 outline-none focus-visible:ring-2 focus-visible:ring-ring sm:p-10"
          >
            <div className="flex items-center justify-between">
              <Quote aria-hidden className="size-10 text-primary/40" />
              <Stars />
            </div>
            <div className="mt-6 grid min-h-[190px] items-center overflow-hidden sm:min-h-[150px]" aria-live="polite">
              <AnimatePresence mode="wait" initial={false} custom={dir}>
                <motion.blockquote
                  key={index}
                  custom={dir}
                  variants={slide}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.25 }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -50) step(1);
                    else if (info.offset.x > 50) step(-1);
                  }}
                  className="cursor-grab text-lg leading-relaxed active:cursor-grabbing sm:text-xl"
                >
                  &ldquo;{reviews[index]}&rdquo;
                </motion.blockquote>
              </AnimatePresence>
            </div>
            <div className="mt-8 flex items-center justify-between gap-4 border-t border-border pt-6">
              <div className="flex gap-1">
                {reviews.map((_, i) => (
                  <button key={i} type="button" onClick={() => setSlide([i, i > index ? 1 : -1])} aria-label={`Show review ${i + 1}`} aria-current={i === index} className="cursor-pointer p-1.5">
                    <span className={cn("block h-2 rounded-full transition-all", i === index ? "w-7 bg-primary" : "w-2 bg-white/25")} />
                  </button>
                ))}
              </div>
              <div className="flex gap-3">
                <Button size="icon" variant="outline" onClick={() => step(-1)} aria-label="Previous review"><ArrowLeft /></Button>
                <Button size="icon" onClick={() => step(1)} aria-label="Next review"><ArrowRight /></Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
