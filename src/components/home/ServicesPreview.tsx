import { ArrowRight } from "lucide-react";
import { services } from "@/data/services";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/services/ServiceCard";

export function ServicesPreview() {
  return (
    <section className="py-14 lg:py-20" aria-labelledby="services-title">
      <div className="container-site">
        <SectionHeading
          eyebrow="Our expert services"
          title={<span id="services-title">Every leak has a solution</span>}
          action={
            <ButtonLink href="/services" variant="dark" size="sm">
              All services <ArrowRight size={14} aria-hidden="true" />
            </ButtonLink>
          }
        />
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <ServiceCard key={s.slug} service={s} />
          ))}
        </div>
      </div>
    </section>
  );
}
