import Image from "next/image";
import { ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/data/site";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { whatsappMessages, whatsappUrl } from "@/lib/whatsapp";

export function ContactDetails() {
  return (
    <div className="rounded-[var(--radius-card)] bg-deep p-5 text-white sm:p-6">
      <div className="flex items-center gap-4">
        <Image
          src="/images/logo-full.png"
          alt=""
          width={320}
          height={310}
          className="size-16 shrink-0 rounded-lg object-cover"
        />
        <div>
          <h2 className="text-xl font-bold text-white">{site.contactPerson}</h2>
          <p className="text-[15px] text-white/75">{site.name}</p>
        </div>
      </div>
      <ul className="mt-5 space-y-2.5 text-[15px]">
        <li>
          <a href={site.phone.href} className="flex gap-2.5 hover:underline">
            <Phone size={17} className="mt-0.5 shrink-0 text-aqua" aria-hidden="true" />
            {site.phone.display}
          </a>
        </li>
        <li>
          <a href={`mailto:${site.email}`} className="flex gap-2.5 break-all hover:underline">
            <Mail size={17} className="mt-0.5 shrink-0 text-aqua" aria-hidden="true" />
            {site.email}
          </a>
        </li>
        <li className="flex gap-2.5">
          <MapPin size={17} className="mt-0.5 shrink-0 text-aqua" aria-hidden="true" />
          {site.address.full}
        </li>
      </ul>
    </div>
  );
}

/**
 * Map panel. Uses an embedded Google map only when `site.mapEmbedUrl` is configured;
 * otherwise shows the address with a link that opens Google Maps.
 */
export function LocationMap() {
  if (site.mapEmbedUrl) {
    return (
      <div className="overflow-hidden rounded-[var(--radius-card)] border border-line">
        <iframe
          src={site.mapEmbedUrl}
          title={`Map: ${site.address.full}`}
          className="block h-64 w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    );
  }
  return (
    <a
      href={site.mapLink}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex min-h-48 flex-col items-center justify-center gap-2 rounded-[var(--radius-card)] border border-line bg-[linear-gradient(135deg,#e3f1fb,#e4f7ef)] p-6 text-center"
    >
      <MapPin size={36} className="text-before" aria-hidden="true" />
      <span className="font-semibold text-deep">{site.address.mapLabel}</span>
      <span className="text-sm text-muted">{site.address.full}</span>
      <span className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-aqua-700 group-hover:underline">
        Open in Google Maps <ExternalLink size={14} aria-hidden="true" />
      </span>
    </a>
  );
}

export function ContactActions() {
  return (
    <div className="grid grid-cols-2 gap-3">
      <ButtonLink href={whatsappUrl(whatsappMessages.general)} variant="whatsapp" size="lg">
        <WhatsAppIcon />
        WhatsApp
      </ButtonLink>
      <ButtonLink href={site.phone.href} variant="dark" size="lg">
        <Phone size={17} aria-hidden="true" />
        Call
      </ButtonLink>
    </div>
  );
}
