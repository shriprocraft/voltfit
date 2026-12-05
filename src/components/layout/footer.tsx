import Link from "next/link";
import { MapPin, Phone, Star } from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { FacebookIcon, InstagramIcon, YoutubeIcon } from "@/components/shared/icons";
import { links, navLinks, site } from "@/config/site";

const socials = [
  { name: "Instagram", href: site.social.instagram as string, Icon: InstagramIcon },
  { name: "Facebook", href: site.social.facebook as string, Icon: FacebookIcon },
  { name: "YouTube", href: site.social.youtube as string, Icon: YoutubeIcon },
];
const title = "font-display text-sm font-bold tracking-[0.2em] uppercase";
const circle = "grid size-10 place-items-center rounded-full border border-border";

export function Footer() {
  const a = site.address;
  return (
    <footer className="border-t border-border bg-background">
      <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1.2fr_0.9fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">A gym and fitness centre in Saravanampatti, Coimbatore, built around consistency, discipline and a welcoming place to train.</p>
          <ul className="mt-6 flex gap-3">
            {socials.map(({ name, href, Icon }) => (
              <li key={name}>
                {href ? (
                  <a href={href} target="_blank" rel="noopener noreferrer" aria-label={name} className={`${circle} text-white transition-colors hover:border-primary hover:bg-primary hover:text-background`}><Icon className="size-5" /></a>
                ) : (
                  <span role="img" aria-label={`${name} (coming soon)`} title={`${name} coming soon`} className={`${circle} text-neutral-600`}><Icon className="size-5" /></span>
                )}
              </li>
            ))}
          </ul>
        </div>
        <nav aria-label="Footer">
          <h2 className={title}>Explore</h2>
          <ul className="mt-5 grid grid-cols-2 gap-2.5 text-sm text-muted lg:grid-cols-1">
            {navLinks.map((l) => <li key={l.id}><a href={`/#${l.id}`} className="transition-colors hover:text-primary">{l.label}</a></li>)}
          </ul>
        </nav>
        <div>
          <h2 className={title}>Visit</h2>
          <address className="mt-5 flex gap-3 text-sm leading-relaxed text-muted not-italic"><MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-primary" /><span>{a.street}, {a.locality},<br />{a.city}, {a.region} – {a.postalCode}</span></address>
          <a href={links.tel} className="mt-3 flex items-center gap-3 text-sm text-muted hover:text-primary"><Phone aria-hidden className="size-4 text-primary" />{site.phoneDisplay}</a>
        </div>
        <div>
          <h2 className={title}>Rated</h2>
          <a href={links.reviews} target="_blank" rel="noopener noreferrer" className="mt-5 block rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary">
            <span className="flex items-center gap-2 font-display text-3xl font-black">{site.rating} <Star aria-hidden className="size-6 fill-primary text-primary" /></span>
            <span className="mt-1 block text-xs text-muted">Google rating · {site.reviewCount} reviews</span>
          </a>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container-x flex flex-col gap-2 py-6 text-xs text-muted md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} VOLT FIT. All rights reserved.</p>
          <p>
            Representative photography. People shown are not affiliated with and do not endorse Volt Fit.{" "}
            <Link href="/credits" className="underline hover:text-primary">Photo credits</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
