import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Phone, MessageCircle } from "lucide-react";
import {
  aboutHighlights,
  serviceCategories,
  commonProblems,
  whyChooseUsItems,
  howItWorksSteps,
  propertiesWeServe,
} from "@/data/site-content";
import { DynamicIcon, type IconName } from "@/components/DynamicIcon";
import { Reveal, SectionHeading } from "@/components/MotionPrimitives";
import { buildQuickWhatsAppUrl, getPhoneHref, siteConfig } from "@/config/site";

export function BrandStrip() {
  const pillars = [
    "Plumbing Solutions",
    "Epoxy Tile Grouting",
    "Bathroom Waterproofing",
    "Complete Bathroom Renovation",
  ];

  return (
    <div className="border-b border-border-subtle bg-navy text-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-3 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-x-7 gap-y-2">
          {pillars.map((pillar) => (
            <span
              key={pillar}
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-slate-200 sm:text-sm"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0 text-aqua" aria-hidden="true" />
              {pillar}
            </span>
          ))}
        </div>
        <a
          href={getPhoneHref()}
          className="inline-flex items-center gap-2 text-xs font-semibold text-aqua transition-colors hover:text-white sm:text-sm"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          Call for Inspection
        </a>
      </div>
    </div>
  );
}

export function AboutSection() {
  return (
    <section id="about" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Image Side */}
          <Reveal className="lg:col-span-6">
            <div className="relative">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-border-subtle bg-surface shadow-[0_20px_50px_rgba(16,42,67,0.1)]">
                <Image
                  src="/images/about-technician.webp"
                  alt="Professional plumbing technician inspecting brass pressure valves and modern pipe manifold"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>
              {/* Subtle Floating Accent Card — no fake stats */}
              <div className="mt-4 rounded-2xl border border-border-subtle bg-navy p-5 text-white shadow-xl sm:absolute sm:-bottom-6 sm:right-6 sm:mt-0 sm:max-w-[270px]">
                <p className="text-xs font-semibold tracking-[0.12em] text-aqua uppercase">
                  Our Standard
                </p>
                <p className="mt-1.5 font-heading text-base font-bold leading-snug">
                  Careful assessment, suitable materials &amp; neat execution.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Text Side */}
          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="mb-3 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-blue uppercase">
              <span className="h-px w-6 bg-blue/60" aria-hidden="true" />
              About Us
            </div>
            <h2 className="font-heading text-3xl font-extrabold tracking-tight text-navy sm:text-4xl lg:text-[2.6rem] lg:leading-[1.12]">
              Professional Care for Your Home
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-muted sm:text-[17px]">
              My Home Plumbing provides professional plumbing, tile grouting and
              bathroom renovation services for residential and commercial
              properties. From everyday plumbing repairs to complete bathroom
              transformations, our focus is on practical solutions, quality
              workmanship and customer satisfaction.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-muted">
              We understand the importance of a safe, functional and
              well-maintained home. Our approach combines careful assessment,
              suitable materials and professional execution to deliver dependable
              results.
            </p>

            {/* Four Highlights */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {aboutHighlights.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-border-subtle bg-surface p-4 transition-colors hover:border-blue/35"
                >
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2
                      className="h-5 w-5 shrink-0 text-blue"
                      aria-hidden="true"
                    />
                    <h3 className="font-heading text-sm font-bold text-navy">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-1.5 pl-7 text-xs leading-relaxed text-slate-muted">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link
                href="/about/"
                className="inline-flex items-center gap-2 rounded-[10px] bg-navy px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue"
              >
                Learn More About Us
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact/"
                className="inline-flex items-center gap-2 rounded-[10px] border border-border-subtle bg-white px-6 py-3 text-sm font-semibold text-navy transition-colors hover:border-navy/30 hover:bg-surface"
              >
                Book an Inspection
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function ServicesSection() {
  return (
    <section
      id="services"
      className="scroll-mt-20 border-y border-border-subtle bg-surface py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Services"
          title="Complete Plumbing, Grouting & Renovation Solutions"
          description="Practical, cleanly executed services for residential and commercial spaces—from minor leak repairs to full bathroom makeovers."
        />

        <div className="mt-12 space-y-8 lg:space-y-10">
          {serviceCategories.map((service, index) => {
            const isReversed = index % 2 === 1;
            return (
              <Reveal
                key={service.id}
                delay={0.06}
                className="group overflow-hidden rounded-3xl border border-border-subtle bg-white shadow-[0_10px_32px_rgba(16,42,67,0.05)] transition-shadow duration-300 hover:shadow-[0_18px_48px_rgba(16,42,67,0.09)]"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  {/* Photo Column */}
                  <div
                    className={`relative min-h-[260px] lg:col-span-5 lg:min-h-full ${
                      isReversed ? "lg:order-2" : ""
                    }`}
                  >
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-navy-deep/45 via-transparent to-transparent"
                      aria-hidden="true"
                    />
                    <span className="absolute left-5 top-5 inline-flex items-center rounded-full bg-navy/90 px-3.5 py-1 text-xs font-bold tracking-widest text-aqua uppercase backdrop-blur-sm">
                      Service {service.code}
                    </span>
                  </div>

                  {/* Content Column */}
                  <div
                    className={`flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 lg:p-10 ${
                      isReversed ? "lg:order-1" : ""
                    }`}
                  >
                    <div>
                      <h3 className="font-heading text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
                        {service.title}
                      </h3>
                      <p className="mt-2.5 text-base font-medium text-charcoal/85">
                        {service.summary}
                      </p>

                      {/* Service Items Grid */}
                      <ul className="mt-6 grid grid-cols-1 gap-x-4 gap-y-2.5 sm:grid-cols-2">
                        {service.items.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-slate-muted"
                          >
                            <span
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-aqua"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-border-subtle pt-6">
                      <Link
                        href={`/contact/?service=${encodeURIComponent(service.enquiryService)}`}
                        className="inline-flex items-center gap-2 rounded-[10px] bg-blue px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-hover"
                      >
                        {service.ctaLabel}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                      <Link
                        href={service.href}
                        className="inline-flex items-center gap-2 rounded-[10px] border border-border-subtle bg-surface px-5 py-3 text-sm font-semibold text-navy transition-colors hover:border-navy/30 hover:bg-white"
                      >
                        Service Details
                      </Link>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function CommonProblemsSection() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Common Problems We Solve"
          title="Fast Help for Everyday Plumbing & Tile Issues"
          description="From dripping faucets and damp floors to cracked tile joints, we inspect the cause carefully and recommend the right practical repair."
        />

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {commonProblems.map((problem, idx) => (
            <Reveal
              key={problem.name}
              delay={Math.min(idx * 0.03, 0.25)}
              className="group flex items-start gap-3.5 rounded-2xl border border-border-subtle bg-surface/65 p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue/35 hover:bg-white hover:shadow-[0_10px_28px_rgba(16,42,67,0.07)]"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-blue shadow-xs ring-1 ring-border-subtle transition-colors group-hover:bg-blue group-hover:text-white group-hover:ring-blue">
                <DynamicIcon name={problem.icon as IconName} className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-heading text-[15px] font-bold text-navy">
                  {problem.name}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-muted">
                  {problem.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* CTA Banner */}
        <Reveal
          delay={0.1}
          className="mt-10 flex flex-col items-center justify-between gap-5 rounded-2xl bg-navy px-6 py-7 text-center text-white sm:flex-row sm:px-9 sm:text-left"
        >
          <div>
            <h3 className="font-heading text-xl font-extrabold sm:text-2xl">
              Facing Any of These Problems? Let Us Help.
            </h3>
            <p className="mt-1 text-sm text-slate-300">
              Send a quick WhatsApp message or call to discuss the issue and book an inspection.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap justify-center gap-3">
            <Link
              href="/contact/"
              className="inline-flex items-center gap-2 rounded-[10px] bg-blue px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-hover"
            >
              Book Inspection
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={buildQuickWhatsAppUrl("a plumbing or tile issue")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-[10px] bg-white/10 px-5 py-3 text-sm font-semibold text-white ring-1 ring-white/20 transition-colors hover:bg-aqua hover:text-navy-deep hover:ring-aqua"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function WhyChooseUsSection() {
  return (
    <section className="border-y border-border-subtle bg-surface py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Built on Practical Skill & Honest Service"
          description="Home maintenance and bathroom work require clean execution, dependable materials, and clear communication from start to finish."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {whyChooseUsItems.map((item, idx) => (
            <Reveal
              key={item.title}
              delay={idx * 0.05}
              className="group rounded-2xl border border-border-subtle bg-white p-7 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-blue/35 hover:shadow-[0_14px_34px_rgba(16,42,67,0.08)]"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-aqua transition-colors duration-300 group-hover:bg-blue group-hover:text-white">
                <DynamicIcon name={item.icon as IconName} className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-heading text-lg font-extrabold text-navy">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-muted">
                {item.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HowItWorksSection() {
  return (
    <section className="relative overflow-hidden bg-navy py-16 text-white sm:py-20 lg:py-24">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "radial-gradient(#06B6D4 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="How It Works"
          title="A Clear Four-Step Process"
          description="Straightforward steps so you know what to expect from your first message to final handover."
          theme="dark"
        />

        <div className="relative mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {/* Connecting desktop horizontal line */}
          <div
            className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-11 hidden h-px bg-gradient-to-r from-aqua/20 via-aqua/70 to-aqua/20 lg:block"
            aria-hidden="true"
          />

          {howItWorksSteps.map((step, idx) => (
            <Reveal
              key={step.step}
              delay={idx * 0.1}
              className="relative flex flex-col items-start rounded-2xl border border-white/12 bg-white/[0.04] p-6 backdrop-blur-xs transition-colors hover:border-aqua/45 hover:bg-white/[0.07]"
            >
              <div className="relative z-10 flex w-full items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue text-white shadow-[0_8px_20px_rgba(22,119,255,0.35)]">
                  <DynamicIcon name={step.icon as IconName} className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="font-heading text-3xl font-extrabold text-white/18">
                  {step.step}
                </span>
              </div>
              <p className="mt-5 text-xs font-semibold tracking-[0.12em] text-aqua uppercase">
                Step {step.step}
              </p>
              <h3 className="mt-1 font-heading text-lg font-bold text-white">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {step.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PropertiesWeServeSection() {
  return (
    <section className="border-t border-border-subtle bg-surface py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Properties We Serve"
          title="Trusted Care Across Residential & Commercial Spaces"
          description="Whether maintaining a single apartment washroom or supporting a multi-unit commercial property, we adapt our workflow to suit your premises."
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {propertiesWeServe.map((prop, idx) => (
            <Reveal
              key={prop.title}
              delay={idx * 0.05}
              className="group flex items-start gap-4 rounded-2xl border border-border-subtle bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-aqua/50 hover:shadow-[0_12px_30px_rgba(16,42,67,0.07)]"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-aqua/12 text-navy transition-colors group-hover:bg-navy group-hover:text-aqua">
                <DynamicIcon name={prop.icon as IconName} className="h-6 w-6" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-heading text-base font-extrabold text-navy">
                  {prop.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-muted">
                  {prop.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactInfoPanel() {
  return (
    <div className="flex h-full flex-col justify-between rounded-2xl bg-navy p-6 text-white sm:p-8">
      <div>
        <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-aqua uppercase">
          <span className="h-px w-6 bg-aqua/70" aria-hidden="true" />
          Direct Contact
        </p>
        <h3 className="mt-3 font-heading text-2xl font-extrabold sm:text-3xl">
          Speak With Our Team
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-slate-300">
          Need help with a leaking pipe, damaged tile grout, or planning a
          bathroom makeover? Reach us directly by phone or WhatsApp.
        </p>

        <dl className="mt-8 space-y-5 text-sm">
          <div>
            <dt className="text-xs font-semibold tracking-wider text-aqua uppercase">
              Phone
            </dt>
            <dd className="mt-1">
              <a
                href={getPhoneHref()}
                className="font-medium text-white hover:text-aqua transition-colors"
              >
                {siteConfig.contact.phoneDisplay}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold tracking-wider text-aqua uppercase">
              WhatsApp
            </dt>
            <dd className="mt-1">
              <a
                href={buildQuickWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-white hover:text-aqua transition-colors"
              >
                {siteConfig.contact.whatsappDisplay}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold tracking-wider text-aqua uppercase">
              Email
            </dt>
            <dd className="mt-1">
              <a
                href={siteConfig.contact.emailHref}
                className="font-medium text-white hover:text-aqua transition-colors"
              >
                {siteConfig.contact.email}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold tracking-wider text-aqua uppercase">
              Business Address
            </dt>
            <dd className="mt-1 text-slate-200">{siteConfig.contact.address}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold tracking-wider text-aqua uppercase">
              Working Hours
            </dt>
            <dd className="mt-1 text-slate-200">{siteConfig.contact.hours}</dd>
          </div>
        </dl>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-3 border-t border-white/15 pt-6 sm:grid-cols-2">
        <a
          href={getPhoneHref()}
          className="inline-flex items-center justify-center gap-2 rounded-[10px] bg-blue px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-hover"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          Call Now
        </a>
        <a
          href={buildQuickWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-[10px] bg-[#1F9D55] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#198749]"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          WhatsApp
        </a>
      </div>
    </div>
  );
}
