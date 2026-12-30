import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CircleCheck, Info } from "lucide-react";
import { getService, services } from "@/data/services";
import { warrantyNote } from "@/data/site";
import { ButtonLink } from "@/components/ui/Button";
import { EstimateCalculator } from "@/components/services/EstimateCalculator";
import { FAQAccordion } from "@/components/services/FAQAccordion";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return {
    title: `${service.title} in Surat`,
    description: `${service.summary} Free site inspection in Surat & nearby.`,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: { images: [{ url: service.image, width: 800, height: 600, alt: service.imageAlt }] },
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  return (
    <>
      {/* Hero: pale panel left, photo right (edge to edge on desktop) */}
      <section className="relative bg-pale" aria-labelledby="service-title">
        <div className="relative aspect-[16/9] w-full lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-1/2">
          <Image
            src={service.image}
            alt={service.imageAlt}
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="container-site">
          <div className="py-8 lg:w-1/2 lg:py-16 lg:pr-12">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-1.5 text-[13px] text-muted">
                <li>
                  <Link href="/" className="hover:text-deep hover:underline">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href="/services" className="hover:text-deep hover:underline">
                    Services
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-ink">
                  {service.title}
                </li>
              </ol>
            </nav>
            <h1 id="service-title" className="mt-3 text-3xl font-extrabold sm:text-4xl lg:text-[2.75rem] lg:leading-tight">
              {service.title}
            </h1>
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted sm:text-base">{service.heroText}</p>
            <ButtonLink href={`/contact?service=${service.slug}`} size="lg" className="mt-6">
              Book free inspection
            </ButtonLink>
          </div>
        </div>
      </section>

      <div className="container-site grid gap-8 py-10 lg:grid-cols-[1.5fr_1fr] lg:py-14">
        {/* Left: system + benefits */}
        <div>
          <h2 className="text-2xl font-extrabold">Our system</h2>
          <ol className="mt-4 divide-y divide-line">
            {service.system.steps.map((step, i) => (
              <li key={step} className="flex items-center gap-3 py-3 text-[15px]">
                <span
                  aria-hidden="true"
                  className="grid size-8 shrink-0 place-items-center rounded-full bg-aqua text-sm font-bold text-deep"
                >
                  {i + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
          {!service.system.verified && (
            <p className="mt-2 flex gap-2 text-[13px] text-muted">
              <Info size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
              Typical steps. The exact system for your site is confirmed after inspection.
            </p>
          )}

          <div className="mt-6 rounded-[var(--radius-card)] border border-line p-5">
            <h2 className="text-lg font-bold">{service.benefits.title}</h2>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {service.benefits.items.map((b) => (
                <li key={b} className="flex items-start gap-2 text-sm">
                  <CircleCheck size={17} className="mt-0.5 shrink-0 text-after" aria-hidden="true" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right: calculator + FAQs */}
        <div className="space-y-5">
          <EstimateCalculator service={service} />
          {service.calculator.warranty.includes("*") && (
            <p className="-mt-2 text-[12px] text-muted">{warrantyNote}</p>
          )}
          <section aria-labelledby="faq-title" className="rounded-[var(--radius-card)] border border-line px-5 pt-4 pb-1">
            <h2 id="faq-title" className="text-lg font-bold">
              FAQs
            </h2>
            <FAQAccordion faqs={service.faqs} />
          </section>
        </div>
      </div>
    </>
  );
}
