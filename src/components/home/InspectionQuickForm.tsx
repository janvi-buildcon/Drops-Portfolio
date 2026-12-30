"use client";

import { CircleCheck } from "lucide-react";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { problemOptions, propertyOptions } from "@/data/site";
import { SelectField, TextField } from "@/components/forms/Fields";
import { Button } from "@/components/ui/Button";
import { submitEnquiry, enquiryUrl, type Enquiry } from "@/lib/enquiry";
import { normalizeIndianMobile } from "@/lib/utils";

export function InspectionQuickForm() {
  const [error, setError] = useState<string>();
  const [sent, setSent] = useState<Enquiry | null>(null);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const mobile = normalizeIndianMobile(String(data.get("qf-mobile") ?? ""));
    if (!mobile) {
      setError("Enter a valid 10-digit mobile number");
      return;
    }
    setError(undefined);
    const enquiry: Enquiry = {
      source: "quick-form",
      mobile,
      service: String(data.get("qf-problem") || "") || undefined,
      property: String(data.get("qf-property") || "") || undefined,
      area: String(data.get("qf-area") || "").trim() || undefined,
      location: String(data.get("qf-location") || "").trim() || undefined,
    };
    submitEnquiry(enquiry, "whatsapp");
    setSent(enquiry);
  }

  return (
    <div className="rounded-[var(--radius-card)] border border-line bg-white p-4 shadow-[var(--shadow-float)] sm:p-5">
      <form onSubmit={onSubmit} noValidate aria-label="Quick free inspection request">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_0.8fr_1fr_1fr_auto] lg:items-start">
          <SelectField id="qf-problem" label="Problem" options={problemOptions} defaultValue={problemOptions[0]} />
          <SelectField
            id="qf-property"
            label="Property type"
            options={propertyOptions}
            defaultValue={propertyOptions[0]}
          />
          <TextField id="qf-area" label="Area (approx.)" placeholder="1,200 sq ft" inputMode="text" />
          <TextField id="qf-location" label="Location" placeholder="Dindoli, Surat" autoComplete="address-level2" />
          <TextField
            id="qf-mobile"
            label="Mobile"
            placeholder="98XXXXXXXX"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            error={error}
            onChange={() => error && setError(undefined)}
          />
          <Button type="submit" size="lg" className="h-[54px] w-full sm:col-span-2 lg:col-span-1 lg:w-auto">
            Get free inspection
          </Button>
        </div>
      </form>

      <div aria-live="polite">
        {sent && (
          <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-ink">
            <CircleCheck size={16} className="text-after" aria-hidden="true" />
            WhatsApp opened with your details — tap <strong>Send</strong> to confirm.
            <a href={enquiryUrl(sent, "whatsapp")} target="_blank" rel="noopener noreferrer" className="font-semibold text-aqua-700 underline">
              Open again
            </a>
            <span aria-hidden="true">·</span>
            <a href={enquiryUrl(sent, "email")} className="font-semibold text-aqua-700 underline">
              Send by email instead
            </a>
            <span aria-hidden="true">·</span>
            <Link href="/contact" className="font-semibold text-aqua-700 underline">
              Add photos & full details
            </Link>
          </p>
        )}
      </div>
    </div>
  );
}
