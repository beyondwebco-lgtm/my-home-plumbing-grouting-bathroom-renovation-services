import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroSlider } from "@/components/HeroSlider";
import {
  BrandStrip,
  AboutSection,
  ServicesSection,
  CommonProblemsSection,
  WhyChooseUsSection,
  HowItWorksSection,
  PropertiesWeServeSection,
  ContactInfoPanel,
} from "@/components/HomeSections";
import { BathroomTransformationSection } from "@/components/BeforeAfterSlider";
import { GallerySection } from "@/components/GallerySection";
import { ProjectVideosSection } from "@/components/ProjectVideosSection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { EnquiryForm } from "@/components/EnquiryForm";
import { SectionHeading } from "@/components/MotionPrimitives";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `${siteConfig.brandShort} | Plumber, Epoxy Grouting & Bathroom Renovation in Miyapur, Hyderabad`,
  description:
    "Trusted plumber in Miyapur, Hyderabad (500049) for water leakage repairs, CPVC pipelines, epoxy tile grouting, waterproofing, and complete bathroom renovation across Kukatpally, Kondapur, and Gachibowli.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <>
      {/* Hero Slider */}
      <HeroSlider />

      {/* Crisp Brand Capabilities Strip */}
      <BrandStrip />

      {/* About Us */}
      <AboutSection />

      {/* Our Services */}
      <ServicesSection />

      {/* Common Problems We Solve */}
      <CommonProblemsSection />

      {/* Bathroom Transformation Before/After Sliders */}
      <BathroomTransformationSection />

      {/* Why Choose Us */}
      <WhyChooseUsSection />

      {/* How It Works */}
      <HowItWorksSection />

      {/* Real Site Videos */}
      <ProjectVideosSection background="surface" />

      {/* Projects & Gallery Preview */}
      <section
        id="gallery"
        className="scroll-mt-20 bg-white py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Projects & Gallery"
            title="Workmanship, Tile Finishes & Bathroom Interiors"
            description="Filter visual examples across plumbing, epoxy tile grouting, waterproofing, and contemporary bathroom renovation."
          />

          <div className="mt-10">
            <GallerySection showAll={false} limit={9} />
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/gallery/"
              className="inline-flex items-center gap-2 rounded-[10px] border border-navy/20 bg-white px-6 py-3 text-sm font-semibold text-navy transition-colors hover:border-blue hover:bg-blue hover:text-white"
            >
              View Full Gallery
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Properties We Serve */}
      <PropertiesWeServeSection />

      {/* Frequently Asked Questions */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Frequently Asked Questions"
            title="Helpful Answers Before You Book"
            description="Clear information on our plumbing services, epoxy grouting, leakage assessment, and renovation process."
          />

          <div className="mt-12">
            <FaqAccordion />
          </div>
        </div>
      </section>

      {/* Contact & Service Booking */}
      <section
        id="contact"
        className="scroll-mt-20 border-t border-border-subtle bg-surface py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Contact & Service Booking"
            title="Let's Fix, Restore and Transform Your Home"
            description="Share your plumbing, grouting, or bathroom renovation details to start a WhatsApp enquiry with our team."
          />

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <ContactInfoPanel />
            </div>
            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="h-[520px] animate-pulse rounded-2xl border border-border-subtle bg-white p-8" />
                }
              >
                <EnquiryForm />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
