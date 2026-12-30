import type { Metadata } from "next";
import { CTASection } from "@/components/home/CTASection";
import { CommonProblems } from "@/components/home/CommonProblems";
import { Hero } from "@/components/home/Hero";
import { InspectionQuickForm } from "@/components/home/InspectionQuickForm";
import { ProcessSteps } from "@/components/home/ProcessSteps";
import { RecentProjects } from "@/components/home/RecentProjects";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { metrics, warrantyNote } from "@/data/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const showWarrantyNote = metrics.some((m) => m.show && m.label.includes("*"));
  return (
    <>
      <Hero />

      <div className="container-site relative z-10 mt-6 lg:-mt-14">
        <InspectionQuickForm />
        {showWarrantyNote && <p className="mt-3 text-[12px] text-muted">{warrantyNote}</p>}
      </div>

      <ServicesPreview />
      <CommonProblems />

      <section className="pt-14 lg:pt-20" aria-labelledby="process-title">
        <div className="container-site">
          <SectionHeading eyebrow="How we work" title={<span id="process-title">Simple 5-step process</span>} />
          <div className="mt-8">
            <ProcessSteps />
          </div>
        </div>
      </section>

      <RecentProjects />
      <CTASection />
    </>
  );
}
