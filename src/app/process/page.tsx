import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProcessSteps } from "@/components/home/ProcessSteps";
import { CTASection } from "@/components/home/CTASection";

export const metadata: Metadata = {
  title: "Our process — from free inspection to warranty",
  description:
    "How DROPS waterproofing works: free site inspection, clear quotation, surface preparation, PU / epoxy application, water test and warranty card.",
  alternates: { canonical: "/process" },
};

export default function ProcessPage() {
  return (
    <>
      <div className="container-site py-10 lg:py-14">
        <SectionHeading
          as="h1"
          eyebrow="How we work"
          title="Simple 5-step process"
          intro="From finding the real source of the leak to the final water test — every job follows the same clear steps."
        />
        <div className="mt-8">
          <ProcessSteps detailed />
        </div>
        <div className="mt-8">
          <ButtonLink href="/contact" size="lg">
            Book free site inspection
          </ButtonLink>
        </div>
      </div>
      <CTASection />
    </>
  );
}
