"use client";

import { useState } from "react";
import { projectFilters, projects, type ProjectCategory } from "@/data/projects";
import { cn } from "@/lib/utils";
import { ProjectCard } from "./ProjectCard";

export function ProjectGallery() {
  const [filter, setFilter] = useState<ProjectCategory | "all">("all");
  const visible = filter === "all" ? projects : projects.filter((p) => p.categories.includes(filter));
  const activeLabel = projectFilters.find((f) => f.value === filter)?.label;

  return (
    <>
      <div role="group" aria-label="Filter projects by service" className="mt-4 flex flex-wrap gap-2">
        {projectFilters.map((f) => {
          const active = f.value === filter;
          return (
            <button
              key={f.value}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(f.value)}
              className={cn(
                "min-h-9 rounded-full px-3.5 text-[13px] font-semibold transition-colors",
                active ? "bg-deep text-white" : "bg-pale text-deep hover:bg-pale-200",
              )}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {visible.length} {visible.length === 1 ? "project" : "projects"}
        {filter !== "all" ? ` for ${activeLabel}` : ""}
      </p>

      {visible.length > 0 ? (
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {visible.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      ) : (
        <p className="mt-6 rounded-[var(--radius-card)] border border-dashed border-line p-8 text-center text-muted">
          No {activeLabel?.toLowerCase()} projects added yet.
        </p>
      )}
    </>
  );
}
