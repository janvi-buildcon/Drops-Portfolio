import { processSteps } from "@/data/process";
import { cn } from "@/lib/utils";

/** The 5-step process cards. `detailed` adds the longer description (used on /process). */
export function ProcessSteps({ detailed = false }: { detailed?: boolean }) {
  return (
    <ol className={cn("grid gap-4 sm:grid-cols-2 lg:grid-cols-5", detailed && "lg:gap-5")}>
      {processSteps.map((step, i) => (
        <li
          key={step.title}
          className="flex flex-col items-center rounded-[var(--radius-card)] border border-line bg-white px-4 py-6 text-center"
        >
          <span
            aria-hidden="true"
            className="grid size-11 place-items-center rounded-full bg-aqua text-lg font-bold text-deep"
          >
            {i + 1}
          </span>
          <h3 className="mt-3 text-[15px] font-bold">
            <span className="sr-only">Step {i + 1}: </span>
            {step.title}
          </h3>
          <p className="mt-1 text-[13px] text-muted">{step.summary}</p>
          {detailed && <p className="mt-3 border-t border-line pt-3 text-sm leading-relaxed text-ink">{step.detail}</p>}
        </li>
      ))}
    </ol>
  );
}
