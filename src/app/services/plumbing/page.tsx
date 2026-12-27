import type { Metadata } from "next";
import { ServiceDetailView } from "@/components/ServiceDetailView";
import { serviceCategories } from "@/data/site-content";

const plumbingService = serviceCategories.find((s) => s.id === "plumbing")!;

export const metadata: Metadata = {
  title: "Plumbing Services in Miyapur, Hyderabad",
  description:
    "Expert plumbing services in Miyapur, Kukatpally, Kondapur & Hyderabad: water leakage repair, tap & mixer repairs, CPVC/SWR pipeline installation, water meter manifolds, drainage cleaning, and wall-hung WC repairs.",
  keywords: [
    "Plumber in Miyapur",
    "Plumbing services Hyderabad",
    "Water leakage repair Miyapur",
    "CPVC pipeline installation Hyderabad",
    "SWR drain pipe repair Hyderabad",
    "Wall hung commode repair Hyderabad",
    "Plumber near me 500049",
  ],
  alternates: { canonical: "/services/plumbing/" },
};

export default function PlumbingServicePage() {
  return <ServiceDetailView service={plumbingService} />;
}
