import Link from "next/link";
import { Mail, MapPin, Phone, User } from "lucide-react";
import { companyLinks, site } from "@/data/site";
import { services } from "@/data/services";
import { Logo } from "./Logo";

export function Footer() {
  const year = 2026; // static so the page can be fully prerendered — update yearly
  return (
    <footer className="bg-deep-900 text-[14px] text-white/75">
      <div className="container-site grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_0.8fr_1.3fr] lg:py-14">
        <div>
          <Logo tone="light" />
          <p className="mt-4 max-w-xs leading-relaxed">{site.footerBlurb}</p>
        </div>

        <div>
          <h2 className="text-sm font-bold text-white">Services</h2>
          <ul className="mt-3 space-y-2">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="hover:text-white hover:underline">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-bold text-white">Company</h2>
          <ul className="mt-3 space-y-2">
            {companyLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-white hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-bold text-white">Office</h2>
          <address className="mt-3 space-y-2 not-italic">
            <p className="flex gap-2">
              <MapPin size={16} className="mt-0.5 shrink-0 text-aqua" aria-hidden="true" />
              {site.address.full}
            </p>
            <p>
              <a href={site.phone.href} className="flex gap-2 hover:text-white hover:underline">
                <Phone size={16} className="mt-0.5 shrink-0 text-aqua" aria-hidden="true" />
                {site.phone.display}
              </a>
            </p>
            <p>
              <a href={`mailto:${site.email}`} className="flex gap-2 break-all hover:text-white hover:underline">
                <Mail size={16} className="mt-0.5 shrink-0 text-aqua" aria-hidden="true" />
                {site.email}
              </a>
            </p>
            <p className="flex gap-2">
              <User size={16} className="mt-0.5 shrink-0 text-aqua" aria-hidden="true" />
              {site.contactPerson}
            </p>
          </address>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site flex flex-wrap items-center justify-between gap-3 py-5 text-[13px]">
          <p>
            © {year} {site.name}
          </p>
          <p className="flex gap-2">
            <Link href="/privacy" className="hover:text-white hover:underline">
              Privacy
            </Link>
            <span aria-hidden="true">·</span>
            <Link href="/terms" className="hover:text-white hover:underline">
              Terms
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
