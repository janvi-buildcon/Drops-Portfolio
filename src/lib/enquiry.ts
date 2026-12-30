import { site } from "@/data/site";
import { mailtoUrl, whatsappUrl } from "@/lib/whatsapp";

/**
 * Enquiry submission.
 *
 * There is no backend yet: an enquiry is turned into a prefilled WhatsApp
 * message (or an email as fallback) that the visitor sends themselves.
 * To add a real backend later, replace the body of `submitEnquiry` with a
 * POST to your API route — every form already calls this one function.
 */

export type Enquiry = {
  source: "quick-form" | "inspection-form";
  name?: string;
  mobile: string;
  service?: string;
  property?: string;
  area?: string;
  location?: string;
  preferredVisit?: string;
  description?: string;
  photoCount?: number;
};

export type EnquiryChannel = "whatsapp" | "email";

export type EnquiryResult = { ok: true; channel: EnquiryChannel; url: string };

export function buildEnquiryMessage(e: Enquiry): string {
  const lines = [
    `Hello ${site.brand}, I would like to book a free site inspection.`,
    "",
    e.name && `Name: ${e.name}`,
    `Mobile: ${e.mobile}`,
    e.service && `Service / problem: ${e.service}`,
    e.property && `Property type: ${e.property}`,
    e.area && `Area (approx.): ${e.area}`,
    e.location && `Site address: ${e.location}`,
    e.preferredVisit && `Preferred visit: ${e.preferredVisit}`,
    e.description && `Details: ${e.description}`,
    e.photoCount ? `I have ${e.photoCount} leakage photo(s) and will send them in this chat.` : null,
  ];
  return lines.filter((l): l is string => typeof l === "string").join("\n");
}

export function enquiryUrl(e: Enquiry, channel: EnquiryChannel): string {
  const message = buildEnquiryMessage(e);
  return channel === "whatsapp"
    ? whatsappUrl(message)
    : mailtoUrl(`Site inspection request${e.name ? ` — ${e.name}` : ""}`, message);
}

/** Must be called directly from a user event (e.g. form submit) so the new tab is not blocked. */
export function submitEnquiry(e: Enquiry, channel: EnquiryChannel = "whatsapp"): EnquiryResult {
  const url = enquiryUrl(e, channel);
  if (channel === "whatsapp") {
    window.open(url, "_blank", "noopener,noreferrer");
  } else {
    window.location.href = url;
  }
  return { ok: true, channel, url };
}
