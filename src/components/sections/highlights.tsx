"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Dumbbell, Sparkles, UserCheck, Users, Wind } from "lucide-react";
import { Media } from "@/components/shared/media";
import { Reveal } from "@/components/shared/motion";
import { headingClass } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { images } from "@/config/images";
import { cn } from "@/lib/utils";

const items = [
  { icon: UserCheck, title: "Trainer Support", image: images.cardTrainer, text: "Helpful trainers to support your workout journey." },
  { icon: Dumbbell, title: "Modern Equipment", image: images.cardEquipment, text: "Well-maintained workout equipment." },
  { icon: Sparkles, title: "Clean Environment", image: images.cardClean, text: "A comfortable and clean workout space." },
  { icon: Users, title: "Fitness Community", image: images.cardCommunity, text: "A welcoming atmosphere for members." },
  { icon: Wind, title: "Air-Conditioned", image: images.cardAircon, text: "Comfortable workout environment." },
];

export function Highlights() {
  const track = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const el = track.current;
    if (el) setEdge({ start: el.scrollLeft < 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 });
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const move = (dir: number) => {
    const el = track.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (el && card) el.scrollBy({ left: dir * (card.offsetWidth + 16) });
  };

  return (
    <section id="programs" className="section-y">
      <div className="container-x">
        <Reveal className="flex items-end justify-between gap-6">
          <h2 className={cn(headingClass, "max-w-2xl")}>Discover the <span className="whitespace-nowrap text-primary">Volt Fit</span> experience</h2>
          <div className="hidden gap-3 sm:flex lg:hidden">
            <Button size="icon" variant="outline" onClick={() => move(-1)} disabled={edge.start} aria-label="Previous highlights"><ArrowLeft /></Button>
            <Button size="icon" onClick={() => move(1)} disabled={edge.end} aria-label="Next highlights"><ArrowRight /></Button>
          </div>
        </Reveal>

        <Reveal className="mt-10">
          <ul
            ref={track}
            onScroll={update}
            className="no-scrollbar -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 py-2 motion-safe:scroll-smooth lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0"
          >
            {items.map(({ icon: Icon, title, text, image }) => (
              <li
                key={title}
                className="group flex w-[74%] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-2 hover:border-primary hover:bg-primary hover:shadow-glow sm:w-[290px] lg:w-auto"
              >
                <div className="relative h-40 overflow-hidden">
                  <Media image={image} sizes="(max-width: 639px) 74vw, 290px" label={false} className="transition-transform duration-700 group-hover:scale-105" />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent transition-opacity group-hover:opacity-0" />
                </div>
                <div className="relative flex-1 px-5 pb-6">
                  <span className="-mt-6 grid size-12 place-items-center rounded-xl border border-border bg-background text-primary transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                    <Icon aria-hidden className="size-6" />
                  </span>
                  <h3 className="mt-4 font-display text-lg leading-tight font-bold uppercase transition-colors group-hover:text-background">{title}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-muted transition-colors group-hover:text-background/80">{text}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-muted sm:hidden">Swipe to see more →</p>
        </Reveal>
      </div>
    </section>
  );
}
