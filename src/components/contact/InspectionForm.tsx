"use client";

import { Camera, CircleCheck, X } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { Suspense, useId, useRef, useState, type FormEvent } from "react";
import { propertyOptions } from "@/data/site";
import { getService, services } from "@/data/services";
import { SelectField, TextAreaField, TextField } from "@/components/forms/Fields";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { enquiryUrl, submitEnquiry, type Enquiry, type EnquiryChannel } from "@/lib/enquiry";
import { normalizeIndianMobile } from "@/lib/utils";

const serviceOptions = services.map((s) => s.title);

type Errors = Partial<Record<"name" | "mobile" | "service" | "address", string>>;
type Initial = { service?: string; area?: string };

function formatVisit(value: string): string | undefined {
  if (!value) return undefined;
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
  });
}

function Form({ initial }: { initial: Initial }) {
  const formRef = useRef<HTMLFormElement>(null);
  const fileId = useId();
  const [errors, setErrors] = useState<Errors>({});
  const [photos, setPhotos] = useState<File[]>([]);
  const [sent, setSent] = useState<{ enquiry: Enquiry; channel: EnquiryChannel } | null>(null);

  function validate(data: FormData): { errors: Errors; enquiry?: Enquiry } {
    const name = String(data.get("name") ?? "").trim();
    const mobileRaw = String(data.get("mobile") ?? "");
    const service = String(data.get("service") ?? "");
    const address = String(data.get("address") ?? "").trim();
    const errs: Errors = {};
    if (name.length < 2) errs.name = "Please enter your name";
    const mobile = normalizeIndianMobile(mobileRaw);
    if (!mobile) errs.mobile = "Enter a valid 10-digit mobile number";
    if (!service) errs.service = "Please choose a service";
    if (address.length < 3) errs.address = "Please enter the site address or area";
    if (Object.keys(errs).length || !mobile) return { errors: errs };
    return {
      errors: {},
      enquiry: {
        source: "inspection-form",
        name,
        mobile,
        service,
        property: String(data.get("property") || "") || undefined,
        area: String(data.get("area") ?? "").trim() || undefined,
        preferredVisit: formatVisit(String(data.get("visit") ?? "")),
        location: address,
        description: String(data.get("description") ?? "").trim() || undefined,
        photoCount: photos.length || undefined,
      },
    };
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const submitter = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const channel: EnquiryChannel = submitter?.value === "email" ? "email" : "whatsapp";
    const { errors: errs, enquiry } = validate(new FormData(e.currentTarget));
    setErrors(errs);
    if (!enquiry) {
      const first = Object.keys(errs)[0];
      if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    submitEnquiry(enquiry, channel);
    setSent({ enquiry, channel });
  }

  function clearError(key: keyof Errors) {
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  function reset() {
    formRef.current?.reset();
    setPhotos([]);
    setErrors({});
    setSent(null);
  }

  if (sent) {
    const { enquiry, channel } = sent;
    return (
      <div role="status" className="rounded-[var(--radius-card)] border border-line bg-pale p-5 sm:p-6">
        <p className="flex items-center gap-2 text-lg font-bold text-deep">
          <CircleCheck className="text-after" aria-hidden="true" />
          Almost done, {enquiry.name}
        </p>
        <p className="mt-2 text-[15px] text-ink">
          {channel === "whatsapp"
            ? "WhatsApp has opened with your inspection request filled in. Tap Send in WhatsApp to deliver it to us."
            : "Your email app has opened with your inspection request filled in. Press Send to deliver it to us."}
        </p>
        {enquiry.photoCount ? (
          <p className="mt-3 rounded-lg border border-aqua/40 bg-white p-3 text-sm text-ink">
            <strong>Photos:</strong> your {enquiry.photoCount} photo(s) can&apos;t be attached automatically. In the
            WhatsApp chat, tap the attachment (📎) icon and send them after your message.
          </p>
        ) : null}
        <div className="mt-4 flex flex-wrap gap-2.5">
          <a
            href={enquiryUrl(enquiry, "whatsapp")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center gap-2 rounded-[var(--radius-btn)] bg-whatsapp px-4 text-sm font-semibold text-white hover:bg-whatsapp-600"
          >
            <WhatsAppIcon /> {channel === "whatsapp" ? "Open WhatsApp again" : "Send on WhatsApp"}
          </a>
          {channel === "whatsapp" && (
            <a
              href={enquiryUrl(enquiry, "email")}
              className="inline-flex h-10 items-center rounded-[var(--radius-btn)] border border-deep bg-white px-4 text-sm font-semibold text-deep hover:bg-pale"
            >
              Send by email instead
            </a>
          )}
          <Button variant="outline" size="sm" className="h-10" onClick={reset}>
            New request
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate aria-describedby={`${fileId}-how`}>
      <div className="grid gap-3 sm:grid-cols-2">
        <TextField
          id="name"
          label="Name"
          placeholder="Rajesh Patel"
          autoComplete="name"
          required
          error={errors.name}
          onChange={() => clearError("name")}
        />
        <TextField
          id="mobile"
          label="Mobile"
          type="tel"
          inputMode="tel"
          placeholder="98XXXXXXXX"
          autoComplete="tel"
          required
          error={errors.mobile}
          onChange={() => clearError("mobile")}
        />
        <SelectField
          id="service"
          label="Service"
          options={serviceOptions}
          placeholder="Choose a service"
          defaultValue={initial.service ?? ""}
          required
          error={errors.service}
          onChange={() => clearError("service")}
        />
        <SelectField id="property" label="Property type" options={propertyOptions} placeholder="Choose type" defaultValue="" />
        <TextField id="area" label="Area (approx.)" placeholder="1,200 sq ft" defaultValue={initial.area} optional />
        <TextField id="visit" label="Preferred visit" type="datetime-local" optional />
        <TextField
          id="address"
          label="Site address"
          placeholder="Plot 18, Dindoli, Surat"
          autoComplete="street-address"
          required
          error={errors.address}
          onChange={() => clearError("address")}
          className="sm:col-span-2"
        />
        <TextAreaField
          id="description"
          label="Describe the leakage / problem"
          placeholder="e.g. Water drips from the ceiling below the terrace during rain"
          optional
          className="sm:col-span-2"
        />

        <div className="sm:col-span-2">
          <label
            htmlFor={fileId}
            className="flex min-h-14 cursor-pointer items-center justify-center gap-2 rounded-[var(--radius-btn)] border border-dashed border-muted/40 px-4 py-3 text-[15px] text-muted transition-colors hover:border-aqua-700 hover:text-deep has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-aqua-700"
          >
            <Camera size={18} aria-hidden="true" />
            {photos.length ? `${photos.length} photo(s) selected — tap to change` : "Upload leakage photos (optional)"}
            <input
              id={fileId}
              type="file"
              accept="image/*"
              multiple
              className="sr-only"
              onChange={(e) => setPhotos(Array.from(e.target.files ?? []))}
            />
          </label>
          {photos.length > 0 && (
            <ul className="mt-2 flex flex-wrap gap-2">
              {photos.map((f, i) => (
                <li key={`${f.name}-${i}`} className="flex items-center gap-1 rounded-full bg-pale py-1 pr-1 pl-3 text-[12px] text-deep">
                  <span className="max-w-40 truncate">{f.name}</span>
                  <button
                    type="button"
                    aria-label={`Remove ${f.name}`}
                    onClick={() => setPhotos((p) => p.filter((_, j) => j !== i))}
                    className="grid size-6 place-items-center rounded-full hover:bg-pale-200"
                  >
                    <X size={13} aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <p id={`${fileId}-how`} className="mt-4 text-[13px] text-muted">
        Your request opens in WhatsApp, ready to send. Photos are shared in the same WhatsApp chat.
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <Button type="submit" name="channel" value="whatsapp" size="lg">
          Book inspection
        </Button>
        <Button type="submit" name="channel" value="email" variant="outline" size="lg">
          Send by email
        </Button>
      </div>
    </form>
  );
}

function FormWithParams() {
  const params = useSearchParams();
  const slug = params.get("service");
  const initial: Initial = {
    service: slug ? getService(slug)?.title : undefined,
    area: params.get("area") ?? undefined,
  };
  return <Form key={`${initial.service}-${initial.area}`} initial={initial} />;
}

/** Inspection booking form. Reads ?service=<slug>&area=… to prefill (wrapped in Suspense for prerendering). */
export function InspectionForm() {
  return (
    <Suspense fallback={<Form initial={{}} />}>
      <FormWithParams />
    </Suspense>
  );
}
