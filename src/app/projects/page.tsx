import type { Metadata } from "next";
import { projects } from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectGallery } from "@/components/projects/ProjectGallery";

export const metadata: Metadata = {
  title: "Projects — before & after",
  description:
    "Waterproofing projects in Surat: terrace waterproofing, basement seepage treatment, podium membranes and potable water tank coatings.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  const anySample = projects.some((p) => p.sampleImages);
  return (
    <div className="container-site py-10 lg:py-14">
      <SectionHeading as="h1" eyebrow="Projects" title="Before & after" />
      <ProjectGallery />
      {anySample && (
        <p className="mt-4 text-[12px] text-muted">
          Photos shown are representative images and will be replaced with site photographs.
        </p>
      )}
    </div>
  );
}
