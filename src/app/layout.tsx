import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingContact } from "@/components/FloatingContact";
import { MotionProvider } from "@/components/MotionProvider";
import { JsonLd } from "@/components/JsonLd";
import { siteConfig } from "@/config/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#102A43",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.brandShort} | Plumbing, Epoxy Grouting & Bathroom Renovation`,
    template: `%s | ${siteConfig.brandShort}`,
  },
  description: siteConfig.description,
  keywords: [
    "Plumbing services",
    "Plumber near me",
    "Bathroom renovation services",
    "Epoxy grouting services",
    "Bathroom tile grouting",
    "Water leakage repair",
    "Bathroom remodeling",
    "Residential plumbing services",
    "Bathroom waterproofing",
    "My Home Plumbing",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: siteConfig.brandShort,
    title: `${siteConfig.brandShort} | ${siteConfig.servicesTagline}`,
    description: siteConfig.description,
    images: [
      {
        url: "/images/hero-renovation.webp",
        width: 1408,
        height: 768,
        alt: "Modern contemporary bathroom renovation showcase by My Home Plumbing",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.brandShort} | ${siteConfig.servicesTagline}`,
    description: siteConfig.description,
    images: ["/images/hero-renovation.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/images/logo-icon.png",
    shortcut: "/images/logo-icon.png",
    apple: "/images/logo-icon.png",
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: siteConfig.brandShort,
  description: siteConfig.description,
  url: siteConfig.siteUrl,
  telephone: siteConfig.contact.phoneHref,
  email: siteConfig.contact.email,
  image: `${siteConfig.siteUrl}/images/hero-renovation.webp`,
  logo: `${siteConfig.siteUrl}/images/logo.png`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "26/35, HMT Colony, MIYAPUR",
    addressLocality: "Hyderabad",
    addressRegion: "Telangana",
    postalCode: "500049",
    addressCountry: "IN",
  },
  areaServed: "Hyderabad, Telangana",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Home Maintenance and Bathroom Renovation Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Plumbing Services",
          description:
            "Water leakage repairs, tap repairs, pipeline installation, drainage cleaning, and residential/commercial plumbing maintenance.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Epoxy Tile Grouting Services",
          description:
            "Epoxy grouting, old grout removal, anti-fungal regrouting, tile gap filling, and wet area sealing.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Bathroom Renovation Services",
          description:
            "Complete bathroom renovation, waterproofing, sanitaryware upgrades, tile replacement, and plumbing modernization.",
        },
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable}`}>
      <body className="flex min-h-screen flex-col bg-white font-sans text-charcoal antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-navy focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <JsonLd data={localBusinessSchema} />
        <MotionProvider>
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <FloatingContact />
        </MotionProvider>
      </body>
    </html>
  );
}
