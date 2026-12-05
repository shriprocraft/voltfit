import type { Metadata, Viewport } from "next";
import { Poppins, Urbanist } from "next/font/google";
import { Toaster } from "sonner";
import { MotionProvider } from "@/components/shared/motion";
import { site } from "@/config/site";
import "./globals.css";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-poppins" });
const urbanist = Urbanist({ subsets: ["latin"], variable: "--font-urbanist" });

const title = "Gym in Saravanampatti Coimbatore | VOLT FIT Fitness Centre";
const description =
  "VOLT FIT is a gym in Saravanampatti, Coimbatore, near VGP Prem Nagar. Helpful trainers, well-maintained equipment and a clean, air-conditioned space.";
const ogImage = { url: "/images/og.jpg", width: 1200, height: 630, alt: "VOLT FIT gym in Saravanampatti, Coimbatore: build your strongest version" };

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  keywords: ["Gym in Saravanampatti Coimbatore", "Best Gym in Saravanampatti", "Gym near VGP Prem Nagar", "Fitness Centre in Saravanampatti", "Gym in Coimbatore", "Fitness Centre near me"],
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "en_IN", url: "/", siteName: site.name, title, description, images: [ogImage] },
  twitter: { card: "summary_large_image", title, description, images: [ogImage] },
};

export const viewport: Viewport = { themeColor: "#050505" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth" className={`${poppins.variable} ${urbanist.variable}`}>
      <body>
        <noscript><style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style></noscript>
        <MotionProvider>{children}</MotionProvider>
        <Toaster theme="dark" position="top-center" offset={84} mobileOffset={80} richColors />
      </body>
    </html>
  );
}
