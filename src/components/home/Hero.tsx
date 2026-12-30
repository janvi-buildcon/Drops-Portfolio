import Image from "next/image";
import { Phone } from "lucide-react";
import { hero, metrics, site } from "@/data/site";
import { ButtonLink } from "@/components/ui/Button";

export function Hero() {
  const shown = metrics.filter((m) => m.show);
  return (
    <section className="relative bg-pale" aria-labelledby="hero-title">
      {/* Photo: stacked on top on mobile, right half (edge to edge) on desktop. No overlay. */}
      <div className="relative aspect-[16/10] w-full sm:aspect-[16/8] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-1/2">
        <Image
          src={hero.image}
          alt={hero.imageAlt}
          fill
          priority
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
      </div>

      <div className="container-site">
        <div className="py-8 sm:py-10 lg:w-1/2 lg:py-16 lg:pr-12 lg:pb-28">
          <p className="eyebrow">{hero.eyebrow}</p>
          <h1
            id="hero-title"
            className="mt-3 text-[2.1rem] leading-[1.08] font-extrabold sm:text-5xl lg:text-[2.75rem] xl:text-[3.1rem]"
          >
            {hero.headlineLead} <span className="text-aqua-700 lg:block">{hero.headlineAccent}</span>
          </h1>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted sm:text-base">{hero.text}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink href="/contact" size="lg">
              {hero.primaryCta}
            </ButtonLink>
            <ButtonLink href={site.phone.href} variant="outline" size="lg">
              <Phone size={16} aria-hidden="true" />
              {site.phone.display}
            </ButtonLink>
          </div>
          {shown.length > 0 && (
            <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4 sm:gap-x-8">
              {shown.map((m) => (
                <div key={m.label} className="flex flex-col-reverse">
                  <dt className="mt-0.5 text-[11px] font-medium tracking-wider whitespace-nowrap text-muted uppercase">{m.label}</dt>
                  <dd className="text-2xl font-extrabold text-deep">{m.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>
    </section>
  );
}
