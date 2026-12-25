import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import {
  ServicesSection,
  CommonProblemsSection,
  HowItWorksSection,
} from "@/components/HomeSections";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Our Services",
  description: `Explore residential and commercial plumbing, epoxy tile grouting, waterproofing, and bathroom renovation services from ${siteConfig.brandShort}.`,
  alternates: { canonical: "/services/" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Services"
        title="Plumbing, Grouting & Bathroom Renovation"
        description="Comprehensive maintenance and renovation services tailored to protect your home, resolve everyday leaks, and refresh tired bathrooms."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
      />
      <ServicesSection />
      <CommonProblemsSection />
      <HowItWorksSection />
    </>
  );
}
