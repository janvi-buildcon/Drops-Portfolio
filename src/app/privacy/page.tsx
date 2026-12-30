import type { Metadata } from "next";
import { site } from "@/data/site";
import { LegalPage } from "@/components/ui/LegalPage";

export const metadata: Metadata = {
  title: "Privacy",
  alternates: { canonical: "/privacy" },
};

// REVIEW: basic notice describing how this site currently works. Have it checked before launch.
export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy">
      <p>
        This website does not store the details you enter in our enquiry forms. When you submit a form, your
        details are placed into a WhatsApp message or email on your own device, and nothing is sent until you
        press Send.
      </p>
      <h2>What we receive</h2>
      <p>
        When you send us a message, we receive the details you chose to share — such as your name, mobile
        number, site address and photos — and use them only to respond to your enquiry, arrange a site
        inspection and prepare a quotation.
      </p>
      <h2>Contact</h2>
      <p>
        For any question about your information, contact {site.contactPerson} at{" "}
        <a href={`mailto:${site.email}`} className="text-aqua-700 underline">
          {site.email}
        </a>{" "}
        or{" "}
        <a href={site.phone.href} className="text-aqua-700 underline">
          {site.phone.display}
        </a>
        .
      </p>
    </LegalPage>
  );
}
