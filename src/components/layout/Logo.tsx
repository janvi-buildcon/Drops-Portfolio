import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

export function Logo({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  return (
    <Link href="/" className={cn("flex items-center gap-3", className)} aria-label={`${site.name} — home`}>
      <Image
        src="/images/logo-mark.png"
        alt=""
        width={320}
        height={205}
        className="h-10 w-auto rounded-md sm:h-11"
        priority
      />
      <span className="leading-none">
        <span className={cn("block text-xl font-extrabold tracking-wide", tone === "dark" ? "text-deep" : "text-white")}>
          {site.brand}
        </span>
        <span
          className={cn(
            "mt-1 block text-[9px] font-medium tracking-[0.12em] whitespace-nowrap uppercase min-[360px]:tracking-[0.2em]",
            tone === "dark" ? "text-muted" : "text-white/70",
          )}
        >
          {site.descriptor}
        </span>
      </span>
    </Link>
  );
}
