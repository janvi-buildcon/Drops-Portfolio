import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { recentProjects } from "@/data/projects";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function RecentProjects() {
  const anySample = recentProjects.some((p) => p.sampleImages);
  return (
    <section className="py-14 lg:py-20" aria-labelledby="recent-title">
      <div className="container-site">
        <SectionHeading
          eyebrow="Recent projects"
          title={<span id="recent-title">Work we are proud of</span>}
          action={
            <ButtonLink href="/projects" variant="dark" size="sm">
              All projects <ArrowRight size={14} aria-hidden="true" />
            </ButtonLink>
          }
        />
        <div className="mt-8 grid gap-5 md:grid-cols-[1.25fr_1fr_1fr]">
          {recentProjects.map((p) => (
            <article key={p.title} className="overflow-hidden rounded-[var(--radius-card)] border border-line bg-white">
              <div className="relative aspect-[16/9] bg-pale md:aspect-auto md:h-52">
                <Image src={p.image} alt={p.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
              </div>
              <div className="p-4">
                <h3 className="text-[15px] font-bold">{p.title}</h3>
                <p className="mt-0.5 text-[13px] text-muted">{p.meta}</p>
              </div>
            </article>
          ))}
        </div>
        {anySample && (
          <p className="mt-3 text-[12px] text-muted">Photos are representative images.</p>
        )}
      </div>
    </section>
  );
}
