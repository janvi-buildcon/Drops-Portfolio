import { Phone } from "lucide-react";
import { ctaBanner, site } from "@/data/site";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { whatsappMessages, whatsappUrl } from "@/lib/whatsapp";

export function CTASection() {
  return (
    <section className="pb-14 lg:pb-20" aria-labelledby="cta-title">
      <div className="container-site">
        <div className="flex flex-col gap-5 rounded-[var(--radius-card)] bg-aqua px-6 py-8 sm:px-10 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 id="cta-title" className="text-2xl font-extrabold text-deep sm:text-[1.75rem]">
              {ctaBanner.title}
            </h2>
            <p className="mt-1 text-[15px] font-medium text-deep/85">{ctaBanner.text}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href={site.phone.href} variant="light">
              <Phone size={16} aria-hidden="true" />
              {site.phone.display}
            </ButtonLink>
            <ButtonLink href={whatsappUrl(whatsappMessages.general)} variant="dark">
              <WhatsAppIcon />
              WhatsApp
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
