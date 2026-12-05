import { ArrowRight, Dumbbell, HeartHandshake, UserCheck } from "lucide-react";
import { Media } from "@/components/shared/media";
import { Reveal } from "@/components/shared/motion";
import { Eyebrow, headingClass } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { images } from "@/config/images";

const points = [
  { icon: HeartHandshake, label: "Supportive environment" },
  { icon: UserCheck, label: "Trainer assistance" },
  { icon: Dumbbell, label: "Quality workout equipment" },
];

export function About() {
  return (
    <section id="about" className="section-y">
      <div className="container-x grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal y={0} scale={0.95} className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border lg:aspect-[4/5]">
            <Media image={images.about} sizes="(max-width: 1023px) 100vw, 560px" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/40" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-tr from-primary/20 via-transparent to-transparent" />
          </div>
          <div aria-hidden className="absolute -bottom-3 left-8 h-1.5 w-32 -skew-x-12 bg-primary shadow-glow" />
        </Reveal>

        <Reveal delay={0.1}>
          <Eyebrow>About Volt Fit</Eyebrow>
          <h2 className={`${headingClass} mt-5 lg:text-[2.25rem] xl:text-[2.6rem]`}>More than a gym.<br /><span className="text-primary">It&apos;s your commitment.</span></h2>
          <p className="mt-6 text-[15px] leading-relaxed text-muted">
            At Volt Fit, we believe fitness is built through consistency, discipline and the right environment. Our focus is to provide a welcoming workout space with helpful trainers and well-maintained equipment.
          </p>
          <ul className="mt-8 grid gap-3">
            {points.map(({ icon: Icon, label }) => (
              <li key={label} className="group flex items-center gap-4 rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/60">
                <span className="grid size-11 place-items-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-background"><Icon aria-hidden className="size-5" /></span>
                <span className="font-semibold">{label}</span>
              </li>
            ))}
          </ul>
          <Button asChild size="lg" className="mt-8 w-full sm:w-auto"><a href="#facilities">Discover more <ArrowRight /></a></Button>
        </Reveal>
      </div>
    </section>
  );
}
