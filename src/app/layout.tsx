import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { site } from "@/data/site";
import { services } from "@/data/services";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Waterproofing services in Surat`,
    template: `%s | ${site.name}`,
  },
  description:
    "Waterproofing services in Surat — PU & epoxy injection grouting, terrace waterproofing, basement waterproofing, water tank coating and PU epoxy floor coatings. Book a free site inspection.",
  applicationName: site.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: site.name,
    images: [{ url: "/images/hero-terrace-waterproofing.jpg", width: 800, height: 600, alt: "Terrace waterproofing in Surat" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#0b3f42",
};

/** LocalBusiness structured data — verified details only (no ratings, hours or coordinates). */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: site.name,
  alternateName: site.legalName,
  url: site.url,
  telephone: site.phone.display.replace(/\s/g, ""),
  email: site.email,
  image: `${site.url}/images/logo-full.png`,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${site.address.line1}, ${site.address.line2}`,
    addressLocality: site.city,
    addressRegion: site.region,
    addressCountry: site.country,
  },
  areaServed: { "@type": "City", name: site.city },
  employee: { "@type": "Person", name: site.contactPerson },
  makesOffer: services.map((s) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name: s.title, description: s.summary },
  })),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${inter.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col pb-[var(--action-bar-h)] md:pb-0">
        <a
          href="#main"
          className="sr-only z-[60] rounded-md bg-deep px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
        >
          Skip to content
        </a>
        <AnnouncementBar />
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <MobileActionBar />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
