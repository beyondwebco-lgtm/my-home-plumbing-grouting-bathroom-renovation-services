import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: `Terms and Conditions governing the use of the ${siteConfig.brandShort} website and service enquiry process.`,
  alternates: { canonical: "/terms-and-conditions/" },
};

export default function TermsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Terms and Conditions"
        description={`Please review these general terms governing use of the ${siteConfig.brandShort} website and service quotations.`}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Terms and Conditions" },
        ]}
      />
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-3xl space-y-8 px-4 text-sm leading-relaxed text-slate-muted sm:px-6 sm:text-[15px]">
          <div>
            <p className="text-xs font-semibold tracking-wider text-blue uppercase">
              Last Updated: December 2026
            </p>
            <p className="mt-3">
              By accessing or using the {siteConfig.brandShort} website, you agree
              to the general terms outlined below.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-navy">
              1. Service Information &amp; Visuals
            </h2>
            <p className="mt-2">
              Service descriptions and indicative processes on this website are
              provided for general information. Before-and-after comparison visuals
              and gallery images marked as illustrative examples represent typical
              work types and are not guaranteed to match every site condition.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-navy">
              2. Inspections, Quotations &amp; Timelines
            </h2>
            <p className="mt-2">
              Submitting an enquiry via phone or WhatsApp does not constitute a
              confirmed booking or binding price. Actual pricing, materials, and
              completion timelines depend on on-site inspection, existing
              plumbing or tile condition, chosen products, and the agreed scope of
              work.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-navy">
              3. Site Access &amp; Safety
            </h2>
            <p className="mt-2">
              Customers agree to provide safe, reasonable access to work areas,
              water shutoff valves, and electrical outlets required to inspect or
              perform agreed services. Concealed issues discovered after opening
              walls, drains, or flooring will be discussed before proceeding with
              additional work.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-navy">
              4. Intellectual Property
            </h2>
            <p className="mt-2">
              All website content, layout, branding, and text belonging to{" "}
              {siteConfig.brandShort} may not be reproduced or redistributed
              without prior written permission.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-navy">
              5. Changes to Terms
            </h2>
            <p className="mt-2">
              {siteConfig.brandShort} may update these Terms and Conditions from
              time to time by publishing revised terms on this page.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
