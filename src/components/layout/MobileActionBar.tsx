import { Phone } from "lucide-react";
import { site } from "@/data/site";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { whatsappMessages, whatsappUrl } from "@/lib/whatsapp";

/** Fixed WhatsApp / Call bar on small screens. Body gets matching bottom padding in layout. */
export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 px-4 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] backdrop-blur md:hidden">
      <div className="grid grid-cols-2 gap-3">
        <ButtonLink href={whatsappUrl(whatsappMessages.general)} variant="whatsapp" size="lg">
          <WhatsAppIcon />
          WhatsApp
        </ButtonLink>
        <ButtonLink href={site.phone.href} size="lg">
          <Phone size={17} aria-hidden="true" />
          Call
        </ButtonLink>
      </div>
    </div>
  );
}
