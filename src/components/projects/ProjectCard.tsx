import Image from "next/image";
import type { Project } from "@/data/projects";

function Half({ src, alt, label, tone }: { src: string; alt: string; label: string; tone: "before" | "after" }) {
  return (
    <figure className="relative aspect-[4/3] bg-pale">
      <Image src={src} alt={alt} fill sizes="(min-width: 768px) 300px, 50vw" className="object-cover" />
      <figcaption
        className={`absolute top-3 left-3 rounded-full px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-white uppercase ${
          tone === "before" ? "bg-before" : "bg-after"
        }`}
      >
        {label}
      </figcaption>
    </figure>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  const meta = [project.location, project.system, project.area].filter(Boolean).join(" · ");
  return (
    <article className="overflow-hidden rounded-[var(--radius-card)] border border-line bg-white">
      <div className="grid grid-cols-2">
        <Half src={project.before.src} alt={project.before.alt} label="Before" tone="before" />
        <Half src={project.after.src} alt={project.after.alt} label="After" tone="after" />
      </div>
      <div className="p-4 sm:px-5">
        <h2 className="text-[16px] font-bold sm:text-[17px]">{project.title}</h2>
        <p className="mt-0.5 text-[13px] text-muted">{meta}</p>
      </div>
    </article>
  );
}
