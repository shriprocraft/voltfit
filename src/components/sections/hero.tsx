"use client";

import { motion } from "framer-motion";
import { ArrowRight, Clock, Star } from "lucide-react";
import { Media } from "@/components/shared/media";
import { Eyebrow } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { images } from "@/config/images";
import { links, site } from "@/config/site";

const rise = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};
const stat = "flex flex-col-reverse items-center justify-end px-2 py-4 text-center sm:items-start sm:px-4 sm:py-5 sm:text-left";
const value = "flex items-center gap-1.5 font-display text-xl font-extrabold whitespace-nowrap sm:text-3xl";
const label = "mt-1 text-[9px] tracking-widest text-muted uppercase sm:text-[10px]";

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-[72px]">
      <div aria-hidden className="pointer-events-none absolute top-24 -right-40 size-[620px] rounded-full bg-primary/10 blur-[140px]" />
      <div className="container-x relative grid items-center gap-6 pt-10 pb-12 md:grid-cols-[1.15fr_0.85fr] lg:min-h-[min(820px,100svh)] lg:grid-cols-[1.1fr_0.9fr] lg:py-6">
        <motion.div data-reveal initial="hidden" animate="show" transition={{ staggerChildren: 0.12 }} className="relative z-10 min-w-0">
          <motion.div data-reveal variants={rise}><Eyebrow>Volt Fit · Saravanampatti</Eyebrow></motion.div>
          <motion.h1 data-reveal variants={rise} className="mt-5 font-display text-[clamp(2.6rem,12vw,5.5rem)] leading-[0.95] font-black tracking-tight uppercase md:text-[clamp(3rem,7.2vw,4.2rem)] lg:text-[clamp(3.5rem,6.2vw,5.5rem)]">
            <span className="block">Build your </span>
            <span className="block text-primary">Strongest </span>
            <span className="block">Version.</span>
          </motion.h1>
          <motion.p data-reveal variants={rise} className="mt-6 max-w-md text-[15px] leading-relaxed text-muted">
            Push beyond limits. Build discipline. Transform your fitness journey in an environment designed to keep you moving forward.
          </motion.p>
          <motion.div data-reveal variants={rise} className="mt-8 flex flex-col gap-3 sm:flex-row md:w-fit md:flex-col lg:w-auto lg:flex-row">
            <Button asChild size="lg">
              <a href={links.whatsapp} target="_blank" rel="noopener noreferrer">Start your journey <ArrowRight /></a>
            </Button>
            <Button asChild size="lg" variant="outline"><a href="#about">Explore Volt Fit</a></Button>
          </motion.div>
          <motion.dl data-reveal variants={rise} className="mt-10 grid max-w-lg grid-cols-3 divide-x divide-border rounded-2xl border border-border bg-card/80">
            <div className={stat}>
              <dt className={label}>Google rating</dt>
              <dd className={value}>{site.rating} <Star aria-label="stars" className="size-4 fill-primary text-primary sm:size-5" /></dd>
            </div>
            <div className={stat}>
              <dt className={label}>Member reviews</dt>
              <dd className={value}>{site.reviewCount}</dd>
            </div>
            <div className={stat}>
              <dt className={label}>Closing time</dt>
              <dd className={value}>{site.closingTime} <Clock aria-hidden className="size-4 text-primary sm:size-5" /></dd>
            </div>
          </motion.dl>
        </motion.div>

        <motion.div
          data-reveal
          initial={{ opacity: 0, scale: 1.05, x: 30 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto aspect-[589/880] w-full max-w-[420px] lg:max-w-[min(500px,calc((100svh-120px)*0.669))] lg:justify-self-end"
        >
          <div aria-hidden className="absolute inset-y-[12%] right-[2%] left-[24%] -skew-x-12 rounded-3xl bg-gradient-to-b from-primary/45 to-primary/0" />
          <div aria-hidden className="absolute inset-y-[22%] right-[20%] left-[3%] -skew-x-12 rounded-3xl border border-primary/50" />
          <div className="absolute inset-0 [mask-composite:intersect] [mask-image:linear-gradient(to_right,transparent,#000_20%,#000_80%,transparent),linear-gradient(to_bottom,transparent,#000_14%,#000_82%,transparent)]">
            <Media image={images.hero} eager shimmer={false} sizes="(max-width: 1023px) 420px, 500px" />
          </div>
          <div aria-hidden className="absolute bottom-[7%] left-0 h-1.5 w-24 -skew-x-12 bg-primary shadow-glow" />
        </motion.div>
      </div>
    </section>
  );
}
