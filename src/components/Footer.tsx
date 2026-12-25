import Link from "next/link";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { buildQuickWhatsAppUrl, getPhoneHref, siteConfig } from "@/config/site";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about/" },
  { label: "Services", href: "/services/" },
  { label: "Gallery", href: "/gallery/" },
  { label: "Contact Us", href: "/contact/" },
];

const footerServices = [
  { label: "Plumbing", href: "/services/plumbing/" },
  { label: "Epoxy Grouting", href: "/services/grouting/" },
  { label: "Bathroom Renovation", href: "/services/bathroom-renovation/" },
  { label: "Waterproofing", href: "/services/bathroom-renovation/#waterproofing" },
];

export function Footer() {
  return (
    <footer className="bg-navy text-slate-200 pb-20 lg:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <BrandLogo variant="light" showSubtitle={false} />
            <p className="mt-3 text-sm font-medium tracking-wide text-aqua">
              {siteConfig.servicesTagline}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              {siteConfig.tagline} Practical workmanship for residential and
              commercial plumbing, tile grouting, and bathroom transformations.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={buildQuickWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-[10px] bg-white/10 px-4 py-2.5 text-sm font-semibold text-white ring-1 ring-white/15 transition-colors hover:bg-aqua hover:text-navy-deep hover:ring-aqua"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp Us
              </a>
              <a
                href={getPhoneHref()}
                className="inline-flex items-center gap-2 rounded-[10px] bg-blue px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-hover"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call Now
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-sm font-bold tracking-[0.08em] text-white uppercase">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-300 transition-colors hover:text-aqua"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Services */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-sm font-bold tracking-[0.08em] text-white uppercase">
              Our Services
            </h3>
            <ul className="mt-4 space-y-2.5">
              {footerServices.map((service) => (
                <li key={service.label}>
                  <Link
                    href={service.href}
                    className="text-sm text-slate-300 transition-colors hover:text-aqua"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-4">
            <h3 className="font-heading text-sm font-bold tracking-[0.08em] text-white uppercase">
              Contact Information
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-aqua" aria-hidden="true" />
                <div>
                  <span className="block text-xs font-medium text-slate-400">Phone</span>
                  <a href={getPhoneHref()} className="hover:text-white transition-colors">
                    {siteConfig.contact.phoneDisplay}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-aqua" aria-hidden="true" />
                <div>
                  <span className="block text-xs font-medium text-slate-400">WhatsApp</span>
                  <a
                    href={buildQuickWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    {siteConfig.contact.whatsappDisplay}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-aqua" aria-hidden="true" />
                <div>
                  <span className="block text-xs font-medium text-slate-400">Email</span>
                  <a
                    href={siteConfig.contact.emailHref}
                    className="hover:text-white transition-colors"
                  >
                    {siteConfig.contact.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-aqua" aria-hidden="true" />
                <div>
                  <span className="block text-xs font-medium text-slate-400">Address</span>
                  <span>{siteConfig.contact.address}</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-7 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p>© {siteConfig.copyrightYear} {siteConfig.brandShort}. All Rights Reserved.</p>
            <p>
              Designed &amp; Developed by{" "}
              <span className="font-medium text-slate-200">
                {siteConfig.developerCredit}
              </span>
              .
            </p>
          </div>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy-policy/"
              className="transition-colors hover:text-aqua"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions/"
              className="transition-colors hover:text-aqua"
            >
              Terms and Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
