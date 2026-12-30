import { site } from "@/data/site";

/** Build a wa.me link that opens a chat with the business, optionally with a prefilled message. */
export function whatsappUrl(message?: string): string {
  const base = `https://wa.me/${site.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const whatsappMessages = {
  general: `Hello ${site.brand}, I would like to book a free site inspection.`,
  photo: `Hello ${site.brand}, I am sending photos of a leakage problem. Please advise.`,
  service: (service: string) =>
    `Hello ${site.brand}, I am interested in ${service}. Please share details for a free site inspection.`,
};

export function mailtoUrl(subject: string, body: string): string {
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
