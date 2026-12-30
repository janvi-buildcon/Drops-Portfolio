import type { Metadata } from "next";
import { site } from "@/data/site";
import { LegalPage } from "@/components/ui/LegalPage";

export const metadata: Metadata = {
  title: "Terms",
  alternates: { canonical: "/terms" },
};

// REVIEW: placeholder terms. Have them checked before launch.
export default function TermsPage() {
  return (
    <LegalPage title="Terms">
      <p>
        The information on this website is a general description of the services offered by {site.name} (
        {site.legalName}).
      </p>
      <h2>Quotations and estimates</h2>
      <p>
        Any figure shown on this website is indicative only. The final scope, price, schedule and warranty terms
        are confirmed in a written quotation after a site inspection.
      </p>
      <h2>Warranty</h2>
      <p>
        Warranty period and coverage depend on the system used and site conditions, and are stated in your
        quotation and warranty card.
      </p>
      <h2>Photos</h2>
      <p>Some photographs on this website are representative images.</p>
    </LegalPage>
  );
}
