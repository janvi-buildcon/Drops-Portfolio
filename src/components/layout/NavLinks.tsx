"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { nav } from "@/data/site";
import { cn } from "@/lib/utils";

type Props = { variant: "desktop" | "mobile"; onNavigate?: () => void };

function isActive(pathname: string | null, href: string) {
  if (!pathname) return false;
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

function Links({ variant, onNavigate, pathname }: Props & { pathname: string | null }) {
  return (
    <ul className={variant === "desktop" ? "flex items-center gap-7" : "flex flex-col"}>
      {nav.map((item) => {
        const active = isActive(pathname, item.href);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={cn(
                variant === "desktop"
                  ? "relative py-2 text-[15px] font-medium text-ink transition-colors hover:text-aqua-700"
                  : "block border-b border-line px-1 py-3.5 text-base font-semibold text-deep",
                active &&
                  (variant === "desktop"
                    ? "text-deep after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:rounded after:bg-aqua"
                    : "text-aqua-700"),
              )}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function ActiveLinks(props: Props) {
  const pathname = usePathname();
  return <Links {...props} pathname={pathname} />;
}

/** Nav links with active-state highlighting. The fallback renders the same links without highlighting. */
export function NavLinks(props: Props) {
  return (
    <Suspense fallback={<Links {...props} pathname={null} />}>
      <ActiveLinks {...props} />
    </Suspense>
  );
}
