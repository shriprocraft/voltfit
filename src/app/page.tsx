import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { About } from "@/components/sections/about";
import { CallToAction } from "@/components/sections/cta";
import { Facilities } from "@/components/sections/facilities";
import { Gallery } from "@/components/sections/gallery";
import { Hero } from "@/components/sections/hero";
import { Highlights } from "@/components/sections/highlights";
import { Location } from "@/components/sections/location";
import { Motivation } from "@/components/sections/motivation";
import { Newsletter } from "@/components/sections/newsletter";
import { Reviews } from "@/components/sections/reviews";
import { links, site } from "@/config/site";

// aggregateRating is intentionally omitted: Google disallows marking up ratings collected on another platform.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ExerciseGym",
  "@id": `${site.url}/#gym`,
  name: site.name,
  description: site.description,
  url: site.url,
  image: `${site.url}/images/og.jpg`,
  telephone: site.phoneE164,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: `${site.address.locality}, ${site.address.city}`,
    addressRegion: site.address.region,
    postalCode: site.address.postalCode,
    addressCountry: site.address.country,
  },
  hasMap: links.mapSearch,
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <a href="#main" className="sr-only rounded-md bg-primary font-semibold text-background focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2">Skip to content</a>
      <Navbar />
      <main id="main">
        <Hero />
        <Highlights />
        <About />
        <Facilities />
        <Motivation />
        <Gallery />
        <Reviews />
        <CallToAction />
        <Location />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
