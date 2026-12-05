import { ArrowRight, CircleCheck } from "lucide-react";
import { Media } from "@/components/shared/media";
import { Reveal } from "@/components/shared/motion";
import { headingClass } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { images } from "@/config/images";
import { links } from "@/config/site";

const points = ["Show up consistently.", "Challenge your limits.", "Make every workout count."];
const frame = "relative size-full overflow-hidden rounded-2xl border border-white/10 bg-card shadow-[0_24px_60px_rgba(0,0,0,0.7)] transition-transform duration-500 hover:scale-[1.03]";

export function Motivation() {
  return (
    <section id="motivation" className="section-y">
      <div className="container-x grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <h2 className={headingClass}>No shortcuts.<br /><span className="text-primary">Just consistency.</span></h2>
          <p className="mt-6 max-w-md text-[15px] leading-relaxed text-muted">Every workout is a step forward. Build discipline, stay consistent and keep working towards your strongest self.</p>
          <ul className="mt-7 grid gap-3">
            {points.map((p) => (
              <li key={p} className="flex items-center gap-3 text-sm font-medium"><CircleCheck aria-hidden className="size-5 shrink-0 fill-primary text-background" />{p}</li>
            ))}
          </ul>
          <Button asChild size="lg" className="mt-9 w-full sm:w-auto">
            <a href={links.whatsapp} target="_blank" rel="noopener noreferrer">Start your journey <ArrowRight /></a>
          </Button>
        </Reveal>

        <div className="relative aspect-square w-full sm:aspect-[6/5]">
          <Reveal scale={0.92} className="absolute top-0 left-0 z-10 h-[54%] w-[58%]">
            <div className={frame}><Media image={images.motivationCurls} sizes="(max-width: 1023px) 60vw, 380px" /></div>
          </Reveal>
          <Reveal scale={0.92} delay={0.12} className="absolute top-[14%] right-0 z-20 h-[52%] w-[48%]">
            <div className={frame}><Media image={images.motivationRack} sizes="(max-width: 1023px) 50vw, 320px" className="contrast-110" /></div>
          </Reveal>
          <Reveal scale={0.92} delay={0.24} className="absolute bottom-0 left-[18%] z-30 h-[44%] w-[52%]">
            <div className={frame}><Media image={images.motivationProfile} sizes="(max-width: 1023px) 55vw, 340px" className="contrast-110" /></div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
