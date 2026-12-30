"use client";

import { Menu, Phone, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { site } from "@/data/site";
import { ButtonLink } from "@/components/ui/Button";
import { NavLinks } from "./NavLinks";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Close menu" : "Open menu"}
        className="-mr-2 grid size-11 place-items-center rounded-md text-deep hover:bg-pale"
      >
        {open ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
      </button>

      <div
        id={panelId}
        hidden={!open}
        className="fixed inset-x-0 top-[var(--header-h)] bottom-0 z-40 overflow-y-auto border-t border-line bg-white"
      >
        <nav aria-label="Mobile" className="container-site py-4">
          <NavLinks variant="mobile" onNavigate={close} />
          <div className="mt-6 grid gap-3">
            <ButtonLink href="/contact" size="lg" onClick={close}>
              Free site inspection
            </ButtonLink>
            <ButtonLink href={site.phone.href} variant="outline" size="lg">
              <Phone size={16} aria-hidden="true" />
              Call {site.phone.display}
            </ButtonLink>
          </div>
        </nav>
      </div>
    </div>
  );
}
