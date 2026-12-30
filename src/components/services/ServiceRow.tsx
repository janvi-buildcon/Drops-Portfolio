import Image from "next/image";
import type { Service } from "@/data/services";
import { ButtonLink } from "@/components/ui/Button";
import { ServiceIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/utils";

const benefitChips = ["Free inspection", "Warranty", "Trained team"];

/** Large alternating image/text row used on /services. */
export function ServiceRow({ service, reverse }: { service: Service; reverse: boolean }) {
  return (
    <article
      className="grid overflow-hidden rounded-[var(--radius-card)] border border-line bg-white md:grid-cols-2"
      aria-labelledby={`svc-${service.slug}`}
    >
      <div className={cn("relative aspect-[16/9] bg-pale md:aspect-auto md:min-h-60", reverse && "md:order-2")}>
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          sizes="(min-width: 768px) 600px, 100vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-col justify-center p-5 sm:p-7">
        <span className="grid size-10 place-items-center rounded-lg bg-pale text-aqua-700">
          <ServiceIcon name={service.icon} size={22} />
        </span>
        <h2 id={`svc-${service.slug}`} className="mt-3 text-xl font-bold sm:text-[1.35rem]">
          {service.title}
        </h2>
        <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{service.summary}</p>
        <ul className="mt-3 flex flex-wrap gap-2" aria-label="Included">
          {benefitChips.map((c) => (
            <li key={c} className="rounded-full bg-pale px-2.5 py-1 text-[12px] font-semibold text-deep">
              {c}
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap gap-2.5">
          <ButtonLink href={`/contact?service=${service.slug}`} size="sm">
            Get quote
          </ButtonLink>
          <ButtonLink
            href={`/services/${service.slug}`}
            variant="dark"
            size="sm"
            aria-label={`View details: ${service.title}`}
          >
            View details
          </ButtonLink>
        </div>
      </div>
    </article>
  );
}
