import type { Metadata } from "next";
import { ServiceDetailView } from "@/components/ServiceDetailView";
import { serviceCategories } from "@/data/site-content";

const plumbingService = serviceCategories.find((s) => s.id === "plumbing")!;

export const metadata: Metadata = {
  title: "Plumbing Services",
  description:
    "Residential and commercial plumbing services: water leakage repair, tap and faucet repairs, pipeline installation, drainage cleaning, and pressure troubleshooting.",
  alternates: { canonical: "/services/plumbing/" },
};

export default function PlumbingServicePage() {
  return <ServiceDetailView service={plumbingService} />;
}
