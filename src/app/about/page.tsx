import type { Metadata } from "next";
import Image from "next/image";
import { about, metrics, warrantyNote } from "@/data/site";
import { ButtonLink } from "@/components/ui/Button";
import { ProcessSteps } from "@/components/home/ProcessSteps";
import { CTASection } from "@/components/home/CTASection";

export const metadata: Metadata = {
  title: "About — waterproofing specialists in Surat",
  description:
    "DROPS Waterproofing Solution (Horus Enterprise), led by Kailash Bagul, fixes leakage with injection grouting, PU membranes and epoxy coatings for homes, societies, factories and builders in Surat.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const shown = metrics.filter((m) => m.show);
  return (
    <>
      <section className="container-site grid items-center gap-8 py-10 lg:grid-cols-2 lg:gap-12 lg:py-14" aria-labelledby="about-title">
        <div>
          <p className="eyebrow">{about.eyebrow}</p>
          <h1 id="about-title" className="mt-2 text-3xl font-extrabold sm:text-4xl">
            {about.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted">{about.text}</p>
          {shown.length > 0 && (
            <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {shown.map((m) => (
                <div
                  key={m.label}
                  className="flex flex-col-reverse items-center rounded-[var(--radius-card)] border border-line px-3 py-4 text-center"
                >
                  <dt className="text-[13px] text-muted">{m.label.toLowerCase()}</dt>
                  <dd className="text-2xl font-extrabold text-aqua-700">{m.value}</dd>
                </div>
              ))}
            </dl>
          )}
          {shown.some((m) => m.label.includes("*")) && <p className="mt-3 text-[12px] text-muted">{warrantyNote}</p>}
          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink href="/contact" size="lg">
              Book free site inspection
            </ButtonLink>
            <ButtonLink href="/services" variant="outline" size="lg">
              Our services
            </ButtonLink>
          </div>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] bg-pale">
          <Image
            src={about.image}
            alt={about.imageAlt}
            fill
            priority
            sizes="(min-width: 1024px) 560px, 100vw"
            className="object-cover"
          />
        </div>
      </section>

      <section className="bg-canvas py-12 lg:py-16" aria-labelledby="about-process">
        <div className="container-site">
          <p className="eyebrow">How we work</p>
          <h2 id="about-process" className="mt-2 mb-8 text-2xl font-extrabold sm:text-3xl">
            Simple 5-step process
          </h2>
          <ProcessSteps />
        </div>
      </section>

      <div className="pt-14 lg:pt-20">
        <CTASection />
      </div>
    </>
  );
}
