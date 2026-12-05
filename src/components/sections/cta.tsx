import { ArrowRight } from "lucide-react";
import { Media } from "@/components/shared/media";
import { Reveal } from "@/components/shared/motion";
import { Button } from "@/components/ui/button";
import { images } from "@/config/images";
import { links } from "@/config/site";

export function CallToAction() {
  return (
    <section id="join" className="relative isolate overflow-hidden border-y border-border">
      <div className="absolute inset-0 -z-10 lg:left-[28%]">
        <Media image={images.cta} sizes="(max-width: 1023px) 100vw, 75vw" label={false} className="brightness-125" />
        <div className="absolute inset-0 bg-background/60 lg:bg-transparent" />
        <div className="absolute inset-0 hidden bg-gradient-to-r from-background via-background/40 to-transparent lg:block" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-transparent to-background/50" />
      </div>
      <Reveal className="container-x py-24 lg:py-32">
        <h2 className="font-display text-[clamp(1.5rem,6.7vw,4.5rem)] leading-[1] font-black tracking-tight uppercase">
          Your fitness.<br />Your discipline.<br /><span className="text-primary">Your transformation.</span>
        </h2>
        <p className="mt-6 max-w-md text-[15px] text-muted">Take the first step. Your fitness journey starts at Volt Fit.</p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg"><a href={links.whatsapp} target="_blank" rel="noopener noreferrer">Join Volt Fit <ArrowRight /></a></Button>
          <Button asChild size="lg" variant="outline"><a href="#contact">Contact us</a></Button>
        </div>
      </Reveal>
    </section>
  );
}
