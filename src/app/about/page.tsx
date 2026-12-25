import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import {
  AboutSection,
  WhyChooseUsSection,
  HowItWorksSection,
  PropertiesWeServeSection,
} from "@/components/HomeSections";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${siteConfig.brandShort} — our approach to plumbing, epoxy tile grouting, waterproofing, and complete bathroom renovation.`,
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Us"
        title="Reliable Solutions. Professional Service. Lasting Results."
        description="Dedicated home maintenance and bathroom renovation care built around honest assessments, suitable materials, and clean workmanship."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />
      <AboutSection />
      <WhyChooseUsSection />
      <HowItWorksSection />
      <PropertiesWeServeSection />
    </>
  );
}
