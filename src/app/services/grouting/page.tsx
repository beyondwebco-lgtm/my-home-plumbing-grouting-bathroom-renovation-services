import type { Metadata } from "next";
import { ServiceDetailView } from "@/components/ServiceDetailView";
import { serviceCategories } from "@/data/site-content";

const groutingService = serviceCategories.find((s) => s.id === "grouting")!;

export const metadata: Metadata = {
  title: "Tile Grouting & Epoxy Grouting in Miyapur, Hyderabad",
  description:
    "Professional epoxy grouting, bathroom tile grouting, old grout removal, anti-fungal regrouting, floor drain sealing, and wet area waterproofing across Miyapur & Hyderabad.",
  keywords: [
    "Epoxy grouting Miyapur",
    "Epoxy tile grouting Hyderabad",
    "Bathroom tile grouting Hyderabad",
    "Anti-fungal grouting Hyderabad",
    "Bathroom seepage sealing Miyapur",
  ],
  alternates: { canonical: "/services/grouting/" },
};

export default function GroutingServicePage() {
  return <ServiceDetailView service={groutingService} />;
}
