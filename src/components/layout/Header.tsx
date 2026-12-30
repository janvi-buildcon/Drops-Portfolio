import { Phone } from "lucide-react";
import { site } from "@/data/site";
import { ButtonLink } from "@/components/ui/Button";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { NavLinks } from "./NavLinks";

export function Header() {
  return (
    // No backdrop-filter here: it would turn the header into the containing block
    // for the fixed mobile-menu panel.
    <header className="sticky top-0 z-50 border-b border-line bg-white">
      <div className="container-site flex h-[var(--header-h)] items-center justify-between gap-6">
        <Logo />
        <nav aria-label="Main" className="hidden lg:block">
          <NavLinks variant="desktop" />
        </nav>
        <div className="hidden items-center gap-2.5 lg:flex">
          <ButtonLink href={site.phone.href} variant="outline" size="sm" aria-label={`Call ${site.phone.display}`}>
            <Phone size={14} aria-hidden="true" />
            Call
          </ButtonLink>
          <ButtonLink href="/contact" size="sm">
            Free site inspection
          </ButtonLink>
        </div>
        <MobileMenu />
      </div>
    </header>
  );
}
