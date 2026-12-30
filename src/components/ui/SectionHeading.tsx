import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  action?: ReactNode;
  as?: "h1" | "h2";
  className?: string;
  tone?: "light" | "dark";
};

export function SectionHeading({ eyebrow, title, intro, action, as = "h2", className, tone = "light" }: Props) {
  const Heading = as;
  return (
    <div className={cn("flex flex-wrap items-end justify-between gap-4", className)}>
      <div className="max-w-2xl">
        {eyebrow && <p className={cn("eyebrow", tone === "dark" && "text-aqua")}>{eyebrow}</p>}
        <Heading
          className={cn(
            "mt-2 font-extrabold",
            as === "h1" ? "text-3xl sm:text-4xl lg:text-[2.6rem] lg:leading-tight" : "text-2xl sm:text-3xl",
            tone === "dark" && "text-white",
          )}
        >
          {title}
        </Heading>
        {intro && <p className={cn("mt-2 text-[15px] text-muted", tone === "dark" && "text-white/80")}>{intro}</p>}
      </div>
      {action}
    </div>
  );
}
