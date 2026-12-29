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
    default: `${siteConfig.brandShort} | Plumber, Epoxy Grouting & Bathroom Renovation in Miyapur, Hyderabad`,
    template: `%s | ${siteConfig.brandShort}`,
  },
  description: siteConfig.description,
  keywords: [
    "My Home Plumbing",
    "Plumber in Miyapur",
    "Plumbing services in Miyapur",
    "Plumber near me Hyderabad",
    "Plumber in HMT Colony Miyapur",
    "Plumber in Kukatpally",
    "Plumber in Kondapur",
    "Plumber in Chandanagar",
    "Plumber in Bachupally",
    "Plumber in Nizampet",
    "Plumber in Gachibowli",
    "Plumber in Madhapur",
    "Plumber in Hitech City",
    "Plumber in Pragathi Nagar",
    "Plumber in Lingampally",
    "Best plumber in Hyderabad",
    "Residential plumbing services Hyderabad",
    "Commercial plumbing services Hyderabad",
    "Water leakage repair Miyapur",
    "Water leakage repair Hyderabad",
    "Tap and faucet repair Hyderabad",
    "CPVC pipeline installation Hyderabad",
    "SWR drainage pipe repair Hyderabad",
    "Drainage blockage removal Hyderabad",
    "Wall hung commode repair Hyderabad",
    "Washbasin installation Hyderabad",
    "Water meter installation Hyderabad",
    "Bathroom seepage repair Hyderabad",
    "Epoxy grouting services in Miyapur",
    "Epoxy tile grouting Hyderabad",
    "Bathroom tile grouting Hyderabad",
    "Tile joint regrouting Hyderabad",
    "Anti-fungal grouting Hyderabad",
    "Bathroom waterproofing Miyapur",
    "Bathroom waterproofing Hyderabad",
    "Bathroom renovation services in Miyapur",
    "Bathroom renovation Hyderabad",
    "Bathroom remodeling Hyderabad",
    "Sanitaryware installation Hyderabad",
    "Shower installation Hyderabad",
    "Plumbing services 500049",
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
  // Add your Google Search Console HTML meta tag verification code here once generated:
  // verification: { google: "YOUR_SEARCH_CONSOLE_VERIFICATION_CODE" },
  icons: {
    icon: "/images/logo-icon.png",
    shortcut: "/images/logo-icon.png",
    apple: "/images/logo-icon.png",
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "Plumber"],
  name: siteConfig.brandShort,
  description: siteConfig.description,
  url: siteConfig.siteUrl,
  sameAs: ["https://www.myhomeplumbingservices.org/"],
  telephone: siteConfig.contact.phoneHref,
  email: siteConfig.contact.email,
  image: `${siteConfig.siteUrl}/images/hero-renovation.webp`,
  logo: `${siteConfig.siteUrl}/images/logo.png`,
  priceRange: "₹₹",
  openingHours: "Mo-Su 08:00-20:00",
  address: {
    "@type": "PostalAddress",
    streetAddress: "26/35, HMT Colony, MIYAPUR",
    addressLocality: "Hyderabad",
    addressRegion: "Telangana",
    postalCode: "500049",
    addressCountry: "IN",
  },
  areaServed: [
    "Miyapur",
    "HMT Colony",
    "Kukatpally",
    "Chandanagar",
    "Bachupally",
    "Nizampet",
    "Kondapur",
    "Madhapur",
    "Gachibowli",
    "Hitech City",
    "Pragathi Nagar",
    "Lingampally",
    "Hyderabad",
  ],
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
      <head>
        <script
          async
          src="https://www.googletagmanager.com/gtm.js?id=GTM-KP5ZFFN8"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date());`,
          }}
        />
      </head>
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
