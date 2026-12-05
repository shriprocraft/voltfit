import { Dumbbell, LayoutGrid, Sparkles, UserCheck, Users, Wind } from "lucide-react";
import { Media } from "@/components/shared/media";
import { Reveal } from "@/components/shared/motion";
import { Eyebrow, headingClass } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { images, type SiteImage } from "@/config/images";
import { links } from "@/config/site";

const facilities: { icon: typeof Dumbbell; title: string; text: string; image: SiteImage }[] = [
  { icon: LayoutGrid, title: "Workout Environment", image: images.facilityFloor, text: "A welcoming space that helps you focus on your training and stay consistent." },
  { icon: Dumbbell, title: "Equipment", image: images.facilityPlates, text: "Well-maintained workout equipment for your training sessions." },
  { icon: UserCheck, title: "Trainer Support", image: images.facilityTrainer, text: "Helpful trainers to support you through your workout journey." },
  { icon: Sparkles, title: "Clean Workout Space", image: images.facilityClean, text: "A clean and comfortable space to train in." },
  { icon: Wind, title: "Air-Conditioned Facility", image: images.facilityAircon, text: "Train in a comfortable, air-conditioned environment." },
  { icon: Users, title: "Fitness Community", image: images.facilityCommunity, text: "A friendly and welcoming atmosphere for members." },
];

export function Facilities() {
  return (
    <section id="facilities" className="section-y relative overflow-clip">
      <svg aria-hidden viewBox="0 0 400 120" className="pointer-events-none absolute bottom-24 -left-32 w-[640px] -rotate-[28deg] text-primary opacity-[0.09]" fill="currentColor">
        <rect x="0" y="35" width="24" height="50" rx="6" /><rect x="32" y="8" width="42" height="104" rx="10" /><rect x="74" y="50" width="252" height="20" /><rect x="326" y="8" width="42" height="104" rx="10" /><rect x="376" y="35" width="24" height="50" rx="6" />
      </svg>
      <div className="container-x relative grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
        <Reveal className="lg:pt-4">
          <Eyebrow>Our facilities</Eyebrow>
          <h2 className={`${headingClass} mt-5`}>Every detail.<br /><span className="text-primary">Built for fitness.</span></h2>
          <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-muted">The essentials that make showing up easier, from the people on the floor to the space you train in.</p>
          <Button asChild variant="outline" className="mt-8"><a href={links.whatsapp} target="_blank" rel="noopener noreferrer">Ask on WhatsApp</a></Button>
        </Reveal>

        <ul className="grid gap-4 sm:grid-cols-2">
          {facilities.map(({ icon: Icon, title, text, image }, i) => (
            <li key={title} className="flex">
              <Reveal delay={(i % 2) * 0.08} className="flex w-full">
                <article className="group flex w-full flex-col overflow-hidden rounded-2xl border border-border bg-card text-center transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/60 hover:shadow-glow">
                  <div className="relative h-40 overflow-hidden">
                    <Media image={image} sizes="(max-width: 639px) 100vw, 360px" label={false} className="transition-transform duration-700 group-hover:scale-105" />
                    <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-card via-card/10 to-transparent" />
                  </div>
                  <div className="relative flex flex-1 flex-col items-center px-5 pb-7">
                    <span className="-mt-7 grid size-14 place-items-center rounded-2xl border border-border bg-background text-primary transition-transform duration-300 group-hover:scale-110">
                      <Icon aria-hidden className="size-7" strokeWidth={1.6} />
                    </span>
                    <h3 className="mt-4 font-display text-lg font-bold">{title}</h3>
                    <p className="mt-2 max-w-[260px] text-[13px] leading-relaxed text-muted">{text}</p>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
