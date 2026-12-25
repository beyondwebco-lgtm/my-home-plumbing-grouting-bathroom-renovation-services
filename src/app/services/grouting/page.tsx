import type { Metadata } from "next";
import { ServiceDetailView } from "@/components/ServiceDetailView";
import { serviceCategories } from "@/data/site-content";

const groutingService = serviceCategories.find((s) => s.id === "grouting")!;

export const metadata: Metadata = {
  title: "Tile Grouting & Epoxy Grouting Services",
  description:
    "Professional epoxy grouting, bathroom tile grouting, old grout removal, anti-fungal regrouting, and wet area sealing to protect tiled surfaces.",
  alternates: { canonical: "/services/grouting/" },
};

export default function GroutingServicePage() {
  return <ServiceDetailView service={groutingService} />;
}
