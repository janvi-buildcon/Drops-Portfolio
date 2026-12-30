import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Service } from "@/data/services";
import { buttonClasses } from "@/components/ui/Button";
import { ServiceIcon } from "@/components/ui/Icons";

/** Grid card used on the home page. */
export function ServiceCard({ service }: { service: Service }) {
  const href = `/services/${service.slug}`;
  return (
    <article className="group relative flex flex-col focus-within:ring-2 focus-within:ring-aqua-700 overflow-hidden rounded-[var(--radius-card)] border border-line bg-white transition-shadow hover:shadow-[var(--shadow-card)]">
      <div className="relative aspect-[16/9] overflow-hidden bg-pale">
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <span className="grid size-9 place-items-center rounded-lg bg-pale text-aqua-700">
          <ServiceIcon name={service.icon} size={20} />
        </span>
        <h3 className="mt-3 text-[17px] font-bold">
          <Link href={href} className="after:absolute after:inset-0 focus-visible:outline-none">
            {service.title}
          </Link>
        </h3>
        <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted">{service.summary}</p>
        <span className={buttonClasses("dark", "sm", "mt-4 self-start")} aria-hidden="true">
          Know more <ArrowRight size={14} />
        </span>
      </div>
    </article>
  );
}
