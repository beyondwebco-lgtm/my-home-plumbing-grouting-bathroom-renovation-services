import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Phone, MessageCircle } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/MotionPrimitives";
import { ProjectVideosSection } from "@/components/ProjectVideosSection";
import { serviceCategories, type ServiceCategory } from "@/data/site-content";
import { buildQuickWhatsAppUrl, getPhoneHref, siteConfig } from "@/config/site";

export function ServiceDetailView({ service }: { service: ServiceCategory }) {
  const otherServices = serviceCategories.filter((s) => s.id !== service.id);

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
    serviceType: service.title,
    provider: {
      "@type": "LocalBusiness",
      name: siteConfig.brandShort,
      telephone: siteConfig.contact.phoneHref,
      url: siteConfig.siteUrl,
    },
    areaServed: "Residential and Commercial Properties",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: service.title,
      itemListElement: service.items.map((item) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: item,
        },
      })),
    },
  };

  return (
    <>
      <JsonLd data={serviceSchema} />
      <PageHeader
        eyebrow={`Service ${service.code}`}
        title={service.title}
        description={service.summary}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services/" },
          { label: service.shortTitle },
        ]}
      />

      {/* Overview Split */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-border-subtle bg-surface shadow-[0_18px_46px_rgba(16,42,67,0.1)]">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6">
              <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-blue uppercase">
                <span className="h-px w-6 bg-blue/60" aria-hidden="true" />
                Service Overview
              </p>
              <h2 className="mt-3 font-heading text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
                Dependable {service.shortTitle} Done Right
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-muted">
                {service.description}
              </p>

              <div className="mt-7 space-y-4">
                {service.highlights.map((hl) => (
                  <div
                    key={hl.title}
                    className="flex items-start gap-3 rounded-xl border border-border-subtle bg-surface p-4"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-blue"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-heading text-sm font-bold text-navy">
                        {hl.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-muted">
                        {hl.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href={`/contact/?service=${encodeURIComponent(service.enquiryService)}`}
                  className="inline-flex items-center gap-2 rounded-[10px] bg-blue px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-hover"
                >
                  {service.ctaLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={buildQuickWhatsAppUrl(service.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-[10px] bg-[#1F9D55] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#198749]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp Enquiry
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Complete Scope List */}
      <section
        id={service.id === "bathroom-renovation" ? "waterproofing" : "scope"}
        className="scroll-mt-24 border-y border-border-subtle bg-surface py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.14em] text-blue uppercase">
                What&apos;s Included
              </p>
              <h2 className="mt-2 font-heading text-2xl font-extrabold text-navy sm:text-3xl">
                {service.title} We Offer
              </h2>
              <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {service.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 rounded-xl border border-border-subtle bg-white px-4 py-3.5 text-sm font-medium text-navy shadow-2xs"
                  >
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-aqua"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5">
              <div className="h-full rounded-2xl bg-navy p-6 text-white sm:p-8">
                <p className="text-xs font-semibold tracking-[0.14em] text-aqua uppercase">
                  Our Approach
                </p>
                <h3 className="mt-2 font-heading text-2xl font-extrabold">
                  How We Execute This Service
                </h3>
                <ol className="mt-6 space-y-4">
                  {service.processNotes.map((note, idx) => (
                    <li key={note} className="flex items-start gap-3.5 text-sm text-slate-200">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-aqua/20 text-xs font-bold text-aqua">
                        {idx + 1}
                      </span>
                      <span className="leading-relaxed pt-0.5">{note}</span>
                    </li>
                  ))}
                </ol>

                <div className="mt-8 border-t border-white/15 pt-6">
                  <p className="text-xs text-slate-300">
                    Pricing and timelines depend on on-site inspection, material
                    selection, and total scope of work.
                  </p>
                  <a
                    href={getPhoneHref()}
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-[10px] bg-blue px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-hover"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    Call to Schedule Inspection
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Real Site Videos (Plumbing Service) */}
      {service.id === "plumbing" && (
        <ProjectVideosSection
          background="white"
          eyebrow="Plumbing In Action"
          title="Recent On-Site Plumbing Videos"
          description="Watch our real site clips covering exterior pipeline repairs, washbasin installations, and live water flow testing."
        />
      )}

      {/* Related Services */}
      <section
        className={`py-16 sm:py-20 ${
          service.id === "plumbing"
            ? "border-t border-border-subtle bg-surface"
            : "bg-white"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-extrabold text-navy">
            Explore Our Other Services
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {otherServices.map((other) => (
              <Link
                key={other.id}
                href={other.href}
                className="group flex flex-col overflow-hidden rounded-2xl border border-border-subtle bg-surface transition-all duration-300 hover:-translate-y-0.5 hover:border-blue/35 hover:bg-white hover:shadow-lg sm:flex-row"
              >
                <div className="relative h-44 w-full shrink-0 sm:h-auto sm:w-48">
                  <Image
                    src={other.image}
                    alt={other.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, 192px"
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-center p-5">
                  <span className="text-xs font-semibold tracking-wider text-blue uppercase">
                    Service {other.code}
                  </span>
                  <h3 className="mt-1 font-heading text-lg font-extrabold text-navy group-hover:text-blue transition-colors">
                    {other.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-muted">{other.summary}</p>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-navy">
                    View details
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
