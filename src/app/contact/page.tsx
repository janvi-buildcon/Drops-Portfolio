import type { Metadata } from "next";
import { ContactActions, ContactDetails, LocationMap } from "@/components/contact/ContactDetails";
import { InspectionForm } from "@/components/contact/InspectionForm";

export const metadata: Metadata = {
  title: "Contact — book a free site inspection in Surat",
  description:
    "Book a free waterproofing site inspection in Surat. Call Kailash Bagul on +91 97265 51165, WhatsApp us leakage photos, or visit our office at Madhuram Arcade, Dindoli.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="container-site grid gap-6 py-10 lg:grid-cols-[1.25fr_1fr] lg:gap-8 lg:py-14">
      <section
        aria-labelledby="contact-title"
        className="rounded-[var(--radius-card)] border border-line p-5 sm:p-7"
      >
        <p className="eyebrow">Contact</p>
        <h1 id="contact-title" className="mt-2 mb-5 text-2xl font-extrabold sm:text-[1.7rem]">
          Book a free site inspection
        </h1>
        <InspectionForm />
      </section>

      <div className="space-y-4">
        <ContactDetails />
        <LocationMap />
        <ContactActions />
      </div>
    </div>
  );
}
