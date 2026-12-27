export const siteConfig = {
  brandName: "MY HOME PLUMBING",
  brandShort: "My Home Plumbing",
  servicesTagline: "Plumbing | Grouting | Bathroom Renovation",
  tagline: "Reliable Solutions. Professional Service. Lasting Results.",
  siteUrl: "https://www.myhomeplumbingservices.com",
  description:
    "Professional plumbing, epoxy tile grouting, waterproofing, and complete bathroom renovation services in Miyapur, Kukatpally, Kondapur, Gachibowli, and across Hyderabad.",
  // Central contact configuration — update these placeholders with verified business details.
  contact: {
    phoneDisplay: "+91 99127 30998",
    phoneHref: "+919912730998",
    whatsappNumber: "919912730998", // Digits only, including country code
    whatsappDisplay: "+91 99127 30998",
    email: "myhomeplumber01@gmail.com",
    emailHref: "mailto:myhomeplumber01@gmail.com",
    address: "26/35, HMT Colony, MIYAPUR, Hyderabad, Telangana 500049",
    hours: "Mon – Sun: 8:00 AM – 8:00 PM (By Appointment)",
  },
  developerCredit: "Beyond Webco",
  copyrightYear: 2026,
  isDemoContactConfigured: true,
} as const;

export interface WhatsAppEnquiryData {
  name: string;
  phone: string;
  location: string;
  service: string;
  description: string;
  preferredDate: string;
}

export function buildWhatsAppEnquiryMessage(data: WhatsAppEnquiryData): string {
  return [
    "Hello My Home Plumbing,",
    "",
    "I would like to enquire about your services.",
    "",
    `Name: ${data.name.trim()}`,
    `Phone: ${data.phone.trim()}`,
    `Location: ${data.location.trim()}`,
    `Required Service: ${data.service.trim()}`,
    `Problem Description: ${data.description.trim()}`,
    `Preferred Date: ${data.preferredDate.trim()}`,
    "",
    "Please contact me with further details.",
  ].join("\n");
}

export function buildWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${siteConfig.contact.whatsappNumber}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function buildQuickWhatsAppUrl(serviceTopic?: string): string {
  const text = serviceTopic
    ? `Hello My Home Plumbing,\n\nI would like to enquire about ${serviceTopic}. Please contact me with further details.`
    : `Hello My Home Plumbing,\n\nI would like to enquire about your plumbing, grouting, or bathroom renovation services. Please contact me with further details.`;
  return buildWhatsAppUrl(text);
}

export function getPhoneHref(): string {
  return `tel:${siteConfig.contact.phoneHref}`;
}
