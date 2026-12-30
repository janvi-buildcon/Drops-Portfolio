import { NextResponse, type NextRequest } from "next/server";
import { services } from "@/data/services";

const knownSlugs = new Set(services.map((s) => s.slug));

/**
 * Unknown /services/<slug> URLs would otherwise stream the not-found page with a 200
 * status (Cache Components sends the shell first). Rewriting to a path that doesn't
 * exist makes Next.js answer with a real 404 and the normal not-found page.
 */
export function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.split("/")[2];
  if (slug && !knownSlugs.has(decodeURIComponent(slug))) {
    return NextResponse.rewrite(new URL("/__not-found", request.url));
  }
}

export const config = {
  matcher: "/services/:slug",
};
