import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${siteConfig.brandShort} explaining how enquiry details are handled when contacting us via phone or WhatsApp.`,
  alternates: { canonical: "/privacy-policy/" },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Privacy Policy"
        description={`How ${siteConfig.brandShort} handles contact information when you browse this website or send a service enquiry.`}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Privacy Policy" },
        ]}
      />
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-3xl space-y-8 px-4 text-sm leading-relaxed text-slate-muted sm:px-6 sm:text-[15px]">
          <div>
            <p className="text-xs font-semibold tracking-wider text-blue uppercase">
              Last Updated: December 2026
            </p>
            <p className="mt-3">
              {siteConfig.brandShort} respects your privacy. This website is a
              static informational website with no backend database, user accounts,
              or server-side storage of form submissions.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-navy">
              1. Information You Provide via Enquiry Form
            </h2>
            <p className="mt-2">
              When you fill out the service enquiry form (including your name,
              mobile number, location, selected service, problem description, and
              preferred date), the form generates a pre-filled message in your
              browser and redirects you directly to WhatsApp. None of this
              information is stored on or transmitted to a website database.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-navy">
              2. Third-Party Communication Services
            </h2>
            <p className="mt-2">
              If you choose to contact us via WhatsApp, telephone, or email, your
              communication is governed by the privacy policies of those
              respective service providers (such as WhatsApp LLC and your mobile
              or email carrier).
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-navy">
              3. How We Use Contact Details
            </h2>
            <p className="mt-2">
              Details shared directly with {siteConfig.brandShort} via phone,
              WhatsApp, or email are used solely to respond to your enquiry,
              arrange inspections, prepare quotations, and coordinate requested
              plumbing, grouting, or bathroom renovation services.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-navy">
              4. Contact for Privacy Questions
            </h2>
            <p className="mt-2">
              For questions about this Privacy Policy or how your enquiry details
              are handled, please contact us at{" "}
              <span className="font-medium text-navy">{siteConfig.contact.email}</span>{" "}
              or call{" "}
              <span className="font-medium text-navy">
                {siteConfig.contact.phoneDisplay}
              </span>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
