import { Droplets, Mail, Phone } from "lucide-react";
import { site } from "@/data/site";

export function AnnouncementBar() {
  return (
    <div className="hidden bg-deep text-[13px] text-white md:block">
      <div className="container-site flex h-9 items-center justify-between gap-4">
        <p className="flex items-center gap-2 font-medium">
          <Droplets size={14} className="text-aqua" aria-hidden="true" />
          {site.positioning} · {site.serviceArea}
        </p>
        <div className="flex items-center gap-4">
          <a href={site.phone.href} className="flex items-center gap-1.5 hover:underline">
            <Phone size={13} aria-hidden="true" />
            {site.phone.display}
          </a>
          <span aria-hidden="true" className="text-white/40">
            ·
          </span>
          <a href={`mailto:${site.email}`} className="flex items-center gap-1.5 hover:underline">
            <Mail size={13} aria-hidden="true" />
            {site.email}
          </a>
        </div>
      </div>
    </div>
  );
}
