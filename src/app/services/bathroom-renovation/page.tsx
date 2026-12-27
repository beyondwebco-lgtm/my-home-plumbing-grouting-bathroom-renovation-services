import type { Metadata } from "next";
import { ServiceDetailView } from "@/components/ServiceDetailView";
import { serviceCategories } from "@/data/site-content";

const renovationService = serviceCategories.find(
  (s) => s.id === "bathroom-renovation"
)!;

export const metadata: Metadata = {
  title: "Bathroom Renovation & Waterproofing in Miyapur, Hyderabad",
  description:
    "Complete bathroom renovation, remodeling, waterproofing, sanitaryware upgrades, tile replacement, and modern shower installations in Miyapur, Kukatpally, Kondapur & Hyderabad.",
  keywords: [
    "Bathroom renovation Miyapur",
    "Bathroom remodeling Hyderabad",
    "Bathroom waterproofing Hyderabad",
    "Sanitaryware installation Hyderabad",
    "Shower installation Miyapur",
  ],
  alternates: { canonical: "/services/bathroom-renovation/" },
};

export default function BathroomRenovationPage() {
  return <ServiceDetailView service={renovationService} />;
}
