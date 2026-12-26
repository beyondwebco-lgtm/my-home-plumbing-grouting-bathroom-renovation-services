import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { GallerySection } from "@/components/GallerySection";
import { ProjectVideosSection } from "@/components/ProjectVideosSection";
import { BathroomTransformationSection } from "@/components/BeforeAfterSlider";

export const metadata: Metadata = {
  title: "Projects & Gallery",
  description:
    "Browse illustrative examples of plumbing craftsmanship, epoxy tile grouting, bathroom waterproofing, modern interiors, and before-and-after comparisons.",
  alternates: { canonical: "/gallery/" },
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Projects & Gallery"
        title="Workmanship & Bathroom Design Gallery"
        description="Filter across plumbing, tile grouting, waterproofing, bathroom renovation, and finished interior examples. Click any image to inspect closely."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Gallery" }]}
      />
      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GallerySection showAll={true} />
        </div>
      </section>
      <ProjectVideosSection background="white" />
      <BathroomTransformationSection />
    </>
  );
}
