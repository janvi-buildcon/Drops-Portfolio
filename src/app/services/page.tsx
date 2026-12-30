import type { Metadata } from "next";
import { services } from "@/data/services";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceRow } from "@/components/services/ServiceRow";

export const metadata: Metadata = {
  title: "Waterproofing & coating services in Surat",
  description:
    "Injection grouting, terrace waterproofing, basement waterproofing, water tank coating, PU epoxy floor coatings and all types of waterproofing in Surat — with free site inspection.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <div className="container-site py-10 lg:py-14">
      <SectionHeading
        as="h1"
        eyebrow="Our expert services"
        title="Waterproofing & coating services"
        intro="Products from leading brands, applied by trained teams with warranty."
      />
      <div className="mt-8 space-y-5">
        {services.map((s, i) => (
          <ServiceRow key={s.slug} service={s} reverse={i % 2 === 1} />
        ))}
      </div>
    </div>
  );
}
