import { Suspense } from "react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { ContactInfoPanel } from "@/components/HomeSections";
import { EnquiryForm } from "@/components/EnquiryForm";
import { FaqAccordion } from "@/components/FaqAccordion";
import { SectionHeading } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Contact & Book a Service",
  description:
    "Book plumbing repairs, epoxy tile grouting, waterproofing, or bathroom renovation services. Send your enquiry directly via WhatsApp or phone.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact & Booking"
        title="Let's Fix, Restore and Transform Your Home"
        description="Submit your details to prepare a formatted WhatsApp enquiry, or reach us directly by phone to schedule an on-site assessment."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
      />
      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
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
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="FAQ"
            title="Common Questions Before Booking"
            description="Quick answers on service enquiries, epoxy grouting, leakage checks, and bathroom renovations."
          />
          <div className="mt-10">
            <FaqAccordion />
          </div>
        </div>
      </section>
    </>
  );
}
