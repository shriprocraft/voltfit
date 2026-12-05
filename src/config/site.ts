/** Single source of truth for verified business details. Edit here, not in components. */
export const site = {
  name: "VOLT FIT",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.example.com").replace(/\/$/, ""),
  description:
    "VOLT FIT is a gym in Saravanampatti, Coimbatore, near VGP Prem Nagar, with helpful trainers, well-maintained equipment and a clean, air-conditioned workout space.",
  address: {
    street: "VGP Prem Nagar",
    locality: "Saravanampatti",
    city: "Coimbatore",
    region: "Tamil Nadu",
    postalCode: "641035",
    country: "IN",
  },
  plusCode: "32V7+RV, Coimbatore",
  phoneDisplay: "+91 95002 38099",
  phoneE164: "+919500238099",
  closingTime: "9 PM",
  rating: "4.9",
  reviewCount: 113,
  /** Add full profile URLs to activate the footer icons. */
  social: { instagram: "", facebook: "", youtube: "" },
} as const;

const place = encodeURIComponent("32V7+RV Coimbatore");

export const links = {
  tel: `tel:${site.phoneE164}`,
  whatsapp:
    "https://wa.me/919500238099?text=Hi%20Volt%20Fit%2C%20I%20would%20like%20to%20know%20more%20about%20your%20gym.",
  directions: `https://www.google.com/maps/dir/?api=1&destination=${place}`,
  mapSearch: `https://www.google.com/maps/search/?api=1&query=${place}`,
  mapEmbed: `https://www.google.com/maps?q=${place}&z=17&output=embed`,
  /** Replace with the Google Business Profile "share" link when available. */
  reviews: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Volt Fit gym VGP Prem Nagar Saravanampatti Coimbatore")}`,
};

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "programs", label: "Programs" },
  { id: "facilities", label: "Facilities" },
  { id: "reviews", label: "Reviews" },
  { id: "contact", label: "Contact" },
] as const;
