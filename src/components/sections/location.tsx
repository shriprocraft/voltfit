import { Clock, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import { MapEmbed } from "@/components/sections/map-embed";
import { Reveal } from "@/components/shared/motion";
import { Eyebrow, headingClass } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { links, site } from "@/config/site";

export function Location() {
  const a = site.address;
  return (
    <section id="contact" className="section-y">
      <div className="container-x">
        <Reveal>
          <Eyebrow>Gym in Saravanampatti, Coimbatore</Eyebrow>
          <h2 className={`${headingClass} mt-5`}>Find your <span className="text-primary">fitness space.</span></h2>
        </Reveal>
        <div className="mt-10 grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal className="rounded-3xl border border-border bg-card p-6 sm:p-9">
            <h3 className="font-display text-2xl font-black italic">VOLT <span className="text-primary">FIT</span></h3>
            <ul className="mt-6 grid gap-5 text-sm">
              <li className="flex gap-4">
                <MapPin aria-hidden className="size-5 shrink-0 text-primary" />
                <address className="leading-relaxed text-muted not-italic">{a.street},<br />{a.locality},<br />{a.city}, {a.region} – {a.postalCode}.<br /><span className="text-xs">Plus code: {site.plusCode}</span></address>
              </li>
              <li className="flex gap-4"><Phone aria-hidden className="size-5 shrink-0 text-primary" /><a href={links.tel} className="font-semibold hover:text-primary">{site.phoneDisplay}</a></li>
              <li className="flex gap-4"><Clock aria-hidden className="size-5 shrink-0 text-primary" /><span className="text-muted">Closes at {site.closingTime}</span></li>
            </ul>
            <div className="mt-8 grid gap-3">
              <Button asChild size="lg"><a href={links.tel}><Phone /> Call now</a></Button>
              <Button asChild size="lg" variant="outline"><a href={links.directions} target="_blank" rel="noopener noreferrer"><Navigation /> Get directions</a></Button>
              <Button asChild size="lg" variant="outline"><a href={links.whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle /> WhatsApp us</a></Button>
            </div>
          </Reveal>
          <Reveal delay={0.1}><MapEmbed /></Reveal>
        </div>
      </div>
    </section>
  );
}
